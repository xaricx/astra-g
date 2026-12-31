package io.github.xaricx.astrag;

import android.app.Activity;
import android.graphics.Color;
import android.os.Bundle;
import android.view.View;
import android.view.ViewGroup;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.ValueCallback;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.util.HashMap;
import java.util.Map;

/** Shows the game full screen from files inside the app. Nothing is ever fetched from the network. */
public class MainActivity extends Activity {
    // An address reserved for files bundled with apps. The game's state is kept under it, so it must never change.
    private static final String HOST = "appassets.androidplatform.net";
    private static final Map<String, String> TYPES = new HashMap<>();

    static {
        TYPES.put("html", "text/html");
        TYPES.put("js", "text/javascript");
        TYPES.put("css", "text/css");
        TYPES.put("svg", "image/svg+xml");
        TYPES.put("png", "image/png");
        TYPES.put("woff2", "font/woff2");
        TYPES.put("webmanifest", "application/manifest+json");
    }

    private WebView web;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        web = new WebView(this);
        web.setBackgroundColor(Color.rgb(2, 2, 5));
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setTextZoom(100); // the game has its own text size setting
        web.setWebViewClient(new Files());
        setContentView(web, new ViewGroup.LayoutParams(-1, -1));
        web.loadUrl("https://" + HOST + "/index.html");
    }

    private final class Files extends WebViewClient {
        @Override
        public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
            String path = r.getUrl().getPath();
            if (HOST.equals(r.getUrl().getHost()) && path != null) {
                if (path.equals("/")) path = "/index.html";
                String type = TYPES.get(path.substring(path.lastIndexOf('.') + 1));
                try {
                    if (type != null) return new WebResourceResponse(type, type.startsWith("text/") ? "utf-8" : null, getAssets().open(path.substring(1)));
                } catch (IOException missing) {
                    // falls through to "not found"
                }
            }
            return new WebResourceResponse("text/plain", "utf-8", 404, "Not found", null, new ByteArrayInputStream(new byte[0]));
        }

        @Override
        public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
            return !HOST.equals(r.getUrl().getHost());
        }

        // Android may stop the web view to free memory. The game keeps its state after every action, so just open it again.
        @Override
        public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) {
            web = null;
            ((ViewGroup) v.getParent()).removeView(v);
            v.destroy();
            recreate();
            return true;
        }
    }

    @Override
    public void onWindowFocusChanged(boolean focus) {
        super.onWindowFocusChanged(focus);
        if (focus) getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
    }

    /** Back closes whatever is open in the game first, and only then leaves it. */
    @Override
    public void onBackPressed() {
        if (web == null) { moveTaskToBack(true); return; }
        web.evaluateJavascript("window.astraGBack ? astraGBack() : false", new ValueCallback<String>() {
            @Override
            public void onReceiveValue(String handled) {
                if (!"true".equals(handled)) moveTaskToBack(true);
            }
        });
    }

    @Override
    protected void onPause() {
        super.onPause();
        if (web != null) web.onPause(); // stops drawing, so the game uses no battery in the background
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (web != null) web.onResume();
    }

    @Override
    protected void onDestroy() {
        if (web != null) web.destroy();
        super.onDestroy();
    }
}
