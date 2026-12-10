package uz.kasper.bibitopic;

import android.app.Activity;
import android.content.pm.PackageManager;
import android.os.Build;
import android.os.Bundle;
import android.graphics.Color;
import android.view.View;
import android.view.Window;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

public class MainActivity extends Activity {
    private WebView web;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        web = new WebView(this);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);          // localStorage — здесь хранится прогресс
        s.setDatabaseEnabled(true);
        s.setAllowFileAccess(true);
        s.setTextZoom(100);
        web.setWebViewClient(new WebViewClient());
        web.setWebChromeClient(new WebChromeClient());
        web.addJavascriptInterface(new Bridge(), "Android");
        setContentView(web);
        if (savedInstanceState != null) web.restoreState(savedInstanceState);
        else web.loadUrl("file:///android_asset/www/index.html");
        Reminder.schedule(this); // напоминание по сохранённым настройкам
    }

    @Override
    protected void onSaveInstanceState(Bundle out) { super.onSaveInstanceState(out); web.saveState(out); }

    @Override
    public void onBackPressed() {
        // Сначала пробуем «назад» внутри приложения, иначе выходим
        web.evaluateJavascript("(window.appBack&&window.appBack())?'1':'0'", r -> {
            if (r == null || !r.contains("1")) MainActivity.super.onBackPressed();
        });
    }

    private void askNotifications() {
        if (Build.VERSION.SDK_INT >= 33 && checkSelfPermission("android.permission.POST_NOTIFICATIONS") != PackageManager.PERMISSION_GRANTED)
            requestPermissions(new String[]{"android.permission.POST_NOTIFICATIONS"}, 1);
    }

    class Bridge {
        @JavascriptInterface
        public void setReminder(boolean on, int hour, int minute) {
            Reminder.save(MainActivity.this, on, hour, minute);
            Reminder.schedule(MainActivity.this);
            if (on) runOnUiThread(MainActivity.this::askNotifications);
        }
        @JavascriptInterface
        public void setBars(String top, String bottom, boolean dark) {
            // Красим строку состояния и нижнюю панель в цвета приложения, чтобы не было «рамок»
            runOnUiThread(() -> {
                try {
                    Window w = getWindow();
                    w.setStatusBarColor(Color.parseColor(top));
                    w.addFlags(android.view.WindowManager.LayoutParams.FLAG_DRAWS_SYSTEM_BAR_BACKGROUNDS);
                    w.setNavigationBarColor(Color.parseColor(bottom));
                    web.setBackgroundColor(Color.parseColor(top));
                    int f = 0;
                    if (!dark) {
                        f |= View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR;
                        if (Build.VERSION.SDK_INT >= 26) f |= View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR;
                    }
                    w.getDecorView().setSystemUiVisibility(f);
                    if (Build.VERSION.SDK_INT >= 30 && w.getInsetsController() != null) {
                        int m = android.view.WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS | android.view.WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS;
                        w.getInsetsController().setSystemBarsAppearance(dark ? 0 : m, m);
                    }
                } catch (Exception ignored) {}
            });
        }
        @JavascriptInterface
        public String getReminder() {
            return Reminder.load(MainActivity.this);
        }
    }
}
