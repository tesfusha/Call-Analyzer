import { useEffect, useState } from 'react';
import { useCalls } from '@/src/store/CallsContext';
import {
  isNativeCapacitor,
  openExactAlarmSettings,
  showNativeNotification,
} from '@/src/lib/capacitor';
import { getContactKey } from '@/src/lib/contacts';
import { formatMorningHourLabel, clampMorningSummaryHour } from '@/src/lib/dailyDigest';

export function ReminderStatus({ number, compact }: { number?: string; compact?: boolean }) {
  const {
    nativeAlarmReliability: status,
    refreshNativeAlarmReliability,
    notificationsEnabled,
    alertTypePrefs,
    mutedAlertKeys,
    scheduledCalls,
    uiLang,
    requestAlertPermissions,
  } = useCalls();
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

export function NotificationHealth({ manage }: { manage?: () => void }) {
  const {
    nativeAlarmReliability: status,
    alertTypePrefs,
    setAlertTypePrefs,
    notificationsEnabled,
    uiLang,
  } = useCalls();
  const [result, setResult] = useState('');
  const am = uiLang === 'am';
  const test = async () => {
    const sent = await showNativeNotification(
      'health-test',
      'Call Analyzer',
      am ? 'የሙከራ ማሳወቂያ' : 'Test notification received',
    );
    setResult(
      sent
        ? am
          ? 'ማሳወቂያዎን ይመልከቱ'
          : 'Check your notification tray. This tests immediate delivery only.'
        : am
          ? 'አልተላከም'
          : 'Could not send. Check notification permissions.',
    );
  };
  return (
    <section className="rounded-2xl p-4 border border-slate-200 dark:border-white/15 space-y-2 text-sm">
      <h3 className="font-bold text-base">{am ? 'የማሳወቂያ ሁኔታ' : 'Notification health'}</h3>
      {isNativeCapacitor() && (
        <>
          <ReminderStatus />
          <p>
            {am ? 'የባትሪ ቁጠባ' : 'Battery optimization'} ·{' '}
            {status.batteryOptimizationIgnored ? (am ? 'ጠፍቷል' : 'Off') : am ? 'በርቷል' : 'On'}
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={test}
              disabled={!notificationsEnabled || status.notifications !== 'granted'}
              className="rounded-xl px-3 min-h-12 font-semibold bg-[#08246B] text-white dark:bg-white dark:text-slate-900 disabled:opacity-50"
            >
              {am ? 'ሙከራ ላክ' : 'Send test alert'}
            </button>
            {manage && (
              <button type="button" className="min-h-12 underline" onClick={manage}>
                {am ? 'ፈቃዶች' : 'Permissions'}
              </button>
            )}
          </div>
          <p role="status">{result}</p>
        </>
      )}
      <label className="flex items-center flex-wrap justify-between gap-2">
        {am ? 'የጠዋት ማጠቃለያ' : 'Morning summary'}
        <select
          className="min-h-12 px-2 rounded-xl bg-slate-100 dark:bg-slate-800"
          disabled={alertTypePrefs.morningSummary === false}
          value={clampMorningSummaryHour(alertTypePrefs.morningSummaryHour)}
          onChange={(e) =>
            setAlertTypePrefs({ ...alertTypePrefs, morningSummaryHour: Number(e.target.value) })
          }
        >
          {Array.from({ length: 8 }, (_, i) => i + 5).map((hour) => (
            <option key={hour} value={hour}>
              {formatMorningHourLabel(hour)}
            </option>
          ))}
        </select>
      </label>
    </section>
  );
}
