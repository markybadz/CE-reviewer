package io.github.markybadz.cereviewer;

import android.content.Context;
import android.os.Bundle;
import android.print.PrintAttributes;
import android.print.PrintManager;
import android.webkit.WebView;
import com.getcapacitor.BridgeActivity;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

// Copied over Capacitor's generated MainActivity by the build workflows (android/ is not in git).
// Android's WebView ignores window.print(), so the Print tab calls this plugin instead: it opens
// the system print dialog for the page, where "Save as PDF" is one of the printers.
public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(WebPrintPlugin.class);
        super.onCreate(savedInstanceState);
    }

    @CapacitorPlugin(name = "WebPrint")
    public static class WebPrintPlugin extends Plugin {
        @PluginMethod
        public void print(PluginCall call) {
            String name = call.getString("name", "Inhinyero");
            getActivity().runOnUiThread(() -> {
                try {
                    WebView webView = getBridge().getWebView();
                    PrintManager pm = (PrintManager) getActivity().getSystemService(Context.PRINT_SERVICE);
                    pm.print(name, webView.createPrintDocumentAdapter(name), new PrintAttributes.Builder().build());
                    call.resolve();
                } catch (Exception e) {
                    call.reject("Printing is not available: " + e.getMessage());
                }
            });
        }
    }
}
