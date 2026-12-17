package com.namora.storage;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.ClipData;
import android.content.ContentResolver;
import android.content.ContentValues;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.provider.MediaStore;
import android.util.Base64;
import android.webkit.JavascriptInterface;
import androidx.core.content.FileProvider;
import com.getcapacitor.BridgeActivity;
import java.io.File;
import java.io.FileOutputStream;
import java.io.OutputStream;

public class MainActivity extends BridgeActivity {

    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        if (getBridge() != null && getBridge().getWebView() != null) {
            getBridge().getWebView().addJavascriptInterface(new NativeStorageInterface(this), "AndroidNative");
        }
    }

    public static class NativeStorageInterface {
        private final Context context;

        public NativeStorageInterface(Context context) {
            this.context = context;
        }

        private boolean isPackageInstalled(String packageName, PackageManager pm) {
            try {
                pm.getPackageInfo(packageName, 0);
                return true;
            } catch (PackageManager.NameNotFoundException e) {
                return false;
            }
        }

        @JavascriptInterface
        public boolean shareToWhatsApp(String base64Data, String filename, String mimeType, String messageText) {
            try {
                Intent intent = new Intent(Intent.ACTION_SEND);
                Uri contentUri = null;

                if (base64Data != null && !base64Data.isEmpty()) {
                    String cleanBase64 = base64Data;
                    if (cleanBase64.contains(",")) {
                        cleanBase64 = cleanBase64.substring(cleanBase64.indexOf(",") + 1);
                    }
                    byte[] bytes = Base64.decode(cleanBase64, Base64.DEFAULT);

                    File cacheDir = new File(context.getCacheDir(), "shared");
                    if (!cacheDir.exists()) {
                        cacheDir.mkdirs();
                    }
                    String fname = (filename != null && !filename.isEmpty()) ? filename : ("share_" + System.currentTimeMillis() + ".jpg");
                    File imageFile = new File(cacheDir, fname);
                    try (FileOutputStream fos = new FileOutputStream(imageFile)) {
                        fos.write(bytes);
                        fos.flush();
                    }

                    contentUri = FileProvider.getUriForFile(context, context.getPackageName() + ".fileprovider", imageFile);
                    intent.setType(mimeType != null && !mimeType.isEmpty() ? mimeType : "image/jpeg");
                    intent.putExtra(Intent.EXTRA_STREAM, contentUri);
                    intent.setClipData(ClipData.newRawUri("photo", contentUri));
                    intent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                } else {
                    intent.setType("text/plain");
                }

                if (messageText != null && !messageText.isEmpty()) {
                    intent.putExtra(Intent.EXTRA_TEXT, messageText);
                }

                PackageManager pm = context.getPackageManager();
                boolean wa = isPackageInstalled("com.whatsapp", pm);
                boolean wab = isPackageInstalled("com.whatsapp.w4b", pm);

                if (wa && !wab) {
                    intent.setPackage("com.whatsapp");
                } else if (wab && !wa) {
                    intent.setPackage("com.whatsapp.w4b");
                }

                if (context instanceof Activity) {
                    final Intent finalIntent = intent;
                    ((Activity) context).runOnUiThread(() -> {
                        try {
                            if (finalIntent.getPackage() != null) {
                                context.startActivity(finalIntent);
                            } else {
                                Intent chooser = Intent.createChooser(finalIntent, "Bagikan ke WhatsApp");
                                chooser.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                                context.startActivity(chooser);
                            }
                        } catch (ActivityNotFoundException e) {
                            finalIntent.setPackage(null);
                            Intent chooser = Intent.createChooser(finalIntent, "Bagikan ke WhatsApp");
                            chooser.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                            context.startActivity(chooser);
                        }
                    });
                    return true;
                } else {
                    intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                    intent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                    context.startActivity(intent);
                    return true;
                }
            } catch (Exception e) {
                e.printStackTrace();
                return false;
            }
        }

        @JavascriptInterface
        public boolean saveFile(String base64Data, String filename, String mimeType) {
            try {
                if (base64Data == null || base64Data.isEmpty()) {
                    return false;
                }
                byte[] bytes = Base64.decode(base64Data, Base64.DEFAULT);

                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                    ContentResolver resolver = context.getContentResolver();
                    ContentValues contentValues = new ContentValues();
                    contentValues.put(MediaStore.MediaColumns.DISPLAY_NAME, filename);
                    contentValues.put(MediaStore.MediaColumns.MIME_TYPE, mimeType != null ? mimeType : "application/octet-stream");

                    Uri collection;
                    if (mimeType != null && mimeType.startsWith("image/")) {
                        contentValues.put(MediaStore.MediaColumns.RELATIVE_PATH, Environment.DIRECTORY_PICTURES + "/NamoraStorage");
                        collection = MediaStore.Images.Media.getContentUri(MediaStore.VOLUME_EXTERNAL_PRIMARY);
                    } else {
                        contentValues.put(MediaStore.MediaColumns.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS + "/NamoraStorage");
                        collection = MediaStore.Downloads.getContentUri(MediaStore.VOLUME_EXTERNAL_PRIMARY);
                    }

                    Uri fileUri = resolver.insert(collection, contentValues);
                    if (fileUri != null) {
                        try (OutputStream os = resolver.openOutputStream(fileUri)) {
                            if (os != null) {
                                os.write(bytes);
                                os.flush();
                                return true;
                            }
                        }
                    }
                    return false;
                } else {
                    File dir;
                    if (mimeType != null && mimeType.startsWith("image/")) {
                        dir = new File(Environment.getExternalStoragePublicDirectory(Environment.DIRECTORY_PICTURES), "NamoraStorage");
                    } else {
                        dir = new File(Environment.getExternalStoragePublicDirectory(Environment.DIRECTORY_DOWNLOADS), "NamoraStorage");
                    }
                    if (!dir.exists()) {
                        dir.mkdirs();
                    }
                    File file = new File(dir, filename);
                    try (FileOutputStream fos = new FileOutputStream(file)) {
                        fos.write(bytes);
                        fos.flush();
                    }
                    return true;
                }
            } catch (Exception e) {
                e.printStackTrace();
                return false;
            }
        }
    }
}
