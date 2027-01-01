package io.github.l0rdnemesypt.cinzas;

import android.app.Activity;
import android.content.Intent;
import android.content.SharedPreferences;
import android.graphics.Bitmap;
import android.graphics.Color;
import android.graphics.Insets;
import android.net.ConnectivityManager;
import android.net.Network;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.DisplayCutout;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.CookieManager;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;

import androidx.webkit.WebViewCompat;
import androidx.webkit.WebViewFeature;

import java.io.IOException;
import java.util.Collections;

/**
 * Abre o Cinzas do Exílio tal como está publicado no GitHub, em ecrã inteiro.
 * O jogo atualiza-se a si próprio (sw.js): uma versão nova no GitHub chega aqui sem instalar outra APK.
 * A APK leva também uma cópia do jogo, usada só enquanto ainda não houve nenhuma abertura com internet.
 */
public class Jogo extends Activity {
  static final String CASA = "l0rdnemesypt.github.io", PASTA = "/CinzasDoExilio/", INICIO = "https://" + CASA + PASTA;
  /* é isto que o jogo já usa para saber que está instalado (botão Voltar, textos das Definições) */
  static final String APP = "try{Object.defineProperty(navigator,'standalone',{get:()=>true,configurable:true})}catch(e){}";

  private FrameLayout raiz;
  private WebView web;
  private SharedPreferences pref;
  private volatile boolean copia;
  private boolean injeta, falhou;

  @Override protected void onCreate(Bundle b) {
    super.onCreate(b);
    pref = getSharedPreferences("app", MODE_PRIVATE);
    raiz = new FrameLayout(this);
    raiz.setBackgroundColor(Color.rgb(13, 9, 11));
    setContentView(raiz);
    if (Build.VERSION.SDK_INT >= 28) {
      WindowManager.LayoutParams p = getWindow().getAttributes();
      p.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
      getWindow().setAttributes(p);
    }
    if (Build.VERSION.SDK_INT >= 30) getWindow().setDecorFitsSystemWindows(false);
    /* o jogo fica fora do recorte da câmara e sobe com o teclado */
    raiz.setOnApplyWindowInsetsListener((v, w) -> {
      int e = 0, t = 0, d = 0, f = 0;
      if (Build.VERSION.SDK_INT >= 30) {
        Insets i = w.getInsets(WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
        e = i.left; t = i.top; d = i.right; f = i.bottom;
      } else if (Build.VERSION.SDK_INT >= 28 && w.getDisplayCutout() != null) {
        DisplayCutout c = w.getDisplayCutout();
        e = c.getSafeInsetLeft(); t = c.getSafeInsetTop(); d = c.getSafeInsetRight(); f = c.getSafeInsetBottom();
      }
      v.setPadding(e, t, d, f);
      return Build.VERSION.SDK_INT >= 30 ? WindowInsets.CONSUMED : w.consumeSystemWindowInsets();
    });
    cria();
    abre();
  }

  private void cria() {
    web = new WebView(this);
    web.setBackgroundColor(Color.rgb(13, 9, 11));
    web.setOverScrollMode(View.OVER_SCROLL_NEVER);
    web.setVerticalScrollBarEnabled(false);
    web.setHorizontalScrollBarEnabled(false);
    web.setLongClickable(true);
    WebSettings s = web.getSettings();
    s.setJavaScriptEnabled(true);
    s.setDomStorageEnabled(true);
    s.setMediaPlaybackRequiresUserGesture(false);
    s.setTextZoom(100);
    s.setSupportZoom(false);
    s.setAllowFileAccess(false);
    s.setAllowContentAccess(false);
    CookieManager.getInstance().setAcceptThirdPartyCookies(web, false);
    WebView.setWebContentsDebuggingEnabled(BuildConfig.DEBUG);
    injeta = WebViewFeature.isFeatureSupported(WebViewFeature.DOCUMENT_START_SCRIPT);
    if (injeta) WebViewCompat.addDocumentStartJavaScript(web, APP, Collections.singleton("https://" + CASA));
    web.setWebViewClient(new Cliente());
    raiz.addView(web, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
    web.requestFocus();
  }

  private boolean temRede() {
    ConnectivityManager c = getSystemService(ConnectivityManager.class);
    Network n = c == null ? null : c.getActiveNetwork();
    return n != null;
  }

  private void abre() {
    falhou = false;
    /* depois da primeira vez com internet, quem guarda o jogo é o próprio jogo: a cópia da APK podia ser mais antiga do que o save */
    copia = !pref.getBoolean("rede", false) && !temRede();
    web.loadUrl(INICIO);
  }

  private void semRede() {
    String h = "<meta name=viewport content='width=device-width'><style>body{margin:0;height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;background:#0d090b;color:#e8dcc4;font:18px sans-serif;text-align:center}a{color:#1a1008;background:#e8b84a;padding:14px 26px;text-decoration:none;font-weight:700}</style>"
        + "<div>Não deu para abrir o jogo.<br>Verifica a internet.</div><a href='" + INICIO + "'>Tentar outra vez</a>";
    web.loadDataWithBaseURL("https://" + CASA + "/", h, "text/html", "utf-8", INICIO);
  }

  private class Cliente extends WebViewClient {
    @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
      Uri u = r.getUrl();
      if (CASA.equals(u.getHost()) && u.getPath() != null && u.getPath().startsWith(PASTA)) return false;
      if ("https".equals(u.getScheme()) || "http".equals(u.getScheme()))
        try { startActivity(new Intent(Intent.ACTION_VIEW, u).addCategory(Intent.CATEGORY_BROWSABLE)); } catch (RuntimeException e) { /* sem navegador */ }
      return true;
    }

    @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
      Uri u = r.getUrl();
      if (!copia || !CASA.equals(u.getHost()) || u.getPath() == null || !u.getPath().startsWith(PASTA)) return null;
      String f = u.getPath().substring(PASTA.length());
      if (f.isEmpty()) f = "index.html";
      try { return new WebResourceResponse(tipo(f), f.endsWith(".html") || f.endsWith(".js") ? "utf-8" : null, getAssets().open("jogo/" + f)); }
      catch (IOException e) { return null; }
    }

    @Override public void onPageStarted(WebView v, String u, Bitmap i) {
      falhou = false;
      if (!injeta && u.startsWith(INICIO)) v.evaluateJavascript(APP, null);
    }

    @Override public void onPageFinished(WebView v, String u) {
      if (!copia && !falhou && u.startsWith(INICIO) && temRede()) pref.edit().putBoolean("rede", true).apply();
    }

    @Override public void onReceivedError(WebView v, WebResourceRequest r, WebResourceError e) {
      if (r.isForMainFrame()) erro();
    }

    @Override public void onReceivedHttpError(WebView v, WebResourceRequest r, WebResourceResponse e) {
      if (r.isForMainFrame() && e.getStatusCode() >= 400) erro();
    }

    private void erro() {
      if (falhou) return;
      falhou = true;
      if (!copia && !pref.getBoolean("rede", false)) { copia = true; web.post(() -> web.loadUrl(INICIO)); }
      else web.post(Jogo.this::semRede);
    }

    /* o Android fechou o motor da página por falta de memória: abre outra vez, com o último save */
    @Override public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) {
      if (v != web) return true;
      raiz.removeView(web);
      web.destroy();
      cria();
      abre();
      return true;
    }
  }

  static String tipo(String f) {
    String x = f.substring(f.lastIndexOf('.') + 1);
    switch (x) {
      case "html": return "text/html";
      case "js": return "text/javascript";
      case "webmanifest": return "application/manifest+json";
      case "png": return "image/png";
      case "webp": return "image/webp";
      case "woff": return "font/woff";
      case "txt": return "text/plain";
      default: return "application/octet-stream";
    }
  }

  /* o jogo trata do Voltar: fecha o menu aberto, pergunta se queres sair da dungeon e só depois sai */
  @SuppressWarnings("deprecation")
  @Override public void onBackPressed() {
    if (web.canGoBack()) web.goBack(); else moveTaskToBack(true);
  }

  @SuppressWarnings("deprecation")
  private void ecraInteiro() {
    if (Build.VERSION.SDK_INT >= 30) {
      WindowInsetsController c = getWindow().getInsetsController();
      if (c == null) return;
      c.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
      c.hide(WindowInsets.Type.systemBars());
    } else getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
        | View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
  }

  @Override public void onWindowFocusChanged(boolean f) { super.onWindowFocusChanged(f); if (f) ecraInteiro(); }
  @Override protected void onPause() { super.onPause(); web.onPause(); }
  @Override protected void onResume() { super.onResume(); web.onResume(); ecraInteiro(); }
  @Override protected void onDestroy() { raiz.removeAllViews(); web.destroy(); super.onDestroy(); }
}
