package com.zednh.clashtracker;

import android.content.Context;
import android.content.SharedPreferences;
import android.os.Bundle;
import androidx.activity.EdgeToEdge;
import com.getcapacitor.BridgeActivity;
import java.io.File;

public class MainActivity extends BridgeActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        registerPlugin(InAppUpdaterPlugin.class);
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);

        // Restore active GitHub OTA bundle if valid for this APK versionCode
        SharedPreferences prefs = getSharedPreferences(InAppUpdaterPlugin.PREFS_NAME, Context.MODE_PRIVATE);
        String otaPath = prefs.getString(InAppUpdaterPlugin.KEY_OTA_PATH, null);
        long savedVc = prefs.getLong(InAppUpdaterPlugin.KEY_APK_VC, -1L);
        long currentVc = InAppUpdaterPlugin.getApkVersionCode(this);

        if (otaPath != null) {
            File indexFile = new File(otaPath, "index.html");
            if (savedVc == currentVc && indexFile.exists()) {
                getBridge().setServerBasePath(otaPath);
            } else {
                prefs.edit().remove(InAppUpdaterPlugin.KEY_OTA_PATH).apply();
            }
        }
    }
}
