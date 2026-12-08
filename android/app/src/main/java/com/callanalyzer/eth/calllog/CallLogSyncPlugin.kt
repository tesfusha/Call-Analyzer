package com.callanalyzer.eth.calllog

import android.Manifest
import android.app.AlarmManager
import android.content.Context
import android.content.Intent
import android.database.ContentObserver
import android.net.Uri
import android.os.Build
import android.os.Handler
import android.os.Looper
import android.provider.CallLog
import android.provider.Settings
import androidx.core.content.ContextCompat
import android.content.pm.PackageManager
import com.getcapacitor.JSArray
import com.getcapacitor.JSObject
import com.getcapacitor.PermissionState
import com.getcapacitor.Plugin
import com.getcapacitor.PluginCall
import com.getcapacitor.PluginMethod
import com.getcapacitor.annotation.CapacitorPlugin
import com.getcapacitor.annotation.Permission
import com.getcapacitor.annotation.PermissionCallback
import java.lang.ref.WeakReference
import java.util.concurrent.ExecutorService
import java.util.concurrent.Executors

@CapacitorPlugin(
    name = "CallLogSync",
    permissions = [
        Permission(strings = [Manifest.permission.READ_CALL_LOG], alias = "callLog"),
        Permission(strings = [Manifest.permission.READ_PHONE_STATE], alias = "phoneState"),
        Permission(strings = [Manifest.permission.POST_NOTIFICATIONS], alias = "notifications")
    ]
)
class CallLogSyncPlugin : Plugin() {
    private var callLogObserver: ContentObserver? = null
    private val syncExecutor: ExecutorService = Executors.newSingleThreadExecutor()

    override fun load() {
        super.load()
        activeInstance = WeakReference(this)
        NotificationHelper.ensureChannels(context)
        CallLogSyncWorker.ensurePeriodicWork(context)
    }

    override fun handleOnDestroy() {
        unregisterObserver()
        syncExecutor.shutdown()
        if (activeInstance?.get() === this) {
            activeInstance = null
        }
        super.handleOnDestroy()
    }

    @PluginMethod
    fun getPermissionStatus(call: PluginCall) {
        call.resolve(buildPermissionStatusJson())
    }

    @PluginMethod
    override fun requestPermissions(call: PluginCall) {
        val aliases = mutableListOf("callLog", "phoneState")
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            aliases.add("notifications")
        }
        requestPermissionForAliases(aliases.toTypedArray(), call, "onAllPermissionsResult")
    }

    @PermissionCallback
    private fun onAllPermissionsResult(call: PluginCall) {
        if (CallLogReader.hasReadCallLogPermission(context)) {
            CallLogSyncWorker.ensurePeriodicWork(context)
            CallLogSyncEngine.evaluateNewCalls(context)
        }
        call.resolve(buildPermissionStatusJson())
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
    fun openAutostartSettings(call: PluginCall) {
        val opened = OemSettingsHelper.openAutostartSettings(context)
        call.resolve(JSObject().put("opened", opened))
    }

    @PluginMethod
    fun getDeviceBrandInfo(call: PluginCall) {
        val info = OemSettingsHelper.getDeviceBrandInfo(context)
        call.resolve(JSObject.fromJSONObject(info))
    }

    @PluginMethod
    fun getActiveSims(call: PluginCall) {
        val sims = CallLogReader.getActiveSims(context)
        val arr = JSArray()
        for (sim in sims) {
            arr.put(sim.toJson())
        }
        call.resolve(JSObject().put("sims", arr))
    }

    @PluginMethod
    fun getInstalledMessagingApps(call: PluginCall) {
        val pm = context.packageManager
        val whatsapp = isAnyPackageInstalled(pm, listOf("com.whatsapp", "com.whatsapp.w4b"))
        val telegram = isAnyPackageInstalled(
            pm,
            listOf(
                "org.telegram.messenger",
                "org.telegram.messenger.web",
                "org.thunderdog.challegram"
            )
        )
        val instagram = isAnyPackageInstalled(pm, listOf("com.instagram.android"))
        call.resolve(
            JSObject().apply {
                put("whatsapp", whatsapp)
                put("telegram", telegram)
                put("instagram", instagram)
            }
        )
    }

    private fun isAnyPackageInstalled(pm: PackageManager, packageNames: List<String>): Boolean {
        for (pkg in packageNames) {
            try {
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
                    pm.getPackageInfo(pkg, PackageManager.PackageInfoFlags.of(0))
                } else {
                    @Suppress("DEPRECATION")
                    pm.getPackageInfo(pkg, 0)
                }
                return true
            } catch (_: PackageManager.NameNotFoundException) {
                // Try next package variant
            } catch (_: Exception) {
                // Ignore query errors
            }
        }
        return false
    }

    @PluginMethod
    fun syncCallLog(call: PluginCall) {
        if (!CallLogReader.hasReadCallLogPermission(context)) {
            call.reject("READ_CALL_LOG permission not granted.")
            return
        }

        val appContext = context.applicationContext
        val fullResync = call.getBoolean("fullResync") ?: false
        val includeHiddenNumbers = call.getBoolean("includeHiddenNumbers") ?: false
        val explicitSim1Enabled = call.getBoolean("sim1Enabled")
        val explicitSim2Enabled = call.getBoolean("sim2Enabled")
        val explicitSinceId = getLongArg(call, "sinceId")
        val beforeId = getLongArg(call, "beforeId")?.takeIf { it > 0L }
        val requestedLimit = call.getInt("limit")

        syncExecutor.execute {
            try {
                val store = CallLogSyncStore(appContext)
                if (explicitSim1Enabled != null || explicitSim2Enabled != null) {
                    store.updateSimSyncPrefs(
                        sim1Enabled = explicitSim1Enabled ?: store.isSim1Enabled(),
                        sim2Enabled = explicitSim2Enabled ?: store.isSim2Enabled()
                    )
                }

                // Run missed-call background evaluation on the first page (when beforeId is null)
                if (beforeId == null) {
                    CallLogSyncEngine.evaluateNewCalls(appContext)
                }

                val lastWebId = when {
                    fullResync -> 0L
                    explicitSinceId != null && explicitSinceId >= 0L -> explicitSinceId
                    else -> store.getLastWebSyncedId()
                }

                val pageLimit = when {
                    requestedLimit == null -> DEFAULT_SYNC_PAGE_SIZE
                    requestedLimit <= 0 -> null
                    else -> requestedLimit.coerceIn(100, 2000)
                }

                val page = CallLogReader.queryCallsPage(
                    context = appContext,
                    afterId = lastWebId,
                    limit = pageLimit,
                    beforeId = beforeId,
                    includeHiddenNumbers = includeHiddenNumbers,
                    sim1Enabled = explicitSim1Enabled ?: store.isSim1Enabled(),
                    sim2Enabled = explicitSim2Enabled ?: store.isSim2Enabled()
                )

                val callsArr = JSArray()
                for (entry in page.entries) {
                    callsArr.put(entry.toJson())
                }
                val maxCallId = maxOf(lastWebId, page.maxScannedRawId)
                val minCallId = page.minScannedRawId

                val returnedArr = JSArray()
                if (beforeId == null) {
                    for (returnedId in store.getReturnedCallIds()) {
                        returnedArr.put(returnedId)
                    }
                }

                val res = JSObject().apply {
                    put("calls", callsArr)
                    put("returnedCallIds", returnedArr)
                    put("lastWebSyncedId", lastWebId)
                    put("maxCallId", maxCallId)
                    put("minCallId", minCallId)
                    put("hasMore", page.hasMore)
                }
                call.resolve(res)
            } catch (e: Exception) {
                call.reject("Failed to read Android call log: ${e.message ?: "Unknown error"}")
            }
        }
    }

    @PluginMethod
    fun getDeviceCallLogStats(call: PluginCall) {
        if (!CallLogReader.hasReadCallLogPermission(context)) {
            call.reject("READ_CALL_LOG permission not granted.")
            return
        }
        val appContext = context.applicationContext
        syncExecutor.execute {
            try {
                val stats = CallLogReader.getCallLogStats(appContext)
                val store = CallLogSyncStore(appContext)
                val res = JSObject().apply {
                    put("totalRows", stats.totalRows)
                    put("withNumberCount", stats.withNumberCount)
                    put("hiddenCount", stats.hiddenCount)
                    put("maxCallId", stats.maxCallId)
                    put("lastWebSyncedId", store.getLastWebSyncedId())
                }
                call.resolve(res)
            } catch (e: Exception) {
                call.reject("Failed to inspect Android call log stats: ${e.message ?: "Unknown error"}")
            }
        }
    }

    @PluginMethod
    fun acknowledgeSyncedCalls(call: PluginCall) {
        val maxCallId = getLongArg(call, "maxCallId") ?: 0L
        val reset = call.getBoolean("reset") ?: false
        val store = CallLogSyncStore(context)
        if (reset) {
            store.resetLastWebSyncedId()
        } else if (maxCallId > 0L) {
            store.setLastWebSyncedId(maxCallId)
        }
        call.resolve(JSObject().put("lastWebSyncedId", store.getLastWebSyncedId()))
    }

    @PluginMethod
    fun updateMissedCallSettings(call: PluginCall) {
        val store = CallLogSyncStore(context)
        val enabled = call.getBoolean("enabled") ?: store.isReminderEnabled()
        val delayMinutes = call.getInt("delayMinutes") ?: store.getDelayMinutes()
        val outgoingReminderEnabled = call.getBoolean("outgoingReminderEnabled")
        val outgoingDelayMinutes = call.getInt("outgoingReminderDelayMinutes")
        val quietHoursEnabled = call.getBoolean("quietHoursEnabled") ?: store.isQuietHoursEnabled()
        val quietStartHour = call.getInt("quietStartHour") ?: store.getQuietStartHour()
        val quietEndHour = call.getInt("quietEndHour") ?: store.getQuietEndHour()
        val onlySavedContacts = call.getBoolean("onlySavedContacts") ?: store.isOnlySavedContacts()
        val sim1Enabled = call.getBoolean("sim1Enabled")
        val sim2Enabled = call.getBoolean("sim2Enabled")
        val rawKeys = call.getArray("savedNumberKeys")
        val savedNumberKeys: List<String>? = if (rawKeys != null) {
            val list = ArrayList<String>(rawKeys.length())
            for (i in 0 until rawKeys.length()) {
                val item = rawKeys.optString(i, "").trim()
                if (item.isNotEmpty()) list.add(item)
            }
            list
        } else {
            null
        }

        store.updateSettings(
            reminderEnabled = enabled,
            delayMinutes = delayMinutes,
            quietHoursEnabled = quietHoursEnabled,
            quietStartHour = quietStartHour,
            quietEndHour = quietEndHour,
            onlySavedContacts = onlySavedContacts,
            savedNumberKeys = savedNumberKeys,
            sim1Enabled = sim1Enabled,
            sim2Enabled = sim2Enabled,
            outgoingReminderEnabled = outgoingReminderEnabled,
            outgoingDelayMinutes = outgoingDelayMinutes
        )
        call.resolve(JSObject().put("saved", true))
    }

    @PluginMethod
    fun markMissedCallReturned(call: PluginCall) {
        val number = call.getString("number")?.trim().orEmpty()
        if (number.isNotEmpty()) {
            CallLogSyncEngine.markMissedCallReturnedByNumber(context, number)
        }
        call.resolve(JSObject().put("marked", number.isNotEmpty()))
    }

    @PluginMethod
    fun startListening(call: PluginCall) {
        registerObserver()
        CallLogSyncWorker.ensurePeriodicWork(context)
        call.resolve()
    }

    @PluginMethod
    fun stopListening(call: PluginCall) {
        unregisterObserver()
        call.resolve()
    }

    private fun registerObserver() {
        if (callLogObserver != null || !CallLogReader.hasReadCallLogPermission(context)) return
        val observer = object : ContentObserver(Handler(Looper.getMainLooper())) {
            override fun onChange(selfChange: Boolean) {
                super.onChange(selfChange)
                notifyListeners("callLogChanged", JSObject())
            }
        }
        try {
            context.contentResolver.registerContentObserver(
                CallLog.Calls.CONTENT_URI,
                true,
                observer
            )
            callLogObserver = observer
        } catch (_: Exception) {
            // Ignore registration failures when permission is revoked
        }
    }

    private fun unregisterObserver() {
        val obs = callLogObserver ?: return
        try {
            context.contentResolver.unregisterContentObserver(obs)
        } catch (_: Exception) {
            // Ignore
        } finally {
            callLogObserver = null
        }
    }

    private fun buildPermissionStatusJson(): JSObject {
        val callLogGranted = CallLogReader.hasReadCallLogPermission(context)
        val phoneStateGranted = CallLogReader.hasReadPhoneStatePermission(context)
        val notificationsGranted = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            ContextCompat.checkSelfPermission(
                context,
                Manifest.permission.POST_NOTIFICATIONS
            ) == PackageManager.PERMISSION_GRANTED
        } else {
            NotificationHelper.canPostNotifications(context)
        }
        val exactAlarmGranted = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            val am = context.getSystemService(Context.ALARM_SERVICE) as? AlarmManager
            am?.canScheduleExactAlarms() == true
        } else {
            true
        }
        val batteryIgnored = OemSettingsHelper.isIgnoringBatteryOptimizations(context)

        return JSObject().apply {
            put("callLog", if (callLogGranted) "granted" else permissionStateString("callLog"))
            put("phoneState", if (phoneStateGranted) "granted" else permissionStateString("phoneState"))
            put("notifications", if (notificationsGranted) "granted" else permissionStateString("notifications"))
            put("exactAlarm", if (exactAlarmGranted) "granted" else "denied")
            put("batteryOptimizationIgnored", batteryIgnored)
            put("allCoreGranted", callLogGranted && phoneStateGranted && notificationsGranted)
        }
    }

    private fun permissionStateString(alias: String): String {
        return when (getPermissionState(alias)) {
            PermissionState.GRANTED -> "granted"
            PermissionState.DENIED -> "denied"
            else -> "prompt"
        }
    }

    private fun getLongArg(call: PluginCall, key: String): Long? {
        val raw = call.data.opt(key) ?: return null
        return when (raw) {
            is Number -> raw.toLong()
            is String -> raw.trim().toLongOrNull()
            else -> null
        }
    }

    companion object {
        private const val DEFAULT_SYNC_PAGE_SIZE = 500

        @Volatile
        private var activeInstance: WeakReference<CallLogSyncPlugin>? = null

        fun notifyCallLogChanged() {
            activeInstance?.get()?.let { plugin ->
                plugin.notifyListeners("callLogChanged", JSObject())
            }
        }
    }
}
