package uz.kasper.bibitopic;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.os.Build;

public class ReminderReceiver extends BroadcastReceiver {
    static final String[] TEXTS = {
        "5 минут турецкого? 🌸 Слова уже ждут повторения",
        "Bugün Türkçe çalıştın mı? 😊 Пара карточек — и цель ближе",
        "Не теряй серию 🔥 Короткое занятие на сегодня",
        "Слова любят повторение ✨ Загляни на 3 минуты"
    };

    @Override
    public void onReceive(Context c, Intent intent) {
        NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm == null) return;
        Notification.Builder b;
        if (Build.VERSION.SDK_INT >= 26) {
            nm.createNotificationChannel(new NotificationChannel("daily", "Напоминание", NotificationManager.IMPORTANCE_DEFAULT));
            b = new Notification.Builder(c, "daily");
        } else {
            b = new Notification.Builder(c);
        }
        Intent open = new Intent(c, MainActivity.class).setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        PendingIntent pi = PendingIntent.getActivity(c, 0, open, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        String text = TEXTS[(int) (System.currentTimeMillis() / 86400000L) % TEXTS.length];
        b.setSmallIcon(android.R.drawable.ic_popup_reminder)
         .setContentTitle("BibiTopic")
         .setContentText(text)
         .setContentIntent(pi)
         .setAutoCancel(true);
        nm.notify(1, b.build());
    }
}
