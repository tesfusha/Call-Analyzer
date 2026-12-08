import { getContactKey } from '@/src/lib/contacts';
import { isHiddenCallerNumber, normaliseEthPhone } from '@/src/lib/ethiopia';
import {
  BADGE_DEFINITIONS,
  CONTACT_BADGE_DEFINITIONS,
  CONTACT_DAY_BADGE_DEFINITIONS,
  CONTACT_MILESTONE_MINUTES,
  CONTACT_POINTS_CONFIG,
  CONTACT_STREAK_DAY_RULE,
  EAT_UTC_OFFSET_MS,
  ORGANIZED_CALLS_BADGE_TARGET,
  POINTS_CONFIG,
  QUICK_CALLBACK_BADGE_TARGET,
  STREAK_BONUS_DAYS,
  formatContactDayStreakLabel,
  formatContactMilestoneLabel,
} from '@/src/lib/gamificationConstants';
import type {
  BadgeRecord,
  CallRecord,
  ContactBadgeItem,
  ContactMilestoneRecord,
  ContactMilestoneRun,
  ContactProfile,
  ContactStreakStatus,
  PointsHistoryEntry,
  StreakRecord,
} from '@/src/types/call';

const DAY_MS = 86_400_000;

export function toEatDateString(timestampMs: number = Date.now()): string {
  const shifted = new Date(timestampMs + EAT_UTC_OFFSET_MS);
  const year = shifted.getUTCFullYear();
  const month = String(shifted.getUTCMonth() + 1).padStart(2, '0');
  const day = String(shifted.getUTCDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function parseEatDateToUtcMidnight(eatDate: string): number | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(eatDate.trim());
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12 || day < 1 || day > 31) return null;
  return Date.UTC(year, month - 1, day);
}

export function eatDateDiffDays(fromEatDate: string, toEatDate: string): number {
  const fromMs = parseEatDateToUtcMidnight(fromEatDate);
  const toMs = parseEatDateToUtcMidnight(toEatDate);
  if (fromMs === null || toMs === null) return Number.NaN;
  return Math.round((toMs - fromMs) / DAY_MS);
}

export function getEffectiveStreak(
  streaks: StreakRecord,
  nowMs: number = Date.now(),
): StreakRecord {
  if (!streaks.lastActiveDate) {
    return {
      currentStreak: 0,
      longestStreak: Math.max(0, streaks.longestStreak),
      lastActiveDate: null,
      totalActiveDays: Math.max(0, streaks.totalActiveDays ?? 0),
    };
  }
  const todayEat = toEatDateString(nowMs);
  const diff = eatDateDiffDays(streaks.lastActiveDate, todayEat);
  if (!Number.isFinite(diff) || diff > 1) {
    return {
      currentStreak: 0,
      longestStreak: Math.max(0, streaks.longestStreak),
      lastActiveDate: streaks.lastActiveDate,
      totalActiveDays: Math.max(0, streaks.totalActiveDays ?? 0),
    };
  }
  return {
    currentStreak: Math.max(0, streaks.currentStreak),
    longestStreak: Math.max(streaks.currentStreak, streaks.longestStreak),
    lastActiveDate: streaks.lastActiveDate,
    totalActiveDays: Math.max(0, streaks.totalActiveDays ?? 0),
  };
}

export function computeScoreFromHistory(history: PointsHistoryEntry[]): number {
  return history.reduce((sum, entry) => sum + (Number.isFinite(entry.points) ? entry.points : 0), 0);
}

export function mergePointsHistory(
  existing: PointsHistoryEntry[],
  incoming: PointsHistoryEntry[],
): { merged: PointsHistoryEntry[]; added: PointsHistoryEntry[] } {
  if (incoming.length === 0) {
    return { merged: existing, added: [] };
  }
  const byId = new Map<string, PointsHistoryEntry>();
  existing.forEach((entry) => {
    if (entry && entry.id) byId.set(entry.id, entry);
  });
  const added: PointsHistoryEntry[] = [];
  incoming.forEach((entry) => {
    if (!entry || !entry.id) return;
    if (!byId.has(entry.id)) {
      byId.set(entry.id, entry);
      added.push(entry);
    }
  });
  if (added.length === 0) {
    return { merged: existing, added: [] };
  }
  const merged = Array.from(byId.values()).sort((a, b) => b.timestamp - a.timestamp);
  return { merged, added };
}

export function applyDailyAppOpen(
  currentStreaks: StreakRecord,
  existingHistory: PointsHistoryEntry[],
  nowMs: number = Date.now(),
): {
  streaks: StreakRecord;
  history: PointsHistoryEntry[];
  addedPoints: PointsHistoryEntry[];
  changed: boolean;
} {
  const todayEat = toEatDateString(nowMs);
  const existingIds = new Set(existingHistory.map((item) => item.id));
  const dailyEntryId = `daily_open:${todayEat}`;

  const lastDate = currentStreaks.lastActiveDate;
  const diff = lastDate ? eatDateDiffDays(lastDate, todayEat) : Number.NaN;

  // Guard against clock skew backwards
  if (lastDate && Number.isFinite(diff) && diff < 0) {
    return {
      streaks: currentStreaks,
      history: existingHistory,
      addedPoints: [],
      changed: false,
    };
  }

  let nextStreaks = currentStreaks;
  let streakChanged = false;
  const newEntries: PointsHistoryEntry[] = [];

  if (lastDate !== todayEat) {
    const nextCurrent =
      lastDate && diff === 1 ? Math.max(0, currentStreaks.currentStreak) + 1 : 1;
    const nextLongest = Math.max(currentStreaks.longestStreak, nextCurrent);
    const nextTotal = Math.max(0, currentStreaks.totalActiveDays ?? 0) + 1;
    nextStreaks = {
      currentStreak: nextCurrent,
      longestStreak: nextLongest,
      lastActiveDate: todayEat,
      totalActiveDays: nextTotal,
    };
    streakChanged = true;
  }

  if (!existingIds.has(dailyEntryId)) {
    newEntries.push({
      id: dailyEntryId,
      reason: 'daily_open',
      points: POINTS_CONFIG.DAILY_FIRST_OPEN,
      label: `Daily open (${todayEat} EAT)`,
      timestamp: nowMs,
      eatDate: todayEat,
    });
  }

  for (const milestone of STREAK_BONUS_DAYS) {
    if (nextStreaks.currentStreak >= milestone) {
      const bonusId = `streak_bonus:${milestone}`;
      if (!existingIds.has(bonusId)) {
        newEntries.push({
          id: bonusId,
          reason: 'streak_bonus',
          points: POINTS_CONFIG.STREAK_MILESTONE_BONUS,
          label: `${milestone}-day usage streak bonus`,
          timestamp: nowMs,
          eatDate: todayEat,
          meta: String(milestone),
        });
      }
    }
  }

  if (!streakChanged && newEntries.length === 0) {
    return {
      streaks: currentStreaks,
      history: existingHistory,
      addedPoints: [],
      changed: false,
    };
  }

  const { merged, added } = mergePointsHistory(existingHistory, newEntries);
  return {
    streaks: nextStreaks,
    history: merged,
    addedPoints: added,
    changed: streakChanged || added.length > 0,
  };
}

export function detectQuickMissedCallbacks(
  calls: CallRecord[],
  existingHistory: PointsHistoryEntry[],
  windowMinutes: number,
  nowMs: number = Date.now(),
): {
  history: PointsHistoryEntry[];
  addedPoints: PointsHistoryEntry[];
} {
  if (calls.length < 2) {
    return { history: existingHistory, addedPoints: [] };
  }

  const windowMs = Math.max(1, windowMinutes) * 60_000;
  const existingIds = new Set(existingHistory.map((item) => item.id));

  const byNumber = new Map<string, { missed: CallRecord[]; outgoing: CallRecord[] }>();
  calls.forEach((call) => {
    if (isHiddenCallerNumber(call.number)) return;
    const norm = normaliseEthPhone(call.number);
    if (!norm) return;
    let bucket = byNumber.get(norm);
    if (!bucket) {
      bucket = { missed: [], outgoing: [] };
      byNumber.set(norm, bucket);
    }
    if (call.direction === 'missed') {
      bucket.missed.push(call);
    } else if (call.direction === 'outgoing') {
      bucket.outgoing.push(call);
    }
  });

  const newEntries: PointsHistoryEntry[] = [];

  byNumber.forEach((bucket) => {
    if (bucket.missed.length === 0 || bucket.outgoing.length === 0) return;
    const missedSorted = [...bucket.missed].sort((a, b) => a.timestamp - b.timestamp);
    const outgoingSorted = [...bucket.outgoing].sort((a, b) => a.timestamp - b.timestamp);
    const matchedMissed = new Set<string>();

    outgoingSorted.forEach((out) => {
      // Match the most recent unmatched missed call returned within the reminder window
      let candidate: CallRecord | null = null;
      for (let i = missedSorted.length - 1; i >= 0; i -= 1) {
        const m = missedSorted[i];
        if (matchedMissed.has(m.id)) continue;
        if (m.timestamp < out.timestamp && out.timestamp - m.timestamp <= windowMs) {
          candidate = m;
          break;
        }
      }
      if (!candidate) return;
      matchedMissed.add(candidate.id);
      const entryId = `quick_callback:${candidate.id}`;
      if (existingIds.has(entryId)) return;
      existingIds.add(entryId);
      const targetName = candidate.name?.trim() || candidate.number;
      newEntries.push({
        id: entryId,
        reason: 'quick_callback',
        points: POINTS_CONFIG.QUICK_MISSED_CALLBACK,
        label: `Quick callback (${targetName})`,
        timestamp: out.timestamp || nowMs,
        eatDate: toEatDateString(out.timestamp || nowMs),
        meta: candidate.id,
      });
    });
  });

  if (newEntries.length === 0) {
    return { history: existingHistory, addedPoints: [] };
  }
  const { merged, added } = mergePointsHistory(existingHistory, newEntries);
  return { history: merged, addedPoints: added };
}

export function createTagOrNotePointEntry(
  call: CallRecord,
  existingHistory: PointsHistoryEntry[],
  nowMs: number = Date.now(),
): PointsHistoryEntry | null {
  if (
    call.direction === 'rejected' ||
    call.direction === 'blocked' ||
    call.direction === 'voicemail'
  ) {
    return null;
  }
  const hasAnnotation = Boolean(call.tag?.trim() || call.note?.trim());
  if (!hasAnnotation) return null;
  const entryId = `call_tag_or_note:${call.id}`;
  if (existingHistory.some((item) => item.id === entryId)) {
    return null;
  }
  const targetName = call.name?.trim() || call.number;
  return {
    id: entryId,
    reason: 'call_tag_or_note',
    points: POINTS_CONFIG.CALL_TAG_OR_NOTE,
    label: `Added tag or note (${targetName})`,
    timestamp: nowMs,
    eatDate: toEatDateString(nowMs),
    meta: call.id,
  };
}

export function reconcileBadges(
  streaks: StreakRecord,
  history: PointsHistoryEntry[],
  existingBadges: BadgeRecord[],
  nowMs: number = Date.now(),
): {
  badges: BadgeRecord[];
  newlyUnlocked: BadgeRecord[];
} {
  const byId = new Map<string, BadgeRecord>();
  existingBadges.forEach((b) => {
    if (b && b.id) byId.set(b.id, b);
  });

  const quickCallbacksCount = history.filter((e) => e.reason === 'quick_callback').length;
  const taggedOrNotedCount = history.filter((e) => e.reason === 'call_tag_or_note').length;
  const hasDailyOpen =
    (streaks.totalActiveDays ?? 0) >= 1 ||
    streaks.lastActiveDate !== null ||
    history.some((e) => e.reason === 'daily_open');

  const unlockedCheck: Record<string, boolean> = {
    first_open: hasDailyOpen,
    streak_7: streaks.longestStreak >= 7,
    streak_30: streaks.longestStreak >= 30,
    streak_100: streaks.longestStreak >= 100,
    quick_returner: quickCallbacksCount >= QUICK_CALLBACK_BADGE_TARGET,
    organized_caller: taggedOrNotedCount >= ORGANIZED_CALLS_BADGE_TARGET,
  };

  const newlyUnlocked: BadgeRecord[] = [];
  BADGE_DEFINITIONS.forEach((def) => {
    const existing = byId.get(def.id);
    if (existing) {
      byId.set(def.id, {
        ...existing,
        title: def.title,
        description: def.description,
      });
      return;
    }
    if (unlockedCheck[def.id]) {
      const badge: BadgeRecord = {
        id: def.id,
        title: def.title,
        description: def.description,
        unlockedAt: nowMs,
      };
      byId.set(def.id, badge);
      newlyUnlocked.push(badge);
    }
  });

  return {
    badges: Array.from(byId.values()).sort((a, b) => a.unlockedAt - b.unlockedAt),
    newlyUnlocked,
  };
}

function formatCompactTalkTime(totalSeconds: number): string {
  const safe = Math.max(0, Math.round(totalSeconds));
  if (safe < 60) return `${safe}s`;
  const totalMinutes = Math.floor(safe / 60);
  if (totalMinutes < 60) return `${totalMinutes}m`;
  const hrs = Math.floor(totalMinutes / 60);
  const remMins = totalMinutes % 60;
  return remMins > 0 ? `${hrs}h ${remMins}m` : `${hrs}h`;
}

export function buildEmptyContactStatus(
  contactKey: string,
  number: string,
  displayName: string,
  tag = '',
): ContactStreakStatus {
  const firstDef = CONTACT_BADGE_DEFINITIONS[0];
  const firstDayDef = CONTACT_DAY_BADGE_DEFINITIONS[0];
  const badges: ContactBadgeItem[] = CONTACT_BADGE_DEFINITIONS.map((def) => ({
    id: def.id,
    days: def.minutes,
    minutes: def.minutes,
    shortLabel: def.shortLabel,
    title: def.title,
    description: def.description,
    points: def.points,
    earned: false,
    unlockedEatDate: null,
    isSpecialRecognition: def.isSpecialRecognition,
    kind: 'talk_time',
  }));
  const dayBadges: ContactBadgeItem[] = CONTACT_DAY_BADGE_DEFINITIONS.map((def) => ({
    id: def.id,
    days: def.days,
    minutes: def.days,
    shortLabel: def.shortLabel,
    title: def.title,
    description: def.description,
    points: def.points,
    earned: false,
    unlockedEatDate: null,
    isSpecialRecognition: def.isSpecialRecognition,
    kind: 'days',
  }));
  return {
    contactKey,
    number,
    displayName: displayName || number,
    tag,
    currentStreak: 0,
    longestStreak: 0,
    totalConnectedDays: 0,
    totalConnectedCalls: 0,
    totalTalkSeconds: 0,
    longestCallSeconds: 0,
    quickCallbacksCount: 0,
    taggedOrNotedCallsCount: 0,
    lastConnectedDate: null,
    currentStreakStartDate: null,
    milestoneRuns: [],
    contactScore: 0,
    unlockedMilestones: [],
    nextMilestoneDays: firstDef.minutes,
    daysToNextMilestone: firstDef.minutes,
    nextMilestoneMinutes: firstDef.minutes,
    nextMilestoneLabel: firstDef.shortLabel,
    secondsToNextMilestone: firstDef.minSeconds,
    currentTierLabel: null,
    hasSpecialRecognition: false,
    statusHeadline: 'No calls yet',
    statusSubtext: 'Call 3 days in a row or talk 15 min to unlock your first milestone',
    badges,
    earnedBadgesCount: 0,
    dayBadges,
    earnedDayBadgesCount: 0,
    dayMilestoneRuns: [],
    nextDayMilestoneDays: firstDayDef.days,
    nextDayMilestoneLabel: firstDayDef.shortLabel,
    daysUntilNextDayMilestone: firstDayDef.days,
    currentDayTierLabel: null,
    hasDaySpecialRecognition: false,
    calledToday: false,
    streakAtRiskToday: false,
    streakEncouragementText: null,
  };
}

export function computeContactStatuses(
  calls: CallRecord[],
  contacts: Record<string, ContactProfile>,
  quickCallbackWindowMinutes: number,
  nowMs: number = Date.now(),
): Record<string, ContactStreakStatus> {
  const todayEat = toEatDateString(nowMs);
  const windowMs = Math.max(1, quickCallbackWindowMinutes) * 60_000;

  type ContactAccumulator = {
    contactKey: string;
    number: string;
    latestCallName: string;
    latestCallTimestamp: number;
    dayDirections: Map<string, { incoming: boolean; outgoing: boolean }>;
    connectedCalls: Array<{ timestamp: number; duration: number; eatDate: string }>;
    totalConnectedCalls: number;
    totalTalkSeconds: number;
    longestCallSeconds: number;
    taggedOrNotedCallsCount: number;
    missedCalls: CallRecord[];
    outgoingCalls: CallRecord[];
  };

  const buckets = new Map<string, ContactAccumulator>();

  const ensureBucket = (contactKey: string, fallbackNumber: string): ContactAccumulator => {
    let bucket = buckets.get(contactKey);
    if (!bucket) {
      bucket = {
        contactKey,
        number: fallbackNumber,
        latestCallName: '',
        latestCallTimestamp: -1,
        dayDirections: new Map(),
        connectedCalls: [],
        totalConnectedCalls: 0,
        totalTalkSeconds: 0,
        longestCallSeconds: 0,
        taggedOrNotedCallsCount: 0,
        missedCalls: [],
        outgoingCalls: [],
      };
      buckets.set(contactKey, bucket);
    }
    return bucket;
  };

  Object.values(contacts).forEach((profile) => {
    const key = profile.key || getContactKey(profile.number);
    if (!key) return;
    ensureBucket(key, profile.number);
  });

  calls.forEach((call) => {
    if (isHiddenCallerNumber(call.number)) return;
    const key = getContactKey(call.number);
    if (!key) return;
    const bucket = ensureBucket(key, call.number);

    if (call.timestamp >= bucket.latestCallTimestamp) {
      bucket.latestCallTimestamp = call.timestamp;
      bucket.number = call.number || bucket.number;
      if (call.name?.trim()) {
        bucket.latestCallName = call.name.trim();
      }
    } else if (!bucket.latestCallName && call.name?.trim()) {
      bucket.latestCallName = call.name.trim();
    }

    const isExcludedStatus =
      call.direction === 'rejected' ||
      call.direction === 'blocked' ||
      call.direction === 'voicemail';

    if (!isExcludedStatus && (call.tag?.trim() || call.note?.trim())) {
      bucket.taggedOrNotedCallsCount += 1;
    }

    if (call.direction === 'missed') {
      bucket.missedCalls.push(call);
    } else if (call.direction === 'outgoing') {
      bucket.outgoingCalls.push(call);
    }

    if (
      (call.direction === 'incoming' || call.direction === 'outgoing') &&
      call.duration > 0
    ) {
      const safeDuration = Math.max(0, Math.round(call.duration));
      bucket.totalConnectedCalls += 1;
      bucket.totalTalkSeconds += safeDuration;
      if (safeDuration > bucket.longestCallSeconds) {
        bucket.longestCallSeconds = safeDuration;
      }
      const eatDate = toEatDateString(call.timestamp);
      bucket.connectedCalls.push({
        timestamp: call.timestamp,
        duration: safeDuration,
        eatDate,
      });
      const flags = bucket.dayDirections.get(eatDate) ?? { incoming: false, outgoing: false };
      if (call.direction === 'incoming') flags.incoming = true;
      if (call.direction === 'outgoing') flags.outgoing = true;
      bucket.dayDirections.set(eatDate, flags);
    }
  });

  const result: Record<string, ContactStreakStatus> = {};

  buckets.forEach((bucket, key) => {
    const profile = contacts[key];
    const displayName =
      profile?.name?.trim() || bucket.latestCallName || profile?.number || bucket.number || key;
    const contactNumber = profile?.number || bucket.number || key;
    const tag = profile?.tag?.trim() || '';

    const qualifyingDates = Array.from(bucket.dayDirections.entries())
      .filter(([, flags]) =>
        CONTACT_STREAK_DAY_RULE === 'both_directions'
          ? flags.incoming && flags.outgoing
          : flags.incoming || flags.outgoing,
      )
      .map(([date]) => date)
      .sort();

    let longestStreak = 0;
    let run = 0;
    let runStartDate: string | null = null;
    let prevDate: string | null = null;
    const dayMilestoneDates = new Map<number, string>();
    const dayMilestoneRuns: ContactMilestoneRun[] = [];

    qualifyingDates.forEach((date) => {
      if (prevDate && eatDateDiffDays(prevDate, date) === 1) {
        run += 1;
      } else {
        run = 1;
        runStartDate = date;
      }
      if (run > longestStreak) {
        longestStreak = run;
      }
      for (const dayDef of CONTACT_DAY_BADGE_DEFINITIONS) {
        if (run >= dayDef.days && !dayMilestoneDates.has(dayDef.days)) {
          dayMilestoneDates.set(dayDef.days, date);
          dayMilestoneRuns.push({
            days: dayDef.days,
            streakStartDate: runStartDate ?? date,
            reachedDate: date,
            kind: 'days',
          });
        }
      }
      prevDate = date;
    });

    const lastConnectedDate = qualifyingDates.length > 0 ? qualifyingDates[qualifyingDates.length - 1] : null;
    let currentStreak = 0;
    let currentStreakStartDate: string | null = null;
    if (lastConnectedDate) {
      const diffToToday = eatDateDiffDays(lastConnectedDate, todayEat);
      if (Number.isFinite(diffToToday) && (diffToToday === 0 || diffToToday === 1)) {
        currentStreak = run;
        currentStreakStartDate = runStartDate;
      }
    }

    // Track exact EAT date each time-based talk milestone was reached chronologically
    const sortedConnected = [...bucket.connectedCalls].sort((a, b) => a.timestamp - b.timestamp);
    const firstConnectedDate = sortedConnected[0]?.eatDate ?? lastConnectedDate;
    const milestoneDates = new Map<number, string>();
    const milestoneRuns: ContactMilestoneRun[] = [];
    let runningSeconds = 0;

    sortedConnected.forEach((entry) => {
      runningSeconds += entry.duration;
      for (const def of CONTACT_BADGE_DEFINITIONS) {
        if (runningSeconds >= def.minSeconds && !milestoneDates.has(def.minutes)) {
          milestoneDates.set(def.minutes, entry.eatDate);
          milestoneRuns.push({
            days: def.minutes,
            minutes: def.minutes,
            streakStartDate: firstConnectedDate ?? entry.eatDate,
            reachedDate: entry.eatDate,
            kind: 'talk_time',
          });
        }
      }
    });

    // Count quick missed callbacks returned to this contact within reminder window
    let quickCallbacksCount = 0;
    if (bucket.missedCalls.length > 0 && bucket.outgoingCalls.length > 0) {
      const missedSorted = [...bucket.missedCalls].sort((a, b) => a.timestamp - b.timestamp);
      const outgoingSorted = [...bucket.outgoingCalls].sort((a, b) => a.timestamp - b.timestamp);
      const matchedMissed = new Set<string>();
      outgoingSorted.forEach((out) => {
        for (let i = missedSorted.length - 1; i >= 0; i -= 1) {
          const m = missedSorted[i];
          if (matchedMissed.has(m.id)) continue;
          if (m.timestamp < out.timestamp && out.timestamp - m.timestamp <= windowMs) {
            matchedMissed.add(m.id);
            quickCallbacksCount += 1;
            break;
          }
        }
      });
    }

    const totalTalkSeconds = bucket.totalTalkSeconds;
    const badges: ContactBadgeItem[] = CONTACT_BADGE_DEFINITIONS.map((def) => {
      const earned = totalTalkSeconds >= def.minSeconds;
      return {
        id: def.id,
        days: def.minutes,
        minutes: def.minutes,
        shortLabel: def.shortLabel,
        title: def.title,
        description: def.description,
        points: def.points,
        earned,
        unlockedEatDate: earned ? milestoneDates.get(def.minutes) ?? lastConnectedDate : null,
        isSpecialRecognition: def.isSpecialRecognition,
        kind: 'talk_time',
      };
    });

    const dayBadges: ContactBadgeItem[] = CONTACT_DAY_BADGE_DEFINITIONS.map((def) => {
      const earned = longestStreak >= def.days;
      return {
        id: def.id,
        days: def.days,
        minutes: def.days,
        shortLabel: def.shortLabel,
        title: def.title,
        description: def.description,
        points: def.points,
        earned,
        unlockedEatDate: earned ? dayMilestoneDates.get(def.days) ?? lastConnectedDate : null,
        isSpecialRecognition: def.isSpecialRecognition,
        kind: 'days',
      };
    });

    const unlockedMilestones = badges.filter((b) => b.earned).map((b) => b.minutes);
    const earnedDayBadgesCount = dayBadges.filter((b) => b.earned).length;
    const milestonePoints = badges.reduce((sum, b) => sum + (b.earned ? b.points : 0), 0);
    const dayMilestonePoints = dayBadges.reduce((sum, b) => sum + (b.earned ? b.points : 0), 0);
    const totalConnectedDays = qualifyingDates.length;

    const contactScore =
      totalConnectedDays * CONTACT_POINTS_CONFIG.CONNECTED_DAY +
      quickCallbacksCount * CONTACT_POINTS_CONFIG.QUICK_CALLBACK +
      bucket.taggedOrNotedCallsCount * CONTACT_POINTS_CONFIG.CALL_TAG_OR_NOTE +
      milestonePoints +
      dayMilestonePoints;

    const nextBadgeDef =
      CONTACT_BADGE_DEFINITIONS.find((def) => totalTalkSeconds < def.minSeconds) ?? null;
    const nextMilestoneMinutes = nextBadgeDef?.minutes ?? null;
    const nextMilestoneLabel = nextBadgeDef?.shortLabel ?? null;
    const secondsToNextMilestone = nextBadgeDef
      ? Math.max(0, nextBadgeDef.minSeconds - totalTalkSeconds)
      : 0;
    const daysToNextMilestone = nextBadgeDef
      ? Math.max(1, Math.ceil(secondsToNextMilestone / 60))
      : 0;

    const nextDayBadgeDef =
      CONTACT_DAY_BADGE_DEFINITIONS.find((def) => currentStreak < def.days) ?? null;
    const nextDayMilestoneDays = nextDayBadgeDef?.days ?? null;
    const nextDayMilestoneLabel = nextDayBadgeDef?.shortLabel ?? null;
    const daysUntilNextDayMilestone = nextDayBadgeDef
      ? Math.max(0, nextDayBadgeDef.days - currentStreak)
      : 0;

    const highestEarnedBadge = [...badges].reverse().find((b) => b.earned) ?? null;
    const highestEarnedDayBadge = [...dayBadges].reverse().find((b) => b.earned) ?? null;
    const hasSpecialRecognition = Boolean(
      badges.find((b) => b.isSpecialRecognition)?.earned,
    );
    const hasDaySpecialRecognition = Boolean(
      dayBadges.find((b) => b.isSpecialRecognition)?.earned,
    );
    const currentTierLabel = highestEarnedBadge?.shortLabel ?? null;
    const currentDayTierLabel = highestEarnedDayBadge?.shortLabel ?? null;
    const compactTalk = formatCompactTalkTime(totalTalkSeconds);
    const calledToday = lastConnectedDate === todayEat;
    const streakAtRiskToday = currentStreak >= 3 && !calledToday;

    let streakEncouragementText: string | null = null;
    if (currentStreak >= 31) {
      streakEncouragementText = calledToday
        ? `${currentStreak} days strong! Special 1+ month streak — keep it going.`
        : `${currentStreak}-day special streak! Call today to keep it alive.`;
    } else if (currentStreak >= 3) {
      if (!calledToday) {
        streakEncouragementText = `${currentStreak}-day streak — call today to keep your streak going!`;
      } else if (nextDayBadgeDef) {
        streakEncouragementText = `${currentStreak}-day streak active! ${daysUntilNextDayMilestone} more day${daysUntilNextDayMilestone === 1 ? '' : 's'} to ${nextDayBadgeDef.shortLabel}${nextDayBadgeDef.isSpecialRecognition ? ' Special' : ''}.`;
      }
    } else if (currentStreak > 0) {
      const needed = 3 - currentStreak;
      streakEncouragementText = `${needed} more day${needed === 1 ? '' : 's'} in a row to start a 3-day streak.`;
    }

    let statusHeadline = 'No calls yet';
    let statusSubtext = 'Call 3 days in a row or talk 15 min to unlock your first milestone';

    if (currentStreak >= 31 && hasSpecialRecognition) {
      statusHeadline = `${currentStreak}d Special · 3+ hrs`;
      statusSubtext = `${compactTalk} talk time · Both Special tiers unlocked — keep it going!`;
    } else if (currentStreak >= 31) {
      statusHeadline = `${currentStreak}d Special Streak · ${compactTalk}`;
      statusSubtext = calledToday
        ? 'Over 1 month in a row! Keep this special streak alive.'
        : 'Call today to protect your 1+ month special streak.';
    } else if (currentStreak >= 3) {
      statusHeadline = `${currentStreak}d streak · ${compactTalk}`;
      statusSubtext = !calledToday
        ? `Call today to keep your ${currentStreak}-day streak alive`
        : nextDayBadgeDef
          ? `${daysUntilNextDayMilestone}d to ${nextDayBadgeDef.shortLabel}${nextDayBadgeDef.isSpecialRecognition ? ' Special' : ''}`
          : `${compactTalk} total talk time`;
    } else if (hasSpecialRecognition) {
      statusHeadline = `3+ hrs · Special Recognition`;
      statusSubtext = `${compactTalk} total talk time · Top talk tier unlocked`;
    } else if (highestEarnedBadge) {
      statusHeadline = `${highestEarnedBadge.shortLabel} milestone · ${compactTalk}`;
      statusSubtext = nextBadgeDef
        ? `${formatCompactTalkTime(secondsToNextMilestone)} to ${nextBadgeDef.shortLabel}${nextBadgeDef.isSpecialRecognition ? ' Special Recognition' : ''}`
        : `${highestEarnedBadge.title} unlocked`;
    } else if (totalTalkSeconds > 0) {
      statusHeadline = currentStreak > 0 ? `${currentStreak}d · ${compactTalk}` : `${compactTalk} talked`;
      statusSubtext = `${formatCompactTalkTime(secondsToNextMilestone)} to ${CONTACT_MILESTONE_MINUTES[0]} min · ${Math.max(1, 3 - currentStreak)}d to 3-day streak`;
    }

    result[key] = {
      contactKey: key,
      number: contactNumber,
      displayName,
      tag,
      currentStreak,
      longestStreak,
      totalConnectedDays,
      totalConnectedCalls: bucket.totalConnectedCalls,
      totalTalkSeconds,
      longestCallSeconds: bucket.longestCallSeconds,
      quickCallbacksCount,
      taggedOrNotedCallsCount: bucket.taggedOrNotedCallsCount,
      lastConnectedDate,
      currentStreakStartDate,
      milestoneRuns,
      contactScore,
      unlockedMilestones,
      nextMilestoneDays: nextMilestoneMinutes,
      daysToNextMilestone,
      nextMilestoneMinutes,
      nextMilestoneLabel,
      secondsToNextMilestone,
      currentTierLabel,
      hasSpecialRecognition,
      statusHeadline,
      statusSubtext,
      badges,
      earnedBadgesCount: unlockedMilestones.length,
      dayBadges,
      earnedDayBadgesCount,
      dayMilestoneRuns,
      nextDayMilestoneDays,
      nextDayMilestoneLabel,
      daysUntilNextDayMilestone,
      currentDayTierLabel,
      hasDaySpecialRecognition,
      calledToday,
      streakAtRiskToday,
      streakEncouragementText,
    };
  });

  return result;
}

export function reconcileContactMilestones(
  contactStatuses: Record<string, ContactStreakStatus>,
  existingMilestones: ContactMilestoneRecord[],
  existingHistory: PointsHistoryEntry[],
  nowMs: number = Date.now(),
): {
  milestones: ContactMilestoneRecord[];
  newlyUnlocked: ContactMilestoneRecord[];
  history: PointsHistoryEntry[];
  addedPoints: PointsHistoryEntry[];
} {
  const todayEat = toEatDateString(nowMs);
  const byId = new Map<string, ContactMilestoneRecord>();
  existingMilestones.forEach((m) => {
    if (m && m.id) byId.set(m.id, m);
  });

  const existingPointIds = new Set(existingHistory.map((item) => item.id));
  const newPointEntries: PointsHistoryEntry[] = [];
  const newlyUnlocked: ContactMilestoneRecord[] = [];
  const badgeDefByMinutes = new Map(CONTACT_BADGE_DEFINITIONS.map((d) => [d.minutes, d]));
  const dayDefByDays = new Map(CONTACT_DAY_BADGE_DEFINITIONS.map((d) => [d.days, d]));

  Object.values(contactStatuses).forEach((status) => {
    const hasTimeRuns = Boolean(status.milestoneRuns && status.milestoneRuns.length > 0);
    const hasDayRuns = Boolean(status.dayMilestoneRuns && status.dayMilestoneRuns.length > 0);
    if (!hasTimeRuns && !hasDayRuns) return;

    const pendingForContact: ContactMilestoneRecord[] = [];

    (status.milestoneRuns ?? []).forEach((run) => {
      const minutes = run.minutes ?? run.days;
      const def = badgeDefByMinutes.get(minutes);
      if (!def) return;

      const milestoneId = `${status.contactKey}:time:${def.minutes}`;
      const runPointId = `contact_time_milestone:${status.contactKey}:${def.minutes}`;

      const hasRunPoint = existingPointIds.has(runPointId);

      const parsedUtc = parseEatDateToUtcMidnight(run.reachedDate);
      const reachedTs =
        parsedUtc !== null ? parsedUtc + 12 * 3_600_000 - EAT_UTC_OFFSET_MS : nowMs;

      if (!hasRunPoint && !byId.has(milestoneId)) {
        existingPointIds.add(runPointId);
        newPointEntries.push({
          id: runPointId,
          reason: 'contact_milestone',
          points: def.points,
          label: `${def.shortLabel} talk milestone (${status.displayName})`,
          timestamp: reachedTs,
          eatDate: run.reachedDate,
          meta: status.contactKey,
        });
      }

      if (byId.has(milestoneId)) return;

      const diffFromToday = eatDateDiffDays(run.reachedDate, todayEat);
      const isRecentOrActive =
        Number.isFinite(diffFromToday) && diffFromToday >= 0 && diffFromToday <= 1;

      const record: ContactMilestoneRecord = {
        id: milestoneId,
        contactKey: status.contactKey,
        days: def.minutes,
        minutes: def.minutes,
        shortLabel: def.shortLabel || formatContactMilestoneLabel(def.minutes, def.isSpecialRecognition),
        isSpecialRecognition: def.isSpecialRecognition,
        milestoneKind: 'talk_time',
        streakStartDate: run.streakStartDate,
        reachedDate: run.reachedDate,
        badgeId: def.id,
        badgeTitle: def.title,
        points: def.points,
        awardedAt: reachedTs,
        celebratedAt: isRecentOrActive ? null : nowMs,
      };

      byId.set(milestoneId, record);
      newlyUnlocked.push(record);
      if (record.celebratedAt === null) {
        pendingForContact.push(record);
      }
    });

    (status.dayMilestoneRuns ?? []).forEach((run) => {
      const def = dayDefByDays.get(run.days);
      if (!def) return;

      const milestoneId = `${status.contactKey}:day:${def.days}`;
      const runPointId = `contact_day_milestone:${status.contactKey}:${def.days}`;
      const hasRunPoint = existingPointIds.has(runPointId);

      const parsedUtc = parseEatDateToUtcMidnight(run.reachedDate);
      const reachedTs =
        parsedUtc !== null ? parsedUtc + 12 * 3_600_000 - EAT_UTC_OFFSET_MS : nowMs;

      if (!hasRunPoint && !byId.has(milestoneId)) {
        existingPointIds.add(runPointId);
        newPointEntries.push({
          id: runPointId,
          reason: 'contact_milestone',
          points: def.points,
          label: `${def.shortLabel} call streak (${status.displayName})`,
          timestamp: reachedTs,
          eatDate: run.reachedDate,
          meta: status.contactKey,
        });
      }

      if (byId.has(milestoneId)) return;

      const diffFromToday = eatDateDiffDays(run.reachedDate, todayEat);
      const isRecentOrActive =
        Number.isFinite(diffFromToday) && diffFromToday >= 0 && diffFromToday <= 1;

      const record: ContactMilestoneRecord = {
        id: milestoneId,
        contactKey: status.contactKey,
        days: def.days,
        shortLabel: def.shortLabel || formatContactDayStreakLabel(def.days, def.isSpecialRecognition),
        isSpecialRecognition: def.isSpecialRecognition,
        milestoneKind: 'days',
        streakStartDate: run.streakStartDate,
        reachedDate: run.reachedDate,
        badgeId: def.id,
        badgeTitle: def.title,
        points: def.points,
        awardedAt: reachedTs,
        celebratedAt: isRecentOrActive ? null : nowMs,
      };

      byId.set(milestoneId, record);
      newlyUnlocked.push(record);
      if (record.celebratedAt === null) {
        pendingForContact.push(record);
      }
    });

    // If a single import/sync unlocked multiple active milestones for the same contact,
    // only celebrate the highest one (prioritizing Special Recognition) and mark lower ones as celebrated.
    if (pendingForContact.length > 1) {
      pendingForContact.sort(
        (a, b) =>
          Number(Boolean(b.isSpecialRecognition)) - Number(Boolean(a.isSpecialRecognition)) ||
          b.points - a.points ||
          (b.minutes ?? b.days) - (a.minutes ?? a.days),
      );
      for (let i = 1; i < pendingForContact.length; i += 1) {
        const lower = pendingForContact[i];
        const updated: ContactMilestoneRecord = {
          ...lower,
          celebratedAt: nowMs,
        };
        byId.set(lower.id, updated);
      }
    }
  });

  const milestones = Array.from(byId.values()).sort(
    (a, b) => b.awardedAt - a.awardedAt || b.days - a.days,
  );

  if (newPointEntries.length === 0) {
    return {
      milestones,
      newlyUnlocked,
      history: existingHistory,
      addedPoints: [],
    };
  }

  const { merged, added } = mergePointsHistory(existingHistory, newPointEntries);
  return {
    milestones,
    newlyUnlocked,
    history: merged,
    addedPoints: added,
  };
}

export function detectContactMilestonePoints(
  contactStatuses: Record<string, ContactStreakStatus>,
  existingHistory: PointsHistoryEntry[],
  nowMs: number = Date.now(),
): {
  history: PointsHistoryEntry[];
  addedPoints: PointsHistoryEntry[];
} {
  const res = reconcileContactMilestones(contactStatuses, [], existingHistory, nowMs);
  return {
    history: res.history,
    addedPoints: res.addedPoints,
  };
}

