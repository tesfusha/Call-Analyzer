import { getContactKey } from '@/src/lib/contacts';
import { estimateCallCostEtb, isHiddenCallerNumber, type TariffConfig } from '@/src/lib/ethiopia';
import { triageUnreturnedMissedCalls, type MissedCallTriageItem } from '@/src/lib/reminders';
import type { CallRecord, ContactProfile } from '@/src/types/call';

export type SimRole = 'personal' | 'work' | 'mixed';

export type WorkModeConfig = {
  sim1Role: SimRole;
  sim2Role: SimRole;
  workTags: string[];
  businessStartHour: number;
  businessEndHour: number;
};

export const WORK_MODE_STORAGE_KEY = 'ca_eth_work_mode_v1';

export const DEFAULT_WORK_MODE_CONFIG: WorkModeConfig = {
  sim1Role: 'personal',
  sim2Role: 'work',
  workTags: ['Client', 'Coworkers', 'Work', 'Business', 'Delivery'],
  businessStartHour: 8,
  businessEndHour: 18,
};

export function loadWorkModeConfig(): WorkModeConfig {
  if (typeof window === 'undefined') return DEFAULT_WORK_MODE_CONFIG;
  try {
    const raw = window.localStorage.getItem(WORK_MODE_STORAGE_KEY);
    if (!raw) return DEFAULT_WORK_MODE_CONFIG;
    const parsed = JSON.parse(raw) as Partial<WorkModeConfig>;
    const validRole = (val: unknown, fallback: SimRole): SimRole =>
      val === 'personal' || val === 'work' || val === 'mixed' ? val : fallback;
    const startH =
      typeof parsed.businessStartHour === 'number' &&
      parsed.businessStartHour >= 0 &&
      parsed.businessStartHour <= 23
        ? Math.round(parsed.businessStartHour)
        : DEFAULT_WORK_MODE_CONFIG.businessStartHour;
    const endH =
      typeof parsed.businessEndHour === 'number' &&
      parsed.businessEndHour > startH &&
      parsed.businessEndHour <= 24
        ? Math.round(parsed.businessEndHour)
        : DEFAULT_WORK_MODE_CONFIG.businessEndHour;
    const tags = Array.isArray(parsed.workTags)
      ? parsed.workTags
          .filter((t): t is string => typeof t === 'string' && t.trim().length > 0)
          .map((t) => t.trim())
      : DEFAULT_WORK_MODE_CONFIG.workTags;
    return {
      sim1Role: validRole(parsed.sim1Role, DEFAULT_WORK_MODE_CONFIG.sim1Role),
      sim2Role: validRole(parsed.sim2Role, DEFAULT_WORK_MODE_CONFIG.sim2Role),
      workTags: tags.length > 0 ? tags : DEFAULT_WORK_MODE_CONFIG.workTags,
      businessStartHour: startH,
      businessEndHour: endH,
    };
  } catch {
    return DEFAULT_WORK_MODE_CONFIG;
  }
}

export function saveWorkModeConfig(config: WorkModeConfig): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(WORK_MODE_STORAGE_KEY, JSON.stringify(config));
  } catch {
    // Ignore storage quota errors
  }
}

export function isWorkCall(
  call: CallRecord,
  contacts: Record<string, ContactProfile>,
  config: WorkModeConfig,
): boolean {
  if (call.sim === 'SIM 1' && config.sim1Role === 'work') return true;
  if (call.sim === 'SIM 2' && config.sim2Role === 'work') return true;

  const workTagSet = new Set(config.workTags.map((t) => t.toLowerCase()));
  if (call.tag && workTagSet.has(call.tag.trim().toLowerCase())) {
    return true;
  }
  if (!isHiddenCallerNumber(call.number)) {
    const profile = contacts[getContactKey(call.number)];
    if (profile?.tag && workTagSet.has(profile.tag.trim().toLowerCase())) {
      return true;
    }
  }
  return false;
}

export type WorkModeReport = {
  workCalls: CallRecord[];
  personalCalls: CallRecord[];
  totalWorkCalls: number;
  totalWorkDuration: number;
  workSpendEtb: number;
  personalSpendEtb: number;
  businessHoursIncoming: number;
  businessHoursAnswered: number;
  businessHoursMissed: number;
  businessHoursAnswerRate: number;
  afterHoursWorkCalls: number;
  missedWorkLeads: MissedCallTriageItem[];
};

export function computeWorkReport(
  scopedCalls: readonly CallRecord[],
  allCalls: readonly CallRecord[],
  contacts: Record<string, ContactProfile>,
  tariffs: TariffConfig,
  config: WorkModeConfig,
  dismissedMissedIds: Set<string> = new Set(),
  favorites: Set<string> = new Set(),
  now: Date = new Date(),
): WorkModeReport {
  const workCalls: CallRecord[] = [];
  const personalCalls: CallRecord[] = [];
  let totalWorkDuration = 0;
  let workSpend = 0;
  let personalSpend = 0;
  let businessHoursIncoming = 0;
  let businessHoursAnswered = 0;
  let businessHoursMissed = 0;
  let afterHoursWorkCalls = 0;

  scopedCalls.forEach((call) => {
    const cost = estimateCallCostEtb(call, tariffs);
    if (isWorkCall(call, contacts, config)) {
      workCalls.push(call);
      totalWorkDuration += call.duration;
      workSpend += cost;

      const hr = new Date(call.timestamp).getHours();
      const inBusinessHours =
        hr >= config.businessStartHour && hr < config.businessEndHour;
      if (inBusinessHours) {
        if (call.direction === 'incoming') {
          businessHoursIncoming += 1;
          if (call.duration > 0) businessHoursAnswered += 1;
        } else if (call.direction === 'missed') {
          businessHoursIncoming += 1;
          businessHoursMissed += 1;
        }
      } else {
        afterHoursWorkCalls += 1;
      }
    } else {
      personalCalls.push(call);
      personalSpend += cost;
    }
  });

  const businessHoursAnswerRate =
    businessHoursIncoming > 0
      ? Math.round((businessHoursAnswered / businessHoursIncoming) * 100)
      : workCalls.length > 0
        ? 100
        : 0;

  // Unreturned missed calls classified as work leads (checked against allCalls so callbacks outside range clear them)
  const allTriaged = triageUnreturnedMissedCalls(
    [...allCalls],
    dismissedMissedIds,
    favorites,
    now,
    14,
    contacts,
  );
  const missedWorkLeads = allTriaged.filter((item) =>
    isWorkCall(item.latest, contacts, config),
  );

  return {
    workCalls,
    personalCalls,
    totalWorkCalls: workCalls.length,
    totalWorkDuration,
    workSpendEtb: Number(workSpend.toFixed(2)),
    personalSpendEtb: Number(personalSpend.toFixed(2)),
    businessHoursIncoming,
    businessHoursAnswered,
    businessHoursMissed,
    businessHoursAnswerRate,
    afterHoursWorkCalls,
    missedWorkLeads,
  };
}
