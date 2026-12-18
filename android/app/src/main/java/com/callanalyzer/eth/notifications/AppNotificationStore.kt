package com.callanalyzer.eth.notifications

import android.content.Context
import android.content.SharedPreferences
import org.json.JSONArray
import org.json.JSONObject

data class ScheduledNotificationRecord(
    val id: Int,
    val idKey: String,
    val title: String,
    val body: String,
    val triggerAtMs: Long,
    val category: String,
    val number: String?,
    val contactKey: String?,
    val eventId: String?,
    val muteKey: String?,
    val wishText: String?,
    val occasionType: String? = null,
    val occasionKey: String? = null
) {
    fun toJson(): JSONObject = JSONObject().apply {
        put("id", id)
        put("idKey", idKey)
        put("title", title)
        put("body", body)
        put("triggerAtMs", triggerAtMs)
        put("category", category)
        put("number", number ?: JSONObject.NULL)
        put("contactKey", contactKey ?: JSONObject.NULL)
        put("eventId", eventId ?: JSONObject.NULL)
        put("muteKey", muteKey ?: JSONObject.NULL)
        put("wishText", wishText ?: JSONObject.NULL)
        put("occasionType", occasionType ?: JSONObject.NULL)
        put("occasionKey", occasionKey ?: JSONObject.NULL)
    }

    companion object {
        private fun optNullableString(obj: JSONObject, key: String): String? {
            if (obj.isNull(key)) return null
            val raw = obj.optString(key, "").trim()
            return raw.ifEmpty { null }
        }

        fun fromJson(obj: JSONObject): ScheduledNotificationRecord? {
            val id = obj.optInt("id", -1)
            val title = obj.optString("title", "").trim()
            val body = obj.optString("body", "").trim()
            val triggerAtMs = obj.optLong("triggerAtMs", 0L)
            if (id < 0 || title.isEmpty() || triggerAtMs <= 0L) return null

            return ScheduledNotificationRecord(
                id = id,
                idKey = obj.optString("idKey", id.toString()).ifBlank { id.toString() },
                title = title,
                body = body,
                triggerAtMs = triggerAtMs,
                category = obj.optString("category", "other").ifBlank { "other" },
                number = optNullableString(obj, "number"),
                contactKey = optNullableString(obj, "contactKey"),
                eventId = optNullableString(obj, "eventId"),
                muteKey = optNullableString(obj, "muteKey"),
                wishText = optNullableString(obj, "wishText"),
                occasionType = optNullableString(obj, "occasionType"),
                occasionKey = optNullableString(obj, "occasionKey")
            )
        }
    }
}

data class MorningSummaryConfig(
    val enabled: Boolean = true,
    val hour: Int = 8,
    val sim1RatePerMin: Double = 0.72,
    val sim2RatePerMin: Double = 0.60,
    val billingMode: String = "per-second",
    val lang: String = "english"
)

class AppNotificationStore(context: Context) {
    private val prefs: SharedPreferences =
        context.applicationContext.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)

    @Synchronized
    fun getScheduledNotifications(): List<ScheduledNotificationRecord> {
        val raw = prefs.getString(KEY_SCHEDULED, null) ?: return emptyList()
        return try {
            val arr = JSONArray(raw)
            val list = mutableListOf<ScheduledNotificationRecord>()
            for (i in 0 until arr.length()) {
                val obj = arr.optJSONObject(i) ?: continue
                ScheduledNotificationRecord.fromJson(obj)?.let { list.add(it) }
            }
            list
        } catch (_: Exception) {
            emptyList()
        }
    }

    @Synchronized
    fun upsertScheduled(record: ScheduledNotificationRecord) {
        val remaining = getScheduledNotifications().filterNot { it.id == record.id }.toMutableList()
        remaining.add(record)
        val capped = if (remaining.size > 200) remaining.takeLast(200) else remaining
        saveScheduledList(capped)
        clearAlarmProcessedLocked(record.id)
        clearDeliveredKeysForIdLocked(record.idKey)
    }

    @Synchronized
    fun getScheduledById(id: Int): ScheduledNotificationRecord? {
        return getScheduledNotifications().find { it.id == id }
    }

    @Synchronized
    fun removeScheduled(id: Int) {
        val current = getScheduledNotifications()
        val removed = current.filter { it.id == id }
        val remaining = current.filterNot { it.id == id }
        saveScheduledList(remaining)
        removed.forEach { clearDeliveredKeysForIdLocked(it.idKey) }
    }

    @Synchronized
    fun isAlarmProcessed(id: Int): Boolean {
        return readProcessedAlarmIds().contains(id)
    }

    @Synchronized
    fun markAlarmProcessed(id: Int) {
        val current = readProcessedAlarmIds().filterNot { it == id }.toMutableList()
        current.add(id)
        val capped = if (current.size > 150) current.takeLast(150) else current
        saveProcessedAlarmIds(capped)
    }

    private fun clearAlarmProcessedLocked(id: Int) {
        val current = readProcessedAlarmIds()
        if (current.contains(id)) {
            saveProcessedAlarmIds(current.filterNot { it == id })
        }
    }

    private fun readProcessedAlarmIds(): List<Int> {
        val raw = prefs.getString(KEY_PROCESSED_ALARM_IDS, null) ?: return emptyList()
        return try {
            val arr = JSONArray(raw)
            val list = mutableListOf<Int>()
            for (i in 0 until arr.length()) {
                val item = arr.optInt(i, -1)
                if (item >= 0) list.add(item)
            }
            list
        } catch (_: Exception) {
            emptyList()
        }
    }

    private fun saveProcessedAlarmIds(ids: List<Int>) {
        val arr = JSONArray()
        ids.forEach { arr.put(it) }
        prefs.edit().putString(KEY_PROCESSED_ALARM_IDS, arr.toString()).commit()
    }

    @Synchronized
    fun enqueuePendingAction(action: JSONObject) {
        val current = readPendingArray()
        current.put(action)
        val capped = if (current.length() > 50) {
            val trimmed = JSONArray()
            val start = current.length() - 50
            for (i in start until current.length()) {
                trimmed.put(current.get(i))
            }
            trimmed
        } else {
            current
        }
        prefs.edit().putString(KEY_PENDING_ACTIONS, capped.toString()).apply()
    }

    @Synchronized
    fun drainPendingActions(): JSONArray {
        val current = readPendingArray()
        if (current.length() > 0) {
            prefs.edit().remove(KEY_PENDING_ACTIONS).apply()
        }
        return current
    }

    @Synchronized
    fun markDelivered(idKey: String) {
        val clean = idKey.trim()
        if (clean.isEmpty()) return
        val current = readDeliveredKeys().toMutableList()
        if (!current.contains(clean)) {
            current.add(clean)
        }
        val capped = if (current.size > 100) current.takeLast(100) else current
        val arr = JSONArray()
        capped.forEach { arr.put(it) }
        prefs.edit().putString(KEY_DELIVERED_KEYS, arr.toString()).commit()
    }

    @Synchronized
    // Resume and the foreground timer can read concurrently. Keep a bounded
    // history, invalidated by upsert when a reminder is snoozed or edited.
    fun deliveredKeys(): List<String> = readDeliveredKeys()

    private fun clearDeliveredKeysForIdLocked(idKey: String) {
        val clean = idKey.trim()
        if (clean.isEmpty()) return
        val current = readDeliveredKeys()
        val filtered = current.filterNot { it == clean || it.startsWith("$clean@") }
        if (filtered.size != current.size) {
            if (filtered.isEmpty()) {
                prefs.edit().remove(KEY_DELIVERED_KEYS).commit()
            } else {
                val arr = JSONArray()
                filtered.forEach { arr.put(it) }
                prefs.edit().putString(KEY_DELIVERED_KEYS, arr.toString()).commit()
            }
        }
    }

    private fun readDeliveredKeys(): List<String> {
        val raw = prefs.getString(KEY_DELIVERED_KEYS, null) ?: return emptyList()
        return try {
            val arr = JSONArray(raw)
            val list = mutableListOf<String>()
            for (i in 0 until arr.length()) {
                val item = arr.optString(i, "").trim()
                if (item.isNotEmpty()) list.add(item)
            }
            list
        } catch (_: Exception) {
            emptyList()
        }
    }

    private fun saveScheduledList(list: List<ScheduledNotificationRecord>) {
        val arr = JSONArray()
        list.forEach { arr.put(it.toJson()) }
        // Use commit() so swiping the app away right after scheduling never drops the alarm record.
        prefs.edit().putString(KEY_SCHEDULED, arr.toString()).commit()
    }

    private fun readPendingArray(): JSONArray {
        val raw = prefs.getString(KEY_PENDING_ACTIONS, null) ?: return JSONArray()
        return try {
            JSONArray(raw)
        } catch (_: Exception) {
            JSONArray()
        }
    }

    @Synchronized
    fun hasMorningSummaryConfig(): Boolean = prefs.contains(KEY_MORNING_SUMMARY_CONFIG)

    @Synchronized
    fun getMorningSummaryConfig(): MorningSummaryConfig {
        val raw = prefs.getString(KEY_MORNING_SUMMARY_CONFIG, null) ?: return MorningSummaryConfig()
        return try {
            val obj = JSONObject(raw)
            MorningSummaryConfig(
                enabled = obj.optBoolean("enabled", true),
                hour = obj.optInt("hour", 8).coerceIn(5, 12),
                sim1RatePerMin = obj.optDouble("sim1RatePerMin", 0.72).coerceIn(0.0, 1000.0),
                sim2RatePerMin = obj.optDouble("sim2RatePerMin", 0.60).coerceIn(0.0, 1000.0),
                billingMode = if (obj.optString("billingMode") == "per-minute") "per-minute" else "per-second",
                lang = if (obj.optString("lang") == "amharic") "amharic" else "english"
            )
        } catch (_: Exception) {
            MorningSummaryConfig()
        }
    }

    @Synchronized
    fun saveMorningSummaryConfig(config: MorningSummaryConfig) {
        val obj = JSONObject().apply {
            put("enabled", config.enabled)
            put("hour", config.hour.coerceIn(5, 12))
            put("sim1RatePerMin", config.sim1RatePerMin.coerceIn(0.0, 1000.0))
            put("sim2RatePerMin", config.sim2RatePerMin.coerceIn(0.0, 1000.0))
            put("billingMode", if (config.billingMode == "per-minute") "per-minute" else "per-second")
            put("lang", if (config.lang == "amharic") "amharic" else "english")
        }
        prefs.edit().putString(KEY_MORNING_SUMMARY_CONFIG, obj.toString()).commit()
    }

    @Synchronized
    fun getMorningSummaryLastSentDate(): String? {
        return prefs.getString(KEY_MORNING_SUMMARY_LAST_SENT, null)?.trim()?.takeIf { it.isNotEmpty() }
    }

    @Synchronized
    fun markMorningSummarySentDate(ymd: String) {
        prefs.edit().putString(KEY_MORNING_SUMMARY_LAST_SENT, ymd.trim()).commit()
    }

    companion object {
        private const val PREFS_NAME = "app_notifications_store"
        private const val KEY_SCHEDULED = "scheduled_notifications"
        private const val KEY_PENDING_ACTIONS = "pending_notification_actions"
        private const val KEY_DELIVERED_KEYS = "delivered_notification_keys"
        private const val KEY_PROCESSED_ALARM_IDS = "processed_alarm_ids"
        private const val KEY_MORNING_SUMMARY_CONFIG = "morning_summary_config"
        private const val KEY_MORNING_SUMMARY_LAST_SENT = "morning_summary_last_sent_date"
    }
}
