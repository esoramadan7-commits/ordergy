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
        // silent signals for the app itself, never a notification
        val stage = m.data["stage"] ?: ""
        if (stage == "tracking_grant") return
        val fixed = when (stage) { "accepted" -> R.string.p_accepted; "pickup_arrived" -> R.string.p_pickup; "door_arrived" -> R.string.p_door; "courier_changed" -> R.string.p_changed; else -> R.string.p_new }
        val title = m.notification?.title ?: m.data["title"] ?: getString(R.string.app_name)
        val body = m.notification?.body ?: m.data["body"] ?: getString(fixed)
        BubbleService.push(body, m.data["orderId"] ?: "", m.data["open"] ?: "")
        // the same event is shown once even if it is delivered twice
        val ev = m.data["eventId"] ?: ""
        val tag = if (ev.isEmpty()) System.currentTimeMillis().toString() else ev
        val nm = getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager
        // money sent or received: the approved cash sound; everything else: the ORDERGY notification sound.
        // A channel's sound can't be changed once it exists, so the orders channel has a new id and the old one is removed.
        val cash = m.data["sound"] == "cash"
        val ch = if (cash) "og_cash" else "og_orders"
        val snd = Uri.parse("android.resource://$packageName/${if (cash) R.raw.og_cash else R.raw.og_notify}")
        if (Build.VERSION.SDK_INT >= 26) nm.deleteNotificationChannel("og")
        if (Build.VERSION.SDK_INT >= 26) nm.createNotificationChannel(NotificationChannel(ch, getString(if (cash) R.string.ch_money else R.string.ch_orders), NotificationManager.IMPORTANCE_HIGH).apply {
            setSound(snd, AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_NOTIFICATION).build())
        })
        val pi = PendingIntent.getActivity(this, tag.hashCode(), Intent(this, MainActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP).putExtra("ogOrder", m.data["orderId"] ?: "").putExtra("ogOpen", m.data["open"] ?: ""), PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT)
        nm.notify(tag, 1, NotificationCompat.Builder(this, ch).setSound(snd).setSmallIcon(R.mipmap.ic_launcher).setContentTitle(title).setContentText(body).setAutoCancel(true).setContentIntent(pi).build())
    }
}
