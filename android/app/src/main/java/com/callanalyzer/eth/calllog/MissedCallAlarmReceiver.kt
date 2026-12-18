package com.callanalyzer.eth.calllog

import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.os.PowerManager
import com.callanalyzer.eth.notifications.BackgroundAlerts
import java.util.concurrent.Executors

class MissedCallAlarmReceiver : BroadcastReceiver() {
    override fun onReceive(context: Context?, intent: Intent?) {
        if (context == null || intent == null) return
        val callId = intent.getLongExtra(NotificationHelper.EXTRA_CALL_ID, -1L)
        if (callId <= 0L) return

        val appContext = context.applicationContext
        val wakeLock = try {
            val pm = appContext.getSystemService(Context.POWER_SERVICE) as? PowerManager
            pm?.newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "callanalyzer:MissedCallAlarm")?.apply {
                setReferenceCounted(false)
                acquire(15_000L)
            }
        } catch (_: Exception) {
            null
        }
        val pendingResult = goAsync()
        executor.execute {
            try {
                handleAlarm(appContext, callId)
            } finally {
                try {
                    if (wakeLock?.isHeld == true) {
                        wakeLock.release()
                    }
                } catch (_: Exception) {
                    // Ignore wake lock release errors
                }
                pendingResult.finish()
            }
        }
    }

    companion object {
        @Synchronized
        fun handleAlarm(context: Context, callId: Long) {
            val store = CallLogSyncStore(context)
            val alarm = store.getPendingAlarms().find { it.callId == callId } ?: return
            val now = System.currentTimeMillis()
            if (alarm.shown || store.hasNotifiedCallId(callId) || alarm.triggerAtMs > now) return
            val enabled = if (alarm.isOutgoingUnanswered()) store.isOutgoingReminderEnabled() else store.isReminderEnabled()
            if (!enabled || now - alarm.callTimestampMs > 86_400_000L) {
                store.removePendingAlarm(callId)
                return
            }
            if (CallLogSyncEngine.checkIfMissedCallReturned(context, alarm)) {
                CallLogSyncEngine.cancelAlarmAndNotification(context, store, alarm)
                return
            }
            val prefix = if (alarm.isOutgoingUnanswered()) "outgoing" else "missed"
            val muted = listOf(alarm.normalizedNumber, alarm.normalizedNumber.takeLast(9)).any {
                BackgroundAlerts.isMuted(context, "$prefix:$it") || BackgroundAlerts.isMuted(context, "contact:$it")
            }
            if (muted || NotificationHelper.isWithinQuietHours(store) || BackgroundAlerts.snoozedToday(context)) {
                store.addNotifiedCallId(callId)
                store.removePendingAlarm(callId)
                return
            }
            if (NotificationHelper.showMissedCallReminder(context, alarm)) {
                store.markAlarmShown(callId)
                store.addNotifiedCallId(callId)
                NotificationHelper.refreshMissedCallSummary(context, store)
            }
        }

        private val executor = Executors.newSingleThreadExecutor()
    }
}
