package com.callanalyzer.eth.calllog

import android.Manifest
import android.content.Context
import android.content.pm.PackageManager
import android.database.Cursor
import android.os.Build
import android.provider.CallLog
import android.telecom.PhoneAccountHandle
import android.telecom.TelecomManager
import android.telephony.SubscriptionInfo
import android.telephony.SubscriptionManager
import android.telephony.TelephonyManager
import androidx.core.content.ContextCompat
import org.json.JSONObject

data class NativeCallEntry(
    val rawId: Long,
    val number: String,
    val normalizedNumber: String,
    val name: String?,
    val direction: String, // incoming | outgoing | missed | rejected | blocked | voicemail
    val sim: String?, // SIM 1 | SIM 2 | null
    val timestamp: Long,
    val duration: Long
) {
    fun toJson(): JSONObject = JSONObject().apply {
        put("id", "android_$rawId")
        put("rawId", rawId)
        put("number", number)
        put("normalizedNumber", normalizedNumber)
        put("name", name ?: JSONObject.NULL)
        put("direction", direction)
        put("sim", sim ?: JSONObject.NULL)
        put("timestamp", timestamp)
        put("duration", duration)
    }
}

object CallLogReader {
    fun hasReadCallLogPermission(context: Context): Boolean {
        return ContextCompat.checkSelfPermission(
            context,
            Manifest.permission.READ_CALL_LOG
        ) == PackageManager.PERMISSION_GRANTED
    }

    fun hasReadPhoneStatePermission(context: Context): Boolean {
        return ContextCompat.checkSelfPermission(
            context,
            Manifest.permission.READ_PHONE_STATE
        ) == PackageManager.PERMISSION_GRANTED
    }

    data class CallLogPageResult(
        val entries: List<NativeCallEntry>,
        val minScannedRawId: Long,
        val maxScannedRawId: Long,
        val hasMore: Boolean
    )

    data class CallLogStats(
        val totalRows: Int,
        val withNumberCount: Int,
        val hiddenCount: Int,
        val maxCallId: Long
    )

    private fun isAnonymousNumberToken(rawNumber: String?): Boolean {
        if (rawNumber.isNullOrBlank()) return true
        val trimmed = rawNumber.trim()
        return trimmed == "-1" || trimmed == "-2" || trimmed == "-3"
    }

    private fun resolveHiddenCallerLabel(rawNumber: String?, presentation: Int?): String {
        val trimmed = rawNumber?.trim()
        if (trimmed == "-2" || presentation == CallLog.Calls.PRESENTATION_RESTRICTED) {
            return "Private Number"
        }
        if (trimmed == "-3" || presentation == CallLog.Calls.PRESENTATION_PAYPHONE) {
            return "Payphone"
        }
        return "Unknown"
    }

    fun getCallLogStats(context: Context): CallLogStats {
        if (!hasReadCallLogPermission(context)) {
            return CallLogStats(0, 0, 0, 0L)
        }
        var totalRows = 0
        var withNumberCount = 0
        var hiddenCount = 0
        var maxCallId = 0L
        try {
            context.contentResolver.query(
                CallLog.Calls.CONTENT_URI,
                arrayOf(CallLog.Calls._ID, CallLog.Calls.NUMBER),
                null,
                null,
                "${CallLog.Calls._ID} DESC"
            )?.use { cursor ->
                totalRows = cursor.count
                val idIdx = cursor.getColumnIndex(CallLog.Calls._ID)
                val numIdx = cursor.getColumnIndex(CallLog.Calls.NUMBER)
                while (cursor.moveToNext()) {
                    if (idIdx >= 0) {
                        val id = cursor.getLong(idIdx)
                        if (id > maxCallId) maxCallId = id
                    }
                    val rawNum = if (numIdx >= 0) cursor.getString(numIdx) else null
                    if (isAnonymousNumberToken(rawNum)) {
                        hiddenCount += 1
                    } else {
                        withNumberCount += 1
                    }
                }
            }
        } catch (_: Exception) {
            // Return best partial stats on provider exception
        }
        return CallLogStats(
            totalRows = totalRows,
            withNumberCount = withNumberCount,
            hiddenCount = hiddenCount,
            maxCallId = maxCallId
        )
    }

    fun getMaxCallId(context: Context): Long {
        if (!hasReadCallLogPermission(context)) return 0L
        return try {
            context.contentResolver.query(
                CallLog.Calls.CONTENT_URI,
                arrayOf(CallLog.Calls._ID),
                null,
                null,
                "${CallLog.Calls._ID} DESC"
            )?.use { cursor ->
                if (cursor.moveToFirst()) cursor.getLong(0) else 0L
            } ?: 0L
        } catch (_: Exception) {
            0L
        }
    }

    fun queryCallsAfterId(
        context: Context,
        afterId: Long,
        limit: Int? = null,
        beforeId: Long? = null
    ): List<NativeCallEntry> {
        return try {
            val page = queryCallsPage(
                context = context,
                afterId = afterId,
                limit = limit,
                beforeId = beforeId
            )
            // Return chronological ascending order (oldest -> newest) so callers can evaluate missed -> outgoing cleanly
            page.entries.sortedBy { it.rawId }
        } catch (_: Exception) {
            emptyList()
        }
    }

    fun queryCallsPage(
        context: Context,
        afterId: Long,
        limit: Int? = null,
        beforeId: Long? = null,
        includeHiddenNumbers: Boolean = false
    ): CallLogPageResult {
        if (!hasReadCallLogPermission(context)) {
            return CallLogPageResult(emptyList(), 0L, 0L, false)
        }

        val simLookup = getSimLookupCached(context)
        val fullProjection = arrayOf(
            CallLog.Calls._ID,
            CallLog.Calls.NUMBER,
            CallLog.Calls.CACHED_NAME,
            CallLog.Calls.TYPE,
            CallLog.Calls.DATE,
            CallLog.Calls.DURATION,
            CallLog.Calls.PHONE_ACCOUNT_ID,
            CallLog.Calls.NUMBER_PRESENTATION
        )
        val baseProjection = arrayOf(
            CallLog.Calls._ID,
            CallLog.Calls.NUMBER,
            CallLog.Calls.CACHED_NAME,
            CallLog.Calls.TYPE,
            CallLog.Calls.DATE,
            CallLog.Calls.DURATION
        )

        val selectionParts = mutableListOf<String>()
        val selectionArgList = mutableListOf<String>()
        if (afterId > 0L) {
            selectionParts.add("${CallLog.Calls._ID} > ?")
            selectionArgList.add(afterId.toString())
        }
        if (beforeId != null && beforeId > 0L) {
            selectionParts.add("${CallLog.Calls._ID} < ?")
            selectionArgList.add(beforeId.toString())
        }
        val selection = if (selectionParts.isNotEmpty()) selectionParts.joinToString(" AND ") else null
        val selectionArgs = if (selectionArgList.isNotEmpty()) selectionArgList.toTypedArray() else null
        // Never append "LIMIT ..." to sortOrder: Android 11+ CallLogProvider rejects SQL tokens in sortOrder.
        val sortOrder = "${CallLog.Calls._ID} DESC"

        val results = mutableListOf<NativeCallEntry>()
        var cursor: Cursor? = null
        var scannedCount = 0
        var minScannedRawId = Long.MAX_VALUE
        var maxScannedRawId = 0L
        var hasMore = false

        try {
            cursor = try {
                context.contentResolver.query(
                    CallLog.Calls.CONTENT_URI,
                    fullProjection,
                    selection,
                    selectionArgs,
                    sortOrder
                )
            } catch (_: IllegalArgumentException) {
                context.contentResolver.query(
                    CallLog.Calls.CONTENT_URI,
                    baseProjection,
                    selection,
                    selectionArgs,
                    sortOrder
                )
            }
            if (cursor == null) {
                return CallLogPageResult(emptyList(), 0L, 0L, false)
            }

            val idIdx = cursor.getColumnIndex(CallLog.Calls._ID)
            val numIdx = cursor.getColumnIndex(CallLog.Calls.NUMBER)
            val nameIdx = cursor.getColumnIndex(CallLog.Calls.CACHED_NAME)
            val typeIdx = cursor.getColumnIndex(CallLog.Calls.TYPE)
            val dateIdx = cursor.getColumnIndex(CallLog.Calls.DATE)
            val durIdx = cursor.getColumnIndex(CallLog.Calls.DURATION)
            val acctIdx = cursor.getColumnIndex(CallLog.Calls.PHONE_ACCOUNT_ID)
            val presIdx = cursor.getColumnIndex(CallLog.Calls.NUMBER_PRESENTATION)

            while (cursor.moveToNext()) {
                val rawId = if (idIdx >= 0) cursor.getLong(idIdx) else continue
                if (limit != null && limit > 0 && scannedCount >= limit) {
                    hasMore = true
                    break
                }
                scannedCount += 1
                if (rawId < minScannedRawId) minScannedRawId = rawId
                if (rawId > maxScannedRawId) maxScannedRawId = rawId

                val rawNumber = (if (numIdx >= 0) cursor.getString(numIdx) else null)?.trim()
                val isHidden = isAnonymousNumberToken(rawNumber)
                if (isHidden && !includeHiddenNumbers) continue

                val presentation = if (presIdx >= 0) cursor.getInt(presIdx) else null
                val number = if (isHidden) {
                    resolveHiddenCallerLabel(rawNumber, presentation)
                } else {
                    rawNumber!!
                }
                val normalizedNumber = if (isHidden) "" else PhoneNormalizer.normalize(number)

                val cachedName = (if (nameIdx >= 0) cursor.getString(nameIdx) else null)
                    ?.trim()
                    ?.takeIf { it.isNotEmpty() }

                val callType = if (typeIdx >= 0) cursor.getInt(typeIdx) else CallLog.Calls.INCOMING_TYPE
                val direction = mapCallType(callType)
                val timestamp = if (dateIdx >= 0) cursor.getLong(dateIdx) else 0L
                val duration = (if (durIdx >= 0) cursor.getLong(durIdx) else 0L).coerceAtLeast(0L)
                val phoneAccountId = if (acctIdx >= 0) cursor.getString(acctIdx) else null
                val sim = resolveSimSlot(phoneAccountId, simLookup)

                results.add(
                    NativeCallEntry(
                        rawId = rawId,
                        number = number,
                        normalizedNumber = normalizedNumber,
                        name = cachedName,
                        direction = direction,
                        sim = sim,
                        timestamp = timestamp,
                        duration = duration
                    )
                )
            }
        } catch (_: SecurityException) {
            return CallLogPageResult(emptyList(), 0L, 0L, false)
        } finally {
            cursor?.close()
        }

        val resolvedMin = if (minScannedRawId == Long.MAX_VALUE) 0L else minScannedRawId
        return CallLogPageResult(
            entries = results.sortedByDescending { it.rawId },
            minScannedRawId = resolvedMin,
            maxScannedRawId = maxScannedRawId,
            hasMore = hasMore
        )
    }

    fun queryCallsInTimeRange(
        context: Context,
        startMs: Long,
        endMs: Long
    ): List<NativeCallEntry> {
        if (!hasReadCallLogPermission(context) || endMs <= startMs) {
            return emptyList()
        }

        val simLookup = buildSimLookup(context)
        val fullProjection = arrayOf(
            CallLog.Calls._ID,
            CallLog.Calls.NUMBER,
            CallLog.Calls.CACHED_NAME,
            CallLog.Calls.TYPE,
            CallLog.Calls.DATE,
            CallLog.Calls.DURATION,
            CallLog.Calls.PHONE_ACCOUNT_ID
        )
        val baseProjection = arrayOf(
            CallLog.Calls._ID,
            CallLog.Calls.NUMBER,
            CallLog.Calls.CACHED_NAME,
            CallLog.Calls.TYPE,
            CallLog.Calls.DATE,
            CallLog.Calls.DURATION
        )

        val selection = "${CallLog.Calls.DATE} >= ? AND ${CallLog.Calls.DATE} < ?"
        val selectionArgs = arrayOf(startMs.toString(), endMs.toString())
        val sortOrder = "${CallLog.Calls.DATE} DESC"

        val results = mutableListOf<NativeCallEntry>()
        var cursor: Cursor? = null
        try {
            cursor = try {
                context.contentResolver.query(
                    CallLog.Calls.CONTENT_URI,
                    fullProjection,
                    selection,
                    selectionArgs,
                    sortOrder
                )
            } catch (_: IllegalArgumentException) {
                context.contentResolver.query(
                    CallLog.Calls.CONTENT_URI,
                    baseProjection,
                    selection,
                    selectionArgs,
                    sortOrder
                )
            }
            if (cursor == null) return emptyList()

            val idIdx = cursor.getColumnIndex(CallLog.Calls._ID)
            val numIdx = cursor.getColumnIndex(CallLog.Calls.NUMBER)
            val nameIdx = cursor.getColumnIndex(CallLog.Calls.CACHED_NAME)
            val typeIdx = cursor.getColumnIndex(CallLog.Calls.TYPE)
            val dateIdx = cursor.getColumnIndex(CallLog.Calls.DATE)
            val durIdx = cursor.getColumnIndex(CallLog.Calls.DURATION)
            val acctIdx = cursor.getColumnIndex(CallLog.Calls.PHONE_ACCOUNT_ID)

            while (cursor.moveToNext()) {
                val rawId = if (idIdx >= 0) cursor.getLong(idIdx) else continue
                val number = (if (numIdx >= 0) cursor.getString(numIdx) else null)?.trim()
                if (number.isNullOrEmpty()) continue

                val cachedName = (if (nameIdx >= 0) cursor.getString(nameIdx) else null)
                    ?.trim()
                    ?.takeIf { it.isNotEmpty() }

                val callType = if (typeIdx >= 0) cursor.getInt(typeIdx) else CallLog.Calls.INCOMING_TYPE
                val direction = mapCallType(callType)
                val timestamp = if (dateIdx >= 0) cursor.getLong(dateIdx) else 0L
                val duration = (if (durIdx >= 0) cursor.getLong(durIdx) else 0L).coerceAtLeast(0L)
                val phoneAccountId = if (acctIdx >= 0) cursor.getString(acctIdx) else null
                val sim = resolveSimSlot(phoneAccountId, simLookup)

                results.add(
                    NativeCallEntry(
                        rawId = rawId,
                        number = number,
                        normalizedNumber = PhoneNormalizer.normalize(number),
                        name = cachedName,
                        direction = direction,
                        sim = sim,
                        timestamp = timestamp,
                        duration = duration
                    )
                )
            }
        } catch (_: SecurityException) {
            return emptyList()
        } catch (_: Exception) {
            return emptyList()
        } finally {
            cursor?.close()
        }

        return results
    }

    private fun mapCallType(type: Int): String {
        return when (type) {
            CallLog.Calls.INCOMING_TYPE -> "incoming"
            CallLog.Calls.OUTGOING_TYPE -> "outgoing"
            CallLog.Calls.MISSED_TYPE -> "missed"
            CallLog.Calls.REJECTED_TYPE -> "rejected"
            CallLog.Calls.BLOCKED_TYPE -> "blocked"
            CallLog.Calls.VOICEMAIL_TYPE -> "voicemail"
            else -> "incoming"
        }
    }

    private data class SimLookup(
        val idToSlot: Map<String, String>,
        val orderedIds: List<String>
    )

    @Volatile
    private var cachedSimLookup: SimLookup? = null

    @Volatile
    private var cachedSimLookupAtMs: Long = 0L

    private fun getSimLookupCached(context: Context): SimLookup {
        val now = System.currentTimeMillis()
        val existing = cachedSimLookup
        if (existing != null && now - cachedSimLookupAtMs < 15_000L) {
            return existing
        }
        val built = buildSimLookup(context)
        cachedSimLookup = built
        cachedSimLookupAtMs = now
        return built
    }

    private fun buildSimLookup(context: Context): SimLookup {
        val map = mutableMapOf<String, String>()
        val orderedIds = mutableListOf<String>()
        if (!hasReadPhoneStatePermission(context)) {
            return SimLookup(map, orderedIds)
        }

        try {
            val subManager = context.getSystemService(Context.TELEPHONY_SUBSCRIPTION_SERVICE) as? SubscriptionManager
            val subs: List<SubscriptionInfo> = try {
                subManager?.activeSubscriptionInfoList ?: emptyList()
            } catch (_: SecurityException) {
                emptyList()
            }

            for (info in subs.sortedBy { it.simSlotIndex }) {
                val slotLabel = when (info.simSlotIndex) {
                    0 -> "SIM 1"
                    1 -> "SIM 2"
                    else -> null
                } ?: continue

                val subIdStr = info.subscriptionId.toString()
                map[subIdStr] = slotLabel
                orderedIds.add(subIdStr)

                val iccId = info.iccId?.trim()
                if (!iccId.isNullOrEmpty()) {
                    map[iccId] = slotLabel
                    map[iccId.lowercase()] = slotLabel
                    map[iccId.uppercase()] = slotLabel
                }
            }

            val telephonyManager = context.getSystemService(Context.TELEPHONY_SERVICE) as? TelephonyManager
            val telecom = context.getSystemService(Context.TELECOM_SERVICE) as? TelecomManager
            val accounts: List<PhoneAccountHandle> = try {
                telecom?.callCapablePhoneAccounts ?: emptyList()
            } catch (_: SecurityException) {
                emptyList()
            }

            accounts.forEachIndexed { index, handle ->
                val handleId = handle.id?.trim() ?: return@forEachIndexed
                var resolvedSlot: String? = map[handleId] ?: map[handleId.lowercase()]

                if (resolvedSlot == null && Build.VERSION.SDK_INT >= Build.VERSION_CODES.R && telephonyManager != null) {
                    try {
                        val phoneAccountTelephony = telephonyManager.createForPhoneAccountHandle(handle)
                        val subId = phoneAccountTelephony?.subscriptionId
                        if (subId != null && subId != SubscriptionManager.INVALID_SUBSCRIPTION_ID) {
                            resolvedSlot = map[subId.toString()]
                        }
                    } catch (_: Exception) {
                        // Ignore OEM reflection/API differences
                    }
                }

                if (resolvedSlot == null && index in 0..1 && accounts.size <= 2) {
                    resolvedSlot = if (index == 0) "SIM 1" else "SIM 2"
                }

                if (resolvedSlot != null) {
                    map[handleId] = resolvedSlot
                    map[handleId.lowercase()] = resolvedSlot
                }
            }
        } catch (_: Exception) {
            // Fall back to empty lookup
        }

        return SimLookup(map, orderedIds)
    }

    private fun resolveSimSlot(phoneAccountId: String?, lookup: SimLookup): String? {
        if (phoneAccountId.isNullOrBlank()) return null
        val trimmed = phoneAccountId.trim()

        lookup.idToSlot[trimmed]?.let { return it }
        lookup.idToSlot[trimmed.lowercase()]?.let { return it }

        // Check substring/ICCID prefix/suffix match (some OEMs strip trailing check digit or add prefixes like "E:"/"sub:")
        val digitsOnly = trimmed.replace(Regex("[^0-9]"), "")
        if (digitsOnly.isNotEmpty()) {
            lookup.idToSlot[digitsOnly]?.let { return it }
            for ((key, slot) in lookup.idToSlot) {
                if (key.length >= 6 && (trimmed.contains(key, ignoreCase = true) || key.contains(trimmed, ignoreCase = true))) {
                    return slot
                }
            }
        }

        // Fallback for 0/1 slot-based PHONE_ACCOUNT_ID
        return when (trimmed) {
            "0", "sim1", "SIM1", "SIM 1" -> "SIM 1"
            "1", "sim2", "SIM2", "SIM 2" -> "SIM 2"
            else -> null
        }
    }
}
