package com.callanalyzer.eth.system

import android.graphics.Color
import android.os.Build
import android.view.WindowManager
import androidx.core.view.WindowCompat
import com.getcapacitor.JSObject
import com.getcapacitor.Plugin
import com.getcapacitor.PluginCall
import com.getcapacitor.PluginMethod
import com.getcapacitor.annotation.CapacitorPlugin

/**
 * Keeps Android status bar and navigation bar icon contrast synchronized with the
 * in-app theme (Bright vs Dark) regardless of the phone's system-wide dark mode.
 */
@CapacitorPlugin(name = "SystemBars")
class SystemBarsPlugin : Plugin() {

    @PluginMethod
    fun setBars(call: PluginCall) {
        val isDark = call.getBoolean("isDark", true) ?: true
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

        currentActivity.runOnUiThread {
            try {
                val window = currentActivity.window
                @Suppress("DEPRECATION")
                window.clearFlags(WindowManager.LayoutParams.FLAG_TRANSLUCENT_STATUS)
                window.addFlags(WindowManager.LayoutParams.FLAG_DRAWS_SYSTEM_BAR_BACKGROUNDS)

                @Suppress("DEPRECATION")
                window.statusBarColor = parsedColor
                @Suppress("DEPRECATION")
                window.navigationBarColor = parsedColor

                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                    window.isNavigationBarContrastEnforced = false
                }

                val controller = WindowCompat.getInsetsController(window, window.decorView)
                // isAppearanceLightStatusBars = true renders DARK icons for a light/bright background.
                controller.isAppearanceLightStatusBars = !isDark
                controller.isAppearanceLightNavigationBars = !isDark

                call.resolve(JSObject().put("applied", true))
            } catch (_: Throwable) {
                call.resolve(JSObject().put("applied", false))
            }
        }
    }
}
