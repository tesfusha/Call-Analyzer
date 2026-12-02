package com.callanalyzer.eth.widget

import android.appwidget.AppWidgetManager
import android.content.ComponentName
import android.content.Context
import android.os.Build
import com.getcapacitor.JSObject
import com.getcapacitor.Plugin
import com.getcapacitor.PluginCall
import com.getcapacitor.PluginMethod
import com.getcapacitor.annotation.CapacitorPlugin

/**
 * Capacitor bridge plugin allowing the web layer to push privacy-safe summary metrics
 * (Ethiopian Date, unreturned missed call count, remaining voice bundle minutes,
 * UI language, and Bright/Dark theme) into the native Android Home-Screen Widget.
 */
@CapacitorPlugin(name = "HomeWidgetBridge")
class HomeWidgetBridgePlugin : Plugin() {

    @PluginMethod
    fun updateSnapshot(call: PluginCall) {
        val ctx = context ?: run {
            call.resolve(JSObject().put("updated", false))
            return
        }

        val ecDateLabel = (call.getString("ecDateLabel") ?: "").trim().take(64)
        val missedCount = (call.getInt("unreturnedMissedCount") ?: 0).coerceIn(0, 9999)
        val missedLabel = (call.getString("missedLabel") ?: "").trim().take(32)
        val missedValueLabel = (call.getString("missedValueLabel") ?: "").trim().take(32)
        val bundleLabel = (call.getString("bundleLabel") ?: "").trim().take(32)
        val bundleRemainingLabel = (call.getString("bundleRemainingLabel") ?: "").trim().take(32)
        val bundleStatusLevel = when (call.getString("bundleStatusLevel")) {
            "ok", "low", "expired", "none" -> call.getString("bundleStatusLevel")!!
            else -> "none"
        }
        val lang = if (call.getString("lang") == "am") "am" else "en"
        val isDark = call.getBoolean("isDark", false) ?: false
        val updatedAt = System.currentTimeMillis()

        try {
            ctx.getSharedPreferences(CallSummaryWidgetProvider.PREFS_NAME, Context.MODE_PRIVATE)
                .edit()
                .putString(CallSummaryWidgetProvider.KEY_EC_DATE, ecDateLabel)
                .putInt(CallSummaryWidgetProvider.KEY_MISSED_COUNT, missedCount)
                .putString(CallSummaryWidgetProvider.KEY_MISSED_LABEL, missedLabel)
                .putString(CallSummaryWidgetProvider.KEY_MISSED_VALUE, missedValueLabel)
                .putString(CallSummaryWidgetProvider.KEY_BUNDLE_LABEL, bundleLabel)
                .putString(CallSummaryWidgetProvider.KEY_BUNDLE_VALUE, bundleRemainingLabel)
                .putString(CallSummaryWidgetProvider.KEY_BUNDLE_LEVEL, bundleStatusLevel)
                .putString(CallSummaryWidgetProvider.KEY_LANG, lang)
                .putBoolean(CallSummaryWidgetProvider.KEY_IS_DARK, isDark)
                .putBoolean(CallSummaryWidgetProvider.KEY_HAS_THEME, true)
                .putLong(CallSummaryWidgetProvider.KEY_UPDATED_AT, updatedAt)
                .apply()

            CallSummaryWidgetProvider.refreshAllWidgets(ctx)
            val count = CallSummaryWidgetProvider.getActiveWidgetIds(ctx).size
            call.resolve(
                JSObject()
                    .put("updated", true)
                    .put("widgetCount", count),
            )
        } catch (_: Throwable) {
            call.resolve(JSObject().put("updated", false))
        }
    }

    @PluginMethod
    fun getStatus(call: PluginCall) {
        val ctx = context ?: run {
            call.resolve(
                JSObject()
                    .put("supported", false)
                    .put("widgetCount", 0)
                    .put("canPinWidget", false),
            )
            return
        }

        val count = try {
            CallSummaryWidgetProvider.getActiveWidgetIds(ctx).size
        } catch (_: Throwable) {
            0
        }
        val canPin = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            try {
                AppWidgetManager.getInstance(ctx).isRequestPinAppWidgetSupported
            } catch (_: Throwable) {
                false
            }
        } else {
            false
        }

        call.resolve(
            JSObject()
                .put("supported", true)
                .put("widgetCount", count)
                .put("canPinWidget", canPin),
        )
    }

    @PluginMethod
    fun requestPinWidget(call: PluginCall) {
        val ctx = context ?: run {
            call.resolve(JSObject().put("requested", false))
            return
        }
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O) {
            call.resolve(JSObject().put("requested", false).put("reason", "unsupported_os"))
            return
        }

        val manager = AppWidgetManager.getInstance(ctx)
        if (!manager.isRequestPinAppWidgetSupported) {
            call.resolve(JSObject().put("requested", false).put("reason", "launcher_unsupported"))
            return
        }

        val provider = ComponentName(ctx, CallSummaryWidgetProvider::class.java)
        val requested = try {
            manager.requestPinAppWidget(provider, null, null)
        } catch (_: Throwable) {
            false
        }
        call.resolve(JSObject().put("requested", requested))
    }
}
