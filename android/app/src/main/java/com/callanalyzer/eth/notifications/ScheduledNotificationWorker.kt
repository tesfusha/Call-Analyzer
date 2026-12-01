package com.callanalyzer.eth.notifications

import android.content.Context
import androidx.work.ExistingWorkPolicy
import androidx.work.OneTimeWorkRequestBuilder
import androidx.work.WorkManager
import androidx.work.Worker
import androidx.work.WorkerParameters
import com.callanalyzer.eth.calllog.NotificationHelper
import java.util.concurrent.TimeUnit

class ScheduledNotificationWorker(
    appContext: Context,
    workerParams: WorkerParameters
) : Worker(appContext, workerParams) {

    override fun doWork(): Result {
        return try {
            NotificationHelper.ensureChannels(applicationContext)
            AppNotificationDisplay.deliverDueNotifications(applicationContext)
            Result.success()
        } catch (_: Exception) {
            Result.retry()
        }
    }

    companion object {
        private fun workName(id: Int): String = "app_notif_backup_$id"

        fun enqueueBackup(context: Context, id: Int, triggerAtMs: Long) {
            try {
                val delayMs = (triggerAtMs - System.currentTimeMillis()).coerceAtLeast(0L)
                val request = OneTimeWorkRequestBuilder<ScheduledNotificationWorker>()
                    .setInitialDelay(delayMs, TimeUnit.MILLISECONDS)
                    .build()

                WorkManager.getInstance(context.applicationContext).enqueueUniqueWork(
                    workName(id),
                    ExistingWorkPolicy.REPLACE,
                    request
                )
            } catch (_: Exception) {
                // Ignore WorkManager scheduling errors
            }
        }

        fun cancelBackup(context: Context, id: Int) {
            try {
                WorkManager.getInstance(context.applicationContext).cancelUniqueWork(workName(id))
            } catch (_: Exception) {
                // Ignore WorkManager cancellation errors
            }
        }
    }
}
