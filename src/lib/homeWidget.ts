import { computeBundleStatus, DEFAULT_SIM_SYNC_PREFS } from '@/src/lib/ethiopia';
import { formatEthiopianShort } from '@/src/lib/ethiopianCalendar';
import { translateUi, uiLangToCalendarLang, type UiLang } from '@/src/lib/i18n';
import { triageUnreturnedMissedCalls } from '@/src/lib/reminders';
import type { CallRecord, SimSyncPrefs, VoiceBundles } from '@/src/types/call';

export type WidgetBundleStatusLevel = 'ok' | 'low' | 'expired' | 'none';

/**
 * Privacy-safe snapshot pushed to the native Android Home-Screen Widget.
 * Intentionally contains ZERO phone numbers, caller names, or personal PII.
 */
export interface HomeWidgetSnapshot {
  ecDateLabel: string;
  unreturnedMissedCount: number;
  missedLabel: string;
  missedValueLabel: string;
  bundleLabel: string;
  bundleRemainingLabel: string;
  bundleStatusLevel: WidgetBundleStatusLevel;
  lang: UiLang;
  isDark: boolean;
  updatedAt: number;
}

export function buildHomeWidgetSnapshot(params: {
  calls: CallRecord[];
  dismissedMissedIds: Set<string>;
  favorites?: Set<string>;
  voiceBundles: VoiceBundles;
  simSyncPrefs?: SimSyncPrefs;
  billingMode?: 'per-second' | 'per-minute';
  uiLang: UiLang;
  isDark: boolean;
  now?: Date;
}): HomeWidgetSnapshot {
  const now = params.now ?? new Date();
  const billingMode = params.billingMode ?? 'per-second';
  const simSyncPrefs = params.simSyncPrefs ?? DEFAULT_SIM_SYNC_PREFS;
  const calLang = uiLangToCalendarLang(params.uiLang);
  const rawEc = formatEthiopianShort(now, calLang);
  const ecDateLabel = params.uiLang === 'am' ? `${rawEc} ዓ.ም` : `${rawEc} EC`;

  const triaged = triageUnreturnedMissedCalls(
    params.calls,
    params.dismissedMissedIds,
    params.favorites ?? new Set<string>(),
    now,
  );
  const unreturnedMissedCount = triaged.length;

  const enabledBundleStatuses = (
    [
      { slot: 'SIM 1' as const, bundle: params.voiceBundles.sim1, simEnabled: simSyncPrefs.sim1Enabled },
      { slot: 'SIM 2' as const, bundle: params.voiceBundles.sim2, simEnabled: simSyncPrefs.sim2Enabled },
    ] as const
  )
    .filter((entry) => entry.simEnabled && entry.bundle.enabled)
    .map((entry) =>
      computeBundleStatus(entry.slot, entry.bundle, params.calls, billingMode, now.getTime()),
    );

  let bundleStatusLevel: WidgetBundleStatusLevel = 'none';
  let bundleRemainingLabel = translateUi(params.uiLang, 'widget.noBundle');

  if (enabledBundleStatuses.length > 0) {
    const active = enabledBundleStatuses.filter((b) => !b.isExpired);
    if (active.length === 0) {
      bundleStatusLevel = 'expired';
      bundleRemainingLabel = translateUi(params.uiLang, 'widget.expired');
    } else {
      const totalRemainingMin = Math.max(
        0,
        Math.round(active.reduce((sum, b) => sum + b.remainingMinutes, 0)),
      );
      const anyWarning = active.some((b) => b.isLowMinutes || b.isExpiringSoon);
      bundleStatusLevel = anyWarning ? 'low' : 'ok';
      bundleRemainingLabel = translateUi(params.uiLang, 'widget.minLeft', {
        min: totalRemainingMin,
      });
    }
  }

  return {
    ecDateLabel,
    unreturnedMissedCount,
    missedLabel: translateUi(params.uiLang, 'widget.missedLabel'),
    missedValueLabel:
      unreturnedMissedCount > 0
        ? String(unreturnedMissedCount)
        : translateUi(params.uiLang, 'widget.allClear'),
    bundleLabel: translateUi(params.uiLang, 'widget.bundleLabel'),
    bundleRemainingLabel,
    bundleStatusLevel,
    lang: params.uiLang,
    isDark: params.isDark,
    updatedAt: now.getTime(),
  };
}
