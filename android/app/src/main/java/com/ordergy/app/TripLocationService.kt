package com.ordergy.app

import android.Manifest
import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.Service
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.content.pm.ServiceInfo
import android.location.Location
import android.location.LocationListener
import android.location.LocationManager
import android.os.Build
import android.os.Bundle
import android.os.Handler
import android.os.IBinder
import android.os.Looper
import androidx.core.app.NotificationCompat
import androidx.core.content.ContextCompat
import org.json.JSONObject
import java.net.HttpURLConnection
import java.net.URL
import java.util.concurrent.Executors

/**
 * Keeps sending the courier's location to the server while a trip is active, even when the screen is off or the
 * app is in the background. The web page starts it through window.OrdergyNative.startTripTracking(json) with the
 * short-lived grant from courierNativeBootstrap. The server decides when tracking is still needed
 * (nativeTrackingRenew answers trackingRequired:false) and the service stops itself then.
 */
class TripLocationService : Service() {
    private val io = Executors.newSingleThreadExecutor()
    private val main = Handler(Looper.getMainLooper())
    private var lm: LocationManager? = null
    private var sessionId = ""
    private var grant = ""
    private var expiresAt = 0L
    private var seq = 0L
    private var lastSentAt = 0L
    private var running = false

    private val listener = object : LocationListener {
        override fun onLocationChanged(l: Location) { onFix(l) }
        @Deprecated("Deprecated in Java") override fun onStatusChanged(p: String?, s: Int, e: Bundle?) {}
        override fun onProviderEnabled(p: String) {}
        override fun onProviderDisabled(p: String) {}
    }

    private val renewTick = object : Runnable {
        override fun run() {
            if (!running) return
            if (expiresAt - System.currentTimeMillis() < 50_000L) io.execute { renew() }
            main.postDelayed(this, 20_000L)
        }
    }

    override fun onBind(i: Intent?): IBinder? = null

    override fun onStartCommand(i: Intent?, flags: Int, startId: Int): Int {
        if (i?.action == ACTION_STOP) { stopTracking(true); return START_NOT_STICKY }
        val sid = i?.getStringExtra("sid") ?: ""
        val g = i?.getStringExtra("grant") ?: ""
        val exp = i?.getLongExtra("exp", 0L) ?: 0L
        if (sid.isEmpty() || g.isEmpty()) { stopSelf(); return START_NOT_STICKY }
        sessionId = sid; grant = g; expiresAt = exp
        seq = maxOf(seq, System.currentTimeMillis())
        startForegroundCompat()
        if (!hasLocation()) { stopTracking(false); return START_NOT_STICKY }
        if (!running) {
            running = true
            lm = getSystemService(Context.LOCATION_SERVICE) as LocationManager
            try {
                if (lm!!.isProviderEnabled(LocationManager.GPS_PROVIDER)) lm!!.requestLocationUpdates(LocationManager.GPS_PROVIDER, 5_000L, 10f, listener, Looper.getMainLooper())
                if (lm!!.isProviderEnabled(LocationManager.NETWORK_PROVIDER)) lm!!.requestLocationUpdates(LocationManager.NETWORK_PROVIDER, 10_000L, 25f, listener, Looper.getMainLooper())
            } catch (e: SecurityException) { stopTracking(false); return START_NOT_STICKY }
            main.postDelayed(renewTick, 20_000L)
        }
        return START_NOT_STICKY
    }

    private fun hasLocation() = ContextCompat.checkSelfPermission(this, Manifest.permission.ACCESS_FINE_LOCATION) == PackageManager.PERMISSION_GRANTED

    private fun startForegroundCompat() {
        val nm = getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager
        if (Build.VERSION.SDK_INT >= 26) nm.createNotificationChannel(NotificationChannel(CHANNEL, getString(R.string.ch_trip), NotificationManager.IMPORTANCE_LOW))
        val open = android.app.PendingIntent.getActivity(this, 0, Intent(this, MainActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP),
            android.app.PendingIntent.FLAG_IMMUTABLE or android.app.PendingIntent.FLAG_UPDATE_CURRENT)
        val n: Notification = NotificationCompat.Builder(this, CHANNEL)
            .setSmallIcon(android.R.drawable.ic_menu_mylocation)
            .setContentTitle("ORDERGY")
            .setContentText(getString(R.string.trip_on))
            .setOngoing(true).setContentIntent(open).build()
        if (Build.VERSION.SDK_INT >= 29) startForeground(NOTE_ID, n, ServiceInfo.FOREGROUND_SERVICE_TYPE_LOCATION) else startForeground(NOTE_ID, n)
    }

    private fun onFix(l: Location) {
        val now = System.currentTimeMillis()
        if (!l.hasAccuracy() || l.accuracy > 100f) return
        if (now - lastSentAt < 4_000L) return
        lastSentAt = now
        val s = ++seq
        val body = JSONObject().put("action", "nativeTrackingLocation").put("sessionId", sessionId).put("grant", grant)
            .put("latitude", l.latitude).put("longitude", l.longitude).put("accuracyM", l.accuracy.toDouble())
            .put("sequence", s).put("capturedAtMs", l.time.takeIf { it > 0 } ?: now)
        io.execute {
            val r = post(body) ?: return@execute
            handle(r)
        }
    }

    private fun renew() {
        val r = post(JSONObject().put("action", "nativeTrackingRenew").put("sessionId", sessionId).put("grant", grant)) ?: return
        handle(r)
    }

    private fun handle(r: JSONObject) {
        if (!r.optBoolean("success", false)) { if (r.optString("code") == "auth") main.post { stopTracking(false) }; return }
        if (r.optBoolean("terminal", false) || (r.has("trackingRequired") && !r.optBoolean("trackingRequired", true))) { main.post { stopTracking(false) }; return }
        val g = r.optString("grant", "")
        if (g.isNotEmpty()) { grant = g; expiresAt = r.optLong("expiresAtMs", expiresAt) }
    }

    private fun post(body: JSONObject): JSONObject? = try {
        val c = URL(BuildConfig.APP_URL).openConnection() as HttpURLConnection
        c.requestMethod = "POST"; c.connectTimeout = 15_000; c.readTimeout = 20_000; c.doOutput = true
        c.setRequestProperty("Content-Type", "text/plain;charset=utf-8")
        c.outputStream.use { it.write(body.toString().toByteArray(Charsets.UTF_8)) }
        val txt = (if (c.responseCode in 200..299) c.inputStream else c.errorStream)?.bufferedReader()?.use { it.readText() } ?: ""
        c.disconnect()
        JSONObject(txt)
    } catch (e: Exception) { null }

    private fun stopTracking(tellServer: Boolean) {
        val sid = sessionId; val g = grant
        running = false
        main.removeCallbacks(renewTick)
        try { lm?.removeUpdates(listener) } catch (e: Exception) {}
        if (tellServer && sid.isNotEmpty()) io.execute { post(JSONObject().put("action", "nativeTrackingStop").put("sessionId", sid).put("grant", g)) }
        stopForeground(STOP_FOREGROUND_REMOVE)
        stopSelf()
    }

    override fun onDestroy() { running = false; main.removeCallbacks(renewTick); try { lm?.removeUpdates(listener) } catch (e: Exception) {}; io.shutdown(); super.onDestroy() }

    companion object {
        const val ACTION_STOP = "com.ordergy.app.STOP_TRACKING"
        private const val CHANNEL = "ordergy_tracking"
        private const val NOTE_ID = 4711
    }
}
