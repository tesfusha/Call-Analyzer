import { useEffect } from 'react';

import {
  isNativeCapacitor,
  openExactAlarmSettings,
} from '@/src/lib/capacitor';
import { getContactKey } from '@/src/lib/contacts';

import { useI18n, useCallsData, useAlerts } from '@/src/store/callsSlices';
export function ReminderStatus({ number, compact }: { number?: string; compact?: boolean }) {
  const { uiLang } = useI18n();
  const { scheduledCalls } = useCallsData();
  const {
    nativeAlarmReliability: status,
    refreshNativeAlarmReliability,
    notificationsEnabled,
    alertTypePrefs,
    mutedAlertKeys,
    requestAlertPermissions,
  } = useAlerts();
  const am = uiLang === 'am';
  const native = isNativeCapacitor();
  useEffect(() => {
    if (!native) return;
    const refresh = () => {
      if (!document.hidden) void refreshNativeAlarmReliability();
    };
    refresh();
    document.addEventListener('visibilitychange', refresh);
    window.addEventListener('focus', refresh);
    return () => {
      document.removeEventListener('visibilitychange', refresh);
      window.removeEventListener('focus', refresh);
    };
  }, [native, refreshNativeAlarmReliability]);
  const key = number ? getContactKey(number) : '';
  const next =
    key &&
    scheduledCalls
      .filter(
        (item) =>
          item.status === 'pending' &&
          getContactKey(item.number) === key &&
          item.scheduledFor > Date.now(),
      )
      .sort((a, b) => a.scheduledFor - b.scheduledFor)[0];
  const off = !notificationsEnabled || !alertTypePrefs.scheduledCalls;
  const muted = key && mutedAlertKeys.includes(`contact:${key}`);
  const blocked = status.notifications !== 'granted';
  const precise = status.exactAlarm === 'granted';
  const showAccess = !compact || off || muted || (precise && !blocked);
  return (
    <div className="text-sm leading-5 space-y-1">
      {next && (
        <p className="font-semibold">
          {am ? 'ቀጣይ ማስታወሻ' : 'Already scheduled'} ·{' '}
          {new Date(next.scheduledFor).toLocaleString([], {
            month: 'short',
            day: 'numeric',
            hour: 'numeric',
            minute: '2-digit',
          })}
        </p>
      )}
      {native && showAccess && (
        <p role="status" className="text-slate-700 dark:text-slate-200">
          {off
            ? am
              ? 'ማሳወቂያዎች ጠፍተዋል'
              : 'Scheduled alerts are off in Settings'
            : muted
              ? am
                ? 'ይህ እውቂያ ድምጸ ከል ነው'
                : 'This contact is muted'
              : !status.ready
                ? am
                  ? 'በማረጋገጥ ላይ'
                  : 'Checking alarm access…'
                : blocked
                  ? am
                    ? 'ማሳወቂያ አልተፈቀደም'
                    : 'Notifications blocked'
                  : precise
                    ? am
                      ? 'ትክክለኛ ሰዓት ተፈቅዷል'
                      : 'Precise reminders enabled'
                    : am
                      ? 'ማሳወቂያው ሊዘገይ ይችላል'
                      : 'Reminder may be delayed'}
        </p>
      )}
      {native && !compact && status.ready && !off && !muted && (blocked || !precise) && (
        <button
          type="button"
          className="min-h-12 underline font-semibold"
          onClick={() => {
            if (blocked) void requestAlertPermissions().then(() => refreshNativeAlarmReliability());
            else void openExactAlarmSettings();
          }}
        >
          {blocked
            ? am
              ? 'ማሳወቂያ ፍቀድ'
              : 'Allow notifications'
            : am
              ? 'ትክክለኛ ሰዓት ፍቀድ'
              : 'Allow precise reminders'}
        </button>
      )}
    </div>
  );
}
