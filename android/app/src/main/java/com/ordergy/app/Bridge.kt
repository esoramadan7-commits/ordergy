package com.ordergy.app

import android.Manifest
import android.app.Activity
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.location.LocationManager
import android.net.Uri
import android.os.Build
import android.provider.Settings
import android.webkit.JavascriptInterface
import androidx.core.app.ActivityCompat
import androidx.core.app.NotificationManagerCompat
import androidx.core.content.ContextCompat
import java.util.UUID

/** The window.OrdergyPush object the web pages already look for. Every method returns a String or nothing. */
class Bridge(private val act: MainActivity) {
    private val prefs = act.getSharedPreferences("ordergy", Context.MODE_PRIVATE)

    @JavascriptInterface fun getInstallationId(): String {
        var id = prefs.getString("iid", null)
        if (id == null) { id = UUID.randomUUID().toString(); prefs.edit().putString("iid", id).apply() }
        return id
    }

    @JavascriptInterface fun getFcmToken(): String = prefs.getString("fcm", "") ?: ""

    @JavascriptInterface fun clearPushAccount() { prefs.edit().remove("fcm").apply() }

    @JavascriptInterface fun notificationPermissionState(): String {
        val on = NotificationManagerCompat.from(act).areNotificationsEnabled()
        if (on) return "granted"
        return if (prefs.getBoolean("askedNt", false)) "denied" else "prompt"
    }

    @JavascriptInterface fun requestNotificationPermission() {
        act.runOnUiThread {
            if (Build.VERSION.SDK_INT >= 33 && !prefs.getBoolean("askedNtTwice", false) && ContextCompat.checkSelfPermission(act, Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) {
                prefs.edit().putBoolean(if (prefs.getBoolean("askedNt", false)) "askedNtTwice" else "askedNt", true).apply()
                ActivityCompat.requestPermissions(act, arrayOf(Manifest.permission.POST_NOTIFICATIONS), 11)
            } else openNotificationSettings()
        }
    }

    @JavascriptInterface fun openNotificationSettings() {
        act.runOnUiThread {
            val i = Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS).putExtra(Settings.EXTRA_APP_PACKAGE, act.packageName).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
            act.startActivity(i)
        }
    }

    @JavascriptInterface fun openAppSettings() {
        act.runOnUiThread {
            act.startActivity(Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.parse("package:" + act.packageName)).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK))
        }
    }
    @JavascriptInterface fun openSettings() = openAppSettings()

    @JavascriptInterface fun locationState(): String {
        val granted = ContextCompat.checkSelfPermission(act, Manifest.permission.ACCESS_FINE_LOCATION) == PackageManager.PERMISSION_GRANTED
        if (!granted) return if (prefs.getBoolean("askedLoc", false) && !ActivityCompat.shouldShowRequestPermissionRationale(act, Manifest.permission.ACCESS_FINE_LOCATION)) "permission_denied" else "prompt"
        val lm = act.getSystemService(Context.LOCATION_SERVICE) as LocationManager
        val gps = try { lm.isProviderEnabled(LocationManager.GPS_PROVIDER) || lm.isProviderEnabled(LocationManager.NETWORK_PROVIDER) } catch (e: Exception) { true }
        return if (gps) "granted" else "gps_off"
    }

    @JavascriptInterface fun openLocationSettings() {
        act.runOnUiThread {
            val granted = ContextCompat.checkSelfPermission(act, Manifest.permission.ACCESS_FINE_LOCATION) == PackageManager.PERMISSION_GRANTED
            if (!granted && !ActivityCompat.shouldShowRequestPermissionRationale(act, Manifest.permission.ACCESS_FINE_LOCATION) && prefs.getBoolean("askedLoc", false)) openAppSettings()
            else if (!granted) { prefs.edit().putBoolean("askedLoc", true).apply(); ActivityCompat.requestPermissions(act, arrayOf(Manifest.permission.ACCESS_FINE_LOCATION, Manifest.permission.ACCESS_COARSE_LOCATION), 12) }
            else act.startActivity(Intent(Settings.ACTION_LOCATION_SOURCE_SETTINGS).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK))
        }
    }

    /** Opens the phone's own share list, with every installed app and its real icon. */
    @JavascriptInterface fun shareText(title: String, text: String) {
        act.runOnUiThread {
            val send = Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_SUBJECT, title).putExtra(Intent.EXTRA_TEXT, text)
            act.startActivity(Intent.createChooser(send, title).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK))
        }
    }
}

/** window.OrdergyNative: live trip tracking is not built yet, so the call is accepted and remembered only. */
class NativeBridge(private val act: Activity) {
    @JavascriptInterface fun startTripTracking(json: String) {
        act.getSharedPreferences("ordergy", Context.MODE_PRIVATE).edit().putString("trip", json).apply()
    }
}
