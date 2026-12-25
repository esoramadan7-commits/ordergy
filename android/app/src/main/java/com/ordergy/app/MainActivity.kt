package com.ordergy.app

import android.Manifest
import android.annotation.SuppressLint
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.net.Uri
import android.os.Bundle
import android.webkit.*
import android.widget.FrameLayout
import androidx.appcompat.app.AppCompatActivity
import androidx.core.app.ActivityCompat
import androidx.core.content.ContextCompat
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsCompat

class MainActivity : AppCompatActivity() {
    lateinit var web: WebView
    private var chooser: ValueCallback<Array<Uri>>? = null
    private var geoOrigin: String? = null
    private var geoCb: GeolocationPermissions.Callback? = null

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(b: Bundle?) {
        super.onCreate(b)
        web = WebView(this)
        // Android 16 (API 36) enforces edge-to-edge: pad the WebView by the system bars
        // (and the keyboard) so the page is never drawn under the status/navigation bar.
        val root = FrameLayout(this)
        root.setBackgroundColor(0xFFF5B92E.toInt())
        root.addView(web, FrameLayout.LayoutParams(FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT))
        setContentView(root)
        ViewCompat.setOnApplyWindowInsetsListener(root) { _, insets ->
            val bars = insets.getInsets(
                WindowInsetsCompat.Type.systemBars() or WindowInsetsCompat.Type.ime()
            )
            web.setPadding(bars.left, bars.top, bars.right, bars.bottom)
            insets
        }
        web.settings.apply {
            javaScriptEnabled = true
            domStorageEnabled = true
            databaseEnabled = true
            setGeolocationEnabled(true)
            mediaPlaybackRequiresUserGesture = false
            javaScriptCanOpenWindowsAutomatically = true
            setSupportMultipleWindows(false)
            userAgentString = userAgentString + " OrdergyApp/1.0"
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
                    if (host.endsWith("google.com") || host.endsWith("googleusercontent.com")) return false
                    return open(u)
                }
                return open(u)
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
                if (r.resources.contains(PermissionRequest.RESOURCE_VIDEO_CAPTURE) && ContextCompat.checkSelfPermission(this@MainActivity, Manifest.permission.CAMERA) != PackageManager.PERMISSION_GRANTED) {
                    ActivityCompat.requestPermissions(this@MainActivity, arrayOf(Manifest.permission.CAMERA), 13)
                }
                runOnUiThread { r.grant(r.resources) }
            }
            override fun onShowFileChooser(v: WebView, cb: ValueCallback<Array<Uri>>, p: FileChooserParams): Boolean {
                chooser?.onReceiveValue(null); chooser = cb
                return try { startActivityForResult(p.createIntent(), 21); true } catch (e: Exception) { chooser = null; false }
            }
        }

        if (BuildConfig.HAS_FCM) {
            try { com.google.firebase.messaging.FirebaseMessaging.getInstance().token.addOnSuccessListener {
                getSharedPreferences("ordergy", Context.MODE_PRIVATE).edit().putString("fcm", it).apply() } } catch (e: Exception) {}
        }
        if (b == null) web.loadUrl(BuildConfig.APP_URL + (intent?.data?.let { "?" + (it.query ?: "") } ?: ""))
        else web.restoreState(b)
    }

    override fun onNewIntent(i: Intent) { super.onNewIntent(i); i.data?.let { web.loadUrl(BuildConfig.APP_URL + "?" + (it.query ?: "")) } }
    override fun onSaveInstanceState(o: Bundle) { super.onSaveInstanceState(o); web.saveState(o) }

    @Deprecated("Deprecated in Java")
    override fun onActivityResult(rc: Int, res: Int, d: Intent?) {
        if (rc == 21) { chooser?.onReceiveValue(WebChromeClient.FileChooserParams.parseResult(res, d)); chooser = null }
        else super.onActivityResult(rc, res, d)
    }

    override fun onRequestPermissionsResult(rc: Int, p: Array<out String>, g: IntArray) {
        super.onRequestPermissionsResult(rc, p, g)
        if (rc == 12) { geoCb?.invoke(geoOrigin, g.isNotEmpty() && g[0] == PackageManager.PERMISSION_GRANTED, false); geoCb = null }
    }

    @Deprecated("Deprecated in Java")
    override fun onBackPressed() { if (web.canGoBack()) web.goBack() else super.onBackPressed() }
}
