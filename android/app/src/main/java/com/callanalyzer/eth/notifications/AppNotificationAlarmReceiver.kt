package com.callanalyzer.eth.notifications

import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.os.PowerManager
import com.callanalyzer.eth.calllog.CallLogReader
import com.callanalyzer.eth.calllog.CallLogSyncStore
import com.callanalyzer.eth.calllog.NotificationHelper
import java.util.Calendar
import java.util.Locale
import java.util.concurrent.Executors
import kotlin.math.ceil

class AppNotificationAlarmReceiver : BroadcastReceiver() {
    override fun onReceive(context: Context?, intent: Intent?) {
        if (context == null || intent == null) return
        val id = intent.getIntExtra(AppNotificationDisplay.EXTRA_NOTIFICATION_ID, -1)
        if (id < 0) return

        val appContext = context.applicationContext
        val wakeLock = acquireShortWakeLock(appContext)
        val pendingResult = goAsync()
        executor.execute {
            try {
                val categoryExtra = intent.getStringExtra(AppNotificationDisplay.EXTRA_CATEGORY)
                if (id == AppNotificationDisplay.MORNING_SUMMARY_ALARM_ID || categoryExtra == "summary") {
                    handleMorningSummaryAlarm(appContext)
                    return@execute
                }

                val store = AppNotificationStore(appContext)
                val storedRecord = store.getScheduledById(id)
                store.removeScheduled(id)

                val record = storedRecord ?: buildRecordFromIntent(id, intent) ?: return@execute

                // Explicit user-scheduled call reminders ("schedule") must always fire at the
                // exact time the user chose. Quiet hours only mute automatic background alerts.
                if (record.category != "schedule") {
                    val syncStore = CallLogSyncStore(appContext)
                    if (NotificationHelper.isWithinQuietHours(syncStore)) {
                        return@execute
                    }
                }

                val shown = AppNotificationDisplay.showNotification(
                    context = appContext,
                    id = record.id,
                    idKey = record.idKey,
                    title = record.title,
                    body = record.body,
                    category = record.category,
                    number = record.number,
                    contactKey = record.contactKey,
                    eventId = record.eventId,
                    muteKey = record.muteKey,
                    wishText = record.wishText,
                    occasionType = record.occasionType,
                    occasionKey = record.occasionKey
                )
                if (shown) {
                    store.markDelivered(record.idKey)
                }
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

    private fun handleMorningSummaryAlarm(appContext: Context) {
        val store = AppNotificationStore(appContext)
        val config = store.getMorningSummaryConfig()
        // Always schedule tomorrow's alarm first so the daily cadence never stops.
        AppNotificationDisplay.scheduleNextMorningSummary(appContext)
        if (!config.enabled) return

        val syncStore = CallLogSyncStore(appContext)
        if (NotificationHelper.isWithinQuietHours(syncStore)) return

        val todayCal = Calendar.getInstance().apply {
            set(Calendar.HOUR_OF_DAY, 0)
            set(Calendar.MINUTE, 0)
            set(Calendar.SECOND, 0)
            set(Calendar.MILLISECOND, 0)
        }
        val todayYmd = String.format(
            Locale.US,
            "%04d-%02d-%02d",
            todayCal.get(Calendar.YEAR),
            todayCal.get(Calendar.MONTH) + 1,
            todayCal.get(Calendar.DAY_OF_MONTH)
        )
        if (store.getMorningSummaryLastSentDate() == todayYmd) return

        val todayStartMs = todayCal.timeInMillis
        val yesterdayCal = (todayCal.clone() as Calendar).apply {
            add(Calendar.DAY_OF_YEAR, -1)
        }
        val yesterdayStartMs = yesterdayCal.timeInMillis

        val yesterdayCalls = CallLogReader.queryCallsInTimeRange(appContext, yesterdayStartMs, todayStartMs)
        if (yesterdayCalls.isEmpty()) {
            // Silently skip quiet days with zero calls.
            store.markMorningSummarySentDate(todayYmd)
            return
        }

        var totalCalls = 0
        var missedCalls = 0
        var totalDurationSec = 0L
        var estimatedCostEtb = 0.0

        for (call in yesterdayCalls) {
            totalCalls += 1
            if (call.direction == "missed") missedCalls += 1
            if (call.duration > 0L) totalDurationSec += call.duration
            if (call.direction == "outgoing" && call.duration > 0L) {
                val rate = if (call.sim == "SIM 2") config.sim2RatePerMin else config.sim1RatePerMin
                val billedMinutes = if (config.billingMode == "per-minute") {
                    ceil(call.duration / 60.0)
                } else {
                    call.duration / 60.0
                }
                estimatedCostEtb += billedMinutes * rate
            }
        }

        val isAmharic = config.lang == "amharic"
        val durationLabel = formatCompactDuration(totalDurationSec, isAmharic)
        val parts = mutableListOf<String>()
        if (isAmharic) {
            parts.add(if (totalCalls == 1) "1 ጥሪ" else "$totalCalls ጥሪዎች")
            parts.add("$durationLabel ቆይታ")
            if (estimatedCostEtb >= 0.01) {
                parts.add(String.format(Locale.US, "~%.2f ብር", estimatedCostEtb))
            }
            if (missedCalls > 0) {
                parts.add("$missedCalls ያልተመለሰ")
            }
        } else {
            parts.add(if (totalCalls == 1) "1 call" else "$totalCalls calls")
            parts.add("$durationLabel talk time")
            if (estimatedCostEtb >= 0.01) {
                parts.add(String.format(Locale.US, "~%.2f ETB", estimatedCostEtb))
            }
            if (missedCalls > 0) {
                parts.add("$missedCalls missed")
            }
        }

        val title = if (isAmharic) "የትናንት የጥሪ ማጠቃለያ" else "Yesterday's Call Summary"
        val body = parts.joinToString(" · ")
        val idKey = "morning-summary-$todayYmd"

        val shown = AppNotificationDisplay.showNotification(
            context = appContext,
            id = AppNotificationDisplay.MORNING_SUMMARY_ALARM_ID,
            idKey = idKey,
            title = title,
            body = body,
            category = "summary",
            number = null,
            contactKey = null,
            eventId = null,
            muteKey = null,
            wishText = null,
            occasionType = null,
            occasionKey = null
        )
        if (shown) {
            store.markMorningSummarySentDate(todayYmd)
            store.markDelivered(idKey)
        }
    }

    private fun formatCompactDuration(totalSeconds: Long, isAmharic: Boolean): String {
        val sec = totalSeconds.coerceAtLeast(0L)
        if (sec == 0L) return if (isAmharic) "0 ደቂቃ" else "0m"
        if (sec < 60L) return if (isAmharic) "$sec ሰከንድ" else "${sec}s"
        val totalMinutes = sec / 60L
        val hours = totalMinutes / 60L
        val mins = totalMinutes % 60L
        return if (hours > 0L) {
            if (isAmharic) {
                if (mins > 0L) "$hours ሰዓት $mins ደቂቃ" else "$hours ሰዓት"
            } else {
                if (mins > 0L) "${hours}h ${mins}m" else "${hours}h"
            }
        } else {
            if (isAmharic) "$mins ደቂቃ" else "${mins}m"
        }
    }

    private fun buildRecordFromIntent(id: Int, intent: Intent): ScheduledNotificationRecord? {
        val title = intent.getStringExtra(AppNotificationDisplay.EXTRA_TITLE)?.trim().orEmpty()
        if (title.isEmpty()) return null
        return ScheduledNotificationRecord(
            id = id,
            idKey = intent.getStringExtra(AppNotificationDisplay.EXTRA_ID_KEY)?.takeIf { it.isNotBlank() } ?: id.toString(),
            title = title,
            body = intent.getStringExtra(AppNotificationDisplay.EXTRA_BODY)?.trim().orEmpty(),
            triggerAtMs = System.currentTimeMillis(),
            category = intent.getStringExtra(AppNotificationDisplay.EXTRA_CATEGORY)?.ifBlank { "schedule" } ?: "schedule",
            number = intent.getStringExtra(AppNotificationDisplay.EXTRA_NUMBER)?.takeIf { it.isNotBlank() },
            contactKey = intent.getStringExtra(AppNotificationDisplay.EXTRA_CONTACT_KEY)?.takeIf { it.isNotBlank() },
            eventId = intent.getStringExtra(AppNotificationDisplay.EXTRA_EVENT_ID)?.takeIf { it.isNotBlank() },
            muteKey = intent.getStringExtra(AppNotificationDisplay.EXTRA_MUTE_KEY)?.takeIf { it.isNotBlank() },
            wishText = intent.getStringExtra(AppNotificationDisplay.EXTRA_WISH_TEXT)?.takeIf { it.isNotBlank() },
            occasionType = intent.getStringExtra(AppNotificationDisplay.EXTRA_OCCASION_TYPE)?.takeIf { it.isNotBlank() },
            occasionKey = intent.getStringExtra(AppNotificationDisplay.EXTRA_OCCASION_KEY)?.takeIf { it.isNotBlank() }
        )
    }

    private fun acquireShortWakeLock(context: Context): PowerManager.WakeLock? {
        return try {
            val pm = context.getSystemService(Context.POWER_SERVICE) as? PowerManager ?: return null
            pm.newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "callanalyzer:ReminderAlarm").apply {
                setReferenceCounted(false)
                acquire(15_000L)
            }
        } catch (_: Exception) {
            null
        }
    }

    companion object {
        private val executor = Executors.newSingleThreadExecutor()
    }
}
