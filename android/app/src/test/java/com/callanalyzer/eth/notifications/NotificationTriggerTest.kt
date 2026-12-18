package com.callanalyzer.eth.notifications

import com.getcapacitor.JSObject
import com.getcapacitor.PluginCall
import org.junit.Assert.assertEquals
import org.junit.Test

class NotificationTriggerTest {
    private fun read(data: JSObject) =
        PluginCall(null, "AppNotifications", "1", "scheduleNotification", data)
            .notificationTriggerAtMs()

    @Test fun fifteenMinuteReminderSurvivesJsonBridge() {
        val now = 1_800_000_000_123L
        val due = now + 15 * 60_000L
        assertEquals(due, read(JSObject("""{"triggerAtMs":$due}""")))
    }

    @Test fun acceptsFloatingPointTimestamp() {
        assertEquals(1_800_000_900_123L, read(JSObject().put("triggerAtMs", 1_800_000_900_123.0)))
    }

    @Test fun missingTimeRemainsInvalid() {
        assertEquals(0L, read(JSObject()))
    }
}
