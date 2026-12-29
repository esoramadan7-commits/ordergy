package com.ordergy.app

import android.annotation.SuppressLint
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.app.Service
import android.content.Context
import android.content.Intent
import android.content.pm.ServiceInfo
import android.graphics.Color
import android.graphics.PixelFormat
import android.graphics.drawable.GradientDrawable
import android.os.Build
import android.os.Handler
import android.os.IBinder
import android.os.Looper
import android.provider.Settings
import android.view.Gravity
import android.view.MotionEvent
import android.view.View
import android.view.WindowManager
import android.widget.FrameLayout
import android.widget.ImageView
import android.widget.TextView
import androidx.core.app.NotificationCompat
import org.json.JSONObject
import kotlin.math.abs

/**
 * The floating ORDERGY circle, drawn only while the app is in the background and the page said it is needed
 * (a courier who is available or in a trip, a merchant or a person with a running order). Tap opens the app,
 * drag moves it, dropping it on the X at the bottom hides it until the app is opened again.
 */
class BubbleService : Service() {
    private lateinit var wm: WindowManager
    private val main = Handler(Looper.getMainLooper())
    private var ball: FrameLayout? = null
    private var badge: TextView? = null
    private var tip: TextView? = null
    private var bin: TextView? = null
    private lateinit var pos: WindowManager.LayoutParams
    private var count = 0
    private var order = ""
    private var target = ""
    private val hideTip = Runnable { tip?.let { drop(it) }; tip = null }

    override fun onBind(i: Intent?): IBinder? = null
    private fun dp(v: Int) = (v * resources.displayMetrics.density).toInt()
    private fun drop(v: View) { try { wm.removeView(v) } catch (e: Exception) {} }
    private fun round(color: Int, r: Int, stroke: Int = 0) = GradientDrawable().apply { setColor(color); cornerRadius = dp(r).toFloat(); if (stroke != 0) setStroke(dp(2), stroke) }

    override fun onStartCommand(i: Intent?, flags: Int, startId: Int): Int {
        val shown = try { foreground(); true } catch (e: Exception) { false }
        val s = state(this)
        if (!shown || !s.optBoolean("on") || !Settings.canDrawOverlays(this)) { stopSelf(); return START_NOT_STICKY }
        if (ball == null) {
            wm = getSystemService(Context.WINDOW_SERVICE) as WindowManager
            count = s.optInt("n"); order = s.optString("id"); target = s.optString("open")
            try { draw() } catch (e: Exception) { stopSelf(); return START_NOT_STICKY }
        }
        live = this
        return START_NOT_STICKY
    }

    private fun foreground() {
        val nm = getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager
        if (Build.VERSION.SDK_INT >= 26) nm.createNotificationChannel(NotificationChannel(CHANNEL, getString(R.string.ch_bubble), NotificationManager.IMPORTANCE_MIN))
        val pi = PendingIntent.getActivity(this, 3, Intent(this, MainActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP), PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT)
        val n = NotificationCompat.Builder(this, CHANNEL).setSmallIcon(R.mipmap.ic_launcher).setContentTitle(getString(R.string.app_name))
            .setContentText(getString(R.string.bubble_on)).setOngoing(true).setContentIntent(pi).build()
        if (Build.VERSION.SDK_INT >= 34) startForeground(NOTE_ID, n, ServiceInfo.FOREGROUND_SERVICE_TYPE_SPECIAL_USE) else startForeground(NOTE_ID, n)
    }

    private fun params(w: Int, h: Int, g: Int, touch: Boolean) = WindowManager.LayoutParams(w, h,
        if (Build.VERSION.SDK_INT >= 26) WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY else @Suppress("DEPRECATION") WindowManager.LayoutParams.TYPE_PHONE,
        WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE or (if (touch) 0 else WindowManager.LayoutParams.FLAG_NOT_TOUCHABLE), PixelFormat.TRANSLUCENT).apply { gravity = g }

    @SuppressLint("ClickableViewAccessibility")
    private fun draw() {
        val prefs = getSharedPreferences("ordergy", Context.MODE_PRIVATE)
        val b = FrameLayout(this).apply { contentDescription = getString(R.string.bubble_open) }
        b.addView(ImageView(this).apply { setImageResource(R.mipmap.ic_launcher); background = round(0xFF111111.toInt(), 30, 0xFFFFBF27.toInt()); setPadding(dp(9), dp(9), dp(9), dp(9)); elevation = dp(4).toFloat() },
            FrameLayout.LayoutParams(dp(58), dp(58), Gravity.CENTER))
        badge = TextView(this).apply { setTextColor(Color.WHITE); textSize = 12f; gravity = Gravity.CENTER; minWidth = dp(20); background = round(0xFFDC2626.toInt(), 10); setPadding(dp(5), 0, dp(5), 0); elevation = dp(6).toFloat() }
        b.addView(badge, FrameLayout.LayoutParams(FrameLayout.LayoutParams.WRAP_CONTENT, dp(20), Gravity.TOP or Gravity.END))
        val size = dp(68)
        pos = params(size, size, Gravity.TOP or Gravity.LEFT, true).apply { x = prefs.getInt("bx", 0); y = prefs.getInt("by", dp(220)) }
        var x0 = 0; var y0 = 0; var rx = 0f; var ry = 0f; var moved = false
        b.setOnTouchListener { v, e ->
            val d = resources.displayMetrics
            when (e.action) {
                MotionEvent.ACTION_DOWN -> { x0 = pos.x; y0 = pos.y; rx = e.rawX; ry = e.rawY; moved = false }
                MotionEvent.ACTION_MOVE -> {
                    if (!moved && (abs(e.rawX - rx) > dp(8) || abs(e.rawY - ry) > dp(8))) { moved = true; main.removeCallbacks(hideTip); hideTip.run(); showBin() }
                    if (moved) { pos.x = x0 + (e.rawX - rx).toInt(); pos.y = (y0 + (e.rawY - ry).toInt()).coerceIn(0, maxOf(0, d.heightPixels - size)); wm.updateViewLayout(v, pos) }
                }
                MotionEvent.ACTION_UP, MotionEvent.ACTION_CANCEL -> {
                    bin?.let { drop(it) }; bin = null
                    if (!moved) { if (e.action == MotionEvent.ACTION_UP) { v.performClick(); openApp() } }
                    else if (e.rawY > d.heightPixels - dp(120) && abs(e.rawX - d.widthPixels / 2f) < dp(80)) stopSelf()
                    else { pos.x = if (e.rawX < d.widthPixels / 2f) 0 else d.widthPixels - size; wm.updateViewLayout(v, pos); prefs.edit().putInt("bx", pos.x).putInt("by", pos.y).apply() }
                }
            }
            true
        }
        wm.addView(b, pos); ball = b; paint()
    }

    private fun paint() { badge?.apply { text = if (count > 99) "99+" else count.toString(); visibility = if (count > 0) View.VISIBLE else View.GONE } }

    private fun showBin() {
        val t = TextView(this).apply { text = "✕"; textSize = 22f; setTextColor(Color.WHITE); gravity = Gravity.CENTER; background = round(0xCC111111.toInt(), 30) }
        try { wm.addView(t, params(dp(60), dp(60), Gravity.BOTTOM or Gravity.CENTER_HORIZONTAL, false).apply { y = dp(40) }); bin = t } catch (e: Exception) {}
    }

    private fun openApp() {
        startActivity(Intent(this, MainActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_SINGLE_TOP).putExtra("ogOrder", order).putExtra("ogOpen", target))
    }

    /** News that arrived while the app is in the background: the line shows beside the circle for a few seconds. */
    private fun news(text: String, id: String, open: String) {
        if (ball == null) return
        count += 1; order = id; target = open; paint(); main.removeCallbacks(hideTip); hideTip.run()
        val left = pos.x < resources.displayMetrics.widthPixels / 2
        val t = TextView(this).apply { this.text = text; textSize = 14f; maxLines = 2; maxWidth = dp(230); setTextColor(0xFF111111.toInt()); background = round(Color.WHITE, 14, 0xFFFFBF27.toInt()); setPadding(dp(14), dp(10), dp(14), dp(10)); setOnClickListener { openApp() } }
        try {
            wm.addView(t, params(WindowManager.LayoutParams.WRAP_CONTENT, WindowManager.LayoutParams.WRAP_CONTENT, Gravity.TOP or (if (left) Gravity.LEFT else Gravity.RIGHT), true).apply { x = dp(74); y = pos.y + dp(8) })
            tip = t; main.postDelayed(hideTip, 8_000L)
        } catch (e: Exception) {}
    }

    override fun onDestroy() {
        if (live === this) live = null
        main.removeCallbacksAndMessages(null)
        listOf(ball, tip, bin).forEach { v -> v?.let { drop(it) } }; ball = null; tip = null; bin = null
        super.onDestroy()
    }

    companion object {
        private const val CHANNEL = "og_bubble"
        private const val NOTE_ID = 4712
        @Volatile private var live: BubbleService? = null
        fun state(c: Context): JSONObject = try { JSONObject(c.getSharedPreferences("ordergy", Context.MODE_PRIVATE).getString("bubble", "{}") ?: "{}") } catch (e: Exception) { JSONObject() }
        /** Called while the app is still on the screen, the only moment Android allows this start. */
        fun show(c: Context) {
            if (!state(c).optBoolean("on") || !Settings.canDrawOverlays(c)) return
            // a plain start: it may be stopped again at once (a dialog that opened for a moment), which startForegroundService punishes with a crash
            try { c.startService(Intent(c, BubbleService::class.java)) } catch (e: Exception) {}
        }
        fun hide(c: Context) { try { c.stopService(Intent(c, BubbleService::class.java)) } catch (e: Exception) {} }
        fun push(text: String, order: String, open: String) { live?.let { s -> s.main.post { s.news(text, order, open) } } }
    }
}
