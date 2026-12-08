export const EAT_UTC_OFFSET_HOURS = 3;
export const EAT_UTC_OFFSET_MS = EAT_UTC_OFFSET_HOURS * 60 * 60 * 1000;

export const POINTS_CONFIG = {
  DAILY_FIRST_OPEN: 5,
  QUICK_MISSED_CALLBACK: 10,
  CALL_TAG_OR_NOTE: 3,
  STREAK_MILESTONE_BONUS: 20,
  WISH_OPENED: 5,
  RECONNECT_CONTACT: 10,
} as const;

export const STREAK_BONUS_DAYS = [7, 30, 100] as const;

export const QUICK_CALLBACK_BADGE_TARGET = 5;
export const ORGANIZED_CALLS_BADGE_TARGET = 5;

export type BadgeDefinition = {
  id:
    | 'first_open'
    | 'streak_7'
    | 'streak_30'
    | 'streak_100'
    | 'quick_returner'
    | 'organized_caller';
  title: string;
  description: string;
  requirementLabel: string;
  icon: 'sparkles' | 'flame' | 'trophy' | 'crown' | 'phone' | 'tag';
};

export const BADGE_DEFINITIONS: readonly BadgeDefinition[] = [
  {
    id: 'first_open',
    title: 'First Open',
    description: 'Opened Call Analyzer - ETH and started tracking locally.',
    requirementLabel: '1 active day (EAT)',
    icon: 'sparkles',
  },
  {
    id: 'streak_7',
    title: '7-Day Streak',
    description: 'Used the app 7 consecutive calendar days in East Africa Time.',
    requirementLabel: '7-day daily streak',
    icon: 'flame',
  },
  {
    id: 'streak_30',
    title: '30-Day Streak',
    description: 'Maintained a 30-day usage streak and earned +20 bonus points.',
    requirementLabel: '30-day daily streak',
    icon: 'trophy',
  },
  {
    id: 'streak_100',
    title: '100-Day Streak',
    description: 'Reached 100 consecutive days of daily usage in EAT (UTC+3).',
    requirementLabel: '100-day daily streak',
    icon: 'crown',
  },
  {
    id: 'quick_returner',
    title: 'Quick Returner',
    description: 'Returned 5 missed calls within your chosen reminder window.',
    requirementLabel: `${QUICK_CALLBACK_BADGE_TARGET} quick callbacks`,
    icon: 'phone',
  },
  {
    id: 'organized_caller',
    title: 'Organized Caller',
    description: 'Added notes or tags to 5 calls for clean follow-up tracking.',
    requirementLabel: `${ORGANIZED_CALLS_BADGE_TARGET} tagged/noted calls`,
    icon: 'tag',
  },
] as const;

/**
 * Single constant governing whether a contact-streak day (EAT UTC+3) requires:
 * - 'any_connected': at least one incoming or outgoing call on that day
 * - 'both_directions': both an incoming and an outgoing call on that day
 */
export const CONTACT_STREAK_DAY_RULE: 'any_connected' | 'both_directions' = 'any_connected';

export const CONTACT_MILESTONE_MINUTES = [15, 30, 60, 120, 180, 181] as const;

/** @deprecated Kept as alias for backward compatibility; use CONTACT_MILESTONE_MINUTES. */
export const CONTACT_MILESTONE_DAYS = CONTACT_MILESTONE_MINUTES;

export const CONTACT_POINTS_CONFIG = {
  CONNECTED_DAY: 2,
  QUICK_CALLBACK: 10,
  CALL_TAG_OR_NOTE: 3,
  MILESTONE_BONUS: {
    15: 15,
    30: 30,
    60: 60,
    120: 120,
    180: 200,
    181: 350,
  } as Record<number, number>,
} as const;

export type ContactBadgeDefinition = {
  id: string;
  /** Numeric tier value in minutes (181 represents > 3 hrs / 3+ hrs Special Recognition). */
  minutes: number;
  /** Minimum connected talk seconds required to unlock this tier. */
  minSeconds: number;
  /** Backward-compatible numeric threshold mirror of `minutes`. */
  days: number;
  /** Compact user-facing milestone label: '15 min' | '30 min' | '1 hr' | '2 hrs' | '3 hrs' | '3+ hrs'. */
  shortLabel: string;
  title: string;
  description: string;
  points: number;
  isSpecialRecognition?: boolean;
};

export const CONTACT_BADGE_DEFINITIONS: readonly ContactBadgeDefinition[] = [
  {
    id: 'contact_15m',
    minutes: 15,
    minSeconds: 15 * 60,
    days: 15,
    shortLabel: '15 min',
    title: '15 Min Talk',
    description: 'Reached 15 minutes of connected calls with this contact.',
    points: CONTACT_POINTS_CONFIG.MILESTONE_BONUS[15],
  },
  {
    id: 'contact_30m',
    minutes: 30,
    minSeconds: 30 * 60,
    days: 30,
    shortLabel: '30 min',
    title: '30 Min Talk',
    description: 'Reached 30 minutes of connected calls with this contact.',
    points: CONTACT_POINTS_CONFIG.MILESTONE_BONUS[30],
  },
  {
    id: 'contact_1h',
    minutes: 60,
    minSeconds: 60 * 60,
    days: 60,
    shortLabel: '1 hr',
    title: '1 Hour Bond',
    description: 'Reached 1 full hour of connected conversations.',
    points: CONTACT_POINTS_CONFIG.MILESTONE_BONUS[60],
  },
  {
    id: 'contact_2h',
    minutes: 120,
    minSeconds: 120 * 60,
    days: 120,
    shortLabel: '2 hrs',
    title: '2 Hours Deep',
    description: 'Logged 2 hours of meaningful talk time together.',
    points: CONTACT_POINTS_CONFIG.MILESTONE_BONUS[120],
  },
  {
    id: 'contact_3h',
    minutes: 180,
    minSeconds: 180 * 60,
    days: 180,
    shortLabel: '3 hrs',
    title: '3 Hours Circle',
    description: 'Reached 3 hours of total connected talk time.',
    points: CONTACT_POINTS_CONFIG.MILESTONE_BONUS[180],
  },
  {
    id: 'contact_3h_plus',
    minutes: 181,
    minSeconds: 180 * 60 + 1,
    days: 181,
    shortLabel: '3+ hrs',
    title: '3+ Hrs Special Recognition',
    description: 'Exceeded 3 hours of connected talk time — Special Recognition tier.',
    points: CONTACT_POINTS_CONFIG.MILESTONE_BONUS[181],
    isSpecialRecognition: true,
  },
] as const;

export function formatContactMilestoneLabel(minutes: number, isSpecial?: boolean): string {
  if (isSpecial || minutes > 180) return '3+ hrs';
  if (minutes === 180) return '3 hrs';
  if (minutes === 120) return '2 hrs';
  if (minutes === 60) return '1 hr';
  return `${minutes} min`;
}

export const CONTACT_DAY_STREAK_TIERS = [3, 5, 7, 14, 30, 31] as const;

export const CONTACT_DAY_STREAK_POINTS: Record<number, number> = {
  3: 15,
  5: 25,
  7: 40,
  14: 75,
  30: 150,
  31: 250,
};

export type ContactDayBadgeDefinition = {
  id: string;
  /** Minimum consecutive EAT days required (31 represents > 1 month / 1+ month Special Recognition). */
  days: number;
  shortLabel: string;
  title: string;
  description: string;
  points: number;
  isSpecialRecognition?: boolean;
};

export const CONTACT_DAY_BADGE_DEFINITIONS: readonly ContactDayBadgeDefinition[] = [
  {
    id: 'contact_day_3',
    days: 3,
    shortLabel: '3 days',
    title: '3-Day Streak',
    description: 'Connected with this contact 3 consecutive days (EAT).',
    points: CONTACT_DAY_STREAK_POINTS[3],
  },
  {
    id: 'contact_day_5',
    days: 5,
    shortLabel: '5 days',
    title: '5-Day Streak',
    description: 'Kept the call streak going 5 consecutive days.',
    points: CONTACT_DAY_STREAK_POINTS[5],
  },
  {
    id: 'contact_day_7',
    days: 7,
    shortLabel: '1 week',
    title: '1-Week Streak',
    description: 'Connected every day for a full week (7 days).',
    points: CONTACT_DAY_STREAK_POINTS[7],
  },
  {
    id: 'contact_day_14',
    days: 14,
    shortLabel: '2 weeks',
    title: '2-Week Streak',
    description: 'Maintained a steady 14-day consecutive call streak.',
    points: CONTACT_DAY_STREAK_POINTS[14],
  },
  {
    id: 'contact_day_30',
    days: 30,
    shortLabel: '1 month',
    title: '1-Month Streak',
    description: 'Reached a full 30-day consecutive call streak.',
    points: CONTACT_DAY_STREAK_POINTS[30],
  },
  {
    id: 'contact_day_31_plus',
    days: 31,
    shortLabel: '1+ month',
    title: '1+ Month Special',
    description: 'Passed 1 full month of consecutive calls — Special Recognition! Keep it going.',
    points: CONTACT_DAY_STREAK_POINTS[31],
    isSpecialRecognition: true,
  },
] as const;

export function formatContactDayStreakLabel(days: number, isSpecial?: boolean): string {
  if (isSpecial || days > 30) return '1+ month';
  if (days === 30) return '1 month';
  if (days === 14) return '2 weeks';
  if (days === 7) return '1 week';
  return `${days} days`;
}



