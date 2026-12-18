import { getContactKey } from '@/src/lib/contacts';
import {
  estimateCallCostEtb,
  formatEtb,
  isHiddenCallerNumber,
  normaliseEthPhone,
  type TariffConfig,
} from '@/src/lib/ethiopia';
import { formatDuration } from '@/src/lib/format';
import { eatDateDiffDays, toEatDateString } from '@/src/lib/gamification';
import { EAT_UTC_OFFSET_MS } from '@/src/lib/gamificationConstants';
import { formatDisplayNameOrPhone } from '@/src/lib/security';
import { computeTotals, filterByRange, topByDuration } from '@/src/lib/stats';
import type { CallRecord, ContactProfile } from '@/src/types/call';

export const DORMANT_DAYS = 90;

export type QuietContact = {
  contactKey: string;
  number: string;
  name: string;
  tag: string;
  isFavorite: boolean;
  typicalIntervalDays: number | null;
  daysSinceLast: number;
  overdueDays: number;
  overdueRatio: number;
  lastTimestamp: number;
  callCount: number;
  priorityScore: number;
  isDormant: boolean;
};

export type QuietContactsAnalysis = {
  active: QuietContact[];
  dormant: QuietContact[];
};

const MS_PER_DAY = 86_400_000;

function median(values: number[]): number {
  if (values.length === 0) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 0
    ? (sorted[mid - 1] + sorted[mid]) / 2
    : sorted[mid];
}

/**
 * Returns the Monday 00:00 East Africa Time (UTC+3) YYYY-MM-DD key
 * for the week containing `nowMs`.
 */
export function getEatWeekKey(nowMs: number = Date.now()): string {
  const shifted = new Date(nowMs + EAT_UTC_OFFSET_MS);
  const utcDay = shifted.getUTCDay(); // 0=Sun, 1=Mon, ...
  const daysSinceMonday = (utcDay + 6) % 7;
  const mondayMs =
    Date.UTC(
      shifted.getUTCFullYear(),
      shifted.getUTCMonth(),
      shifted.getUTCDate() - daysSinceMonday,
    ) - EAT_UTC_OFFSET_MS;
  return toEatDateString(mondayMs);
}

/**
 * Strict Step 15 rhythm calculation:
 * Only answered incoming/outgoing calls (duration > 0), requiring at least
 * 4 answered calls across at least 3 distinct EAT days.
 * Returns null if the contact does not have an established rhythm yet.
 */
export function typicalIntervalDays(calls: CallRecord[]): number | null {
  const answered = calls.filter(
    (c) => (c.direction === 'incoming' || c.direction === 'outgoing') && c.duration > 0,
  );
  if (answered.length < 4) return null;

  const distinctDays = Array.from(new Set(answered.map((c) => toEatDateString(c.timestamp)))).sort();
  if (distinctDays.length < 3) return null;

  const gaps: number[] = [];
  for (let i = 1; i < distinctDays.length; i += 1) {
    const diff = eatDateDiffDays(distinctDays[i - 1], distinctDays[i]);
    if (Number.isFinite(diff) && diff >= 1) {
      gaps.push(diff);
    }
  }
  if (gaps.length === 0) return null;
  const value = median(gaps);
  return Math.max(1, Math.round(value));
}

function tagPriorityWeight(tag: string): number {
  const lower = tag.trim().toLowerCase();
  if (!lower) return 4;
  if (lower.includes('family')) return 18;
  if (lower.includes('friend')) return 14;
  if (lower.includes('business') || lower.includes('work') || lower.includes('coworker')) {
    return 6;
  }
  return 8;
}

export function quietContactsAnalysis(
  calls: CallRecord[],
  options: {
    now?: Date;
    contacts?: Record<string, ContactProfile>;
    favorites?: string[];
    maxIntervalDays?: number;
  } = {},
): QuietContactsAnalysis {
  const nowMs = (options.now ?? new Date()).getTime();
  const todayEat = toEatDateString(nowMs);
  const contactsMap = options.contacts ?? {};
  const favSet = new Set((options.favorites ?? []).map((f) => getContactKey(f)));
  const maxIntervalDays = options.maxIntervalDays ?? 45;

  const byContact = new Map<string, CallRecord[]>();
  calls.forEach((call) => {
    if (isHiddenCallerNumber(call.number)) return;
    // Only answered incoming/outgoing calls with duration > 0 count toward rhythm & last connected call.
    if (
      (call.direction !== 'incoming' && call.direction !== 'outgoing') ||
      call.duration <= 0
    ) {
      return;
    }
    const key = getContactKey(call.number);
    if (!key) return;
    const list = byContact.get(key) ?? [];
    list.push(call);
    byContact.set(key, list);
  });

  const active: QuietContact[] = [];
  const dormant: QuietContact[] = [];

  byContact.forEach((answeredCalls, contactKey) => {
    const sorted = [...answeredCalls].sort((a, b) => a.timestamp - b.timestamp);
    const lastCall = sorted[sorted.length - 1];
    const lastTimestamp = lastCall.timestamp;
    const lastEatDay = toEatDateString(lastTimestamp);
    const rawDiff = eatDateDiffDays(lastEatDay, todayEat);
    const daysSinceLast = Number.isFinite(rawDiff) ? Math.max(0, rawDiff) : 0;

    const profile = contactsMap[contactKey];
    const namedCall = [...sorted].reverse().find((c) => c.name?.trim());
    const number = profile?.number || lastCall.number;
    const displayName =
      profile?.name?.trim() || namedCall?.name?.trim() || '';
    const tag = profile?.tag?.trim() || '';
    const isFavorite = favSet.has(contactKey);

    const rhythm = typicalIntervalDays(sorted);

    if (daysSinceLast > DORMANT_DAYS) {
      dormant.push({
        contactKey,
        number,
        name: displayName,
        tag,
        isFavorite,
        typicalIntervalDays: rhythm,
        daysSinceLast,
        overdueDays: rhythm !== null ? Math.max(0, daysSinceLast - rhythm) : daysSinceLast,
        overdueRatio: rhythm !== null ? daysSinceLast / Math.max(1, rhythm) : daysSinceLast / 30,
        lastTimestamp,
        callCount: sorted.length,
        priorityScore: 0,
        isDormant: true,
      });
      return;
    }

    if (rhythm !== null) {
      if (rhythm > maxIntervalDays) return;
      const quietThreshold = Math.max(2 * rhythm, 7);
      if (daysSinceLast <= quietThreshold) return;

      const overdueDays = Math.max(1, daysSinceLast - rhythm);
      const overdueRatio = daysSinceLast / Math.max(1, rhythm);
      const priorityScore =
        Math.log1p(sorted.length) * 18 +
        (isFavorite ? 25 : 0) +
        tagPriorityWeight(tag) +
        Math.min(36, overdueRatio * 8);

      active.push({
        contactKey,
        number,
        name: displayName,
        tag,
        isFavorite,
        typicalIntervalDays: rhythm,
        daysSinceLast,
        overdueDays,
        overdueRatio,
        lastTimestamp,
        callCount: sorted.length,
        priorityScore,
        isDormant: false,
      });
      return;
    }

    // Contacts without >= 4 calls on >= 3 distinct days never show "usually every N days",
    // but repeated contacts quiet for >= 14 days can still surface gently.
    const fallbackThreshold = Math.max(14, Math.min(30, maxIntervalDays));
    if (sorted.length >= 2 && daysSinceLast >= fallbackThreshold) {
      const overdueRatio = daysSinceLast / fallbackThreshold;
      const priorityScore =
        Math.log1p(sorted.length) * 14 +
        (isFavorite ? 25 : 0) +
        tagPriorityWeight(tag) +
        Math.min(24, overdueRatio * 6);

      active.push({
        contactKey,
        number,
        name: displayName,
        tag,
        isFavorite,
        typicalIntervalDays: null,
        daysSinceLast,
        overdueDays: Math.max(0, daysSinceLast - fallbackThreshold),
        overdueRatio,
        lastTimestamp,
        callCount: sorted.length,
        priorityScore,
        isDormant: false,
      });
    }
  });

  active.sort((a, b) => b.priorityScore - a.priorityScore || b.overdueDays - a.overdueDays);
  dormant.sort((a, b) => a.daysSinceLast - b.daysSinceLast);

  return { active, dormant };
}

// Keep the history needed for native daily checks small, even for large call logs.
export function backgroundContacts(
  calls: CallRecord[], muted: Set<string>, snoozes: Record<string, number>,
  quietDays: number | null, longGap: boolean,
) {
  const groups = new Map<string, CallRecord[]>();
  for (const call of calls) {
    if (isHiddenCallerNumber(call.number)) continue;
    const key = getContactKey(call.number);
    if (!key || muted.has(`contact:${key}`)) continue;
    const group = groups.get(key) ?? [];
    group.push(call);
    groups.set(key, group);
  }
  return Array.from(groups, ([key, group]) => {
    group.sort((a, b) => b.timestamp - a.timestamp);
    const answered = group.filter(c => c.duration > 0 && ['incoming', 'outgoing'].includes(c.direction));
    const rhythm = typicalIntervalDays(answered);
    const quiet = quietDays !== null && !muted.has(`quiet:${key}`) &&
      answered.length >= 2 && (rhythm === null || rhythm <= quietDays);
    return {
      key, number: group[0].number,
      label: formatDisplayNameOrPhone(group.find(c => c.name?.trim())?.name, group[0].number),
      latest: group[0].timestamp, connected: answered[0]?.timestamp ?? 0,
      count: answered.length, rhythm: rhythm ?? 0,
      threshold: !quiet ? 0 : rhythm === null ? Math.max(14, Math.min(30, quietDays!)) : Math.max(2 * rhythm, 7) + 1,
      snooze: snoozes[key] ?? 0, longGap: longGap && !muted.has(`longgap:${key}`),
    };
  }).filter(p => p.threshold || p.longGap);
}

export function quietContacts(
  calls: CallRecord[],
  now: Date = new Date(),
  maxIntervalDays = 45,
): QuietContact[] {
  return quietContactsAnalysis(calls, { now, maxIntervalDays }).active;
}

export function isWithinQuietHours(
  prefs: { quietHoursEnabled: boolean; quietStartHour: number; quietEndHour: number },
  now: Date = new Date(),
): boolean {
  if (!prefs.quietHoursEnabled) return false;
  const hour = now.getHours();
  if (prefs.quietStartHour === prefs.quietEndHour) return false;
  if (prefs.quietStartHour < prefs.quietEndHour) {
    return hour >= prefs.quietStartHour && hour < prefs.quietEndHour;
  }
  return hour >= prefs.quietStartHour || hour < prefs.quietEndHour;
}

export function quietMessage(contact: QuietContact): string {
  const days = contact.daysSinceLast;
  const dayLabel = `Last call ${days} day${days === 1 ? '' : 's'} ago`;
  if (contact.typicalIntervalDays !== null) {
    return `${dayLabel}, usually every ${contact.typicalIntervalDays} day${contact.typicalIntervalDays === 1 ? '' : 's'}`;
  }
  return dayLabel;
}

/**
 * Finds missed calls within the last 7 days where no later answered incoming or outgoing call
 * happened with the same contact, excluding dismissed call IDs and rejected/blocked/voicemail calls.
 */
export function unreturnedMissedCalls(
  calls: CallRecord[],
  dismissedIds: Set<string> = new Set(),
  now: Date = new Date(),
  maxAgeDays = 7,
): CallRecord[] {
  const nowMs = now.getTime();
  const maxAgeMs = maxAgeDays * MS_PER_DAY;
  const latestAnsweredByContact = new Map<string, number>();
  const latestMissedByContact = new Map<string, CallRecord>();

  calls.forEach((call) => {
    if (isHiddenCallerNumber(call.number)) return;
    const key = normaliseEthPhone(call.number);
    if (!key) return;
    if (
      call.direction === 'outgoing' ||
      (call.direction === 'incoming' && call.duration > 0)
    ) {
      const prev = latestAnsweredByContact.get(key) ?? 0;
      if (call.timestamp > prev) latestAnsweredByContact.set(key, call.timestamp);
    } else if (call.direction === 'missed' && !dismissedIds.has(call.id)) {
      const prev = latestMissedByContact.get(key);
      if (!prev || call.timestamp > prev.timestamp) {
        latestMissedByContact.set(key, call);
      }
    }
  });

  const pending: CallRecord[] = [];
  latestMissedByContact.forEach((missedCall, key) => {
    if (nowMs - missedCall.timestamp > maxAgeMs) return;
    const answeredAfter = latestAnsweredByContact.get(key) ?? 0;
    if (missedCall.timestamp > answeredAfter) {
      pending.push(missedCall);
    }
  });

  return pending.sort((a, b) => b.timestamp - a.timestamp);
}

export type MissedCallPatternHint =
  | 'urgent-repeat'
  | 'regular-talker'
  | 'short-flash'
  | 'new-number';

export type MissedCallTriageItem = {
  latest: CallRecord;
  contactKey: string;
  attemptCount: number;
  attemptIds: string[];
  attemptTimestamps: number[];
  isVip: boolean;
  urgent: boolean;
  avgTalkSeconds: number | null;
  patternHint: MissedCallPatternHint;
  patternLabel: string;
};

function formatCompactTalkAvg(seconds: number): string {
  const rounded = Math.max(1, Math.round(seconds));
  if (rounded < 60) return `${rounded}s`;
  const mins = Math.round(rounded / 60);
  if (mins < 60) return `${mins}m`;
  const hrs = Math.floor(mins / 60);
  const rem = mins % 60;
  return rem > 0 ? `${hrs}h ${rem}m` : `${hrs}h`;
}

const SPAM_TAG_RE = /^(spam|scam|telemarketer|robocall|fraud|junk)$/i;

export function isSpamTag(tag: string | null | undefined): boolean {
  if (!tag) return false;
  return SPAM_TAG_RE.test(tag.trim());
}

export type SpamFlashDetection = {
  spamKeys: Set<string>;
  flashKeys: Set<string>;
  allKeys: Set<string>;
};

/**
 * Identifies callers that are explicitly tagged as Spam/Scam/Telemarketer as well as
 * unsaved unknown numbers with repeated short-ring ("flash") attempts and zero real talks.
 */
export function detectSpamOrFlashCallers(
  calls: readonly CallRecord[],
  contacts: Record<string, ContactProfile> = {},
): SpamFlashDetection {
  const spamKeys = new Set<string>();
  const flashKeys = new Set<string>();
  const statsByKey = new Map<
    string,
    {
      total: number;
      shortOrMissed: number;
      realTalks: number;
      hasSavedName: boolean;
    }
  >();

  Object.values(contacts).forEach((profile) => {
    if (isSpamTag(profile.tag)) {
      const k = profile.key || getContactKey(profile.number);
      if (k) spamKeys.add(k);
    }
  });

  calls.forEach((call) => {
    if (isHiddenCallerNumber(call.number)) return;
    const key = getContactKey(call.number);
    if (!key) return;
    if (isSpamTag(call.tag)) {
      spamKeys.add(key);
    }
    const saved = contacts[key];
    const hasSavedName = Boolean(saved && !isSpamTag(saved.tag));
    const entry = statsByKey.get(key) ?? {
      total: 0,
      shortOrMissed: 0,
      realTalks: 0,
      hasSavedName,
    };
    entry.total += 1;
    if (hasSavedName) entry.hasSavedName = true;
    if (
      call.direction === 'missed' ||
      call.direction === 'rejected' ||
      call.direction === 'blocked' ||
      (call.direction === 'incoming' && call.duration <= 3)
    ) {
      entry.shortOrMissed += 1;
    }
    if (
      (call.direction === 'incoming' || call.direction === 'outgoing') &&
      call.duration > 10
    ) {
      entry.realTalks += 1;
    }
    statsByKey.set(key, entry);
  });

  statsByKey.forEach((stat, key) => {
    if (spamKeys.has(key)) return;
    if (!stat.hasSavedName && stat.total >= 2 && stat.realTalks === 0 && stat.shortOrMissed === stat.total) {
      flashKeys.add(key);
    }
  });

  const allKeys = new Set<string>([...spamKeys, ...flashKeys]);
  return { spamKeys, flashKeys, allKeys };
}

/**
 * Groups unreturned missed calls per contact, counts repeat attempts since the last answered call,
 * attaches a historical talk-pattern hint (regular talker vs likely flash/beeper vs new caller),
 * excludes spam-tagged callers, and sorts by urgency.
 */
export function triageUnreturnedMissedCalls(
  calls: CallRecord[],
  dismissedIds: Set<string> = new Set(),
  favorites: Set<string> = new Set(),
  now: Date = new Date(),
  maxAgeDays = 7,
  contacts: Record<string, ContactProfile> = {},
): MissedCallTriageItem[] {
  const nowMs = now.getTime();
  const maxAgeMs = maxAgeDays * MS_PER_DAY;
  const latestAnsweredByContact = new Map<string, number>();
  const missedAttemptsByContact = new Map<string, CallRecord[]>();
  const historyStatsByContact = new Map<
    string,
    { totalCalls: number; answeredCount: number; answeredDuration: number }
  >();

  calls.forEach((call) => {
    if (isHiddenCallerNumber(call.number)) return;
    const key = normaliseEthPhone(call.number);
    if (!key) return;

    const stats = historyStatsByContact.get(key) ?? {
      totalCalls: 0,
      answeredCount: 0,
      answeredDuration: 0,
    };
    stats.totalCalls += 1;

    if (
      call.direction === 'outgoing' ||
      (call.direction === 'incoming' && call.duration > 0)
    ) {
      const prev = latestAnsweredByContact.get(key) ?? 0;
      if (call.timestamp > prev) latestAnsweredByContact.set(key, call.timestamp);
      if (call.duration > 0) {
        stats.answeredCount += 1;
        stats.answeredDuration += call.duration;
      }
    } else if (call.direction === 'missed' && !dismissedIds.has(call.id)) {
      const list = missedAttemptsByContact.get(key) ?? [];
      list.push(call);
      missedAttemptsByContact.set(key, list);
    }

    historyStatsByContact.set(key, stats);
  });

  const normalizedFavs = new Set<string>();
  favorites.forEach((fav) => {
    normalizedFavs.add(fav);
    const k = getContactKey(fav);
    if (k) normalizedFavs.add(k);
  });

  const items: MissedCallTriageItem[] = [];

  missedAttemptsByContact.forEach((attempts, key) => {
    const answeredAfter = latestAnsweredByContact.get(key) ?? 0;
    const unreturned = attempts
      .filter((c) => c.timestamp > answeredAfter && nowMs - c.timestamp <= maxAgeMs)
      .sort((a, b) => b.timestamp - a.timestamp);

    if (unreturned.length === 0) return;

    const latest = unreturned[0];
    const contactKeyNorm = getContactKey(latest.number);
    const savedProfile = contacts[contactKeyNorm];
    if (
      isSpamTag(latest.tag) ||
      isSpamTag(savedProfile?.tag) ||
      unreturned.some((c) => isSpamTag(c.tag))
    ) {
      return;
    }
    const attemptCount = unreturned.length;
    const isVip =
      normalizedFavs.has(latest.number) || normalizedFavs.has(key);
    const stats = historyStatsByContact.get(key);
    const avgTalkSeconds =
      stats && stats.answeredCount > 0
        ? Math.round(stats.answeredDuration / stats.answeredCount)
        : null;

    let patternHint: MissedCallPatternHint;
    let patternLabel: string;

    if (attemptCount >= 2) {
      patternHint = 'urgent-repeat';
      patternLabel =
        avgTalkSeconds !== null && avgTalkSeconds >= 30
          ? `Usually talks ${formatCompactTalkAvg(avgTalkSeconds)}`
          : 'Called multiple times';
    } else if (stats && stats.answeredCount >= 2 && avgTalkSeconds !== null && avgTalkSeconds >= 30) {
      patternHint = 'regular-talker';
      patternLabel = `Usually talks ${formatCompactTalkAvg(avgTalkSeconds)}`;
    } else if (
      stats &&
      stats.totalCalls >= 2 &&
      (stats.answeredCount === 0 || (avgTalkSeconds !== null && avgTalkSeconds < 15))
    ) {
      patternHint = 'short-flash';
      patternLabel = 'Short rings · likely flash';
    } else {
      patternHint = 'new-number';
      patternLabel = stats && stats.totalCalls <= 1 ? 'First-time caller' : 'Infrequent caller';
    }

    items.push({
      latest,
      contactKey: key,
      attemptCount,
      attemptIds: unreturned.map((c) => c.id),
      attemptTimestamps: unreturned.map((c) => c.timestamp),
      isVip,
      urgent: attemptCount >= 2 || isVip,
      avgTalkSeconds,
      patternHint,
      patternLabel,
    });
  });

  return items.sort((a, b) => {
    const aPriority = (a.attemptCount >= 2 ? 2 : 0) + (a.isVip ? 1 : 0);
    const bPriority = (b.attemptCount >= 2 ? 2 : 0) + (b.isVip ? 1 : 0);
    if (aPriority !== bPriority) return bPriority - aPriority;
    if (a.attemptCount !== b.attemptCount) return b.attemptCount - a.attemptCount;
    return b.latest.timestamp - a.latest.timestamp;
  });
}

export const UNANSWERED_OUTGOING_DELAYS = [5, 10, 15, 30] as const;

export type UnansweredOutgoingItem = {
  latest: CallRecord;
  contactKey: string;
  attemptCount: number;
  attemptIds: string[];
  attemptTimestamps: number[];
  isVip: boolean;
  dueAtMs: number;
  isDue: boolean;
  elapsedMinutes: number;
};

/**
 * Finds recent outgoing calls that went unanswered (duration === 0) where no later
 * connected call (incoming or outgoing with duration > 0) happened with the same contact.
 * Honors dismissed IDs, spam tags, optional saved-contacts filter, and configurable check-in delay.
 */
export function findUnansweredOutgoingCalls(
  calls: CallRecord[],
  options: {
    dismissedIds?: Set<string>;
    favorites?: Set<string>;
    contacts?: Record<string, ContactProfile>;
    now?: Date;
    delayMinutes?: number;
    maxAgeHours?: number;
    onlySavedContacts?: boolean;
    onlyDue?: boolean;
  } = {},
): UnansweredOutgoingItem[] {
  const nowMs = (options.now ?? new Date()).getTime();
  const delayMinutes = Math.max(0, Math.round(options.delayMinutes ?? 10));
  const delayMs = delayMinutes * 60_000;
  const maxAgeMs = Math.max(1, options.maxAgeHours ?? 24) * 3_600_000;
  const dismissedIds = options.dismissedIds ?? new Set<string>();
  const contacts = options.contacts ?? {};
  const onlySavedContacts = Boolean(options.onlySavedContacts);
  const onlyDue = options.onlyDue !== false;

  const latestConnectedByContact = new Map<string, number>();
  const unansweredByContact = new Map<string, CallRecord[]>();

  calls.forEach((call) => {
    if (isHiddenCallerNumber(call.number)) return;
    const key = normaliseEthPhone(call.number);
    if (!key) return;

    if (
      (call.direction === 'incoming' || call.direction === 'outgoing') &&
      call.duration > 0
    ) {
      const prev = latestConnectedByContact.get(key) ?? 0;
      if (call.timestamp > prev) latestConnectedByContact.set(key, call.timestamp);
    } else if (
      call.direction === 'outgoing' &&
      call.duration === 0 &&
      !dismissedIds.has(call.id)
    ) {
      const list = unansweredByContact.get(key) ?? [];
      list.push(call);
      unansweredByContact.set(key, list);
    }
  });

  const normalizedFavs = new Set<string>();
  (options.favorites ?? new Set<string>()).forEach((fav) => {
    normalizedFavs.add(fav);
    const k = getContactKey(fav);
    if (k) normalizedFavs.add(k);
  });

  const items: UnansweredOutgoingItem[] = [];

  unansweredByContact.forEach((attempts, key) => {
    const connectedAfter = latestConnectedByContact.get(key) ?? 0;
    const unresolved = attempts
      .filter(
        (c) =>
          c.timestamp > connectedAfter &&
          c.timestamp <= nowMs &&
          nowMs - c.timestamp <= maxAgeMs,
      )
      .sort((a, b) => b.timestamp - a.timestamp);

    if (unresolved.length === 0) return;

    const latest = unresolved[0];
    const contactKeyNorm = getContactKey(latest.number);
    const savedProfile = contacts[contactKeyNorm];
    if (onlySavedContacts && !savedProfile) return;
    if (
      isSpamTag(latest.tag) ||
      isSpamTag(savedProfile?.tag) ||
      unresolved.some((c) => isSpamTag(c.tag))
    ) {
      return;
    }

    const dueAtMs = latest.timestamp + delayMs;
    const isDue = nowMs >= dueAtMs;
    if (onlyDue && !isDue) return;

    const elapsedMinutes = Math.max(1, Math.floor((nowMs - latest.timestamp) / 60_000));
    const isVip = normalizedFavs.has(latest.number) || normalizedFavs.has(key);

    items.push({
      latest,
      contactKey: contactKeyNorm || key,
      attemptCount: unresolved.length,
      attemptIds: unresolved.map((c) => c.id),
      attemptTimestamps: unresolved.map((c) => c.timestamp),
      isVip,
      dueAtMs,
      isDue,
      elapsedMinutes,
    });
  });

  return items.sort((a, b) => {
    const aPriority = (a.isVip ? 2 : 0) + (a.attemptCount >= 2 ? 1 : 0);
    const bPriority = (b.isVip ? 2 : 0) + (b.attemptCount >= 2 ? 1 : 0);
    if (aPriority !== bPriority) return bPriority - aPriority;
    return b.latest.timestamp - a.latest.timestamp;
  });
}

export type LongGapReturnCall = {
  id: string;
  contactKey: string;
  number: string;
  name: string;
  tag: string;
  isFavorite: boolean;
  direction: 'incoming' | 'missed';
  timestamp: number;
  duration: number;
  previousTimestamp: number;
  gapDays: number;
  sim: CallRecord['sim'];
};

/**
 * Finds recent incoming or missed calls where the contact called back after
 * at least `minGapDays` (default 30 days) since your immediately preceding call with them.
 */
export function findLongGapReturnCalls(
  calls: CallRecord[],
  options: {
    now?: Date;
    contacts?: Record<string, ContactProfile>;
    favorites?: string[];
    minGapDays?: number;
    maxAgeDays?: number;
  } = {},
): LongGapReturnCall[] {
  const nowMs = (options.now ?? new Date()).getTime();
  const minGapDays = Math.max(7, Math.round(options.minGapDays ?? 30));
  const maxAgeDays = Math.max(1, Math.round(options.maxAgeDays ?? 7));
  const cutoffMs = nowMs - maxAgeDays * MS_PER_DAY;
  const contactsMap = options.contacts ?? {};
  const favSet = new Set((options.favorites ?? []).map((f) => getContactKey(f)));

  const byContact = new Map<string, CallRecord[]>();
  calls.forEach((call) => {
    if (isHiddenCallerNumber(call.number)) return;
    const key = getContactKey(call.number);
    if (!key) return;
    const list = byContact.get(key) ?? [];
    list.push(call);
    byContact.set(key, list);
  });

  const results: LongGapReturnCall[] = [];

  byContact.forEach((contactCalls, contactKey) => {
    if (contactCalls.length < 2) return;
    const sorted = [...contactCalls].sort((a, b) => a.timestamp - b.timestamp);
    if (sorted[sorted.length - 1].timestamp < cutoffMs) return;

    const profile = contactsMap[contactKey];
    const isFavorite = favSet.has(contactKey);
    const namedCall = [...sorted].reverse().find((c) => c.name?.trim());
    const tag = profile?.tag?.trim() || '';

    for (let i = sorted.length - 1; i >= 1; i -= 1) {
      const current = sorted[i];
      if (current.timestamp < cutoffMs) break;
      if (current.direction !== 'incoming' && current.direction !== 'missed') continue;

      const prev = sorted[i - 1];
      const gapDays = eatDateDiffDays(
        toEatDateString(prev.timestamp),
        toEatDateString(current.timestamp),
      );
      if (!Number.isFinite(gapDays) || gapDays < minGapDays) continue;

      results.push({
        id: current.id,
        contactKey,
        number: profile?.number || current.number,
        name: profile?.name?.trim() || current.name?.trim() || namedCall?.name?.trim() || '',
        tag,
        isFavorite,
        direction: current.direction,
        timestamp: current.timestamp,
        duration: current.duration,
        previousTimestamp: prev.timestamp,
        gapDays,
        sim: current.sim,
      });
      break;
    }
  });

  return results.sort((a, b) => b.timestamp - a.timestamp);
}

export type PeriodReport = {
  period: 'weekly' | 'monthly';
  title: string;
  totalCalls: number;
  incomingCount: number;
  outgoingCount: number;
  incomingDuration: number;
  outgoingDuration: number;
  totalDuration: number;
  missedCount: number;
  spendEtb: number;
  topContactName: string | null;
};

export function buildPeriodReport(
  calls: CallRecord[],
  period: 'weekly' | 'monthly',
  tariffs?: TariffConfig,
  now: Date = new Date(),
): PeriodReport {
  const slice = filterByRange(calls, period === 'weekly' ? '7d' : '30d', now);
  const totals = computeTotals(slice);
  const top = topByDuration(slice);
  const spendEtb = tariffs
    ? Number(slice.reduce((sum, c) => sum + estimateCallCostEtb(c, tariffs), 0).toFixed(2))
    : 0;
  return {
    period,
    title:
      period === 'weekly'
        ? 'Weekly Call Report (Last 7 Days)'
        : 'Monthly Call Report (Last 30 Days)',
    totalCalls: totals.totalCalls,
    incomingCount: totals.incomingCount,
    outgoingCount: totals.outgoingCount,
    incomingDuration: totals.incomingDuration,
    outgoingDuration: totals.outgoingDuration,
    totalDuration: totals.totalDuration,
    missedCount: totals.missedCount,
    spendEtb,
    topContactName: top ? formatDisplayNameOrPhone(top.name, top.number) : null,
  };
}

export function formatReportClipboard(report: PeriodReport): string {
  const lines = [
    `Call Analyzer - ETH — ${report.title}`,
    `• Total calls: ${report.totalCalls} (${report.incomingCount} in / ${report.outgoingCount} out / ${report.missedCount} missed)`,
    `• Talk time: ${formatDuration(report.totalDuration)}`,
    `• Est. spend: ${formatEtb(report.spendEtb)}`,
  ];
  if (report.topContactName) {
    lines.push(`• Top contact: ${report.topContactName}`);
  }
  return lines.join('\n');
}
