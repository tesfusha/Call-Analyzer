import { estimateCallCostEtb, type TariffConfig } from '@/src/lib/ethiopia';
import type { CalendarLang, UpcomingHoliday } from '@/src/lib/ethiopianCalendar';
import { isPhoneLikeName } from '@/src/lib/format';
import type { CallRecord } from '@/src/types/call';

export const DEFAULT_MORNING_SUMMARY_HOUR = 8;
export const DEFAULT_HOLIDAY_NOTIFICATION_HOUR = 7;
export const MIN_MORNING_SUMMARY_HOUR = 5;
export const MAX_MORNING_SUMMARY_HOUR = 12;

export type YesterdayCallSummary = {
  dateKey: string;
  totalCalls: number;
  incomingCalls: number;
  outgoingCalls: number;
  missedCalls: number;
  totalDurationSec: number;
  estimatedCostEtb: number;
  title: string;
  body: string;
  badgeLabel: string;
  actionLabel: string;
};

export type HolidayUserGreeting = {
  title: string;
  body: string;
  badgeLabel: string;
  actionLabel: string;
};

export function clampMorningSummaryHour(hour: unknown): number {
  const n = Number(hour);
  // Earlier builds wrote 2 even when the user had never chosen a time.
  if (!Number.isFinite(n) || n < MIN_MORNING_SUMMARY_HOUR) return DEFAULT_MORNING_SUMMARY_HOUR;
  return Math.max(
    MIN_MORNING_SUMMARY_HOUR,
    Math.min(MAX_MORNING_SUMMARY_HOUR, Math.round(n)),
  );
}

export function formatMorningHourLabel(hour: number): string {
  const clamped = clampMorningSummaryHour(hour);
  if (clamped === 12) return '12:00 PM';
  return `${clamped}:00 AM`;
}

export function formatCompactTalkDuration(totalSeconds: number, lang: CalendarLang = 'english'): string {
  const sec = Math.max(0, Math.round(totalSeconds));
  if (sec === 0) return lang === 'amharic' ? '0 ደቂቃ' : '0m';
  if (sec < 60) {
    return lang === 'amharic' ? `${sec} ሰከንድ` : `${sec}s`;
  }
  const totalMinutes = Math.floor(sec / 60);
  const hours = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  if (hours > 0) {
    if (lang === 'amharic') {
      return mins > 0 ? `${hours} ሰዓት ${mins} ደቂቃ` : `${hours} ሰዓት`;
    }
    return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
  }
  return lang === 'amharic' ? `${mins} ደቂቃ` : `${mins}m`;
}

export function toLocalYmd(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Builds a privacy-safe summary of yesterday's call activity (local calendar day).
 * Never includes contact names or phone numbers.
 * Returns null if there were zero calls yesterday so empty days are skipped silently.
 */
export function buildYesterdayCallSummary(
  calls: readonly CallRecord[],
  tariffs: TariffConfig,
  lang: CalendarLang = 'english',
  now: Date = new Date(),
): YesterdayCallSummary | null {
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const yesterdayDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
  const yesterdayStart = yesterdayDate.getTime();
  const dateKey = toLocalYmd(yesterdayDate);

  let totalCalls = 0;
  let incomingCalls = 0;
  let outgoingCalls = 0;
  let missedCalls = 0;
  let totalDurationSec = 0;
  let estimatedCostEtb = 0;

  for (const call of calls) {
    if (call.timestamp < yesterdayStart || call.timestamp >= todayStart) continue;
    totalCalls += 1;
    if (call.direction === 'incoming') incomingCalls += 1;
    else if (call.direction === 'outgoing') outgoingCalls += 1;
    else if (call.direction === 'missed') missedCalls += 1;
    if (call.duration > 0) {
      totalDurationSec += call.duration;
    }
    estimatedCostEtb += estimateCallCostEtb(call, tariffs);
  }

  if (totalCalls === 0) return null;

  const roundedCost = Math.round(estimatedCostEtb * 100) / 100;
  const durationLabel = formatCompactTalkDuration(totalDurationSec, lang);

  if (lang === 'amharic') {
    const parts: string[] = [
      totalCalls === 1 ? '1 ጥሪ' : `${totalCalls} ጥሪዎች`,
      `${durationLabel} ቆይታ`,
    ];
    if (roundedCost > 0) {
      parts.push(`~${roundedCost.toFixed(2)} ብር`);
    }
    if (missedCalls > 0) {
      parts.push(`${missedCalls} ያልተመለሰ`);
    }
    return {
      dateKey,
      totalCalls,
      incomingCalls,
      outgoingCalls,
      missedCalls,
      totalDurationSec,
      estimatedCostEtb: roundedCost,
      title: 'የትናንት የጥሪ ማጠቃለያ',
      body: parts.join(' · '),
      badgeLabel: 'የጠዋት ማጠቃለያ',
      actionLabel: 'ትንታኔ ክፈት',
    };
  }

  const parts: string[] = [
    totalCalls === 1 ? '1 call' : `${totalCalls} calls`,
    `${durationLabel} talk time`,
  ];
  if (roundedCost > 0) {
    parts.push(`~${roundedCost.toFixed(2)} ETB`);
  }
  if (missedCalls > 0) {
    parts.push(`${missedCalls} missed`);
  }

  return {
    dateKey,
    totalCalls,
    incomingCalls,
    outgoingCalls,
    missedCalls,
    totalDurationSec,
    estimatedCostEtb: roundedCost,
    title: "Yesterday's Call Summary",
    body: parts.join(' · '),
    badgeLabel: 'Morning Digest',
    actionLabel: 'Open Analytics',
  };
}

function extractSafeFirstName(rawName: string | null | undefined): string {
  const clean = (rawName ?? '').trim();
  if (!clean || clean.includes('@') || isPhoneLikeName(clean)) return '';
  const first = clean.split(/\s+/)[0] ?? '';
  if (first.length < 2 || first.length > 24) return '';
  return first;
}

/**
 * Builds a warm, personalized Ethiopian holiday greeting addressed to the user.
 */
export function buildHolidayUserGreeting(
  holiday: Pick<UpcomingHoliday, 'name' | 'description'>,
  userName?: string | null,
  lang: CalendarLang = 'english',
): HolidayUserGreeting {
  const firstName = extractSafeFirstName(userName);
  const holidayName = holiday.name.trim();

  if (lang === 'amharic') {
    const title = firstName ? `መልካም ${holidayName} ${firstName}!` : `መልካም ${holidayName}!`;
    return {
      title,
      body: 'ከ Call Analyzer - ETH ሰላም፣ ጤናና ደስታን እንመኝልዎታለን። ለወዳጆችዎ መልካም ምኞት ለመላክ ይጫኑ።',
      badgeLabel: 'የኢትዮጵያ በዓል',
      actionLabel: 'ምኞት ላክ',
    };
  }

  const title = firstName ? `Melkam ${holidayName}, ${firstName}!` : `Melkam ${holidayName}!`;
  return {
    title,
    body: 'Wishing you peace, health, and joy from Call Analyzer - ETH. Tap to send warm holiday wishes to your contacts.',
    badgeLabel: 'Ethiopian Holiday',
    actionLabel: 'Send Wishes',
  };
}

/**
 * Computes the next local timestamp for a daily morning hour (e.g., 2:00 AM).
 */
export function computeNextMorningTriggerMs(
  hour: number = DEFAULT_MORNING_SUMMARY_HOUR,
  now: Date = new Date(),
): number {
  const clampedHour = clampMorningSummaryHour(hour);
  const target = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate(),
    clampedHour,
    0,
    0,
    0,
  );
  if (target.getTime() <= now.getTime()) {
    target.setDate(target.getDate() + 1);
  }
  return target.getTime();
}

/**
 * Computes the local timestamp for a holiday morning greeting (default 7:00 AM on the holiday date).
 */
export function computeHolidayMorningTriggerMs(
  gregorian: { year: number; month: number; day: number },
  hour: number = DEFAULT_HOLIDAY_NOTIFICATION_HOUR,
): number {
  const clampedHour = clampMorningSummaryHour(hour);
  return new Date(
    gregorian.year,
    gregorian.month - 1,
    gregorian.day,
    clampedHour,
    0,
    0,
    0,
  ).getTime();
}
