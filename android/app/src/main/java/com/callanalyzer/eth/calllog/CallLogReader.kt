package com.callanalyzer.eth.calllog

import android.Manifest
import android.content.Context
import android.content.Intent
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

    data class ActiveSimInfo(
        val slot: String,
        val carrierName: String,
        val displayName: String,
        val subscriptionId: Int,
        val mcc: String = "",
        val mnc: String = "",
        val detectedCarrier: String = "other"
    ) {
        fun toJson(): JSONObject = JSONObject().apply {
            put("slot", slot)
            put("carrierName", carrierName)
            put("displayName", displayName)
            put("subscriptionId", subscriptionId)
            put("mcc", mcc)
            put("mnc", mnc)
            put("detectedCarrier", detectedCarrier)
        }
    }

    private fun detectEthiopianCarrier(
        mcc: String,
        mnc: String,
        carrierName: String,
        displayName: String
    ): String {
        val cleanMcc = mcc.trim()
        val cleanMnc = mnc.trim()
        if (cleanMcc == "636") {
            if (cleanMnc == "01" || cleanMnc == "1") return "ETC"
            if (cleanMnc == "02" || cleanMnc == "2") return "SFC"
        }
        val combined = "$carrierName $displayName".lowercase()
        if (
            combined.contains("safaricom") ||
            combined.contains("63602") ||
            combined.contains("636-02") ||
            Regex("\\bsfc\\b").containsMatchIn(combined)
        ) {
            return "SFC"
        }
        if (
            combined.contains("ethio") ||
            combined.contains("63601") ||
            combined.contains("636-01") ||
            Regex("\\betc\\b").containsMatchIn(combined)
        ) {
            return "ETC"
        }
        return "other"
    }

    private val OEM_SIM_COLUMN_CANDIDATES = listOf(
        "simid",
        "sub_id",
        "subscription_id",
        "sim_id",
        "sim_slot",
        "sim_slot_index",
        "phone_account_address",
        "account_id"
    )

    @Volatile
    private var cachedOemSimColumns: List<String>? = null

    private fun getAvailableOemSimColumns(context: Context): List<String> {
        cachedOemSimColumns?.let { return it }
        val discovered = mutableListOf<String>()
        try {
            context.contentResolver.query(
                CallLog.Calls.CONTENT_URI,
                null,
                "1=0",
                null,
                null
            )?.use { cursor ->
                val available = cursor.columnNames.map { it.lowercase() }.toSet()
                for (candidate in OEM_SIM_COLUMN_CANDIDATES) {
                    if (available.contains(candidate.lowercase())) {
                        discovered.add(candidate)
                    }
                }
            }
        } catch (_: Exception) {
            // Fall back safely to standard PHONE_ACCOUNT_ID projection
        }
        cachedOemSimColumns = discovered
        return discovered
    }

    fun getActiveSims(context: Context): List<ActiveSimInfo> {
        if (!hasReadPhoneStatePermission(context)) return emptyList()
        return try {
            val subManager = context.getSystemService(Context.TELEPHONY_SUBSCRIPTION_SERVICE) as? SubscriptionManager
            val subs: List<SubscriptionInfo> = try {
                subManager?.activeSubscriptionInfoList ?: emptyList()
            } catch (_: SecurityException) {
                emptyList()
            }
            subs.sortedBy { it.simSlotIndex }.mapNotNull { info ->
                val slotLabel = when (info.simSlotIndex) {
                    0 -> "SIM 1"
                    1 -> "SIM 2"
                    else -> null
                } ?: return@mapNotNull null
                val carrier = info.carrierName?.toString()?.trim().orEmpty()
                val display = info.displayName?.toString()?.trim().orEmpty()
                val rawMcc = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                    info.mccString?.trim().orEmpty()
                } else {
                    @Suppress("DEPRECATION")
                    info.mcc.takeIf { it > 0 }?.toString().orEmpty()
                }
                val rawMnc = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                    info.mncString?.trim().orEmpty()
                } else {
                    @Suppress("DEPRECATION")
                    info.mnc.takeIf { it > 0 }?.toString()?.padStart(2, '0').orEmpty()
                }
                val normalizedMnc = if (rawMnc.length == 1) "0$rawMnc" else rawMnc
                val detectedCarrier = detectEthiopianCarrier(rawMcc, normalizedMnc, carrier, display)
                ActiveSimInfo(
                    slot = slotLabel,
                    carrierName = carrier.ifEmpty { display },
                    displayName = display.ifEmpty { carrier },
                    subscriptionId = info.subscriptionId,
                    mcc = rawMcc,
                    mnc = normalizedMnc,
                    detectedCarrier = detectedCarrier
                )
            }
        } catch (_: Exception) {
            emptyList()
        }
    }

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
        includeHiddenNumbers: Boolean = false,
        sim1Enabled: Boolean? = null,
        sim2Enabled: Boolean? = null
    ): CallLogPageResult {
        if (!hasReadCallLogPermission(context)) {
            return CallLogPageResult(emptyList(), 0L, 0L, false)
        }

        val simLookup = getSimLookupCached(context)
        val syncStore = CallLogSyncStore(context)
        val effectiveSim1Enabled = sim1Enabled ?: syncStore.isSim1Enabled()
        val effectiveSim2Enabled = sim2Enabled ?: syncStore.isSim2Enabled()
        val oemSimColumns = getAvailableOemSimColumns(context)
        val fullProjection = (
            listOf(
                CallLog.Calls._ID,
                CallLog.Calls.NUMBER,
                CallLog.Calls.CACHED_NAME,
                CallLog.Calls.TYPE,
                CallLog.Calls.DATE,
                CallLog.Calls.DURATION,
                CallLog.Calls.PHONE_ACCOUNT_ID,
                CallLog.Calls.NUMBER_PRESENTATION
            ) + oemSimColumns
        ).distinct().toTypedArray()
        val standardProjection = arrayOf(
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
                try {
                    context.contentResolver.query(
                        CallLog.Calls.CONTENT_URI,
                        standardProjection,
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
            val oemIdxPairs = oemSimColumns.mapNotNull { col ->
                val idx = cursor.getColumnIndex(col)
                if (idx >= 0) col to idx else null
            }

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
                val sim = resolveSimSlotForRow(
                    cursor = cursor,
                    phoneAccountId = phoneAccountId,
                    oemIdxPairs = oemIdxPairs,
                    normalizedNumber = normalizedNumber,
                    timestamp = timestamp,
                    lookup = simLookup,
                    store = syncStore
                )
                if ((sim == "SIM 1" && !effectiveSim1Enabled) || (sim == "SIM 2" && !effectiveSim2Enabled)) {
                    continue
                }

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

        val simLookup = getSimLookupCached(context)
        val syncStore = CallLogSyncStore(context)
        val oemSimColumns = getAvailableOemSimColumns(context)
        val fullProjection = (
            listOf(
                CallLog.Calls._ID,
                CallLog.Calls.NUMBER,
                CallLog.Calls.CACHED_NAME,
                CallLog.Calls.TYPE,
                CallLog.Calls.DATE,
                CallLog.Calls.DURATION,
                CallLog.Calls.PHONE_ACCOUNT_ID
            ) + oemSimColumns
        ).distinct().toTypedArray()
        val standardProjection = arrayOf(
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
                try {
                    context.contentResolver.query(
                        CallLog.Calls.CONTENT_URI,
                        standardProjection,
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
            }
            if (cursor == null) return emptyList()

            val idIdx = cursor.getColumnIndex(CallLog.Calls._ID)
            val numIdx = cursor.getColumnIndex(CallLog.Calls.NUMBER)
            val nameIdx = cursor.getColumnIndex(CallLog.Calls.CACHED_NAME)
            val typeIdx = cursor.getColumnIndex(CallLog.Calls.TYPE)
            val dateIdx = cursor.getColumnIndex(CallLog.Calls.DATE)
            val durIdx = cursor.getColumnIndex(CallLog.Calls.DURATION)
            val acctIdx = cursor.getColumnIndex(CallLog.Calls.PHONE_ACCOUNT_ID)
            val oemIdxPairs = oemSimColumns.mapNotNull { col ->
                val idx = cursor.getColumnIndex(col)
                if (idx >= 0) col to idx else null
            }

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
                val normalizedNumber = PhoneNormalizer.normalize(number)
                val phoneAccountId = if (acctIdx >= 0) cursor.getString(acctIdx) else null
                val sim = resolveSimSlotForRow(
                    cursor = cursor,
                    phoneAccountId = phoneAccountId,
                    oemIdxPairs = oemIdxPairs,
                    normalizedNumber = normalizedNumber,
                    timestamp = timestamp,
                    lookup = simLookup,
                    store = syncStore
                )
                if (!syncStore.isSimEnabled(sim)) {
                    continue
                }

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
        val orderedIds: List<String>,
        val activeSlotCount: Int = 0,
        val singleActiveSlot: String? = null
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
        val activeSlots = linkedSetOf<String>()
        val labelCounts = mutableMapOf<String, MutableSet<String>>()
        if (!hasReadPhoneStatePermission(context)) {
            return SimLookup(map, orderedIds, 0, null)
        }

        fun registerUniqueLabel(raw: String?, slot: String) {
            val clean = raw?.trim()?.lowercase()?.takeIf { it.length >= 2 } ?: return
            labelCounts.getOrPut(clean) { mutableSetOf() }.add(slot)
        }

        fun registerNumberTokens(raw: String?, slot: String) {
            val trimmed = raw?.trim().orEmpty()
            if (trimmed.isEmpty()) return
            map[trimmed] = slot
            val norm = PhoneNormalizer.normalize(trimmed)
            if (norm.length >= 7) {
                map[norm] = slot
            }
            val digits = trimmed.replace(Regex("[^0-9]"), "")
            if (digits.length >= 9) {
                map[digits] = slot
                map[digits.takeLast(9)] = slot
            }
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

                activeSlots.add(slotLabel)
                val subIdStr = info.subscriptionId.toString()
                map[subIdStr] = slotLabel
                orderedIds.add(subIdStr)

                val iccId = info.iccId?.trim()
                if (!iccId.isNullOrEmpty()) {
                    map[iccId] = slotLabel
                    map[iccId.lowercase()] = slotLabel
                    map[iccId.uppercase()] = slotLabel
                }

                @Suppress("DEPRECATION")
                registerNumberTokens(info.number, slotLabel)
                registerUniqueLabel(info.carrierName?.toString(), slotLabel)
                registerUniqueLabel(info.displayName?.toString(), slotLabel)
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

                val phoneAccount = try {
                    telecom?.getPhoneAccount(handle)
                } catch (_: Exception) {
                    null
                }

                if (resolvedSlot == null && phoneAccount != null) {
                    val addr = phoneAccount.address?.schemeSpecificPart?.trim()
                    if (!addr.isNullOrEmpty()) {
                        resolvedSlot = map[addr]
                            ?: map[PhoneNormalizer.normalize(addr)]
                            ?: addr.replace(Regex("[^0-9]"), "").takeIf { it.length >= 9 }?.let { map[it.takeLast(9)] }
                    }
                }

                if (resolvedSlot == null && index in 0..1 && accounts.size <= 2) {
                    resolvedSlot = if (index == 0) "SIM 1" else "SIM 2"
                }

                if (resolvedSlot != null) {
                    activeSlots.add(resolvedSlot)
                    map[handleId] = resolvedSlot
                    map[handleId.lowercase()] = resolvedSlot
                    if (phoneAccount != null) {
                        registerNumberTokens(phoneAccount.address?.schemeSpecificPart, resolvedSlot)
                        registerUniqueLabel(phoneAccount.label?.toString(), resolvedSlot)
                    }
                }
            }

            // Only add carrier/display labels when they uniquely identify a single SIM slot
            for ((label, slots) in labelCounts) {
                if (slots.size == 1 && !map.containsKey(label)) {
                    map[label] = slots.first()
                }
            }
        } catch (_: Exception) {
            // Fall back to empty lookup
        }

        val singleSlot = if (activeSlots.size == 1) activeSlots.first() else null
        return SimLookup(map, orderedIds, activeSlots.size, singleSlot)
    }

    fun resolveSimFromIntentExtras(context: Context, intent: Intent): String? {
        val extras = intent.extras ?: return null
        val lookup = getSimLookupCached(context)
        val candidateKeys = listOf(
            "subscription",
            "android.telephony.extra.SUBSCRIPTION_INDEX",
            "android.telecom.extra.SUBSCRIPTION_ID",
            "sub_id",
            "subscription_id",
            "simId",
            "sim_id",
            "simid",
            "slot",
            "sim_slot",
            "sim_slot_index",
            "com.android.phone.extra.slot",
            "phone",
            "phone_id"
        )
        for (key in candidateKeys) {
            if (!extras.containsKey(key)) continue
            @Suppress("DEPRECATION")
            val raw = extras.get(key) ?: continue
            val valueStr = when (raw) {
                is Number -> raw.toLong().toString()
                is String -> raw.trim()
                else -> raw.toString().trim()
            }
            if (valueStr.isEmpty() || valueStr == "-1") continue
            val resolved = resolveSimFromColumn(key, valueStr, lookup)
            if (resolved != null) return resolved
        }
        return if (lookup.activeSlotCount == 1) lookup.singleActiveSlot else null
    }

    private fun resolveSimSlotForRow(
        cursor: Cursor,
        phoneAccountId: String?,
        oemIdxPairs: List<Pair<String, Int>>,
        normalizedNumber: String,
        timestamp: Long,
        lookup: SimLookup,
        store: CallLogSyncStore
    ): String? {
        // 1. Standard Android PHONE_ACCOUNT_ID
        resolveSimSlot(phoneAccountId, lookup)?.let { return it }

        // 2. OEM-specific SIM columns (Samsung, Tecno/Infinix HiOS/XOS, Xiaomi MIUI/HyperOS, Huawei, MediaTek)
        for ((colName, colIdx) in oemIdxPairs) {
            val rawVal = try {
                cursor.getString(colIdx)?.trim()
            } catch (_: Exception) {
                null
            }
            if (!rawVal.isNullOrEmpty() && rawVal != "-1") {
                resolveSimFromColumn(colName, rawVal, lookup)?.let { return it }
            }
        }

        // 3. Live PhoneStateReceiver SIM cache for recent incoming/outgoing calls
        store.findRecentCallSim(normalizedNumber, timestamp)?.let { return it }

        // 4. Single active SIM fallback
        if (lookup.activeSlotCount == 1) {
            return lookup.singleActiveSlot
        }
        return null
    }

    private fun resolveSimFromColumn(columnName: String, rawValue: String?, lookup: SimLookup): String? {
        if (rawValue.isNullOrBlank()) return null
        val trimmed = rawValue.trim()
        val colLower = columnName.lowercase()

        // Explicit 0-based slot index columns always map 0 -> SIM 1, 1 -> SIM 2
        if (colLower.contains("slot") || colLower == "phone" || colLower == "phone_id") {
            return when (trimmed) {
                "0" -> "SIM 1"
                "1" -> "SIM 2"
                else -> resolveSimSlot(trimmed, lookup)
            }
        }

        // First match real subscriptionId / ICCID / PhoneAccountHandle / carrier label
        resolveSimSlot(trimmed, lookup)?.let { return it }

        // For 1-based OEM simid / sim_id columns (when not matched as a subscriptionId)
        if (colLower == "simid" || colLower == "sim_id") {
            return when (trimmed) {
                "1" -> "SIM 1"
                "2" -> "SIM 2"
                else -> null
            }
        }
        return null
    }

    private fun resolveSimSlot(phoneAccountId: String?, lookup: SimLookup): String? {
        if (phoneAccountId.isNullOrBlank()) return null
        val trimmed = phoneAccountId.trim()

        lookup.idToSlot[trimmed]?.let { return it }
        lookup.idToSlot[trimmed.lowercase()]?.let { return it }

        // Check substring/ICCID/number prefix/suffix match (some OEMs strip trailing check digit or add prefixes like "E:"/"sub:")
        val digitsOnly = trimmed.replace(Regex("[^0-9]"), "")
        if (digitsOnly.isNotEmpty()) {
            lookup.idToSlot[digitsOnly]?.let { return it }
            if (digitsOnly.length >= 9) {
                lookup.idToSlot[digitsOnly.takeLast(9)]?.let { return it }
            }
            for ((key, slot) in lookup.idToSlot) {
                if (key.length >= 6 && (trimmed.contains(key, ignoreCase = true) || key.contains(trimmed, ignoreCase = true))) {
                    return slot
                }
            }
        }

        // Fallback for 0/1 slot-based PHONE_ACCOUNT_ID
        return when (trimmed.lowercase()) {
            "0", "sim1", "sim 1", "slot0", "slot 0" -> "SIM 1"
            "1", "sim2", "sim 2", "slot1", "slot 1" -> "SIM 2"
            else -> null
        }
    }
}
