package com.ordergy.app

import android.Manifest
import android.annotation.SuppressLint
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.net.Uri
import android.os.Bundle
import android.webkit.*
import androidx.appcompat.app.AppCompatActivity
import androidx.core.app.ActivityCompat
import androidx.core.content.ContextCompat
import androidx.core.content.FileProvider
import androidx.core.splashscreen.SplashScreen.Companion.installSplashScreen
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsCompat
import androidx.activity.OnBackPressedCallback
import android.provider.MediaStore
import android.view.View
import android.view.Gravity
import android.widget.Button
import android.widget.FrameLayout
import android.widget.LinearLayout
import android.widget.TextView
import java.io.File

class MainActivity : AppCompatActivity() {
    lateinit var web: WebView
    private var chooser: ValueCallback<Array<Uri>>? = null
    private var shot: Uri? = null
    private var camAsk: PermissionRequest? = null
    private var geoOrigin: String? = null
    private var geoCb: GeolocationPermissions.Callback? = null

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(b: Bundle?) {
        installSplashScreen()
        super.onCreate(b)
        // a phone whose web engine is missing, switched off or updating right now: say so instead of closing
        try { web = WebView(this) } catch (e: Exception) { noEngine(); return }
        val root = FrameLayout(this).apply { setBackgroundColor(0xFF111111.toInt()); addView(web) }
        setContentView(root)
        // Android 15+ draws under the system bars: keep the page clear of the bars, the notch and the keyboard
        ViewCompat.setOnApplyWindowInsetsListener(root) { v: View, i ->
            val s = i.getInsets(WindowInsetsCompat.Type.systemBars() or WindowInsetsCompat.Type.displayCutout() or WindowInsetsCompat.Type.ime())
            v.setPadding(s.left, s.top, s.right, s.bottom); WindowInsetsCompat.CONSUMED
        }
        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() { if (web.canGoBack()) web.goBack() else moveTaskToBack(true) }
        })
        keepOpen(intent)
        web.settings.apply {
            javaScriptEnabled = true
            domStorageEnabled = true
            databaseEnabled = true
            setGeolocationEnabled(true)
            mediaPlaybackRequiresUserGesture = false
            allowFileAccess = false
            allowContentAccess = true
            mixedContentMode = WebSettings.MIXED_CONTENT_NEVER_ALLOW
            javaScriptCanOpenWindowsAutomatically = true
            setSupportMultipleWindows(false)
            userAgentString = userAgentString + " OrdergyApp/" + BuildConfig.VERSION_NAME
        }
        CookieManager.getInstance().setAcceptCookie(true)
        CookieManager.getInstance().setAcceptThirdPartyCookies(web, true)
        web.addJavascriptInterface(Bridge(this), "OrdergyPush")
        web.addJavascriptInterface(NativeBridge(this), "OrdergyNative")

        web.webViewClient = object : WebViewClient() {
            override fun shouldOverrideUrlLoading(v: WebView, r: WebResourceRequest): Boolean {
                val u = r.url; val s = u.scheme ?: ""
                val host = u.host ?: ""
                if (s == "http" || s == "https") {
                    // of our own host only the app itself: the website and the maps open in the browser
                    if (s == "https" && ours(host) && (host != home.host || (u.path ?: "").startsWith(home.path ?: "/"))) return false
                    return open(u)
                }
                return open(u)
            }
            override fun onReceivedError(v: WebView, r: WebResourceRequest, e: WebResourceError) {
                if (r.isForMainFrame) v.loadDataWithBaseURL(null, offlinePage(), "text/html", "utf-8", null)
            }
            private fun open(u: Uri): Boolean {
                return try { startActivity(Intent(Intent.ACTION_VIEW, u)); true } catch (e: Exception) { true }
            }
        }
        web.webChromeClient = object : WebChromeClient() {
            override fun onGeolocationPermissionsShowPrompt(origin: String, cb: GeolocationPermissions.Callback) {
                if (ContextCompat.checkSelfPermission(this@MainActivity, Manifest.permission.ACCESS_FINE_LOCATION) == PackageManager.PERMISSION_GRANTED) cb.invoke(origin, true, false)
                else {
                    geoOrigin = origin; geoCb = cb
                    getSharedPreferences("ordergy", Context.MODE_PRIVATE).edit().putBoolean("askedLoc", true).apply()
                    ActivityCompat.requestPermissions(this@MainActivity, arrayOf(Manifest.permission.ACCESS_FINE_LOCATION, Manifest.permission.ACCESS_COARSE_LOCATION), 12)
                }
            }
            override fun onPermissionRequest(r: PermissionRequest) {
                runOnUiThread {
                    val need = wanted(r)
                    if (!ours(r.origin.host ?: "") || need.isEmpty()) r.deny()
                    else if (need.values.all { has(it) }) r.grant(need.keys.toTypedArray())
                    else { camAsk = r; ActivityCompat.requestPermissions(this@MainActivity, need.values.toTypedArray(), 13) }
                }
            }
            override fun onShowFileChooser(v: WebView, cb: ValueCallback<Array<Uri>>, p: FileChooserParams): Boolean {
                chooser?.onReceiveValue(null); chooser = cb; shot = null
                val image = p.acceptTypes.isEmpty() || p.acceptTypes.any { it.isEmpty() || it.startsWith("image") || it.startsWith(".") }
                val cam = if (image) cameraIntent() else null
                return try {
                    startActivityForResult(if (p.isCaptureEnabled && cam != null) cam else Intent.createChooser(p.createIntent(), getString(R.string.pick)).apply { if (cam != null) putExtra(Intent.EXTRA_INITIAL_INTENTS, arrayOf(cam)) }, 21); true
                } catch (e: Exception) { chooser = null; false }
            }
        }

        if (BuildConfig.HAS_FCM) {
            try { com.google.firebase.messaging.FirebaseMessaging.getInstance().token.addOnSuccessListener {
                getSharedPreferences("ordergy", Context.MODE_PRIVATE).edit().putString("fcm", it).apply() } } catch (e: Exception) {}
        }
        if (b == null) open()
        else web.restoreState(b)
    }

    /** Android System WebView cannot start: one line, and a button that opens it in the store or tries again. */
    private fun noEngine() {
        val d = resources.displayMetrics.density; val pad = (24 * d).toInt()
        val t = TextView(this).apply { text = getString(R.string.eng_t); setTextColor(0xFFFFFFFF.toInt()); textSize = 18f; gravity = Gravity.CENTER; setPadding(0, 0, 0, pad) }
        val b = Button(this).apply { text = getString(R.string.eng_b); setTextColor(0xFF111111.toInt()); setBackgroundColor(0xFFF5B92E.toInt())
            setOnClickListener { try { startActivity(Intent(Intent.ACTION_VIEW, Uri.parse("market://details?id=com.google.android.webview"))) } catch (e: Exception) { recreate() } } }
        setContentView(LinearLayout(this).apply { orientation = LinearLayout.VERTICAL; gravity = Gravity.CENTER; setBackgroundColor(0xFF111111.toInt()); setPadding(pad, pad, pad, pad); addView(t); addView(b) })
    }

    private fun open() = web.loadUrl(BuildConfig.APP_URL)
    /** What the page asked for -> the phone permission it needs: camera, and microphone for calls. Nothing else is ever granted. */
    private fun wanted(r: PermissionRequest) = r.resources.mapNotNull { when (it) {
        PermissionRequest.RESOURCE_VIDEO_CAPTURE -> it to Manifest.permission.CAMERA
        PermissionRequest.RESOURCE_AUDIO_CAPTURE -> it to Manifest.permission.RECORD_AUDIO
        else -> null } }.toMap()
    private fun has(p: String) = ContextCompat.checkSelfPermission(this, p) == PackageManager.PERMISSION_GRANTED
    /** Our own page (it holds the app without Google's bar) and Google's pages, where the app lives, stay inside; "evilgoogle.com" does not count. */
    private val home = Uri.parse(BuildConfig.APP_URL)
    private fun ours(h: String) = h == home.host || listOf("google.com", "googleusercontent.com").any { h == it || h.endsWith(".$it") }

    private fun keepOpen(i: Intent?) {
        val id = i?.getStringExtra("ogOrder") ?: ""; val open = i?.getStringExtra("ogOpen") ?: ""
        if (id.isNotEmpty() || open.isNotEmpty()) getSharedPreferences("ordergy", Context.MODE_PRIVATE).edit().putString("ogOrder", id).putString("ogOpen", open).apply()
    }

    /** A photo from the camera straight into the page. Needs the camera permission because the app declares it. */
    private fun cameraIntent(): Intent? {
        if (!has(Manifest.permission.CAMERA)) { ActivityCompat.requestPermissions(this, arrayOf(Manifest.permission.CAMERA), 13); return null }
        return try {
            val dir = File(cacheDir, "shots").apply { mkdirs(); listFiles()?.forEach { if (System.currentTimeMillis() - it.lastModified() > 3_600_000L) it.delete() } }
            val u = FileProvider.getUriForFile(this, "$packageName.files", File(dir, "p" + System.currentTimeMillis() + ".jpg")); shot = u
            Intent(MediaStore.ACTION_IMAGE_CAPTURE).putExtra(MediaStore.EXTRA_OUTPUT, u).addFlags(Intent.FLAG_GRANT_WRITE_URI_PERMISSION or Intent.FLAG_GRANT_READ_URI_PERMISSION)
        } catch (e: Exception) { null }
    }

    private fun offlinePage() = "<meta name=viewport content='width=device-width'><body dir=auto style='margin:0;height:100vh;display:grid;place-content:center;text-align:center;font-family:sans-serif;background:#111;color:#fff'><h2>" +
        getString(R.string.off_t) + "</h2><p style='color:#bbb'>" + getString(R.string.off_s) + "</p><a href='" + BuildConfig.APP_URL + "' style='margin:12px auto;padding:14px 30px;border-radius:14px;background:#F5B92E;color:#111;font-weight:700;text-decoration:none'>" + getString(R.string.off_b) + "</a>"

    override fun onNewIntent(i: Intent) { super.onNewIntent(i); setIntent(i); keepOpen(i) }
    /** Leaving the app: the circle appears when there is work. Back in the app: it goes away. */
    override fun onPause() { if (!isFinishing && !isChangingConfigurations && !childOpen) BubbleService.show(this); super.onPause() }
    override fun onResume() { super.onResume(); childOpen = false; BubbleService.hide(this) }
    private var childOpen = false
    @Deprecated("Deprecated in Java")
    override fun startActivityForResult(i: Intent, rc: Int, o: Bundle?) { childOpen = rc == 21; @Suppress("DEPRECATION") super.startActivityForResult(i, rc, o) }
    override fun onDestroy() { if (this::web.isInitialized) web.destroy(); super.onDestroy() }
    override fun onSaveInstanceState(o: Bundle) { super.onSaveInstanceState(o); if (this::web.isInitialized) web.saveState(o) }

    @Deprecated("Deprecated in Java")
    override fun onActivityResult(rc: Int, res: Int, d: Intent?) {
        if (rc == 21) { 
            val picked = WebChromeClient.FileChooserParams.parseResult(res, d); val s = shot
            chooser?.onReceiveValue(if (!picked.isNullOrEmpty()) picked else if (res == RESULT_OK && s != null) arrayOf(s) else null); chooser = null; shot = null
        }
        else super.onActivityResult(rc, res, d)
    }

    override fun onRequestPermissionsResult(rc: Int, p: Array<out String>, g: IntArray) {
        super.onRequestPermissionsResult(rc, p, g)
        if (rc == 12) { geoCb?.invoke(geoOrigin, g.isNotEmpty() && g[0] == PackageManager.PERMISSION_GRANTED, false); geoCb = null }
        if (rc == 13) { camAsk?.let { r -> val ok = wanted(r).filterValues { has(it) }.keys.toTypedArray(); if (ok.isNotEmpty()) r.grant(ok) else r.deny() }; camAsk = null }
    }
}
