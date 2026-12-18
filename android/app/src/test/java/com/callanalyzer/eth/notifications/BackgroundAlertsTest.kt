package com.callanalyzer.eth.notifications

import java.util.Calendar
import java.util.TimeZone
import org.json.JSONObject
import org.junit.Assert.*
import org.junit.Test

class BackgroundAlertsTest {
    private fun at(day: Int, hour: Int) = Calendar.getInstance(TimeZone.getTimeZone("Africa/Addis_Ababa")).apply {
        clear()
        set(2026, Calendar.DECEMBER, day, hour, 0)
    }

    @Test fun holidayWakeDoesNotSkipMorningAlerts() {
        val hours = setOf(7, 8)
        assertEquals(at(18, 7).timeInMillis, BackgroundAlerts.nextWake(at(18, 6), hours))
        assertEquals(at(18, 8).timeInMillis, BackgroundAlerts.nextWake(at(18, 7), hours))
        assertEquals(at(19, 7).timeInMillis, BackgroundAlerts.nextWake(at(18, 8), hours))
    }

    @Test fun quietContactBecomesEligibleWithoutOpeningApp() {
        val person = JSONObject().put("connected", at(1, 14).timeInMillis)
            .put("threshold", 14).put("count", 6).put("rhythm", 6)
        assertNull(BackgroundAlerts.quietScore(person, at(14, 8).timeInMillis))
        assertNotNull(BackgroundAlerts.quietScore(person, at(15, 8).timeInMillis))
        person.put("snooze", at(16, 12).timeInMillis)
        assertNull(BackgroundAlerts.quietScore(person, at(16, 8).timeInMillis))
        assertNotNull(BackgroundAlerts.quietScore(person, at(17, 8).timeInMillis))
        person.put("connected", at(17, 10).timeInMillis)
        assertNull(BackgroundAlerts.quietScore(person, at(18, 8).timeInMillis))
        assertNull(BackgroundAlerts.quietScore(person, at(109, 8).timeInMillis))
    }
}
