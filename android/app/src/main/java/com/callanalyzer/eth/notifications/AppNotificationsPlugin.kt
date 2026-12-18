package com.callanalyzer.eth.notifications

import android.Manifest
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.net.Uri
import android.os.Build
import android.provider.Settings
import androidx.core.app.NotificationManagerCompat
import androidx.core.content.ContextCompat
import com.callanalyzer.eth.calllog.NotificationHelper
import com.callanalyzer.eth.calllog.OemSettingsHelper
import com.getcapacitor.JSArray
import com.getcapacitor.JSObject
import com.getcapacitor.PermissionState
import com.getcapacitor.Plugin
import com.getcapacitor.PluginCall
import com.getcapacitor.PluginMethod
import com.getcapacitor.annotation.CapacitorPlugin
import com.getcapacitor.annotation.Permission
import com.getcapacitor.annotation.PermissionCallback
import org.json.JSONObject
import java.lang.ref.WeakReference
import java.util.concurrent.Executors

@CapacitorPlugin(
    name = "AppNotifications",
    permissions = [
        Permission(strings = [Manifest.permission.POST_NOTIFICATIONS], alias = "notifications")
    ]
)
class AppNotificationsPlugin : Plugin() {
    private var lastExactAlarmAllowed: Boolean? = null

    override fun load() {
        super.load()
        activeInstance = WeakReference(this)
        NotificationHelper.ensureChannels(context)
        lastExactAlarmAllowed = AppNotificationDisplay.canScheduleExactAlarms(context)
    }

    override fun handleOnResume() {
        super.handleOnResume()
        isResumed = true
        val nowExact = AppNotificationDisplay.canScheduleExactAlarms(context)
        val wasExact = lastExactAlarmAllowed
        lastExactAlarmAllowed = nowExact
        val appContext = context.applicationContext
        if (wasExact == false && nowExact) {
            executor.execute {
                AppNotificationDisplay.rescheduleScheduleAlarms(appContext)
            }
        }
    }

    override fun handleOnPause() {
        isResumed = false
        super.handleOnPause()
    }

    override fun handleOnDestroy() {
        isResumed = false
        if (activeInstance?.get() === this) {
            activeInstance = null
        }
        super.handleOnDestroy()
    }

    @PluginMethod
    fun getPermissionStatus(call: PluginCall) {
        call.resolve(JSObject().put("state", resolvePermissionState()))
    }

    @PluginMethod
    fun requestPermission(call: PluginCall) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            if (NotificationHelper.canPostNotifications(context)) {
                call.resolve(JSObject().put("state", "granted"))
                return
            }
            requestPermissionForAlias("notifications", call, "onNotificationsPermissionResult")
        } else {
            val state = if (NotificationManagerCompat.from(context).areNotificationsEnabled()) {
                "granted"
            } else {
                "denied"
            }
            call.resolve(JSObject().put("state", state))
        }
    }

    @PermissionCallback
    private fun onNotificationsPermissionResult(call: PluginCall) {
        call.resolve(JSObject().put("state", resolvePermissionState()))
    }

    @PluginMethod
    fun showNotification(call: PluginCall) {
        val id = call.getInt("id") ?: ((System.currentTimeMillis() % 100_000L).toInt() + 100)
        val idKey = call.getString("idKey")?.takeIf { it.isNotBlank() } ?: id.toString()
        val title = call.getString("title")?.trim().orEmpty()
        val body = call.getString("body")?.trim().orEmpty()
        if (title.isEmpty()) {
            call.reject("Missing notification title.")
            return
        }

        val category = call.getString("category")?.ifBlank { "other" } ?: "other"
        val shown = AppNotificationDisplay.showNotification(
            context = context,
            id = id,
            idKey = idKey,
            title = title,
            body = body,
            category = category,
            number = call.getString("number")?.takeIf { it.isNotBlank() },
            contactKey = call.getString("contactKey")?.takeIf { it.isNotBlank() },
            eventId = call.getString("eventId")?.takeIf { it.isNotBlank() },
            muteKey = call.getString("muteKey")?.takeIf { it.isNotBlank() },
            wishText = call.getString("wishText")?.takeIf { it.isNotBlank() },
            occasionType = call.getString("occasionType")?.takeIf { it.isNotBlank() },
            occasionKey = call.getString("occasionKey")?.takeIf { it.isNotBlank() }
        )

        if (shown) {
            if (category == "summary") {
                val store = AppNotificationStore(context)
                store.markDelivered(idKey)
                if (idKey.startsWith("morning-summary-")) {
                    store.markMorningSummarySentDate(idKey.removePrefix("morning-summary-"))
                }
            }
            call.resolve()
        } else {
            call.reject("Notifications permission not granted.")
        }
    }

    @PluginMethod
    fun scheduleNotification(call: PluginCall) {
        val id = call.getInt("id") ?: ((System.currentTimeMillis() % 100_000L).toInt() + 100)
        val idKey = call.getString("idKey")?.takeIf { it.isNotBlank() } ?: id.toString()
        val title = call.getString("title")?.trim().orEmpty()
        val body = call.getString("body")?.trim().orEmpty()
        val triggerAtMs = call.notificationTriggerAtMs()

        if (title.isEmpty() || triggerAtMs <= 0L) {
            call.reject("Missing notification title or triggerAtMs.")
            return
        }

        val record = ScheduledNotificationRecord(
            id = id,
            idKey = idKey,
            title = title,
            body = body,
            triggerAtMs = triggerAtMs,
            category = call.getString("category")?.ifBlank { "schedule" } ?: "schedule",
            number = call.getString("number")?.takeIf { it.isNotBlank() },
            contactKey = call.getString("contactKey")?.takeIf { it.isNotBlank() },
            eventId = call.getString("eventId")?.takeIf { it.isNotBlank() },
            muteKey = call.getString("muteKey")?.takeIf { it.isNotBlank() },
            wishText = call.getString("wishText")?.takeIf { it.isNotBlank() },
            occasionType = call.getString("occasionType")?.takeIf { it.isNotBlank() },
            occasionKey = call.getString("occasionKey")?.takeIf { it.isNotBlank() }
        )

        val mode = AppNotificationDisplay.scheduleAlarm(context, record)
        call.resolve(
            JSObject()
                .put("scheduled", mode != "unavailable")
                .put("mode", mode)
        )
    }

    @PluginMethod
    fun cancelNotification(call: PluginCall) {
        val id = call.getInt("id")
        val keepDisplayed = call.getBoolean("keepDisplayed") ?: false
        if (id != null && id >= 0) {
            AppNotificationDisplay.cancel(context, id, keepDisplayed)
        }
        call.resolve()
    }

    @PluginMethod
    fun getPendingActions(call: PluginCall) {
        val pending = AppNotificationStore(context).drainPendingActions()
        val out = JSArray()
        for (i in 0 until pending.length()) {
            val item = pending.optJSONObject(i) ?: continue
            out.put(JSObject.fromJSONObject(item))
        }
        call.resolve(JSObject().put("actions", out))
    }

    @PluginMethod
    fun getDeliveredKeys(call: PluginCall) {
        val delivered = synchronized(AppNotificationDisplay.deliveryLock) {
            AppNotificationDisplay.deliverDueNotifications(context)
            val store = AppNotificationStore(context)
            store.deliveredKeys()
        }
        val out = JSArray()
        delivered.forEach { out.put(it) }
        call.resolve(JSObject().put("keys", out))
    }

    @PluginMethod
    fun updateBackgroundAlerts(call: PluginCall) {
        try {
            BackgroundAlerts.update(context.applicationContext, call.data.optJSONObject("plan"))
            call.resolve()
        } catch (e: Exception) {
            call.reject("Could not update background reminders", e)
        }
    }

    @PluginMethod
    fun updateMorningSummarySettings(call: PluginCall) {
        val enabled = call.getBoolean("enabled") ?: true
        val hour = (call.getInt("hour") ?: 8).coerceIn(5, 12)
        val sim1RatePerMin = (call.getDouble("sim1RatePerMin") ?: 0.72).coerceIn(0.0, 1000.0)
        val sim2RatePerMin = (call.getDouble("sim2RatePerMin") ?: 0.60).coerceIn(0.0, 1000.0)
        val billingMode = if (call.getString("billingMode") == "per-minute") "per-minute" else "per-second"
        val lang = if (call.getString("lang") == "amharic") "amharic" else "english"

        val store = AppNotificationStore(context)
        store.saveMorningSummaryConfig(
            MorningSummaryConfig(
                enabled = enabled,
                hour = hour,
                sim1RatePerMin = sim1RatePerMin,
                sim2RatePerMin = sim2RatePerMin,
                billingMode = billingMode,
                lang = lang
            )
        )
        val mode = if (enabled) {
            AppNotificationDisplay.scheduleNextMorningSummary(context)
        } else {
            AppNotificationDisplay.cancelMorningSummary(context)
            "disabled"
        }
        call.resolve(
            JSObject()
                .put("saved", true)
                .put("mode", mode)
        )
    }

    @PluginMethod
    fun getAlarmReliabilityStatus(call: PluginCall) {
        val exactGranted = AppNotificationDisplay.canScheduleExactAlarms(context)
        val brandInfo = OemSettingsHelper.getDeviceBrandInfo(context)
        val batteryIgnored = OemSettingsHelper.isIgnoringBatteryOptimizations(context)
        call.resolve(
            JSObject().apply {
                put("notifications", resolvePermissionState())
                put("exactAlarm", if (exactGranted) "granted" else "denied")
                put("batteryOptimizationIgnored", batteryIgnored)
                put("oemFamily", brandInfo.optString("oemFamily", "Android"))
                put("isAggressiveOem", brandInfo.optBoolean("isAggressiveOem", false))
            }
        )
    }

    @PluginMethod
    fun openExactAlarmSettings(call: PluginCall) {
        var opened = false
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            val intent = Intent(Settings.ACTION_REQUEST_SCHEDULE_EXACT_ALARM).apply {
                data = Uri.parse("package:${context.packageName}")
                addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
            }
            try {
                context.startActivity(intent)
                opened = true
            } catch (_: Exception) {
                opened = OemSettingsHelper.openAppDetailsSettings(context)
            }
        }
        call.resolve(JSObject().put("opened", opened))
    }

    @PluginMethod
    fun openBatteryOptimizationSettings(call: PluginCall) {
        val opened = OemSettingsHelper.openBatteryOptimizationSettings(context)
        call.resolve(JSObject().put("opened", opened))
    }

    @PluginMethod
    fun rescheduleScheduledAlarms(call: PluginCall) {
        val appContext = context.applicationContext
        executor.execute {
            val count = AppNotificationDisplay.rescheduleScheduleAlarms(appContext)
            call.resolve(JSObject().put("rescheduled", count))
        }
    }

    private fun resolvePermissionState(): String {
        val enabledInOs = NotificationManagerCompat.from(context).areNotificationsEnabled()
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            val runtimeGranted = ContextCompat.checkSelfPermission(
                context,
                Manifest.permission.POST_NOTIFICATIONS
            ) == PackageManager.PERMISSION_GRANTED
            if (runtimeGranted) {
                return if (enabledInOs) "granted" else "denied"
            }
            return when (getPermissionState("notifications")) {
                PermissionState.GRANTED -> if (enabledInOs) "granted" else "denied"
                PermissionState.DENIED -> "denied"
                else -> "prompt"
            }
        }
        return if (enabledInOs) "granted" else "denied"
    }

    companion object {
        private val executor = Executors.newSingleThreadExecutor()

        @Volatile
        private var activeInstance: WeakReference<AppNotificationsPlugin>? = null

        @Volatile
        private var isResumed: Boolean = false

        fun dispatchAction(context: Context, eventJson: JSONObject) {
            val plugin = activeInstance?.get()
            if (plugin != null && isResumed) {
                try {
                    val jsObj = JSObject.fromJSONObject(eventJson)
                    plugin.notifyListeners("notificationAction", jsObj)
                    return
                } catch (_: Exception) {
                    // Fall back to pending queue below
                }
            }
            AppNotificationStore(context.applicationContext).enqueuePendingAction(eventJson)
        }
    }
}

// JSON integer timestamps arrive as Long, which Capacitor's getDouble skips.
internal fun PluginCall.notificationTriggerAtMs(): Long =
    getLong("triggerAtMs") ?: getDouble("triggerAtMs")?.toLong() ?: 0L
