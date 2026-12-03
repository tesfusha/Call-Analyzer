package com.callanalyzer.eth.calllog

import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.telephony.TelephonyManager
import java.util.concurrent.Executors
import java.util.concurrent.TimeUnit

class PhoneStateReceiver : BroadcastReceiver() {
    override fun onReceive(context: Context?, intent: Intent?) {
        if (context == null || intent == null) return
        if (intent.action != TelephonyManager.ACTION_PHONE_STATE_CHANGED) return

        val appContext = context.applicationContext
        val state = intent.getStringExtra(TelephonyManager.EXTRA_STATE)

        // Capture live SIM slot from RINGING / OFFHOOK / IDLE broadcasts so incoming & outgoing calls
        // keep accurate SIM 1 / SIM 2 attribution even on OEMs that omit CallLog SIM columns.
        if (state == TelephonyManager.EXTRA_STATE_RINGING ||
            state == TelephonyManager.EXTRA_STATE_OFFHOOK ||
            state == TelephonyManager.EXTRA_STATE_IDLE
        ) {
            try {
                val detectedSim = CallLogReader.resolveSimFromIntentExtras(appContext, intent)
                if (detectedSim != null) {
                    @Suppress("DEPRECATION")
                    val rawNumber = intent.getStringExtra(TelephonyManager.EXTRA_INCOMING_NUMBER)?.trim().orEmpty()
                    val normalizedNumber = if (rawNumber.isNotEmpty()) PhoneNormalizer.normalize(rawNumber) else ""
                    CallLogSyncStore(appContext).recordRecentCallSim(
                        normalizedNumber = normalizedNumber,
                        simSlot = detectedSim,
                        timestampMs = System.currentTimeMillis()
                    )
                }
            } catch (_: Exception) {
                // Best-effort SIM observation
            }
        }

        if (state != TelephonyManager.EXTRA_STATE_IDLE) return

        // Enqueue a WorkManager one-shot backup in case OEM kills the process before the delay elapses
        CallLogSyncWorker.enqueueOneShot(appContext)

        val pendingResult = goAsync()
        executor.schedule({
            try {
                // Wait briefly for Android's ContactsProvider / CallLog.Calls insert to commit after IDLE
                CallLogSyncEngine.evaluateNewCalls(appContext)
                CallLogSyncPlugin.notifyCallLogChanged()
            } catch (_: Exception) {
                // Handled by WorkManager backup
            } finally {
                pendingResult.finish()
            }
        }, 1500L, TimeUnit.MILLISECONDS)
    }

    companion object {
        private val executor = Executors.newSingleThreadScheduledExecutor()
    }
}
