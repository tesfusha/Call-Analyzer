package com.callanalyzer.eth.calllog

import android.Manifest
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.graphics.Bitmap
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.Paint
import android.graphics.Path
import android.graphics.Rect
import android.graphics.RectF
import android.graphics.Typeface
import android.os.Build
import androidx.core.app.NotificationCompat
import androidx.core.app.NotificationManagerCompat
import androidx.core.content.ContextCompat
import com.callanalyzer.eth.R
import com.callanalyzer.eth.notifications.AppNotificationActionActivity
import com.callanalyzer.eth.notifications.AppNotificationDisplay
import java.util.Calendar
import kotlin.math.max

object NotificationHelper {
    const val CHANNEL_MISSED_CALL_REMINDERS = "missed_call_reminders"
    const val CHANNEL_WISHES_AND_BIRTHDAYS = "wishes_and_birthdays"
    const val CHANNEL_DAILY_SUMMARY = "daily_call_summary"
    const val CHANNEL_GENERAL_ALERTS = "general_alerts"

    const val GROUP_MISSED_CALLS = "com.callanalyzer.eth.GROUP_MISSED_CALLS"
    private const val SUMMARY_ID_MISSED_CALLS = 29_999

    fun ensureChannels(context: Context) {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O) return
        val nm = context.getSystemService(Context.NOTIFICATION_SERVICE) as? NotificationManager ?: return

        val missedChannel = NotificationChannel(
            CHANNEL_MISSED_CALL_REMINDERS,
            "Missed calls",
            NotificationManager.IMPORTANCE_HIGH
        ).apply {
            description = "Follow-up reminders for missed calls and scheduled callbacks."
            enableLights(true)
            enableVibration(true)
        }

        val wishesChannel = NotificationChannel(
            CHANNEL_WISHES_AND_BIRTHDAYS,
            "Wishes and birthdays",
            NotificationManager.IMPORTANCE_HIGH
        ).apply {
            description = "Birthday and Ethiopian holiday wish reminders."
            enableLights(true)
            enableVibration(true)
        }

        val summaryChannel = NotificationChannel(
            CHANNEL_DAILY_SUMMARY,
            "Daily call summary",
            NotificationManager.IMPORTANCE_HIGH
        ).apply {
            description = "Morning summary of yesterday's calls, talk time, and estimated cost."
            enableLights(true)
            enableVibration(true)
        }

        val generalChannel = NotificationChannel(
            CHANNEL_GENERAL_ALERTS,
            "General",
            NotificationManager.IMPORTANCE_DEFAULT
        ).apply {
            description = "Sync updates, milestones, and general alerts."
        }

        nm.createNotificationChannel(missedChannel)
        nm.createNotificationChannel(wishesChannel)
        nm.createNotificationChannel(summaryChannel)
        nm.createNotificationChannel(generalChannel)
    }

    fun isWithinQuietHours(store: CallLogSyncStore): Boolean {
        if (!store.isQuietHoursEnabled()) return false
        val start = store.getQuietStartHour()
        val end = store.getQuietEndHour()
        if (start == end) return false
        val hour = Calendar.getInstance().get(Calendar.HOUR_OF_DAY)
        return if (start < end) {
            hour in start until end
        } else {
            hour >= start || hour < end
        }
    }

    fun canPostNotifications(context: Context): Boolean {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            val granted = ContextCompat.checkSelfPermission(
                context,
                Manifest.permission.POST_NOTIFICATIONS
            ) == PackageManager.PERMISSION_GRANTED
            if (!granted) return false
        }
        return NotificationManagerCompat.from(context).areNotificationsEnabled()
    }

    fun createCategoryIconBitmap(
        context: Context,
        category: String,
        accentColor: Int = 0xFF059669.toInt()
    ): Bitmap {
        val density = context.resources.displayMetrics.density
        val sizePx = (48f * density).toInt().coerceIn(96, 192)
        val bitmap = Bitmap.createBitmap(sizePx, sizePx, Bitmap.Config.ARGB_8888)
        val canvas = Canvas(bitmap)
        val s = sizePx.toFloat()
        val r = s / 2f

        val bgPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
            color = accentColor
            style = Paint.Style.FILL
        }
        canvas.drawCircle(r, r, r, bgPaint)

        val ringPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
            color = Color.argb(48, 255, 255, 255)
            style = Paint.Style.STROKE
            strokeWidth = s * 0.025f
        }
        canvas.drawCircle(r, r, r - s * 0.02f, ringPaint)

        val fillPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
            color = Color.WHITE
            style = Paint.Style.FILL
        }
        val strokePaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
            color = Color.WHITE
            style = Paint.Style.STROKE
            strokeWidth = s * 0.072f
            strokeCap = Paint.Cap.ROUND
            strokeJoin = Paint.Join.ROUND
        }

        when (category.trim().lowercase()) {
            "summary" -> {
                // Bar chart (3 ascending rounded bars + subtle baseline)
                val rad = s * 0.028f
                canvas.drawRoundRect(RectF(s * 0.27f, s * 0.50f, s * 0.38f, s * 0.70f), rad, rad, fillPaint)
                canvas.drawRoundRect(RectF(s * 0.445f, s * 0.29f, s * 0.555f, s * 0.70f), rad, rad, fillPaint)
                canvas.drawRoundRect(RectF(s * 0.62f, s * 0.40f, s * 0.73f, s * 0.70f), rad, rad, fillPaint)
                strokePaint.strokeWidth = s * 0.048f
                canvas.drawLine(s * 0.24f, s * 0.75f, s * 0.76f, s * 0.75f, strokePaint)
            }

            "missed" -> {
                // Missed call: bounced V-arrow above a phone handset arc
                strokePaint.strokeWidth = s * 0.068f
                val arrowPath = Path().apply {
                    moveTo(s * 0.30f, s * 0.33f)
                    lineTo(s * 0.49f, s * 0.49f)
                    lineTo(s * 0.69f, s * 0.30f)
                }
                canvas.drawPath(arrowPath, strokePaint)
                val headPath = Path().apply {
                    moveTo(s * 0.57f, s * 0.30f)
                    lineTo(s * 0.69f, s * 0.30f)
                    lineTo(s * 0.69f, s * 0.42f)
                }
                canvas.drawPath(headPath, strokePaint)
                // Handset silhouette along bottom
                val handset = Path().apply {
                    moveTo(s * 0.24f, s * 0.65f)
                    quadTo(s * 0.50f, s * 0.53f, s * 0.76f, s * 0.65f)
                }
                strokePaint.strokeWidth = s * 0.095f
                canvas.drawPath(handset, strokePaint)
            }

            "schedule" -> {
                // Clock face with alarm bells
                strokePaint.strokeWidth = s * 0.068f
                canvas.drawCircle(s * 0.50f, s * 0.52f, s * 0.23f, strokePaint)
                canvas.drawLine(s * 0.50f, s * 0.52f, s * 0.50f, s * 0.38f, strokePaint)
                canvas.drawLine(s * 0.50f, s * 0.52f, s * 0.60f, s * 0.58f, strokePaint)
                strokePaint.strokeWidth = s * 0.060f
                canvas.drawLine(s * 0.28f, s * 0.32f, s * 0.36f, s * 0.25f, strokePaint)
                canvas.drawLine(s * 0.72f, s * 0.32f, s * 0.64f, s * 0.25f, strokePaint)
            }

            "update" -> {
                // Download / App Update arrow into tray
                strokePaint.strokeWidth = s * 0.072f
                canvas.drawLine(s * 0.50f, s * 0.26f, s * 0.50f, s * 0.58f, strokePaint)
                val chevron = Path().apply {
                    moveTo(s * 0.36f, s * 0.46f)
                    lineTo(s * 0.50f, s * 0.60f)
                    lineTo(s * 0.64f, s * 0.46f)
                }
                canvas.drawPath(chevron, strokePaint)
                val tray = Path().apply {
                    moveTo(s * 0.27f, s * 0.64f)
                    lineTo(s * 0.27f, s * 0.72f)
                    lineTo(s * 0.73f, s * 0.72f)
                    lineTo(s * 0.73f, s * 0.64f)
                }
                canvas.drawPath(tray, strokePaint)
            }

            "birthday" -> {
                // Gift box + ribbon bow
                val rad = s * 0.03f
                canvas.drawRoundRect(RectF(s * 0.27f, s * 0.38f, s * 0.73f, s * 0.47f), rad, rad, fillPaint)
                canvas.drawRoundRect(RectF(s * 0.31f, s * 0.49f, s * 0.475f, s * 0.73f), rad, rad, fillPaint)
                canvas.drawRoundRect(RectF(s * 0.525f, s * 0.49f, s * 0.69f, s * 0.73f), rad, rad, fillPaint)
                strokePaint.strokeWidth = s * 0.055f
                val bowLeft = Path().apply {
                    moveTo(s * 0.50f, s * 0.37f)
                    cubicTo(s * 0.36f, s * 0.37f, s * 0.33f, s * 0.24f, s * 0.44f, s * 0.26f)
                    lineTo(s * 0.50f, s * 0.37f)
                }
                val bowRight = Path().apply {
                    moveTo(s * 0.50f, s * 0.37f)
                    cubicTo(s * 0.64f, s * 0.37f, s * 0.67f, s * 0.24f, s * 0.56f, s * 0.26f)
                    lineTo(s * 0.50f, s * 0.37f)
                }
                canvas.drawPath(bowLeft, strokePaint)
                canvas.drawPath(bowRight, strokePaint)
            }

            "holiday" -> {
                // Festive 4-point sparkle + small secondary sparkle
                val bigStar = Path().apply {
                    moveTo(s * 0.47f, s * 0.23f)
                    quadTo(s * 0.50f, s * 0.47f, s * 0.74f, s * 0.50f)
                    quadTo(s * 0.50f, s * 0.53f, s * 0.47f, s * 0.77f)
                    quadTo(s * 0.44f, s * 0.53f, s * 0.20f, s * 0.50f)
                    quadTo(s * 0.44f, s * 0.47f, s * 0.47f, s * 0.23f)
                    close()
                }
                canvas.drawPath(bigStar, fillPaint)
                val miniStar = Path().apply {
                    moveTo(s * 0.70f, s * 0.22f)
                    quadTo(s * 0.71f, s * 0.30f, s * 0.79f, s * 0.31f)
                    quadTo(s * 0.71f, s * 0.32f, s * 0.70f, s * 0.40f)
                    quadTo(s * 0.69f, s * 0.32f, s * 0.61f, s * 0.31f)
                    quadTo(s * 0.69f, s * 0.30f, s * 0.70f, s * 0.22f)
                    close()
                }
                canvas.drawPath(miniStar, fillPaint)
            }

            "reconnect" -> {
                // Reconnect loop arrows
                strokePaint.strokeWidth = s * 0.068f
                val arcRect = RectF(s * 0.28f, s * 0.28f, s * 0.72f, s * 0.72f)
                canvas.drawArc(arcRect, -155f, 130f, false, strokePaint)
                canvas.drawArc(arcRect, 25f, 130f, false, strokePaint)
                val topHead = Path().apply {
                    moveTo(s * 0.63f, s * 0.30f)
                    lineTo(s * 0.71f, s * 0.39f)
                    lineTo(s * 0.59f, s * 0.42f)
                }
                canvas.drawPath(topHead, strokePaint)
                val botHead = Path().apply {
                    moveTo(s * 0.37f, s * 0.70f)
                    lineTo(s * 0.29f, s * 0.61f)
                    lineTo(s * 0.41f, s * 0.58f)
                }
                canvas.drawPath(botHead, strokePaint)
            }

            "support", "career" -> {
                // Chat / Support / Career bubble
                val bubble = Path().apply {
                    addRoundRect(RectF(s * 0.26f, s * 0.29f, s * 0.74f, s * 0.62f), s * 0.09f, s * 0.09f, Path.Direction.CW)
                }
                canvas.drawPath(bubble, fillPaint)
                val tail = Path().apply {
                    moveTo(s * 0.34f, s * 0.60f)
                    lineTo(s * 0.28f, s * 0.73f)
                    lineTo(s * 0.47f, s * 0.61f)
                    close()
                }
                canvas.drawPath(tail, fillPaint)
                val dotPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
                    color = accentColor
                    style = Paint.Style.FILL
                }
                val dotR = s * 0.036f
                canvas.drawCircle(s * 0.39f, s * 0.455f, dotR, dotPaint)
                canvas.drawCircle(s * 0.50f, s * 0.455f, dotR, dotPaint)
                canvas.drawCircle(s * 0.61f, s * 0.455f, dotR, dotPaint)
            }

            "broadcast" -> {
                // Megaphone announcement icon
                val horn = Path().apply {
                    moveTo(s * 0.25f, s * 0.45f)
                    lineTo(s * 0.61f, s * 0.29f)
                    lineTo(s * 0.61f, s * 0.67f)
                    lineTo(s * 0.25f, s * 0.55f)
                    close()
                }
                canvas.drawPath(horn, fillPaint)
                strokePaint.strokeWidth = s * 0.07f
                canvas.drawLine(s * 0.34f, s * 0.57f, s * 0.39f, s * 0.72f, strokePaint)
                strokePaint.strokeWidth = s * 0.055f
                canvas.drawArc(RectF(s * 0.59f, s * 0.37f, s * 0.76f, s * 0.59f), -50f, 100f, false, strokePaint)
            }

            else -> {
                // Classic Bell icon for general alerts
                val bell = Path().apply {
                    moveTo(s * 0.50f, s * 0.24f)
                    cubicTo(s * 0.36f, s * 0.25f, s * 0.33f, s * 0.38f, s * 0.33f, s * 0.51f)
                    lineTo(s * 0.26f, s * 0.62f)
                    lineTo(s * 0.74f, s * 0.62f)
                    lineTo(s * 0.67f, s * 0.51f)
                    cubicTo(s * 0.67f, s * 0.38f, s * 0.64f, s * 0.25f, s * 0.50f, s * 0.24f)
                    close()
                }
                canvas.drawPath(bell, fillPaint)
                canvas.drawCircle(s * 0.50f, s * 0.70f, s * 0.06f, fillPaint)
            }
        }

        return bitmap
    }

    fun createInitialsAvatarBitmap(
        context: Context,
        label: String,
        accentColor: Int = 0xFF059669.toInt()
    ): Bitmap {
        val density = context.resources.displayMetrics.density
        val sizePx = (48f * density).toInt().coerceIn(96, 192)
        val bitmap = Bitmap.createBitmap(sizePx, sizePx, Bitmap.Config.ARGB_8888)
        val canvas = Canvas(bitmap)

        val bgPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
            color = accentColor
            style = Paint.Style.FILL
        }
        val radius = sizePx / 2f
        canvas.drawCircle(radius, radius, radius, bgPaint)

        val initials = extractInitials(label)
        val textPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
            color = Color.WHITE
            textSize = sizePx * 0.40f
            typeface = Typeface.create(Typeface.DEFAULT, Typeface.BOLD)
            textAlign = Paint.Align.CENTER
        }
        val bounds = Rect()
        textPaint.getTextBounds(initials, 0, initials.length, bounds)
        val textY = radius - bounds.exactCenterY()
        canvas.drawText(initials, radius, textY, textPaint)

        return bitmap
    }

    private fun extractInitials(raw: String): String {
        val trimmed = raw.trim()
        if (trimmed.isEmpty()) return "CA"
        val words = trimmed.split(Regex("\\s+")).filter { word ->
            word.any { it.isLetter() }
        }
        if (words.isNotEmpty()) {
            val first = words.first().firstOrNull { it.isLetter() }?.uppercaseChar() ?: 'C'
            val second = if (words.size > 1) {
                words.last().firstOrNull { it.isLetter() }?.uppercaseChar()
            } else {
                words.first().drop(1).firstOrNull { it.isLetter() }?.uppercaseChar()
            }
            return if (second != null) "$first$second" else "$first"
        }
        val digits = trimmed.filter { it.isDigit() }
        if (digits.length >= 2) {
            return digits.takeLast(2)
        }
        return digits.ifEmpty { "CA" }
    }

    fun showMissedCallReminder(
        context: Context,
        alarm: PendingMissedAlarm
    ): Boolean {
        ensureChannels(context)
        if (!canPostNotifications(context)) return false

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O &&
            context.getSystemService(android.app.NotificationManager::class.java)
                ?.getNotificationChannel(CHANNEL_MISSED_CALL_REMINDERS)?.importance == android.app.NotificationManager.IMPORTANCE_NONE
        ) return false
        val isOutgoing = alarm.isOutgoingUnanswered()
        val label = alarm.displayName?.takeIf { it.isNotBlank() } ?: alarm.number
        val elapsedMinutes = max(1L, (System.currentTimeMillis() - alarm.callTimestampMs) / 60_000L)
        val contentTitle = if (isOutgoing) "Check on $label" else label
        val bodyText = if (isOutgoing) {
            if (alarm.missedCount > 1) {
                "No answer (${alarm.missedCount} tries), last ${elapsedMinutes}m ago. Tap to check on them."
            } else {
                "Didn't answer $elapsedMinutes minute${if (elapsedMinutes == 1L) "" else "s"} ago. Tap to check on them."
            }
        } else if (alarm.missedCount > 1) {
            "${alarm.missedCount} missed calls, last ${elapsedMinutes}m ago. Tap to view or call back."
        } else {
            "Missed call, $elapsedMinutes minute${if (elapsedMinutes == 1L) "" else "s"} ago. Tap to call back."
        }

        val viewIntent = Intent(context, AppNotificationActionActivity::class.java).apply {
            flags = Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_CLEAR_TOP
            putExtra(AppNotificationDisplay.EXTRA_ACTION_ID, "view")
            putExtra(AppNotificationDisplay.EXTRA_NOTIFICATION_ID, alarm.notificationId)
            putExtra(AppNotificationDisplay.EXTRA_ID_KEY, if (isOutgoing) "outgoing_${alarm.callId}" else "missed_${alarm.callId}")
            putExtra(AppNotificationDisplay.EXTRA_TITLE, contentTitle)
            putExtra(AppNotificationDisplay.EXTRA_BODY, bodyText)
            putExtra(AppNotificationDisplay.EXTRA_CATEGORY, "missed")
            putExtra(AppNotificationDisplay.EXTRA_NUMBER, alarm.number)
            putExtra(AppNotificationDisplay.EXTRA_CONTACT_KEY, alarm.normalizedNumber)
        }
        val viewPendingIntent = PendingIntent.getActivity(
            context,
            (alarm.callId.toInt() * 31) + 4,
            viewIntent,
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
        )

        val callbackIntent = Intent(context, CallbackActionActivity::class.java).apply {
            flags = Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_CLEAR_TOP
            putExtra(EXTRA_CALL_ID, alarm.callId)
            putExtra(EXTRA_NOTIFICATION_ID, alarm.notificationId)
            putExtra(EXTRA_NUMBER, alarm.number)
        }
        val callbackPendingIntent = PendingIntent.getActivity(
            context,
            (alarm.callId.toInt() * 31) + 1,
            callbackIntent,
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
        )

        val dismissIntent = Intent(context, MissedCallActionReceiver::class.java).apply {
            action = MissedCallActionReceiver.ACTION_DISMISS
            putExtra(EXTRA_CALL_ID, alarm.callId)
            putExtra(EXTRA_NOTIFICATION_ID, alarm.notificationId)
        }
        val dismissPendingIntent = PendingIntent.getBroadcast(
            context,
            (alarm.callId.toInt() * 31) + 2,
            dismissIntent,
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
        )

        val deleteIntent = Intent(context, MissedCallActionReceiver::class.java).apply {
            action = MissedCallActionReceiver.ACTION_DISMISS
            putExtra(EXTRA_CALL_ID, alarm.callId)
            putExtra(EXTRA_NOTIFICATION_ID, alarm.notificationId)
        }
        val deletePendingIntent = PendingIntent.getBroadcast(
            context,
            (alarm.callId.toInt() * 31) + 3,
            deleteIntent,
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
        )

        val largeIcon = if (isOutgoing) {
            createCategoryIconBitmap(context, "reconnect", 0xFFFF6A00.toInt())
        } else {
            createCategoryIconBitmap(context, "missed", 0xFFE11D48.toInt())
        }

        val builder = NotificationCompat.Builder(context, CHANNEL_MISSED_CALL_REMINDERS)
            .setSmallIcon(R.mipmap.ic_launcher)
            .setLargeIcon(largeIcon)
            .setContentTitle(contentTitle)
            .setContentText(bodyText)
            .setStyle(NotificationCompat.BigTextStyle().bigText(bodyText))
            .setWhen(alarm.callTimestampMs)
            .setShowWhen(true)
            .setPriority(NotificationCompat.PRIORITY_HIGH)
            .setCategory(NotificationCompat.CATEGORY_REMINDER)
            .setGroup(GROUP_MISSED_CALLS)
            .setAutoCancel(true)
            .setContentIntent(viewPendingIntent)
            .setDeleteIntent(deletePendingIntent)
            .addAction(0, if (isOutgoing) "Call again" else "Call back", callbackPendingIntent)
            .addAction(0, "Dismiss", dismissPendingIntent)

        return try {
            NotificationManagerCompat.from(context).notify(alarm.notificationId, builder.build())
            true
        } catch (_: SecurityException) {
            false
        }
    }

    fun refreshMissedCallSummary(context: Context, store: CallLogSyncStore) {
        if (!canPostNotifications(context)) return
        val shownAlarms = store.getPendingAlarms().filter { it.shown }
        if (shownAlarms.size < 2) {
            cancelNotification(context, SUMMARY_ID_MISSED_CALLS)
            return
        }

        val totalCount = shownAlarms.sumOf { it.missedCount.coerceAtLeast(1) }
        val hasOutgoing = shownAlarms.any { it.isOutgoingUnanswered() }
        val hasMissed = shownAlarms.any { !it.isOutgoingUnanswered() }
        val summaryTitle = when {
            hasOutgoing && !hasMissed -> "$totalCount unanswered calls to check on"
            hasOutgoing && hasMissed -> "$totalCount call follow-ups"
            else -> "$totalCount missed calls"
        }
        val inboxStyle = NotificationCompat.InboxStyle().setBigContentTitle(summaryTitle)
        shownAlarms.takeLast(5).forEach { item ->
            val who = item.displayName?.takeIf { it.isNotBlank() } ?: item.number
            val prefix = if (item.isOutgoingUnanswered()) "Check on " else ""
            val suffix = if (item.missedCount > 1) " (${item.missedCount})" else ""
            inboxStyle.addLine("$prefix$who$suffix")
        }

        val summaryBuilder = NotificationCompat.Builder(context, CHANNEL_MISSED_CALL_REMINDERS)
            .setSmallIcon(R.mipmap.ic_launcher)
            .setContentTitle(summaryTitle)
            .setContentText("${shownAlarms.size} contacts waiting for follow-up")
            .setStyle(inboxStyle)
            .setPriority(NotificationCompat.PRIORITY_HIGH)
            .setCategory(NotificationCompat.CATEGORY_REMINDER)
            .setGroup(GROUP_MISSED_CALLS)
            .setGroupSummary(true)
            .setAutoCancel(true)

        try {
            NotificationManagerCompat.from(context).notify(SUMMARY_ID_MISSED_CALLS, summaryBuilder.build())
        } catch (_: SecurityException) {
            // Ignore summary notification permission errors
        }
    }

    fun cancelNotification(context: Context, notificationId: Int) {
        try {
            NotificationManagerCompat.from(context).cancel(notificationId)
        } catch (_: Exception) {
            // Ignore cancellation errors
        }
    }

    const val EXTRA_CALL_ID = "extra_call_id"
    const val EXTRA_NOTIFICATION_ID = "extra_notification_id"
    const val EXTRA_NUMBER = "extra_number"
}
