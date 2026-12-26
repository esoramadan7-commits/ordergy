package com.ordergy.app

import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.content.Context
import android.content.Intent
import android.media.AudioAttributes
import android.net.Uri
import android.os.Build
import androidx.core.app.NotificationCompat
import com.google.firebase.messaging.FirebaseMessagingService
import com.google.firebase.messaging.RemoteMessage

class OgFcmService : FirebaseMessagingService() {
    override fun onNewToken(token: String) {
        getSharedPreferences("ordergy", Context.MODE_PRIVATE).edit().putString("fcm", token).apply()
    }

    override fun onMessageReceived(m: RemoteMessage) {
        val title = m.notification?.title ?: m.data["title"] ?: "أوردرجي"
        val body = m.notification?.body ?: m.data["body"] ?: ""
        val nm = getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager
        // money sent or received: the approved cash sound; everything else keeps the phone's own sound
        val cash = m.data["sound"] == "cash"
        val ch = if (cash) "og_cash" else "og"
        val snd = Uri.parse("android.resource://$packageName/${R.raw.og_cash}")
        if (Build.VERSION.SDK_INT >= 26) nm.createNotificationChannel(NotificationChannel(ch, if (cash) "الفلوس" else "أوردرجي", NotificationManager.IMPORTANCE_HIGH).apply {
            if (cash) setSound(snd, AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_NOTIFICATION).build())
        })
        val pi = PendingIntent.getActivity(this, 0, Intent(this, MainActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP), PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT)
        nm.notify(System.currentTimeMillis().toInt(), NotificationCompat.Builder(this, ch).apply { if (cash) setSound(snd) }.setSmallIcon(R.mipmap.ic_launcher).setContentTitle(title).setContentText(body).setAutoCancel(true).setContentIntent(pi).build())
    }
}
