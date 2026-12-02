package com.callanalyzer.eth.system

import android.app.Activity
import android.content.Context
import android.content.res.Configuration
import android.graphics.Color
import android.os.Build
import android.view.View
import android.view.ViewGroup
import android.view.WindowManager
import androidx.core.view.WindowCompat
import com.getcapacitor.BridgeActivity
import com.getcapacitor.JSObject
import com.getcapacitor.Plugin
import com.getcapacitor.PluginCall
import com.getcapacitor.PluginMethod
import com.getcapacitor.annotation.CapacitorPlugin

/**
 * Synchronizes Android status bar and navigation bar backgrounds and icon contrast
 * with the in-app Bright/Dark theme across both Android <= 14 and Android 15/16+
 * edge-to-edge windows, without colliding with Capacitor's built-in SystemBars plugin.
 */
@CapacitorPlugin(name = "NativeThemeBars")
class NativeThemeBarsPlugin : Plugin() {

    companion object {
        private const val PREFS_NAME = "native_theme_bars_prefs"
        private const val KEY_HAS_SAVED = "has_saved"
        private const val KEY_COLOR = "bar_color"
        private const val KEY_IS_DARK = "is_dark"

        @Volatile
        private var lastColor: Int? = null

        @Volatile
        private var lastIsDark: Boolean? = null

        fun applyBars(activity: Activity, color: Int, isDark: Boolean) {
            lastColor = color
            lastIsDark = isDark
            activity.runOnUiThread {
                try {
                    val window = activity.window
                    @Suppress("DEPRECATION")
                    window.clearFlags(WindowManager.LayoutParams.FLAG_TRANSLUCENT_STATUS)
                    @Suppress("DEPRECATION")
                    window.clearFlags(WindowManager.LayoutParams.FLAG_TRANSLUCENT_NAVIGATION)
                    window.addFlags(WindowManager.LayoutParams.FLAG_DRAWS_SYSTEM_BAR_BACKGROUNDS)

                    // Paint every backdrop layer under the system bars so neither DayNight windowBackground
                    // nor edge-to-edge inset padding ever exposes a mismatched dark/light strip.
                    window.decorView.setBackgroundColor(color)
                    val contentView = window.findViewById<View>(android.R.id.content)
                    contentView?.setBackgroundColor(color)
                    if (contentView is ViewGroup && contentView.childCount > 0) {
                        contentView.getChildAt(0)?.setBackgroundColor(color)
                    }
                    (activity as? BridgeActivity)?.bridge?.webView?.setBackgroundColor(color)

                    @Suppress("DEPRECATION")
                    window.statusBarColor = color
                    @Suppress("DEPRECATION")
                    window.navigationBarColor = color

                    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                        @Suppress("DEPRECATION")
                        window.isStatusBarContrastEnforced = false
                        @Suppress("DEPRECATION")
                        window.isNavigationBarContrastEnforced = false
                    }

                    val controller = WindowCompat.getInsetsController(window, window.decorView)
                    // true = dark icons on bright/light background; false = white icons on dark background
                    controller.isAppearanceLightStatusBars = !isDark
                    controller.isAppearanceLightNavigationBars = !isDark
                } catch (_: Throwable) {
                    // Ignore OEM window quirks
                }
            }
        }

        private fun persistBars(context: Context, color: Int, isDark: Boolean) {
            try {
                context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
                    .edit()
                    .putBoolean(KEY_HAS_SAVED, true)
                    .putInt(KEY_COLOR, color)
                    .putBoolean(KEY_IS_DARK, isDark)
                    .apply()
            } catch (_: Throwable) {
                // Ignore prefs write errors
            }
        }

        fun applySavedOrSystemDefault(activity: Activity) {
            try {
                val prefs = activity.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
                if (prefs.getBoolean(KEY_HAS_SAVED, false)) {
                    val savedColor = prefs.getInt(KEY_COLOR, Color.WHITE)
                    val savedIsDark = prefs.getBoolean(KEY_IS_DARK, false)
                    applyBars(activity, savedColor, savedIsDark)
                    return
                }
            } catch (_: Throwable) {
                // Fallback to configuration default below
            }
            val nightMask = activity.resources.configuration.uiMode and Configuration.UI_MODE_NIGHT_MASK
            val systemDark = nightMask == Configuration.UI_MODE_NIGHT_YES
            val defaultColor = Color.parseColor(if (systemDark) "#111214" else "#FFFFFF")
            applyBars(activity, defaultColor, systemDark)
        }

        fun reapplyIfSet(activity: Activity) {
            val color = lastColor
            val isDark = lastIsDark
            if (color != null && isDark != null) {
                applyBars(activity, color, isDark)
            } else {
                applySavedOrSystemDefault(activity)
            }
        }
    }

    @PluginMethod
    fun setBars(call: PluginCall) {
        val isDark = call.getBoolean("isDark", false) ?: false
        val rawColor = call.getString("color")?.trim().orEmpty()
        val fallbackHex = if (isDark) "#111214" else "#FFFFFF"
        val parsedColor = try {
            Color.parseColor(if (rawColor.isNotEmpty()) rawColor else fallbackHex)
        } catch (_: IllegalArgumentException) {
            Color.parseColor(fallbackHex)
        }

        val currentActivity = activity
        if (currentActivity == null) {
            call.resolve(JSObject().put("applied", false))
            return
        }

        persistBars(currentActivity, parsedColor, isDark)
        applyBars(currentActivity, parsedColor, isDark)
        call.resolve(JSObject().put("applied", true))
    }
}
