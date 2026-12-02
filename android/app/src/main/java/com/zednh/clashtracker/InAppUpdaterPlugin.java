package com.zednh.clashtracker;

import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageInfo;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.BufferedInputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.zip.ZipEntry;
import java.util.zip.ZipInputStream;

@CapacitorPlugin(name = "InAppUpdater")
public class InAppUpdaterPlugin extends Plugin {

    public static final String PREFS_NAME = "clashtracker_ota";
    public static final String KEY_OTA_PATH = "ota_path";
    public static final String KEY_APK_VC = "apk_version_code";

    private final ExecutorService executor = Executors.newSingleThreadExecutor();

    @PluginMethod
    public void downloadAndApply(PluginCall call) {
        String zipUrl = call.getString("zipUrl");
        Integer buildNumber = call.getInt("buildNumber", 1);

        if (zipUrl == null || zipUrl.isEmpty()) {
            call.reject("Missing zipUrl");
            return;
        }

        executor.execute(() -> {
            Context ctx = getContext();
            File tempZip = new File(ctx.getCacheDir(), "ota_update.zip");
            File bundlesRoot = new File(ctx.getFilesDir(), "ota_bundles");
            File targetDir = new File(bundlesRoot, "build_" + buildNumber);

            try {
                // 1. Download zip following redirects
                downloadFile(zipUrl, tempZip);

                // 2. Clean target folder and unzip
                deleteRecursive(targetDir);
                if (!targetDir.mkdirs() && !targetDir.exists()) {
                    throw new Exception("Failed to create target directory");
                }
                unzipSafe(tempZip, targetDir);
                tempZip.delete();

                File indexFile = new File(targetDir, "index.html");
                if (!indexFile.exists()) {
                    throw new Exception("Invalid update bundle: index.html missing");
                }

                // 3. Persist active OTA path tied to current APK versionCode
                long currentVc = getApkVersionCode(ctx);
                SharedPreferences prefs = ctx.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
                prefs.edit()
                    .putString(KEY_OTA_PATH, targetDir.getAbsolutePath())
                    .putLong(KEY_APK_VC, currentVc)
                    .apply();

                // 4. Switch Capacitor WebView server base path immediately!
                getActivity().runOnUiThread(() -> {
                    getBridge().setServerBasePath(targetDir.getAbsolutePath());
                    JSObject ret = new JSObject();
                    ret.put("applied", true);
                    call.resolve(ret);
                });
            } catch (Exception e) {
                call.reject("Update error: " + e.getMessage(), e);
            }
        });
    }

    @PluginMethod
    public void resetToBundled(PluginCall call) {
        Context ctx = getContext();
        SharedPreferences prefs = ctx.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
        prefs.edit().remove(KEY_OTA_PATH).apply();

        getActivity().runOnUiThread(() -> {
            call.resolve();
            Intent intent = getActivity().getIntent();
            getActivity().finish();
            getActivity().startActivity(intent);
        });
    }

    public static long getApkVersionCode(Context ctx) {
        try {
            PackageInfo pInfo = ctx.getPackageManager().getPackageInfo(ctx.getPackageName(), 0);
            return pInfo.getLongVersionCode();
        } catch (Exception e) {
            return 1L;
        }
    }

    private void downloadFile(String urlStr, File out) throws Exception {
        String currentUrl = urlStr;
        for (int redirects = 0; redirects < 5; redirects++) {
            HttpURLConnection conn = (HttpURLConnection) new URL(currentUrl).openConnection();
            conn.setInstanceFollowRedirects(true);
            conn.setConnectTimeout(15000);
            conn.setReadTimeout(30000);
            int status = conn.getResponseCode();
            if (status == HttpURLConnection.HTTP_MOVED_TEMP ||
                status == HttpURLConnection.HTTP_MOVED_PERM ||
                status == HttpURLConnection.HTTP_SEE_OTHER ||
                status == 307 || status == 308) {
                currentUrl = conn.getHeaderField("Location");
                conn.disconnect();
                continue;
            }
            if (status != HttpURLConnection.HTTP_OK) {
                throw new Exception("HTTP " + status);
            }
            try (InputStream in = new BufferedInputStream(conn.getInputStream());
                 FileOutputStream fos = new FileOutputStream(out)) {
                byte[] buf = new byte[16384];
                int n;
                while ((n = in.read(buf)) != -1) {
                    fos.write(buf, 0, n);
                }
            } finally {
                conn.disconnect();
            }
            return;
        }
        throw new Exception("Too many redirects");
    }

    private void unzipSafe(File zipFile, File destDir) throws Exception {
        String canonicalDest = destDir.getCanonicalPath();
        try (ZipInputStream zis = new ZipInputStream(new BufferedInputStream(new FileInputStream(zipFile)))) {
            ZipEntry entry;
            byte[] buffer = new byte[16384];
            while ((entry = zis.getNextEntry()) != null) {
                File outFile = new File(destDir, entry.getName());
                if (!outFile.getCanonicalPath().startsWith(canonicalDest + File.separator)) {
                    throw new SecurityException("Blocked zip slip entry: " + entry.getName());
                }
                if (entry.isDirectory()) {
                    outFile.mkdirs();
                } else {
                    File parent = outFile.getParentFile();
                    if (parent != null && !parent.exists()) {
                        parent.mkdirs();
                    }
                    try (FileOutputStream fos = new FileOutputStream(outFile)) {
                        int len;
                        while ((len = zis.read(buffer)) > 0) {
                            fos.write(buffer, 0, len);
                        }
                    }
                }
                zis.closeEntry();
            }
        }
    }

    private void deleteRecursive(File f) {
        if (f == null || !f.exists()) return;
        if (f.isDirectory()) {
            File[] children = f.listFiles();
            if (children != null) {
                for (File c : children) deleteRecursive(c);
            }
        }
        f.delete();
    }
}
