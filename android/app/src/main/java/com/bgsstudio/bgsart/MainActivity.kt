package com.bgsstudio.bgsart

import android.annotation.SuppressLint
import android.app.DownloadManager
import android.content.Context
import android.content.Intent
import android.net.ConnectivityManager
import android.net.Network
import android.net.Uri
import android.os.Bundle
import android.os.Environment
import android.os.Handler
import android.os.Looper
import android.webkit.DownloadListener
import android.webkit.JavascriptInterface
import android.webkit.URLUtil
import android.webkit.WebResourceRequest
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.Toast
import androidx.activity.OnBackPressedCallback
import androidx.appcompat.app.AppCompatActivity
import com.bgs.updater.AppUpdateManager
import com.bgs.updater.UpdateConfig
import org.json.JSONArray
import org.json.JSONObject

class MainActivity : AppCompatActivity() {

    private lateinit var webView: WebView
    private val appUrl = "https://ayankhatri655-wq.github.io/BGS-studio/"
    private val prefs by lazy { getSharedPreferences("bgs_art_downloads", Context.MODE_PRIVATE) }
    private val dm by lazy { getSystemService(Context.DOWNLOAD_SERVICE) as DownloadManager }
    private val cm by lazy { getSystemService(Context.CONNECTIVITY_SERVICE) as ConnectivityManager }
    private val handler = Handler(Looper.getMainLooper())
    private val lastBytesMap = mutableMapOf<Long, Pair<Long, Long>>() // downloadId -> (bytes, timeMs)
    private var polling = false

    private val networkCallback = object : ConnectivityManager.NetworkCallback() {
        override fun onAvailable(network: Network) {
            runOnUiThread {
                webView.evaluateJavascript("if (window.syncAllReleases) window.syncAllReleases(false);", null)
            }
        }
    }

    private val pollRunnable = object : Runnable {
        override fun run() {
            val hasActive = pushDownloadsToWeb()
            if (hasActive) {
                handler.postDelayed(this, 600)
            } else {
                polling = false
            }
        }
    }

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        webView = WebView(this)
        setContentView(webView)

        webView.settings.apply {
            javaScriptEnabled = true
            domStorageEnabled = true
            databaseEnabled = true
            loadsImagesAutomatically = true
            cacheMode = WebSettings.LOAD_DEFAULT
        }

        webView.addJavascriptInterface(BgsAndroidBridge(), "BgsAndroid")

        webView.webViewClient = object : WebViewClient() {
            override fun shouldOverrideUrlLoading(
                view: WebView?,
                request: WebResourceRequest?
            ): Boolean {
                val url = request?.url?.toString() ?: return false
                if (url.startsWith(appUrl)) {
                    return false
                }
                if (url.endsWith(".apk", ignoreCase = true)) {
                    startApkDownload(null, url, null, null, "application/vnd.android.package-archive")
                    return true
                }
                startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(url)))
                return true
            }

            override fun onPageFinished(view: WebView?, url: String?) {
                super.onPageFinished(view, url)
                pushDownloadsToWeb()
            }
        }

        webView.setDownloadListener(DownloadListener { url, userAgent, contentDisposition, mimeType, _ ->
            startApkDownload(null, url, userAgent, contentDisposition, mimeType)
        })

        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() {
                if (webView.canGoBack()) {
                    webView.goBack()
                } else {
                    isEnabled = false
                    onBackPressedDispatcher.onBackPressed()
                }
            }
        })

        webView.loadUrl(appUrl)
        try {
            cm.registerDefaultNetworkCallback(networkCallback)
        } catch (_: Exception) {}

        AppUpdateManager.checkOnFreshLaunch(
            this,
            this,
            UpdateConfig(
                owner = "ayankhatri655-wq",
                repo = "BGS-studio",
                appName = "BGS Art"
            )
        )
    }

    override fun onResume() {
        super.onResume()
        webView.evaluateJavascript("if (window.syncAllReleases) window.syncAllReleases(false);", null)
        pushDownloadsToWeb()
    }

    override fun onDestroy() {
        super.onDestroy()
        handler.removeCallbacks(pollRunnable)
        try {
            cm.unregisterNetworkCallback(networkCallback)
        } catch (_: Exception) {}
    }

    private fun startPolling() {
        if (!polling) {
            polling = true
            handler.post(pollRunnable)
        }
    }

    private fun startApkDownload(
        appId: String?,
        url: String,
        userAgent: String?,
        contentDisposition: String?,
        mimeType: String?
    ): Long {
        return try {
            val fileName = URLUtil.guessFileName(url, contentDisposition, mimeType)
            val dmRequest = DownloadManager.Request(Uri.parse(url)).apply {
                setMimeType(mimeType ?: "application/vnd.android.package-archive")
                if (!userAgent.isNullOrBlank()) {
                    addRequestHeader("User-Agent", userAgent)
                }
                setTitle(fileName)
                setDescription("Downloading via BGS Art")
                setNotificationVisibility(DownloadManager.Request.VISIBILITY_VISIBLE_NOTIFY_COMPLETED)
                setDestinationInExternalPublicDir(Environment.DIRECTORY_DOWNLOADS, fileName)
            }
            val id = dm.enqueue(dmRequest)
            val resolvedAppId = appId ?: inferAppId(fileName, url)
            saveDownloadMeta(id, resolvedAppId, fileName, url)
            lastBytesMap[id] = 0L to System.currentTimeMillis()
            startPolling()
            Toast.makeText(this, "Downloading $fileName...", Toast.LENGTH_SHORT).show()
            id
        } catch (_: Exception) {
            startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(url)))
            -1L
        }
    }

    private fun inferAppId(fileName: String, url: String): String {
        val text = "$fileName $url".lowercase()
        return when {
            "bulky" in text -> "bulky"
            "delay" in text -> "digital-delay"
            "object" in text -> "object-remover"
            "video" in text -> "bgs-video"
            "reader" in text -> "bgs-reader"
            "status" in text -> "bgs-status-saver"
            "bgs-art" in text || "bgs_art" in text || "studio" in text -> "bgs-art"
            "cadence" in text || "cedence" in text || "regain" in text -> "cadence"
            else -> "unknown"
        }
    }

    private fun saveDownloadMeta(id: Long, appId: String, fileName: String, url: String) {
        val map = JSONObject(prefs.getString("meta", "{}") ?: "{}")
        map.put(
            id.toString(),
            JSONObject().apply {
                put("appId", appId)
                put("fileName", fileName)
                put("url", url)
                put("startedAt", System.currentTimeMillis())
            }
        )
        prefs.edit().putString("meta", map.toString()).apply()
    }

    private fun pushDownloadsToWeb(): Boolean {
        val metaMap = JSONObject(prefs.getString("meta", "{}") ?: "{}")
        val ids = mutableListOf<Long>()
        val keys = metaMap.keys()
        while (keys.hasNext()) {
            keys.next().toLongOrNull()?.let { ids.add(it) }
        }
        if (ids.isEmpty()) {
            runOnUiThread {
                webView.evaluateJavascript("window.onAndroidDownloadsUpdate && window.onAndroidDownloadsUpdate([])", null)
            }
            return false
        }

        val query = DownloadManager.Query().setFilterById(*ids.toLongArray())
        val cursor = dm.query(query)
        val arr = JSONArray()
        var hasActive = false
        val now = System.currentTimeMillis()
        val foundIds = mutableSetOf<Long>()

        cursor?.use { c ->
            val idIdx = c.getColumnIndex(DownloadManager.COLUMN_ID)
            val statusIdx = c.getColumnIndex(DownloadManager.COLUMN_STATUS)
            val bytesIdx = c.getColumnIndex(DownloadManager.COLUMN_BYTES_DOWNLOADED_SO_FAR)
            val totalIdx = c.getColumnIndex(DownloadManager.COLUMN_TOTAL_SIZE_BYTES)

            while (c.moveToNext()) {
                val id = c.getLong(idIdx)
                foundIds.add(id)
                val statusCode = c.getInt(statusIdx)
                val bytes = c.getLong(bytesIdx).coerceAtLeast(0L)
                val total = c.getLong(totalIdx).coerceAtLeast(0L)
                val meta = metaMap.optJSONObject(id.toString()) ?: JSONObject()

                val prev = lastBytesMap[id]
                var speedBps = 0L
                if (statusCode == DownloadManager.STATUS_RUNNING && prev != null) {
                    val dtMs = (now - prev.second).coerceAtLeast(1L)
                    val dBytes = (bytes - prev.first).coerceAtLeast(0L)
                    speedBps = (dBytes * 1000L) / dtMs
                }
                lastBytesMap[id] = bytes to now

                val state = when (statusCode) {
                    DownloadManager.STATUS_RUNNING -> {
                        hasActive = true
                        "downloading"
                    }
                    DownloadManager.STATUS_PENDING -> {
                        hasActive = true
                        "downloading"
                    }
                    DownloadManager.STATUS_PAUSED -> {
                        hasActive = true
                        "paused"
                    }
                    DownloadManager.STATUS_SUCCESSFUL -> "completed"
                    else -> "failed"
                }

                arr.put(
                    JSONObject().apply {
                        put("downloadId", id)
                        put("appId", meta.optString("appId", "unknown"))
                        put("fileName", meta.optString("fileName", "app.apk"))
                        put("url", meta.optString("url", ""))
                        put("startedAt", meta.optLong("startedAt", now))
                        put("state", state)
                        put("bytes", bytes)
                        put("total", total)
                        put("speedBps", speedBps)
                    }
                )
            }
        }

        // Remove stale IDs no longer in DownloadManager
        var changed = false
        for (id in ids) {
            if (!foundIds.contains(id)) {
                metaMap.remove(id.toString())
                changed = true
            }
        }
        if (changed) {
            prefs.edit().putString("meta", metaMap.toString()).apply()
        }

        val jsonStr = arr.toString()
        runOnUiThread {
            webView.evaluateJavascript(
                "window.onAndroidDownloadsUpdate && window.onAndroidDownloadsUpdate($jsonStr)",
                null
            )
        }
        return hasActive
    }

    inner class BgsAndroidBridge {
        @JavascriptInterface
        fun startDownload(appId: String, url: String, fileName: String) {
            runOnUiThread {
                startApkDownload(
                    appId,
                    url,
                    null,
                    "attachment; filename=\"$fileName\"",
                    "application/vnd.android.package-archive"
                )
            }
        }

        @JavascriptInterface
        fun refreshDownloads() {
            runOnUiThread {
                val active = pushDownloadsToWeb()
                if (active) startPolling()
            }
        }

        @JavascriptInterface
        fun cancelDownload(downloadId: Long) {
            runOnUiThread {
                dm.remove(downloadId)
                val metaMap = JSONObject(prefs.getString("meta", "{}") ?: "{}")
                metaMap.remove(downloadId.toString())
                prefs.edit().putString("meta", metaMap.toString()).apply()
                lastBytesMap.remove(downloadId)
                pushDownloadsToWeb()
            }
        }

        @JavascriptInterface
        fun deletePermanently(downloadId: Long) {
            cancelDownload(downloadId)
        }

        @JavascriptInterface
        fun clearCompleted() {
            runOnUiThread {
                val metaMap = JSONObject(prefs.getString("meta", "{}") ?: "{}")
                val keys = metaMap.keys()
                val toRemove = mutableListOf<String>()
                while (keys.hasNext()) {
                    toRemove.add(keys.next())
                }
                for (k in toRemove) {
                    val id = k.toLongOrNull() ?: continue
                    val q = DownloadManager.Query().setFilterById(id)
                    dm.query(q)?.use { c ->
                        if (c.moveToFirst()) {
                            val st = c.getInt(c.getColumnIndex(DownloadManager.COLUMN_STATUS))
                            if (st == DownloadManager.STATUS_SUCCESSFUL || st == DownloadManager.STATUS_FAILED) {
                                metaMap.remove(k)
                            }
                        } else {
                            metaMap.remove(k)
                        }
                        Unit
                    }
                }
                prefs.edit().putString("meta", metaMap.toString()).apply()
                pushDownloadsToWeb()
            }
        }

        @JavascriptInterface
        fun openUpdateSettings() {
            runOnUiThread {
                AppUpdateManager.openSettings(
                    this@MainActivity,
                    UpdateConfig(
                        owner = "ayankhatri655-wq",
                        repo = "BGS-studio",
                        appName = "BGS Art"
                    )
                )
            }
        }

        @JavascriptInterface
        fun getInstalledApps(): String {
            val pkgs = mapOf(
                "bgs-art" to listOf("com.bgsstudio.bgsart"),
                "bgs-status-saver" to listOf("com.bgs.statussaver"),
                "digital-delay" to listOf("com.digitaldelay.max"),
                "object-remover" to listOf("com.ayan.objectremover"),
                "bgs-video" to listOf("com.viddrop.app"),
                "bgs-reader" to listOf("com.bgs.reader.debug", "com.bgs.reader"),
                "cadence" to listOf("com.cadence.focus")
            )
            val result = JSONObject()
            for ((appId, candidates) in pkgs) {
                for (pkg in candidates) {
                    try {
                        val info = packageManager.getPackageInfo(pkg, 0)
                        result.put(appId, info.versionName ?: "1.0.0")
                        break
                    } catch (_: Exception) {}
                }
            }
            return result.toString()
        }

        @JavascriptInterface
        fun installDownload(downloadId: Long) {
            runOnUiThread {
                try {
                    val uri = dm.getUriForDownloadedFile(downloadId)
                    if (uri == null) {
                        Toast.makeText(this@MainActivity, "File not found in Downloads", Toast.LENGTH_SHORT).show()
                        return@runOnUiThread
                    }
                    val intent = Intent(Intent.ACTION_VIEW).apply {
                        setDataAndType(uri, "application/vnd.android.package-archive")
                        addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
                        addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                    }
                    startActivity(intent)
                } catch (_: Exception) {
                    Toast.makeText(this@MainActivity, "Open your Downloads folder to install", Toast.LENGTH_SHORT).show()
                }
            }
        }
    }
}
