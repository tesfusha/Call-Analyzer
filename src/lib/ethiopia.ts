import type { CallRecord, SimLabels, SimSlot, VoiceBundleSlot, VoiceBundles } from '@/src/types/call';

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

export type CarrierPreset = {
  id: string;
  name: string;
  description: string;
  tariffs: TariffConfig;
  simLabels: SimLabels;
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
  },
];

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
): BundleAlertItem[] {
  const alerts: BundleAlertItem[] = [];
  const entries: Array<{ slotKey: 'sim1' | 'sim2'; sim: 'SIM 1' | 'SIM 2' }> = [
    { slotKey: 'sim1', sim: 'SIM 1' },
    { slotKey: 'sim2', sim: 'SIM 2' },
  ];

  entries.forEach(({ slotKey, sim }) => {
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
): BundleSavingsRecommendation[] {
  const split = computePrefixCarrierSplit(callsLast30d, tariffs);
  const sim1Carrier = /sfc|safaricom/i.test(simLabels.sim1Label) ? 'SFC' : 'ETC';
  const sim2Carrier = /etc|ethio/i.test(simLabels.sim2Label) ? 'ETC' : 'SFC';

  const recommendations: BundleSavingsRecommendation[] = [];

  (['ETC', 'SFC'] as const).forEach((carrier) => {
    const item = split.find((s) => s.carrier === carrier);
    if (!item || item.outgoingMinutes < 15) return;

    const targetSlotKey: 'sim1' | 'sim2' =
      sim1Carrier === carrier ? 'sim1' : sim2Carrier === carrier ? 'sim2' : carrier === 'ETC' ? 'sim1' : 'sim2';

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

