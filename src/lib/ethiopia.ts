import type {
  CallRecord,
  SimCarriers,
  SimLabels,
  SimSlot,
  SimSlotCarrier,
  SimSyncPrefs,
  VoiceBundleSlot,
  VoiceBundles,
} from '@/src/types/call';

export type CarrierName =
  | 'ETC'
  | 'SFC'
  | 'Landline'
  | 'International / Other';

export function formatCarrierShort(value: string): string {
  const trimmed = value.trim();
  if (/ethio\s*telecom/i.test(trimmed)) return 'ETC';
  if (/safaricom/i.test(trimmed)) return 'SFC';
  return trimmed;
}

export type TariffConfig = {
  sim1RatePerMin: number;
  sim2RatePerMin: number;
  billingMode: 'per-second' | 'per-minute';
  monthlyBudgetEtb: number;
};

export const DEFAULT_TARIFFS: TariffConfig = {
  sim1RatePerMin: 0.5,
  sim2RatePerMin: 0.55,
  billingMode: 'per-second',
  monthlyBudgetEtb: 500,
};

export const DEFAULT_SIM_LABELS: SimLabels = {
  sim1Label: 'ETC',
  sim2Label: 'SFC',
};

export const DEFAULT_SIM_CARRIERS: SimCarriers = {
  sim1: 'other',
  sim2: 'other',
};

export const DEFAULT_SIM_SYNC_PREFS: SimSyncPrefs = {
  sim1Enabled: true,
  sim2Enabled: true,
};

export type CarrierPreset = {
  id: string;
  name: string;
  description: string;
  tariffs: TariffConfig;
  simLabels: SimLabels;
  simCarriers: SimCarriers;
};

export const CARRIER_PRESETS: CarrierPreset[] = [
  {
    id: 'ethio-standard',
    name: 'ETC Standard',
    description: '0.50 ETB/min per-second billing on SIM 1',
    tariffs: {
      sim1RatePerMin: 0.5,
      sim2RatePerMin: 0.5,
      billingMode: 'per-second',
      monthlyBudgetEtb: 500,
    },
    simLabels: {
      sim1Label: 'ETC',
      sim2Label: 'SIM 2',
    },
    simCarriers: {
      sim1: 'ETC',
      sim2: 'other',
    },
  },
  {
    id: 'safaricom-standard',
    name: 'SFC Standard',
    description: '0.55 ETB/min per-second billing on SIM 1',
    tariffs: {
      sim1RatePerMin: 0.55,
      sim2RatePerMin: 0.55,
      billingMode: 'per-second',
      monthlyBudgetEtb: 500,
    },
    simLabels: {
      sim1Label: 'SFC',
      sim2Label: 'SIM 2',
    },
    simCarriers: {
      sim1: 'SFC',
      sim2: 'other',
    },
  },
  {
    id: 'dual-ethio-safaricom',
    name: 'Dual: ETC + SFC',
    description: 'SIM 1 ETC (0.50) · SIM 2 SFC (0.55)',
    tariffs: {
      sim1RatePerMin: 0.5,
      sim2RatePerMin: 0.55,
      billingMode: 'per-second',
      monthlyBudgetEtb: 600,
    },
    simLabels: {
      sim1Label: 'ETC',
      sim2Label: 'SFC',
    },
    simCarriers: {
      sim1: 'ETC',
      sim2: 'SFC',
    },
  },
  {
    id: 'dual-safaricom-ethio',
    name: 'Dual: SFC + ETC',
    description: 'SIM 1 SFC (0.55) · SIM 2 ETC (0.50)',
    tariffs: {
      sim1RatePerMin: 0.55,
      sim2RatePerMin: 0.5,
      billingMode: 'per-second',
      monthlyBudgetEtb: 600,
    },
    simLabels: {
      sim1Label: 'SFC',
      sim2Label: 'ETC',
    },
    simCarriers: {
      sim1: 'SFC',
      sim2: 'ETC',
    },
  },
  {
    id: 'business-heavy',
    name: 'Business / Heavy Caller',
    description: '0.45 / 0.50 ETB/min · 1,200 ETB budget',
    tariffs: {
      sim1RatePerMin: 0.45,
      sim2RatePerMin: 0.5,
      billingMode: 'per-second',
      monthlyBudgetEtb: 1200,
    },
    simLabels: {
      sim1Label: 'ETC Work',
      sim2Label: 'SFC Line',
    },
    simCarriers: {
      sim1: 'ETC',
      sim2: 'SFC',
    },
  },
];

export function detectSimCarrierFromNative(info: {
  mcc?: string;
  mnc?: string;
  carrierName?: string;
  displayName?: string;
  detectedCarrier?: string;
}): SimSlotCarrier {
  const preDetected = (info.detectedCarrier ?? '').trim().toUpperCase();
  if (preDetected === 'ETC' || preDetected === 'SFC') {
    return preDetected;
  }
  const mcc = (info.mcc ?? '').trim();
  const mnc = (info.mnc ?? '').trim();
  if (mcc === '636') {
    if (mnc === '01' || mnc === '1') return 'ETC';
    if (mnc === '02' || mnc === '2') return 'SFC';
  }
  const combined = `${info.carrierName ?? ''} ${info.displayName ?? ''}`.trim();
  if (/safaricom|636\s*-?\s*0?2|\bsfc\b/i.test(combined)) return 'SFC';
  if (/ethio|636\s*-?\s*0?1|\betc\b/i.test(combined)) return 'ETC';
  return 'other';
}

export function resolveSimSlotCarrier(
  slot: 'SIM 1' | 'SIM 2',
  simLabels: SimLabels,
  simCarriers?: SimCarriers,
): SimSlotCarrier {
  const key = slot === 'SIM 1' ? 'sim1' : 'sim2';
  const explicit = simCarriers?.[key];
  if (explicit === 'ETC' || explicit === 'SFC') return explicit;
  const label = (slot === 'SIM 1' ? simLabels.sim1Label : simLabels.sim2Label).trim();
  if (/safaricom|\bsfc\b/i.test(label)) return 'SFC';
  if (/ethio|\betc\b/i.test(label)) return 'ETC';
  return 'other';
}

export function formatSimCarrierLabel(carrier: SimSlotCarrier): string {
  if (carrier === 'ETC') return 'Ethio Telecom';
  if (carrier === 'SFC') return 'Safaricom';
  return 'Other / Custom';
}

export function isGenericOrCarrierSimLabel(label: string): boolean {
  const normalized = label.trim().toLowerCase();
  return (
    normalized === '' ||
    normalized === 'sim 1' ||
    normalized === 'sim 2' ||
    normalized === 'sim1' ||
    normalized === 'sim2' ||
    normalized === 'etc' ||
    normalized === 'sfc' ||
    normalized === 'ethio telecom' ||
    normalized === 'ethio' ||
    normalized === 'safaricom' ||
    normalized === 'safaricom ethiopia'
  );
}

export function filterCallsByEnabledSims<T extends Pick<CallRecord, 'sim'>>(
  calls: readonly T[],
  simSyncPrefs: SimSyncPrefs,
): T[] {
  if (simSyncPrefs.sim1Enabled && simSyncPrefs.sim2Enabled) {
    return calls as T[];
  }
  return calls.filter((call) => {
    if (call.sim === 'SIM 1' && !simSyncPrefs.sim1Enabled) return false;
    if (call.sim === 'SIM 2' && !simSyncPrefs.sim2Enabled) return false;
    return true;
  });
}

const STANDARD_CARRIER_RATES = new Set([0.5, 0.55]);

function isDefaultIdleBundle(bundle: VoiceBundleSlot): boolean {
  if (bundle.enabled || bundle.startedAt > 0) return false;
  return (
    bundle.name === DEFAULT_VOICE_BUNDLES.sim1.name ||
    bundle.name === DEFAULT_VOICE_BUNDLES.sim2.name ||
    bundle.name === 'SIM 1 Monthly Package' ||
    bundle.name === 'SIM 2 Monthly Package'
  );
}

export function applyDetectedSimsToConfig(params: {
  activeSims: ReadonlyArray<{
    slot: 'SIM 1' | 'SIM 2';
    carrierName?: string;
    displayName?: string;
    mcc?: string;
    mnc?: string;
    detectedCarrier?: string;
  }>;
  simLabels: SimLabels;
  simCarriers: SimCarriers;
  tariffs: TariffConfig;
  voiceBundles: VoiceBundles;
}): {
  changed: boolean;
  simLabels: SimLabels;
  simCarriers: SimCarriers;
  tariffs: TariffConfig;
  voiceBundles: VoiceBundles;
  detectedSlots: number;
} {
  const { activeSims, simLabels, simCarriers, tariffs, voiceBundles } = params;
  if (!activeSims.length) {
    return { changed: false, simLabels, simCarriers, tariffs, voiceBundles, detectedSlots: 0 };
  }

  let nextSim1Label = simLabels.sim1Label;
  let nextSim2Label = simLabels.sim2Label;
  let nextSim1Carrier: SimSlotCarrier = simCarriers.sim1;
  let nextSim2Carrier: SimSlotCarrier = simCarriers.sim2;
  let nextSim1Rate = tariffs.sim1RatePerMin;
  let nextSim2Rate = tariffs.sim2RatePerMin;
  let nextBundle1 = voiceBundles.sim1;
  let nextBundle2 = voiceBundles.sim2;
  let detectedSlots = 0;

  for (const sim of activeSims) {
    const carrier = detectSimCarrierFromNative(sim);
    const rawName = (sim.carrierName || sim.displayName || '').trim();
    const shortName =
      carrier === 'ETC'
        ? 'ETC'
        : carrier === 'SFC'
          ? 'SFC'
          : formatCarrierShort(rawName);
    const rateForCarrier = carrier === 'ETC' ? 0.5 : carrier === 'SFC' ? 0.55 : null;

    if (sim.slot === 'SIM 1') {
      detectedSlots += 1;
      if (carrier !== 'other' || nextSim1Carrier === 'other') {
        nextSim1Carrier = carrier;
      }
      if (shortName && isGenericOrCarrierSimLabel(nextSim1Label)) {
        nextSim1Label = shortName;
      }
      if (rateForCarrier !== null && STANDARD_CARRIER_RATES.has(nextSim1Rate)) {
        nextSim1Rate = rateForCarrier;
      }
      if (carrier === 'ETC' && isDefaultIdleBundle(nextBundle1)) {
        nextBundle1 = { ...DEFAULT_VOICE_BUNDLES.sim1 };
      } else if (carrier === 'SFC' && isDefaultIdleBundle(nextBundle1)) {
        nextBundle1 = { ...DEFAULT_VOICE_BUNDLES.sim2 };
      }
    } else if (sim.slot === 'SIM 2') {
      detectedSlots += 1;
      if (carrier !== 'other' || nextSim2Carrier === 'other') {
        nextSim2Carrier = carrier;
      }
      if (shortName && isGenericOrCarrierSimLabel(nextSim2Label)) {
        nextSim2Label = shortName;
      }
      if (rateForCarrier !== null && STANDARD_CARRIER_RATES.has(nextSim2Rate)) {
        nextSim2Rate = rateForCarrier;
      }
      if (carrier === 'ETC' && isDefaultIdleBundle(nextBundle2)) {
        nextBundle2 = { ...DEFAULT_VOICE_BUNDLES.sim1 };
      } else if (carrier === 'SFC' && isDefaultIdleBundle(nextBundle2)) {
        nextBundle2 = { ...DEFAULT_VOICE_BUNDLES.sim2 };
      }
    }
  }

  const labelsChanged =
    nextSim1Label !== simLabels.sim1Label || nextSim2Label !== simLabels.sim2Label;
  const carriersChanged =
    nextSim1Carrier !== simCarriers.sim1 || nextSim2Carrier !== simCarriers.sim2;
  const tariffsChanged =
    nextSim1Rate !== tariffs.sim1RatePerMin || nextSim2Rate !== tariffs.sim2RatePerMin;
  const bundlesChanged =
    nextBundle1.name !== voiceBundles.sim1.name ||
    nextBundle2.name !== voiceBundles.sim2.name;

  const changed = labelsChanged || carriersChanged || tariffsChanged || bundlesChanged;
  return {
    changed,
    simLabels: labelsChanged
      ? { sim1Label: nextSim1Label, sim2Label: nextSim2Label }
      : simLabels,
    simCarriers: carriersChanged
      ? { sim1: nextSim1Carrier, sim2: nextSim2Carrier }
      : simCarriers,
    tariffs: tariffsChanged
      ? { ...tariffs, sim1RatePerMin: nextSim1Rate, sim2RatePerMin: nextSim2Rate }
      : tariffs,
    voiceBundles: bundlesChanged
      ? { sim1: nextBundle1, sim2: nextBundle2 }
      : voiceBundles,
    detectedSlots,
  };
}

export function swapSimSlotsConfig(params: {
  simLabels: SimLabels;
  simCarriers: SimCarriers;
  tariffs: TariffConfig;
  voiceBundles: VoiceBundles;
  simSyncPrefs: SimSyncPrefs;
}): {
  simLabels: SimLabels;
  simCarriers: SimCarriers;
  tariffs: TariffConfig;
  voiceBundles: VoiceBundles;
  simSyncPrefs: SimSyncPrefs;
} {
  const { simLabels, simCarriers, tariffs, voiceBundles, simSyncPrefs } = params;
  return {
    simLabels: {
      sim1Label: simLabels.sim2Label,
      sim2Label: simLabels.sim1Label,
    },
    simCarriers: {
      sim1: simCarriers.sim2,
      sim2: simCarriers.sim1,
    },
    tariffs: {
      ...tariffs,
      sim1RatePerMin: tariffs.sim2RatePerMin,
      sim2RatePerMin: tariffs.sim1RatePerMin,
    },
    voiceBundles: {
      sim1: { ...voiceBundles.sim2 },
      sim2: { ...voiceBundles.sim1 },
    },
    simSyncPrefs: {
      sim1Enabled: simSyncPrefs.sim2Enabled,
      sim2Enabled: simSyncPrefs.sim1Enabled,
    },
  };
}

export function formatSimDisplay(sim: SimSlot, labels: SimLabels): string {
  if (!sim) return '';
  const raw = sim === 'SIM 1' ? labels.sim1Label.trim() : labels.sim2Label.trim();
  const custom = formatCarrierShort(raw);
  if (!custom || custom === sim) return sim;
  return `${sim} (${custom})`;
}

export function formatSimCompact(sim: SimSlot, labels: SimLabels): string {
  if (!sim) return '';
  const slotCompact = sim.replace(/\s+/g, '');
  const raw = sim === 'SIM 1' ? labels.sim1Label.trim() : labels.sim2Label.trim();
  const custom = formatCarrierShort(raw);
  if (!custom || custom === sim || custom.replace(/\s+/g, '') === slotCompact) {
    return slotCompact;
  }
  return `${slotCompact}(${custom})`;
}

/** Normalise Ethiopian numbers to compact digits for carrier matching & contact comparison. */
export function normaliseEthPhone(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  const hasLeadingPlus = trimmed.startsWith('+');
  const digitsOnly = trimmed.replace(/\D/g, '');
  if (!digitsOnly) return trimmed.replace(/[\s()-]/g, '');

  let national: string | null = null;
  if (digitsOnly.startsWith('00251') && digitsOnly.length > 5) {
    national = digitsOnly.slice(5);
  } else if (digitsOnly.startsWith('251') && digitsOnly.length >= 11) {
    national = digitsOnly.slice(3);
  }

  if (national !== null) {
    const stripped = national.startsWith('0') ? national.slice(1) : national;
    if (stripped.length === 9 && (stripped.startsWith('9') || stripped.startsWith('7'))) {
      return `0${stripped}`;
    }
    if (national.startsWith('0') && national.length === 10) {
      return national;
    }
    return national.startsWith('0') ? national : `0${national}`;
  }

  if (digitsOnly.startsWith('0')) {
    return digitsOnly;
  }

  if (!hasLeadingPlus && digitsOnly.length === 9 && (digitsOnly.startsWith('9') || digitsOnly.startsWith('7'))) {
    return `0${digitsOnly}`;
  }

  return hasLeadingPlus ? `+${digitsOnly}` : digitsOnly;
}

export function isHiddenCallerNumber(value: string | null | undefined): boolean {
  const lower = (value ?? '').trim().toLowerCase();
  if (!lower) return true;
  return (
    lower === 'private number' ||
    lower === 'private' ||
    lower === 'unknown' ||
    lower === 'hidden' ||
    lower === 'restricted' ||
    lower === 'anonymous' ||
    lower === 'payphone' ||
    lower === '-1' ||
    lower === '-2' ||
    lower === '-3'
  );
}

export function detectCarrier(number: string): CarrierName {
  if (isHiddenCallerNumber(number)) return 'International / Other';
  const local = normaliseEthPhone(number);
  if (/^09\d{8}$/.test(local)) return 'ETC';
  if (/^07\d{8}$/.test(local)) return 'SFC';
  if (/^0[1-5]\d{7,8}$/.test(local)) return 'Landline';
  return 'International / Other';
}

export function estimateCallCostEtb(
  call: Pick<CallRecord, 'direction' | 'duration' | 'sim'>,
  tariffs: TariffConfig,
): number {
  if (call.direction !== 'outgoing' || call.duration <= 0) return 0;
  const rate =
    call.sim === 'SIM 2' ? tariffs.sim2RatePerMin : tariffs.sim1RatePerMin;
  if (rate <= 0) return 0;
  const minutes =
    tariffs.billingMode === 'per-minute'
      ? Math.ceil(call.duration / 60)
      : call.duration / 60;
  return Number((minutes * rate).toFixed(2));
}

export function formatEtb(amount: number): string {
  return `${amount.toFixed(2)} ETB`;
}

export function simRateForSlot(sim: SimSlot, tariffs: TariffConfig): number {
  return sim === 'SIM 2' ? tariffs.sim2RatePerMin : tariffs.sim1RatePerMin;
}

export const DEFAULT_VOICE_BUNDLES: VoiceBundles = {
  sim1: {
    enabled: false,
    name: 'ETC Weekly 100 Min',
    totalMinutes: 100,
    priceEtb: 45,
    startedAt: 0,
    expiresAt: 0,
  },
  sim2: {
    enabled: false,
    name: 'SFC Weekly 120 Min',
    totalMinutes: 120,
    priceEtb: 50,
    startedAt: 0,
    expiresAt: 0,
  },
};

export type VoiceBundlePreset = {
  id: string;
  carrier: 'ETC' | 'SFC';
  period: 'daily' | 'weekly' | 'monthly' | 'night';
  name: string;
  totalMinutes: number;
  priceEtb: number;
  days: number;
};

export const VOICE_BUNDLE_PRESETS: VoiceBundlePreset[] = [
  {
    id: 'ethio-daily-25',
    carrier: 'ETC',
    period: 'daily',
    name: 'ETC Daily 25 Min',
    totalMinutes: 25,
    priceEtb: 15,
    days: 1,
  },
  {
    id: 'ethio-night-60',
    carrier: 'ETC',
    period: 'night',
    name: 'ETC Night 60 Min',
    totalMinutes: 60,
    priceEtb: 10,
    days: 1,
  },
  {
    id: 'ethio-weekly-100',
    carrier: 'ETC',
    period: 'weekly',
    name: 'ETC Weekly 100 Min',
    totalMinutes: 100,
    priceEtb: 45,
    days: 7,
  },
  {
    id: 'ethio-monthly-500',
    carrier: 'ETC',
    period: 'monthly',
    name: 'ETC Monthly 500 Min',
    totalMinutes: 500,
    priceEtb: 180,
    days: 30,
  },
  {
    id: 'safaricom-daily-20',
    carrier: 'SFC',
    period: 'daily',
    name: 'SFC Daily 20 Min',
    totalMinutes: 20,
    priceEtb: 12,
    days: 1,
  },
  {
    id: 'safaricom-night-60',
    carrier: 'SFC',
    period: 'night',
    name: 'SFC Night 60 Min',
    totalMinutes: 60,
    priceEtb: 10,
    days: 1,
  },
  {
    id: 'safaricom-weekly-120',
    carrier: 'SFC',
    period: 'weekly',
    name: 'SFC Weekly 120 Min',
    totalMinutes: 120,
    priceEtb: 50,
    days: 7,
  },
  {
    id: 'safaricom-monthly-450',
    carrier: 'SFC',
    period: 'monthly',
    name: 'SFC Monthly 450 Min',
    totalMinutes: 450,
    priceEtb: 175,
    days: 30,
  },
];

export type BundleStatus = {
  usedMinutes: number;
  remainingMinutes: number;
  percentRemaining: number;
  daysLeft: number;
  hoursLeft: number;
  isExpired: boolean;
  isExpiringSoon: boolean;
  isLowMinutes: boolean;
  effectiveRatePerMin: number;
};

export function computeBundleStatus(
  slot: 'SIM 1' | 'SIM 2',
  bundle: VoiceBundleSlot,
  calls: CallRecord[],
  billingMode: 'per-second' | 'per-minute',
  now: number = Date.now(),
): BundleStatus {
  const start = bundle.startedAt || 0;
  const end = bundle.expiresAt || Number.POSITIVE_INFINITY;

  let usedMinutes = 0;
  calls.forEach((call) => {
    if (call.direction !== 'outgoing' || call.duration <= 0) return;
    if (call.sim !== slot) return;
    if (call.timestamp < start || call.timestamp > end) return;
    usedMinutes +=
      billingMode === 'per-minute' ? Math.ceil(call.duration / 60) : call.duration / 60;
  });

  const roundedUsed = Number(usedMinutes.toFixed(1));
  const total = Math.max(1, bundle.totalMinutes);
  const remaining = Math.max(0, Number((bundle.totalMinutes - usedMinutes).toFixed(1)));
  const percentRemaining = Math.max(0, Math.min(100, Math.round((remaining / total) * 100)));
  const isExpired = bundle.expiresAt > 0 && now > bundle.expiresAt;
  const remainingMs = bundle.expiresAt > 0 ? Math.max(0, bundle.expiresAt - now) : 0;
  const daysLeft =
    bundle.expiresAt > 0
      ? Math.max(0, Math.ceil(remainingMs / 86_400_000))
      : 0;
  const hoursLeft =
    bundle.expiresAt > 0
      ? Math.max(0, Math.ceil(remainingMs / 3_600_000))
      : 0;
  const isExpiringSoon =
    bundle.expiresAt > 0 && !isExpired && remainingMs <= 86_400_000;
  const isLowMinutes = !isExpired && percentRemaining < 15;
  const effectiveRatePerMin =
    bundle.priceEtb > 0 && total > 0 ? Number((bundle.priceEtb / total).toFixed(2)) : 0;

  return {
    usedMinutes: roundedUsed,
    remainingMinutes: remaining,
    percentRemaining,
    daysLeft,
    hoursLeft,
    isExpired,
    isExpiringSoon,
    isLowMinutes,
    effectiveRatePerMin,
  };
}

export type BundleAlertItem = {
  slotKey: 'sim1' | 'sim2';
  sim: 'SIM 1' | 'SIM 2';
  simDisplay: string;
  bundleName: string;
  severity: 'expired' | 'low' | 'expiring';
  headline: string;
  detail: string;
};

export function getActiveBundleAlerts(
  voiceBundles: VoiceBundles,
  calls: CallRecord[],
  tariffs: TariffConfig,
  simLabels: SimLabels,
  now: number = Date.now(),
  simSyncPrefs: SimSyncPrefs = DEFAULT_SIM_SYNC_PREFS,
): BundleAlertItem[] {
  const alerts: BundleAlertItem[] = [];
  const entries: Array<{ slotKey: 'sim1' | 'sim2'; sim: 'SIM 1' | 'SIM 2'; enabled: boolean }> = [
    { slotKey: 'sim1', sim: 'SIM 1', enabled: simSyncPrefs.sim1Enabled },
    { slotKey: 'sim2', sim: 'SIM 2', enabled: simSyncPrefs.sim2Enabled },
  ];

  entries.forEach(({ slotKey, sim, enabled }) => {
    if (!enabled) return;
    const bundle = voiceBundles[slotKey];
    if (!bundle.enabled) return;
    const status = computeBundleStatus(sim, bundle, calls, tariffs.billingMode, now);
    const simDisplay = formatSimDisplay(sim, simLabels);
    if (status.isExpired) {
      alerts.push({
        slotKey,
        sim,
        simDisplay,
        bundleName: bundle.name,
        severity: 'expired',
        headline: `${simDisplay} bundle expired`,
        detail: `${bundle.name} ended · renew or reset timer to avoid standard airtime rates`,
      });
    } else if (status.isLowMinutes) {
      alerts.push({
        slotKey,
        sim,
        simDisplay,
        bundleName: bundle.name,
        severity: 'low',
        headline: `${simDisplay} low minutes (${status.percentRemaining}%)`,
        detail: `${status.remainingMinutes} of ${bundle.totalMinutes} min left on ${bundle.name}`,
      });
    } else if (status.isExpiringSoon) {
      alerts.push({
        slotKey,
        sim,
        simDisplay,
        bundleName: bundle.name,
        severity: 'expiring',
        headline: `${simDisplay} expires in ${status.hoursLeft}h`,
        detail: `${status.remainingMinutes} min still unused on ${bundle.name}`,
      });
    }
  });

  return alerts;
}

export type PrefixCarrierSplitItem = {
  carrier: 'ETC' | 'SFC' | 'Other';
  label: string;
  prefixHint: string;
  outgoingCalls: number;
  outgoingMinutes: number;
  sharePercent: number;
  estimatedSpendEtb: number;
};

export function computePrefixCarrierSplit(
  calls: readonly CallRecord[],
  tariffs: TariffConfig,
): PrefixCarrierSplitItem[] {
  const buckets: Record<
    'ETC' | 'SFC' | 'Other',
    { calls: number; minutes: number; spend: number }
  > = {
    ETC: { calls: 0, minutes: 0, spend: 0 },
    SFC: { calls: 0, minutes: 0, spend: 0 },
    Other: { calls: 0, minutes: 0, spend: 0 },
  };

  calls.forEach((call) => {
    if (call.direction !== 'outgoing' || call.duration <= 0) return;
    const rawCarrier = detectCarrier(call.number);
    const key: 'ETC' | 'SFC' | 'Other' =
      rawCarrier === 'ETC' ? 'ETC' : rawCarrier === 'SFC' ? 'SFC' : 'Other';
    buckets[key].calls += 1;
    buckets[key].minutes += call.duration / 60;
    buckets[key].spend += estimateCallCostEtb(call, tariffs);
  });

  const totalMinutes =
    buckets.ETC.minutes + buckets.SFC.minutes + buckets.Other.minutes;
  const pct = (m: number) =>
    totalMinutes > 0 ? Math.round((m / totalMinutes) * 100) : 0;

  return [
    {
      carrier: 'ETC',
      label: 'Ethio Telecom',
      prefixHint: '09x',
      outgoingCalls: buckets.ETC.calls,
      outgoingMinutes: Number(buckets.ETC.minutes.toFixed(1)),
      sharePercent: pct(buckets.ETC.minutes),
      estimatedSpendEtb: Number(buckets.ETC.spend.toFixed(2)),
    },
    {
      carrier: 'SFC',
      label: 'Safaricom',
      prefixHint: '07x',
      outgoingCalls: buckets.SFC.calls,
      outgoingMinutes: Number(buckets.SFC.minutes.toFixed(1)),
      sharePercent: pct(buckets.SFC.minutes),
      estimatedSpendEtb: Number(buckets.SFC.spend.toFixed(2)),
    },
    {
      carrier: 'Other',
      label: 'Landline & Other',
      prefixHint: '01–05 / Intl',
      outgoingCalls: buckets.Other.calls,
      outgoingMinutes: Number(buckets.Other.minutes.toFixed(1)),
      sharePercent: pct(buckets.Other.minutes),
      estimatedSpendEtb: Number(buckets.Other.spend.toFixed(2)),
    },
  ];
}

export type BundleSavingsRecommendation = {
  carrier: 'ETC' | 'SFC';
  carrierLabel: string;
  targetSlotKey: 'sim1' | 'sim2';
  preset: VoiceBundlePreset;
  monthlyMinutes: number;
  payAsYouGoEtb: number;
  projectedBundleEtb: number;
  estimatedSavingsEtb: number;
  cyclesPerMonth: number;
};

/**
 * Compares the user's actual last-30-day outgoing minutes on ETC (09x) and SFC (07x)
 * against standard pay-as-you-go tariffs and recommends the most cost-effective voice bundle.
 */
export function computeBundleSavingsAdvice(
  callsLast30d: readonly CallRecord[],
  tariffs: TariffConfig,
  voiceBundles: VoiceBundles,
  simLabels: SimLabels,
  simCarriers?: SimCarriers,
  simSyncPrefs: SimSyncPrefs = DEFAULT_SIM_SYNC_PREFS,
): BundleSavingsRecommendation[] {
  const visibleCalls = filterCallsByEnabledSims(callsLast30d, simSyncPrefs);
  const split = computePrefixCarrierSplit(visibleCalls, tariffs);
  const sim1Carrier = resolveSimSlotCarrier('SIM 1', simLabels, simCarriers);
  const sim2Carrier = resolveSimSlotCarrier('SIM 2', simLabels, simCarriers);

  const recommendations: BundleSavingsRecommendation[] = [];

  (['ETC', 'SFC'] as const).forEach((carrier) => {
    const item = split.find((s) => s.carrier === carrier);
    if (!item || item.outgoingMinutes < 15) return;

    let targetSlotKey: 'sim1' | 'sim2' | null = null;
    if (sim1Carrier === carrier && simSyncPrefs.sim1Enabled) {
      targetSlotKey = 'sim1';
    } else if (sim2Carrier === carrier && simSyncPrefs.sim2Enabled) {
      targetSlotKey = 'sim2';
    } else if (simSyncPrefs.sim1Enabled && !simSyncPrefs.sim2Enabled) {
      targetSlotKey = 'sim1';
    } else if (simSyncPrefs.sim2Enabled && !simSyncPrefs.sim1Enabled) {
      targetSlotKey = 'sim2';
    } else if (simSyncPrefs.sim1Enabled && simSyncPrefs.sim2Enabled) {
      // Neither slot explicitly matches this carrier; pick whichever slot has more outgoing calls to this carrier
      let sim1Mins = 0;
      let sim2Mins = 0;
      visibleCalls.forEach((c) => {
        if (c.direction !== 'outgoing' || c.duration <= 0) return;
        if (detectCarrier(c.number) !== carrier) return;
        if (c.sim === 'SIM 2') sim2Mins += c.duration;
        else sim1Mins += c.duration;
      });
      targetSlotKey = sim2Mins > sim1Mins ? 'sim2' : 'sim1';
    }

    if (!targetSlotKey) return;

    // Skip recommending if user already tracks an active bundle on that carrier's SIM slot
    if (voiceBundles[targetSlotKey].enabled) return;

    const ratePerMin =
      targetSlotKey === 'sim1'
        ? Math.max(0.1, tariffs.sim1RatePerMin)
        : Math.max(0.1, tariffs.sim2RatePerMin);
    const payAsYouGoEtb = Number(
      (item.estimatedSpendEtb > 0 ? item.estimatedSpendEtb : item.outgoingMinutes * ratePerMin).toFixed(2),
    );

    const eligiblePresets = VOICE_BUNDLE_PRESETS.filter(
      (p) => p.carrier === carrier && p.period !== 'night',
    );

    let best: BundleSavingsRecommendation | null = null;

    eligiblePresets.forEach((preset) => {
      const cyclesPerMonth = preset.days >= 28 ? 1 : Number((30 / preset.days).toFixed(1));
      const monthlyIncludedMinutes = preset.totalMinutes * cyclesPerMonth;
      const overageMinutes = Math.max(0, item.outgoingMinutes - monthlyIncludedMinutes);
      const projectedBundleEtb = Number(
        (preset.priceEtb * cyclesPerMonth + overageMinutes * ratePerMin).toFixed(2),
      );
      const estimatedSavingsEtb = Number((payAsYouGoEtb - projectedBundleEtb).toFixed(2));

      if (estimatedSavingsEtb < 8) return;
      if (!best || estimatedSavingsEtb > best.estimatedSavingsEtb) {
        best = {
          carrier,
          carrierLabel: carrier === 'ETC' ? 'Ethio Telecom (09x)' : 'Safaricom (07x)',
          targetSlotKey,
          preset,
          monthlyMinutes: item.outgoingMinutes,
          payAsYouGoEtb,
          projectedBundleEtb,
          estimatedSavingsEtb,
          cyclesPerMonth,
        };
      }
    });

    if (best) recommendations.push(best);
  });

  return recommendations.sort((a, b) => b.estimatedSavingsEtb - a.estimatedSavingsEtb);
}

export type UssdShortcut = {
  id: string;
  carrier: 'ETC' | 'SFC';
  label: string;
  code: string;
  description: string;
};

export const ETHIOPIAN_USSD_CODES: UssdShortcut[] = [
  {
    id: 'ethio-bal',
    carrier: 'ETC',
    label: 'Check Balance',
    code: '*804#',
    description: 'View airtime & bonus balance',
  },
  {
    id: 'ethio-pkg',
    carrier: 'ETC',
    label: 'Packages Menu',
    code: '*999#',
    description: 'Voice, data & holiday bundles',
  },
  {
    id: 'ethio-cmb',
    carrier: 'ETC',
    label: 'Call Me Back',
    code: '*806#',
    description: 'Send free call-me-back request',
  },
  {
    id: 'ethio-transfer',
    carrier: 'ETC',
    label: 'Transfer Airtime',
    code: '*808#',
    description: 'Share balance with another line',
  },
  {
    id: 'ethio-care',
    carrier: 'ETC',
    label: 'Customer Care',
    code: '994',
    description: 'ETC helpline',
  },
  {
    id: 'safari-bal',
    carrier: 'SFC',
    label: 'Check Balance',
    code: '*704#',
    description: 'View SFC airtime & bundles',
  },
  {
    id: 'safari-pkg',
    carrier: 'SFC',
    label: 'Bundles & Offers',
    code: '*777#',
    description: 'Buy voice or data packages',
  },
  {
    id: 'safari-cmb',
    carrier: 'SFC',
    label: 'Call Me Back',
    code: '*707#',
    description: 'Request callback when out of credit',
  },
  {
    id: 'safari-care',
    carrier: 'SFC',
    label: 'Customer Care',
    code: '700',
    description: 'SFC support',
  },
];

/** Encode `#` as `%23` so mobile phone dialers preserve USSD hashes. */
export function toDialableUssdHref(code: string): string {
  return `tel:${code.trim().replace(/#/g, '%23')}`;
}

/** Convert Ethiopian or international phone number to wa.me digit format. */
export function toWhatsAppPhoneDigits(raw: string): string {
  const local = normaliseEthPhone(raw);
  if (/^0[79]\d{8}$/.test(local)) {
    return `251${local.slice(1)}`;
  }
  return raw.replace(/\D/g, '');
}

export type EmergencyCategory = 'safety' | 'medical' | 'utility';

export type EmergencyHotline = {
  id: string;
  label: string;
  amharicLabel: string;
  number: string;
  category: EmergencyCategory;
  description: string;
};

export const ETHIOPIAN_EMERGENCY_HOTLINES: EmergencyHotline[] = [
  {
    id: 'police',
    label: 'Police Emergency',
    amharicLabel: 'ፖሊስ',
    number: '991',
    category: 'safety',
    description: 'Federal & local police emergency dispatch',
  },
  {
    id: 'fire',
    label: 'Fire & Disaster',
    amharicLabel: 'እሳትና ድንገተኛ',
    number: '939',
    category: 'safety',
    description: 'Fire brigade & rescue emergency response',
  },
  {
    id: 'ambulance',
    label: 'Ambulance (Red Cross)',
    amharicLabel: 'አምቡላንስ (ቀይ መስቀል)',
    number: '907',
    category: 'medical',
    description: 'Ethiopian Red Cross 24/7 medical dispatch',
  },
  {
    id: 'national-911',
    label: 'National Emergency',
    amharicLabel: 'አጠቃላይ ድንገተኛ',
    number: '911',
    category: 'safety',
    description: 'General emergency routing across major networks',
  },
  {
    id: 'traffic-police',
    label: 'Traffic Police',
    amharicLabel: 'ትራፊክ ፖሊስ',
    number: '945',
    category: 'safety',
    description: 'Road accidents & traffic emergency assistance',
  },
  {
    id: 'electric',
    label: 'Electric Utility (EEU)',
    amharicLabel: 'ኤሌክትሪክ',
    number: '905',
    category: 'utility',
    description: 'Power outage & electrical hazard reporting',
  },
  {
    id: 'water',
    label: 'Water & Sewerage',
    amharicLabel: 'ውሃና ፍሳሽ',
    number: '906',
    category: 'utility',
    description: 'Water supply leaks & main line emergencies',
  },
  {
    id: 'health-info',
    label: 'Public Health Helpline',
    amharicLabel: 'የጤና መረጃ',
    number: '952',
    category: 'medical',
    description: 'Health information, guidance & referrals',
  },
];

export type RideDeliveryCategory = 'ride' | 'food' | 'courier' | 'motors';

export const RIDE_DELIVERY_CATEGORIES: Array<{
  key: RideDeliveryCategory;
  label: string;
  shortLabel: string;
  description: string;
}> = [
  {
    key: 'ride',
    label: 'Ride',
    shortLabel: 'Ride',
    description: '24/7 taxi & ride dispatch short codes',
  },
  {
    key: 'motors',
    label: 'Motors',
    shortLabel: 'Motors',
    description: 'Motorbike taxis, couriers and electric motorcycles',
  },
  {
    key: 'food',
    label: 'Food Delivery',
    shortLabel: 'Food',
    description: 'Addis restaurant & grocery delivery hotlines',
  },
  {
    key: 'courier',
    label: 'Package Delivery',
    shortLabel: 'Package',
    description: 'Addis Ababa parcel & express package delivery',
  },
];

export type RideShortCall = {
  id: string;
  category: RideDeliveryCategory;
  label: string;
  amharicLabel: string;
  number: string;
  shortCode: string | null;
  directPhones: string[];
  supportsPhoneOrder: boolean;
  coverage: string;
  hours?: string;
  serviceLabel?: string;
  description: string;
  badge?: string;
  email?: string;
  alternateCode?: string;
};

export const ETHIOPIAN_RIDE_SHORT_CALLS: RideShortCall[] = [
  {
    id: 'tolo', category: 'motors', label: 'Tolo Transport', amharicLabel: 'ቶሎ ትራንስፖርት',
    number: '9558', shortCode: '9558', directPhones: [], email: 'info@tolotransport.com',
    coverage: 'Addis Ababa', serviceLabel: 'Rides & parcels', supportsPhoneOrder: true,
    description: 'Tech City P.L.C. offers motorbike taxis, on-demand parcel delivery and pay-as-you-go electric motorbike financing.',
  },
  {
    id: 'moteregna', category: 'motors', label: 'Moteregna Transport', amharicLabel: 'ሞተረኛ ትራንስፖርት',
    number: '6633', shortCode: '6633', directPhones: ['+251942526798'], email: 'info@moteregnatransport.com',
    coverage: 'Addis Ababa', serviceLabel: 'Electric courier', supportsPhoneOrder: true,
    description: 'All-electric motorcycle courier, light goods transport and scheduled business deliveries by app or call center.',
  },
  {
    id: 'motorride', category: 'motors', label: 'Motorride', amharicLabel: 'ሞተርራይድ',
    number: '+251969000001', shortCode: null, directPhones: [],
    coverage: 'Addis Ababa', serviceLabel: '24/7 delivery', supportsPhoneOrder: false,
    description: 'App-based motorcycle ridesharing and 24-hour restaurant and parcel delivery.',
  },
  {
    id: 'addis-motor-taxi', category: 'motors', label: 'Addis Motor Taxi', amharicLabel: 'አዲስ ሞተር ታክሲ',
    number: '9530', shortCode: '9530', alternateCode: '6303', directPhones: [],
    coverage: 'Addis Ababa', serviceLabel: 'Parcel dispatch', supportsPhoneOrder: true,
    description: 'Motorcycle dispatch with ZayRide for licensed parcel delivery and urban logistics via app or call center.',
  },
  {
    id: 'agent-delivery', category: 'motors', label: 'Agent Delivery', amharicLabel: 'ኤጀንት ዴሊቨሪ',
    number: '8284', shortCode: '8284', directPhones: [],
    coverage: 'Addis Ababa', serviceLabel: 'Express courier', supportsPhoneOrder: true,
    description: 'DreamX Venture PLC offers express motorbike, scooter and van delivery with Fayda biometric driver verification. Book by app or hotline.',
  },
  {
    id: 'motobike', category: 'motors', label: 'MotoBike', amharicLabel: 'ሞቶባይክ',
    number: '+251931323328', shortCode: null, directPhones: [],
    coverage: 'Addis Ababa', serviceLabel: 'Bicycle & motorbike', supportsPhoneOrder: false,
    description: 'Distance-based bicycle and motorbike courier for documents, food and parcels.',
  },
  {
    id: 'dodai', category: 'motors', label: 'Dodai Manufacturing PLC', amharicLabel: 'ዶዳይ',
    number: '+251944080088', shortCode: null, directPhones: ['+251944090099'],
    coverage: 'Addis Ababa', serviceLabel: 'Electric motorcycles', supportsPhoneOrder: false,
    description: 'Local assembler and distributor of swap-ready electric motorcycles for commuters, delivery riders and commercial fleets.',
  },
  {
    id: 'ride',
    category: 'ride',
    label: 'RIDE',
    amharicLabel: 'ራይድ',
    number: '8294',
    shortCode: '8294',
    directPhones: ['+251911569862'],
    supportsPhoneOrder: true,
    coverage: 'Addis Ababa & Major Regional Cities',
    hours: '24/7',
    description: '24/7 phone dispatch & mobile app',
    badge: '24/7',
  },
  {
    id: 'feres',
    category: 'ride',
    label: 'Feres',
    amharicLabel: 'ፈረስ',
    number: '6090',
    shortCode: '6090',
    directPhones: [],
    supportsPhoneOrder: true,
    coverage: 'Addis Ababa & Regional Cities',
    hours: '24/7',
    description: 'Ride-hailing super-app with food and express delivery',
    badge: '24/7',
  },
  {
    id: 'yango',
    category: 'ride',
    label: 'Yango',
    amharicLabel: 'ያንጎ',
    number: '8610',
    shortCode: '8610',
    directPhones: [],
    supportsPhoneOrder: true,
    coverage: 'Addis Ababa',
    hours: '24/7',
    description: 'Offline phone booking for rides and store/food delivery',
    badge: '24/7',
  },
  {
    id: 'zayride',
    category: 'ride',
    label: 'ZayRide',
    amharicLabel: 'ዛይራይድ',
    number: '6303',
    shortCode: '6303',
    directPhones: ['+251931017575'],
    supportsPhoneOrder: true,
    coverage: 'Addis Ababa',
    hours: '24/7',
    description: 'Phone dispatch and mobile app',
  },
  {
    id: 'seregela',
    category: 'ride',
    label: 'Seregela',
    amharicLabel: 'ሰረገላ',
    number: '7878',
    shortCode: '7878',
    directPhones: [],
    supportsPhoneOrder: true,
    coverage: 'Addis Ababa',
    hours: '24/7',
    description: 'Female-driver taxi fleet',
  },
  {
    id: 'little_ride',
    category: 'ride',
    label: 'Little Ride',
    amharicLabel: 'ሊትል ራይድ',
    number: '7933',
    shortCode: '7933',
    directPhones: [],
    supportsPhoneOrder: true,
    coverage: 'Addis Ababa',
    hours: '24/7',
    description: 'Metered taxi dispatch and app',
  },
  {
    id: 'adika_taxi',
    category: 'ride',
    label: 'Adika Taxi',
    amharicLabel: 'አዲካ ታክሲ',
    number: '8210',
    shortCode: '8210',
    directPhones: ['+251115572545', '+251115572999'],
    supportsPhoneOrder: true,
    coverage: 'Addis Ababa',
    hours: '24/7',
    description: 'Metered yellow cab fleet',
  },
  {
    id: 'nto_airport_taxi',
    category: 'ride',
    label: 'NTO Airport Taxi',
    amharicLabel: 'ኤንቲኦ አየር ማረፊያ ታክሲ',
    number: '+251115512955',
    shortCode: null,
    directPhones: ['+251115512955'],
    supportsPhoneOrder: true,
    coverage: 'Bole International Airport & Addis Ababa',
    hours: '24/7',
    description: 'Dedicated airport transfer service',
  },
  {
    id: 'beu_delivery',
    category: 'food',
    label: 'beU Delivery',
    amharicLabel: 'ቢዩ ዴሊቨሪ',
    number: '9533',
    shortCode: '9533',
    directPhones: ['+251923344444'],
    supportsPhoneOrder: true,
    coverage: 'Addis Ababa',
    hours: '07:30 - 00:00',
    description: 'Direct phone and app ordering across 1,700+ restaurants, groceries, and pharmacies',
    badge: 'Short Code',
  },
  {
    id: 'klik',
    category: 'food',
    label: 'klik (Food & Parcel)',
    amharicLabel: 'ክሊክ ዴሊቨሪ',
    number: '664',
    shortCode: '664',
    directPhones: ['+251942761926'],
    supportsPhoneOrder: true,
    coverage: 'Addis Ababa',
    hours: '08:00 - 21:00',
    description: 'Phone and app ordering for food, groceries, and parcels up to 10 kg',
    badge: 'Short Code',
  },
  {
    id: 'deliver_addis',
    category: 'food',
    label: 'Deliver Addis',
    amharicLabel: 'ዴሊቨር አዲስ',
    number: '+251966935941',
    shortCode: null,
    directPhones: ['+251966935941'],
    supportsPhoneOrder: false,
    coverage: 'Addis Ababa',
    hours: '09:00 - 21:00',
    description: 'App/web ordering; phone line is for SMS and customer support',
  },
  {
    id: 'zmall_delivery',
    category: 'food',
    label: 'ZMALL Delivery',
    amharicLabel: 'ዚሞል ዴሊቨሪ',
    number: '+251967575757',
    shortCode: null,
    directPhones: ['+251967575757'],
    supportsPhoneOrder: false,
    coverage: 'Addis Ababa',
    hours: '09:00 - 21:00',
    description: 'App/web restaurant and grocery delivery with phone support',
  },
  {
    id: 'daily_eat',
    category: 'food',
    label: 'Daily Eat Delivery',
    amharicLabel: 'ዴይሊ ኢት ዴሊቨሪ',
    number: '+251111250866',
    shortCode: null,
    directPhones: ['+251111250866'],
    supportsPhoneOrder: false,
    coverage: 'Addis Ababa',
    hours: '09:00 - 21:00',
    description: 'App-based restaurant delivery across major Addis neighborhoods',
  },
  {
    id: 'wanza_express',
    category: 'courier',
    label: 'Wanza Express',
    amharicLabel: 'ዋንዛ ኤክስፕረስ',
    number: '9575',
    shortCode: '9575',
    directPhones: ['+251986111114', '+251111690192'],
    supportsPhoneOrder: true,
    coverage: 'Nationwide Ethiopia',
    hours: 'Business Hours',
    description: 'Nationwide parcel, document, and cargo delivery',
    badge: 'Short Code',
  },
  {
    id: 'ahununu_express',
    category: 'courier',
    label: 'Ahununu Express',
    amharicLabel: 'አሁኑኑ ኤክስፕረስ',
    number: '8414',
    shortCode: '8414',
    directPhones: ['+251970025656'],
    supportsPhoneOrder: true,
    coverage: 'Addis Ababa & 25+ Regional Cities',
    hours: 'Business Hours',
    description: 'Intercity courier, freight, and last-mile delivery',
    badge: 'Short Code',
  },
  {
    id: 'eshi_express',
    category: 'courier',
    label: 'Eshi Express',
    amharicLabel: 'እሺ ኤክስፕረስ',
    number: '670',
    shortCode: '670',
    directPhones: ['+251945080808'],
    supportsPhoneOrder: true,
    coverage: 'Addis Ababa',
    hours: 'Business Hours',
    description: '90-minute, same-day, and next-day express parcel delivery',
    badge: 'Short Code',
  },
  {
    id: 'ethio_post',
    category: 'courier',
    label: 'Ethiopian Postal Service (EMS)',
    amharicLabel: 'ኢትዮ ፖስት',
    number: '8007',
    shortCode: '8007',
    directPhones: [],
    supportsPhoneOrder: true,
    coverage: 'Nationwide & International',
    hours: 'Business Hours',
    description: 'National mail, EMS express courier, and parcel tracking',
    badge: 'EMS',
  },
  {
    id: 'go_express',
    category: 'courier',
    label: 'Go Express Delivery',
    amharicLabel: 'ጎ ኤክስፕረስ',
    number: '+251977919191',
    shortCode: null,
    directPhones: ['+251977919191'],
    supportsPhoneOrder: true,
    coverage: 'Addis Ababa & Regional Cities',
    hours: 'Business Hours',
    description: 'Ground and regional air-cargo parcel delivery',
  },
  {
    id: 'ethio_delivery',
    category: 'courier',
    label: 'Ethio Delivery',
    amharicLabel: 'ኢትዮ ዴሊቨሪ',
    number: '+251946888777',
    shortCode: null,
    directPhones: ['+251946888777'],
    supportsPhoneOrder: true,
    coverage: 'Addis Ababa',
    hours: 'Business Hours',
    description: 'Local Addis Ababa courier and business logistics',
  },
  {
    id: 'addis_express',
    category: 'courier',
    label: 'Addis Express',
    amharicLabel: 'አዲስ ኤክስፕረስ',
    number: '+251962627762',
    shortCode: null,
    directPhones: ['+251962627762'],
    supportsPhoneOrder: true,
    coverage: 'Addis Ababa',
    hours: 'Business Hours',
    description: 'Last-mile e-commerce and fragile item delivery',
  },
  {
    id: 'easy_express',
    category: 'courier',
    label: 'Easy Express',
    amharicLabel: 'ኢዚ ኤክስፕረስ',
    number: '+251999313233',
    shortCode: null,
    directPhones: ['+251999313233'],
    supportsPhoneOrder: true,
    coverage: 'Addis Ababa & International',
    hours: 'Business Hours',
    description: 'Same-day city courier and international cargo forwarding',
  },
  {
    id: 'yes_express',
    category: 'courier',
    label: 'Yes Express',
    amharicLabel: 'የስ ኤክስፕረስ',
    number: '+251911240719',
    shortCode: null,
    directPhones: ['+251911240719'],
    supportsPhoneOrder: true,
    coverage: 'Addis Ababa & International',
    hours: 'Business Hours',
    description: 'Documents, e-commerce parcels, and international shipping',
  },
];




