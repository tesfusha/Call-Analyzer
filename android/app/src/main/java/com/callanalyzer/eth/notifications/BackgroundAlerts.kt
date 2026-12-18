package com.callanalyzer.eth.notifications

import android.app.AlarmManager
import android.app.PendingIntent
import android.content.Context
import android.content.Intent
import com.callanalyzer.eth.calllog.CallLogSyncStore
import com.callanalyzer.eth.calllog.NativeCallEntry
import com.callanalyzer.eth.calllog.NotificationHelper
import com.callanalyzer.eth.calllog.PhoneNormalizer
import org.json.JSONArray
import org.json.JSONObject
import java.text.SimpleDateFormat
import java.util.Calendar
import java.util.Locale
import kotlin.math.ln1p

// One local alarm for all calendar events. The periodic sync worker also catches
// missed wake-ups. Both paths share a durable per-day delivery ledger.
object BackgroundAlerts {
    const val ACTION = "com.callanalyzer.eth.DAILY_ALERTS"
    private const val DAY = 86_400_000L
    private fun prefs(context: Context) = context.getSharedPreferences("background_alerts", Context.MODE_PRIVATE)
    private fun date(now: Long) = SimpleDateFormat("yyyy-MM-dd", Locale.US).format(java.util.Date(now))
    private fun day(ms: Long) = (ms + 3 * 3_600_000L) / DAY // EAT, matching contact history
    private fun read(context: Context) = prefs(context).getString("plan", null)?.let { JSONObject(it) }
    private fun items(array: JSONArray) = (0 until array.length()).asSequence().map { array.getJSONObject(it) }

    fun isMuted(context: Context, key: String): Boolean =
        prefs(context).getStringSet("muted", emptySet()).orEmpty().contains(key)

    @Synchronized
    fun mute(context: Context, key: String) {
        val storage = prefs(context)
        val keys = storage.getStringSet("muted", emptySet()).orEmpty() + key
        storage.edit().putStringSet("muted", keys).commit()
    }

    fun snoozedToday(context: Context): Boolean {
        val until = prefs(context).getString("snoozedDate", null) ?: return false
        return until == date(System.currentTimeMillis())
    }

    @Synchronized
    fun update(context: Context, plan: JSONObject?) {
        val storage = prefs(context)
        val edit = storage.edit()
        val previousOwner = storage.getString("owner", null)
        val switched = previousOwner != null && previousOwner != plan?.optString("owner")
        if (plan == null || switched) edit.clear()
        if (plan != null) {
            val muted = plan.getJSONArray("muted")
            edit.putStringSet("muted", (0 until muted.length()).map { muted.getString(it) }.toSet())
            edit.putString("owner", plan.getString("owner")).putString("plan", plan.toString())
            edit.putString("snoozedDate", plan.optString("snoozedDate").takeIf { it.length == 10 })
        }
        check(edit.commit())
        // Migrate one-off holiday alarms created by older builds.
        synchronized(AppNotificationDisplay.deliveryLock) {
            val store = AppNotificationStore(context)
            if (plan == null) {
                store.saveMorningSummaryConfig(store.getMorningSummaryConfig().copy(enabled = false))
                AppNotificationDisplay.cancelMorningSummary(context)
            }
            val muted = plan?.optJSONArray("muted")?.let { arr ->
                (0 until arr.length()).map { arr.getString(it) }.toSet()
            }.orEmpty()
            store.getScheduledNotifications().filter {
                plan == null || switched || it.muteKey in muted || "contact:${it.contactKey}" in muted ||
                    (it.category == "schedule" && !plan.optBoolean("scheduled", true) && it.idKey.startsWith("sched-")) ||
                    (previousOwner == null && it.idKey.startsWith("daily-holiday-") && it.category == "holiday")
            }
                .forEach { AppNotificationDisplay.cancel(context, it.id, keepDisplayed = true) }
        }
        refresh(context)
    }

    internal fun nextWake(now: Calendar, hours: Set<Int>): Long = hours.minOf { hour ->
        (now.clone() as Calendar).apply {
            set(Calendar.HOUR_OF_DAY, hour)
            set(Calendar.MINUTE, 0)
            set(Calendar.SECOND, 0)
            set(Calendar.MILLISECOND, 0)
            if (timeInMillis <= now.timeInMillis) add(Calendar.DAY_OF_YEAR, 1)
        }.timeInMillis
    }

    private fun arm(context: Context, plan: JSONObject?, now: Calendar) {
        val manager = context.getSystemService(AlarmManager::class.java) ?: return
        val pending = PendingIntent.getBroadcast(context, 0,
            Intent(context, AppNotificationAlarmReceiver::class.java).setAction(ACTION),
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)
        if (plan == null) {
            manager.cancel(pending)
            return
        }
        val hours = mutableSetOf(plan.getInt("hour"))
        if (items(plan.getJSONArray("events")).any { it.optString("category") == "holiday" }) {
            hours.add(plan.getInt("holidayHour"))
        }
        val settings = CallLogSyncStore(context)
        if (settings.isQuietHoursEnabled()) hours.add(settings.getQuietEndHour())
        val trigger = nextWake(now, hours)
        if (AppNotificationDisplay.canScheduleExactAlarms(context)) {
            try {
                manager.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, trigger, pending)
                return
            } catch (_: SecurityException) {
                // Exact access may have changed after the permission check.
            }
        }
        manager.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, trigger, pending)
    }

    private fun post(context: Context, key: String, item: JSONObject): Boolean {
        val id = 100 + kotlin.math.abs(key.hashCode() % 99_999_000)
        return AppNotificationDisplay.showNotification(
            context, id, key, item.getString("title"), item.getString("body"), item.getString("category"),
            item.optString("number").ifBlank { null }, item.optString("contactKey").ifBlank { null },
            item.optString("eventId").ifBlank { null }, item.optString("muteKey").ifBlank { null },
            item.optString("wishText").ifBlank { null }, item.optString("occasionType").ifBlank { null },
            item.optString("occasionKey").ifBlank { null }
        )
    }

    internal fun quietScore(person: JSONObject, now: Long): Double? {
        val days = day(now) - day(person.getLong("connected"))
        val threshold = person.getInt("threshold")
        if (threshold <= 0 || days < threshold || days > 90 || person.optLong("snooze") > now) return null
        val rhythm = person.optInt("rhythm")
        val count = ln1p(person.getInt("count").toDouble())
        return if (rhythm > 0) count * 18 + minOf(36.0, days * 8.0 / rhythm)
            else count * 14 + minOf(24.0, days * 6.0 / threshold)
    }

    private fun reconnect(person: JSONObject, title: String, body: String, prefix: String): JSONObject {
        val key = person.getString("key")
        return JSONObject().put("category", "reconnect").put("title", title).put("body", body)
            .put("contactKey", key).put("number", person.getString("number"))
            .put("muteKey", "$prefix:$key").put("occasionType", "reconnect").put("occasionKey", "reconnect:$key")
    }

    @Synchronized
    fun refresh(context: Context) {
        val plan = read(context)
        val calendar = Calendar.getInstance()
        arm(context, plan, calendar)
        if (plan == null) return
        val now = calendar.timeInMillis
        val today = date(now)
        val hour = calendar.get(Calendar.HOUR_OF_DAY)
        if (plan.optString("snoozedDate") == today || NotificationHelper.isWithinQuietHours(CallLogSyncStore(context))) return
        val storage = prefs(context)
        val sent = if (storage.getString("date", null) == today)
            storage.getStringSet("sent", emptySet()).orEmpty().toMutableSet() else mutableSetOf()
        fun send(key: String, item: JSONObject) {
            if (key !in sent && post(context, key, item)) {
                sent.add(key)
                storage.edit().putString("date", today).putStringSet("sent", sent.toSet()).commit()
            }
        }
        var birthdays = 0
        for (event in items(plan.getJSONArray("events"))) {
            if (event.getString("date") != today || isMuted(context, event.optString("muteKey"))) continue
            val holiday = event.getString("category") == "holiday"
            if (hour < plan.getInt(if (holiday) "holidayHour" else "hour")) continue
            if (!holiday && ++birthdays > 2) continue
            val prefix = if (holiday) "holiday" else "bday"
            send("daily-$prefix-" + event.getString("eventId") + "-$today", event)
        }
        if (hour < plan.getInt("hour") || "daily-quiet-$today" in sent) return
        val top = items(plan.getJSONArray("people")).mapNotNull { person ->
            if (isMuted(context, "quiet:" + person.getString("key"))) return@mapNotNull null
            quietScore(person, now)?.let { person to it }
        }.maxByOrNull { it.second }?.first ?: return
        val days = day(now) - day(top.getLong("connected"))
        val rhythm = top.optInt("rhythm")
        val body = "Last call $days days ago" + if (rhythm > 0) ", usually every $rhythm days" else ""
        send("daily-quiet-$today", reconnect(top, "Check in with " + top.getString("label"), body, "quiet"))
    }

    @Synchronized
    fun onCalls(context: Context, calls: List<NativeCallEntry>) {
        val plan = read(context) ?: return
        val people = items(plan.getJSONArray("people")).associateBy { PhoneNormalizer.normalize(it.getString("number")) }
        val now = System.currentTimeMillis()
        val minimum = plan.optInt("longGapDays")
        val allow = minimum > 0 && plan.optString("snoozedDate") != date(now) &&
            !NotificationHelper.isWithinQuietHours(CallLogSyncStore(context))
        var changed = false
        for (call in calls.sortedBy { it.timestamp }) {
            val person = people[call.normalizedNumber] ?: continue
            val previous = person.getLong("latest")
            if (call.timestamp <= previous) continue
            val gap = day(call.timestamp) - day(previous)
            if (allow && !isMuted(context, "longgap:" + person.getString("key")) && person.optBoolean("longGap") && gap >= minimum && now - call.timestamp <= 2 * DAY &&
                (call.direction == "incoming" || call.direction == "missed")) {
                val verb = if (call.direction == "missed") "Missed call" else "Called you"
                val item = reconnect(person, "Back in touch: " + person.getString("label"),
                    "$verb after $gap days. Tap to view or say hi.", "longgap")
                post(context, "longgap-android_" + call.rawId, item.put("eventId", "android_" + call.rawId))
            }
            if (call.duration > 0 && (call.direction == "incoming" || call.direction == "outgoing")) {
                person.put("connected", call.timestamp)
            }
            person.put("latest", call.timestamp)
            changed = true
        }
        if (changed) prefs(context).edit().putString("plan", plan.toString()).commit()
    }
}
