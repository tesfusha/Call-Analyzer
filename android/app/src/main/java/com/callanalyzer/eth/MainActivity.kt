package com.callanalyzer.eth

import android.content.Intent
import android.content.res.Configuration
import android.os.Bundle
import com.callanalyzer.eth.auth.BiometricAuthPlugin
import com.callanalyzer.eth.auth.FirebaseAuthenticationPlugin
import com.callanalyzer.eth.calllog.CallLogSyncPlugin
import com.callanalyzer.eth.calllog.CallLogSyncWorker
import com.callanalyzer.eth.calllog.NotificationHelper
import com.callanalyzer.eth.contacts.PhoneContactsPlugin
import com.callanalyzer.eth.export.FileExportPlugin
import com.callanalyzer.eth.notifications.AppNotificationsPlugin
import com.callanalyzer.eth.system.NativeThemeBarsPlugin
import com.callanalyzer.eth.widget.HomeWidgetBridgePlugin
import com.getcapacitor.BridgeActivity
import org.json.JSONObject

class MainActivity : BridgeActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        registerPlugin(FirebaseAuthenticationPlugin::class.java)
        registerPlugin(BiometricAuthPlugin::class.java)
        registerPlugin(CallLogSyncPlugin::class.java)
        registerPlugin(PhoneContactsPlugin::class.java)
        registerPlugin(FileExportPlugin::class.java)
        registerPlugin(AppNotificationsPlugin::class.java)
        registerPlugin(NativeThemeBarsPlugin::class.java)
        registerPlugin(HomeWidgetBridgePlugin::class.java)
        super.onCreate(savedInstanceState)
        bridge?.webView?.settings?.apply {
            setSupportZoom(false)
            builtInZoomControls = false
            displayZoomControls = false
        }
        NotificationHelper.ensureChannels(this)
        CallLogSyncWorker.ensurePeriodicWork(this)
        NativeThemeBarsPlugin.applySavedOrSystemDefault(this)
        reapplyThemeBars()
        handleShortcutIntent(intent)
    }

    override fun onResume() {
        super.onResume()
        reapplyThemeBars()
    }

    override fun onWindowFocusChanged(hasFocus: Boolean) {
        super.onWindowFocusChanged(hasFocus)
        if (hasFocus) {
            reapplyThemeBars()
        }
    }

    override fun onConfigurationChanged(newConfig: Configuration) {
        super.onConfigurationChanged(newConfig)
        reapplyThemeBars()
    }

    private fun reapplyThemeBars() {
        NativeThemeBarsPlugin.reapplyIfSet(this)
        val decor = window?.decorView ?: return
        decor.post {
            NativeThemeBarsPlugin.reapplyIfSet(this)
        }
        decor.postDelayed({
            NativeThemeBarsPlugin.reapplyIfSet(this)
        }, 120L)
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        setIntent(intent)
        handleShortcutIntent(intent)
    }

    private fun handleShortcutIntent(intent: Intent?) {
        val data = intent?.data ?: return
        if (data.scheme != "callanalyzer" || data.host != "shortcut") return
        val target = data.lastPathSegment?.trim().orEmpty()
        val actionId = when (target) {
            "reminders" -> "shortcut_reminders"
            "analytics" -> "shortcut_analytics"
            "usage" -> "shortcut_usage"
            "calendar" -> "shortcut_calendar"
            else -> return
        }
        intent.data = null
        val payload = JSONObject().put("actionId", actionId)
        AppNotificationsPlugin.dispatchAction(this, payload)
    }
}
