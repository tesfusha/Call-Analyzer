package com.callanalyzer.eth.widget

import android.app.PendingIntent
import android.appwidget.AppWidgetManager
import android.appwidget.AppWidgetProvider
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.content.res.Configuration
import android.graphics.Color
import android.net.Uri
import android.widget.RemoteViews
import com.callanalyzer.eth.MainActivity
import com.callanalyzer.eth.R

/**
 * Lightweight, privacy-safe Android Home-Screen Widget for Call Analyzer - ETH.
 * Displays Today's Ethiopian Date (EC), Unreturned Missed Calls count, and
 * Remaining Voice Bundle minutes with Bright/Dark and EN/Amharic parity.
 * Zero phone numbers or caller PII are ever stored or rendered on the home screen.
 */
class CallSummaryWidgetProvider : AppWidgetProvider() {

    override fun onUpdate(
        context: Context,
        appWidgetManager: AppWidgetManager,
        appWidgetIds: IntArray,
    ) {
        for (appWidgetId in appWidgetIds) {
            updateWidget(context, appWidgetManager, appWidgetId)
        }
    }

    override fun onReceive(context: Context, intent: Intent) {
        super.onReceive(context, intent)
        val action = intent.action ?: return
        if (
            action == Intent.ACTION_DATE_CHANGED ||
            action == Intent.ACTION_TIMEZONE_CHANGED ||
            action == Intent.ACTION_TIME_CHANGED ||
            action == ACTION_REFRESH_WIDGET
        ) {
            refreshAllWidgets(context)
        }
    }

    companion object {
        const val PREFS_NAME = "ca_eth_home_widget_v1"
        const val ACTION_REFRESH_WIDGET = "com.callanalyzer.eth.widget.ACTION_REFRESH"

        const val KEY_EC_DATE = "ec_date_label"
        const val KEY_MISSED_COUNT = "unreturned_missed_count"
        const val KEY_MISSED_LABEL = "missed_label"
        const val KEY_MISSED_VALUE = "missed_value_label"
        const val KEY_BUNDLE_LABEL = "bundle_label"
        const val KEY_BUNDLE_VALUE = "bundle_remaining_label"
        const val KEY_BUNDLE_LEVEL = "bundle_status_level"
        const val KEY_LANG = "lang"
        const val KEY_IS_DARK = "is_dark"
        const val KEY_HAS_THEME = "has_theme"
        const val KEY_UPDATED_AT = "updated_at"

        fun getActiveWidgetIds(context: Context): IntArray {
            val manager = AppWidgetManager.getInstance(context)
            val component = ComponentName(context, CallSummaryWidgetProvider::class.java)
            return manager.getAppWidgetIds(component)
        }

        fun refreshAllWidgets(context: Context) {
            val manager = AppWidgetManager.getInstance(context)
            val ids = getActiveWidgetIds(context)
            for (id in ids) {
                updateWidget(context, manager, id)
            }
        }

        private fun buildLaunchIntent(context: Context, deepLinkUri: String?, requestCode: Int): PendingIntent {
            val intent = if (deepLinkUri != null) {
                Intent(Intent.ACTION_VIEW, Uri.parse(deepLinkUri), context, MainActivity::class.java)
            } else {
                Intent(context, MainActivity::class.java)
            }.apply {
                flags = Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_CLEAR_TOP or Intent.FLAG_ACTIVITY_SINGLE_TOP
            }
            return PendingIntent.getActivity(
                context,
                requestCode,
                intent,
                PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE,
            )
        }

        fun updateWidget(
            context: Context,
            appWidgetManager: AppWidgetManager,
            appWidgetId: Int,
        ) {
            val prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
            val lang = prefs.getString(KEY_LANG, "en") ?: "en"
            val isAmharic = lang == "am"

            val hasSavedTheme = prefs.getBoolean(KEY_HAS_THEME, false)
            val systemDark =
                (context.resources.configuration.uiMode and Configuration.UI_MODE_NIGHT_MASK) ==
                    Configuration.UI_MODE_NIGHT_YES
            val isDark = if (hasSavedTheme) prefs.getBoolean(KEY_IS_DARK, systemDark) else systemDark

            val ecDate = prefs.getString(KEY_EC_DATE, null)?.takeIf { it.isNotBlank() }
                ?: if (isAmharic) "የኢትዮጵያ ቀን መቁጠሪያ" else "Ethiopian Calendar"
            val missedCount = prefs.getInt(KEY_MISSED_COUNT, 0).coerceAtLeast(0)
            val missedLabel = prefs.getString(KEY_MISSED_LABEL, null)?.takeIf { it.isNotBlank() }
                ?: if (isAmharic) "ያልተመለሱ" else "Missed"
            val missedValue = prefs.getString(KEY_MISSED_VALUE, null)?.takeIf { it.isNotBlank() }
                ?: if (missedCount > 0) missedCount.toString() else if (isAmharic) "ሁሉም ተመልሷል" else "All clear"
            val bundleLabel = prefs.getString(KEY_BUNDLE_LABEL, null)?.takeIf { it.isNotBlank() }
                ?: if (isAmharic) "የድምጽ ጥቅል" else "Voice Bundle"
            val bundleValue = prefs.getString(KEY_BUNDLE_VALUE, null)?.takeIf { it.isNotBlank() }
                ?: if (isAmharic) "ጥቅል የለም" else "No bundle"
            val bundleLevel = prefs.getString(KEY_BUNDLE_LEVEL, "none") ?: "none"

            val views = RemoteViews(context.packageName, R.layout.widget_call_summary)

            // Surface & tile drawables (Bright vs Dark parity)
            views.setInt(
                R.id.widget_root,
                "setBackgroundResource",
                if (isDark) R.drawable.widget_bg_dark else R.drawable.widget_bg_light,
            )
            val tileBg = if (isDark) R.drawable.widget_tile_dark else R.drawable.widget_tile_light
            views.setInt(R.id.widget_missed_tile, "setBackgroundResource", tileBg)
            views.setInt(R.id.widget_bundle_tile, "setBackgroundResource", tileBg)

            // Typography & semantic colors
            val titleColor = if (isDark) Color.parseColor("#FFFFFF") else Color.parseColor("#08246B")
            val mutedColor = if (isDark) Color.parseColor("#A1A8B3") else Color.parseColor("#4B5563")
            val accentOrange = Color.parseColor("#FF6A00")
            val okGreen = Color.parseColor(if (isDark) "#34D399" else "#059669")
            val warnAmber = Color.parseColor(if (isDark) "#FBBF24" else "#D97706")
            val alertRed = Color.parseColor(if (isDark) "#F87171" else "#DC2626")

            views.setTextViewText(R.id.widget_app_title, "Call Analyzer · ETH")
            views.setTextColor(R.id.widget_app_title, mutedColor)

            views.setTextViewText(R.id.widget_ec_date, ecDate)
            views.setTextColor(R.id.widget_ec_date, titleColor)

            views.setTextViewText(R.id.widget_missed_label, missedLabel)
            views.setTextColor(R.id.widget_missed_label, mutedColor)
            views.setTextViewText(R.id.widget_missed_value, missedValue)
            views.setTextColor(
                R.id.widget_missed_value,
                if (missedCount > 0) accentOrange else okGreen,
            )

            views.setTextViewText(R.id.widget_bundle_label, bundleLabel)
            views.setTextColor(R.id.widget_bundle_label, mutedColor)
            views.setTextViewText(R.id.widget_bundle_value, bundleValue)
            views.setTextColor(
                R.id.widget_bundle_value,
                when (bundleLevel) {
                    "expired" -> alertRed
                    "low" -> warnAmber
                    "ok" -> titleColor
                    else -> mutedColor
                },
            )

            // Tap targets wired to existing MainActivity shortcut intents
            views.setOnClickPendingIntent(
                R.id.widget_root,
                buildLaunchIntent(context, null, 4100 + appWidgetId),
            )
            views.setOnClickPendingIntent(
                R.id.widget_header_row,
                buildLaunchIntent(context, "callanalyzer://shortcut/calendar", 4200 + appWidgetId),
            )
            views.setOnClickPendingIntent(
                R.id.widget_missed_tile,
                buildLaunchIntent(context, "callanalyzer://shortcut/reminders", 4300 + appWidgetId),
            )
            views.setOnClickPendingIntent(
                R.id.widget_bundle_tile,
                buildLaunchIntent(context, "callanalyzer://shortcut/usage", 4400 + appWidgetId),
            )

            appWidgetManager.updateAppWidget(appWidgetId, views)
        }
    }
}
