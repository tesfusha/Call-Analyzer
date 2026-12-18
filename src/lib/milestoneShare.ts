import { Filesystem, Directory } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';
import { APP_NAME } from '@/src/lib/appInfo';
import { isNativeCapacitor } from '@/src/lib/capacitor';
import { formatEthiopianShort } from '@/src/lib/ethiopianCalendar';
import { saveAndShareBytes } from '@/src/lib/export';
import { formatDuration } from '@/src/lib/format';
import type {
  ContactBadgeItem,
  ContactMilestoneRecord,
  ContactStreakStatus,
} from '@/src/types/call';

export type MilestoneCardRenderOptions = {
  milestoneDays: number;
  milestoneLabel?: string;
  milestoneKind?: 'talk_time' | 'days';
  isSpecialRecognition?: boolean;
  milestoneTitle: string;
  reachedDate: string;
  pointsAwarded: number;
  includeName: boolean;
  contactName?: string | null;
  nickname?: string | null;
  relationshipTag?: string | null;
  totalDurationSeconds?: number;
  dateRangeLabel?: string;
  isStreakOnly?: boolean;
};

export function buildContactMilestoneShareRecord(
  status: ContactStreakStatus,
  existingMilestones: ContactMilestoneRecord[],
  specificBadge?: ContactBadgeItem,
): ContactMilestoneRecord | null {
  let badge: ContactBadgeItem | undefined;
  if (specificBadge && specificBadge.earned) {
    badge = specificBadge;
  } else {
    const earnedDay = [...(status.dayBadges ?? [])].reverse().find((b) => b.earned);
    const earnedTime = [...status.badges].reverse().find((b) => b.earned);
    if (earnedDay && earnedTime) {
      if (earnedDay.isSpecialRecognition && !earnedTime.isSpecialRecognition) {
        badge = earnedDay;
      } else if (earnedTime.isSpecialRecognition && !earnedDay.isSpecialRecognition) {
        badge = earnedTime;
      } else {
        badge = earnedDay.points >= earnedTime.points ? earnedDay : earnedTime;
      }
    } else {
      badge = earnedDay ?? earnedTime;
    }
  }

  if (badge) {
    const isDays = badge.kind === 'days' || badge.id.startsWith('contact_day_');
    const existing = existingMilestones.find(
      (m) =>
        m.contactKey === status.contactKey &&
        (m.badgeId === badge.id ||
          (isDays
            ? m.milestoneKind === 'days' && m.days === badge.days
            : m.milestoneKind !== 'days' && (m.minutes ?? m.days) === badge.minutes)),
    );
    const matchingRun = isDays
      ? status.dayMilestoneRuns?.find((r) => r.days === badge.days)
      : status.milestoneRuns?.find((r) => (r.minutes ?? r.days) === badge.minutes);
    const reachedDate =
      existing?.reachedDate ??
      matchingRun?.reachedDate ??
      badge.unlockedEatDate ??
      status.lastConnectedDate ??
      '';
    const streakStartDate =
      existing?.streakStartDate ??
      matchingRun?.streakStartDate ??
      status.currentStreakStartDate ??
      reachedDate;
    return (
      existing ?? {
        id: isDays
          ? `${status.contactKey}:day:${badge.days}`
          : `${status.contactKey}:time:${badge.minutes}`,
        contactKey: status.contactKey,
        days: isDays ? badge.days : badge.minutes,
        minutes: isDays ? undefined : badge.minutes,
        shortLabel: badge.shortLabel,
        isSpecialRecognition: badge.isSpecialRecognition,
        milestoneKind: isDays ? 'days' : 'talk_time',
        streakStartDate,
        reachedDate,
        badgeId: badge.id,
        badgeTitle: badge.title,
        points: badge.points,
        awardedAt: Date.now(),
        celebratedAt: Date.now(),
      }
    );
  }

  if (status.totalTalkSeconds <= 0 && status.currentStreak <= 0) return null;
  const reachedDate = status.lastConnectedDate ?? '';
  const streakStartDate = status.currentStreakStartDate ?? reachedDate;
  if (status.currentStreak > 0) {
    return {
      id: `${status.contactKey}:day-active:${status.currentStreak}:${streakStartDate}`,
      contactKey: status.contactKey,
      days: status.currentStreak,
      shortLabel: `${status.currentStreak}d`,
      milestoneKind: 'days',
      streakStartDate,
      reachedDate,
      badgeId: `streak-${status.currentStreak}`,
      badgeTitle: `${status.currentStreak}-Day Call Streak`,
      points: status.contactScore,
      awardedAt: Date.now(),
      celebratedAt: Date.now(),
    };
  }
  const totalMins = Math.max(1, Math.round(status.totalTalkSeconds / 60));
  return {
    id: `${status.contactKey}:talk:${totalMins}:${streakStartDate}`,
    contactKey: status.contactKey,
    days: totalMins,
    minutes: totalMins,
    shortLabel: `${totalMins} min`,
    milestoneKind: 'talk_time',
    streakStartDate,
    reachedDate,
    badgeId: `streak-${totalMins}`,
    badgeTitle: `${formatDuration(status.totalTalkSeconds)} Talk Time`,
    points: status.contactScore,
    awardedAt: Date.now(),
    celebratedAt: Date.now(),
  };
}

export type MilestoneShareResult = 'capacitor-share' | 'web-share' | 'downloaded' | 'cancelled';

export function looksLikePhoneNumber(value: string | null | undefined): boolean {
  const clean = (value ?? '').trim();
  if (!clean) return false;
  const compact = clean.replace(/[\s().-]/g, '');
  if (/^\+?\d{6,}$/.test(compact)) return true;
  const digitsOnly = clean.replace(/\D/g, '');
  return digitsOnly.length >= 7 && digitsOnly.length >= clean.replace(/\s+/g, '').length * 0.7;
}

export function resolveCardConnectionLabel(opts: {
  includeName: boolean;
  contactName?: string | null;
  nickname?: string | null;
  relationshipTag?: string | null;
}): { primaryLabel: string; tagLabel: string } {
  const cleanTag = (opts.relationshipTag ?? '').trim();
  const safeTag = looksLikePhoneNumber(cleanTag) ? '' : cleanTag;

  const cleanNick = (opts.nickname ?? '').trim();
  const safeNick = looksLikePhoneNumber(cleanNick) ? '' : cleanNick;

  const cleanName = (opts.contactName ?? '').trim();
  const safeName = looksLikePhoneNumber(cleanName) ? '' : cleanName;

  if (opts.includeName && safeName) {
    return {
      primaryLabel: safeNick ? `${safeName} (${safeNick})` : safeName,
      tagLabel: safeTag ? `${safeTag} Connection` : 'Verified Connection',
    };
  }

  if (safeNick) {
    return {
      primaryLabel: safeNick,
      tagLabel: safeTag ? `${safeTag} Connection` : 'Private Connection',
    };
  }

  if (safeTag) {
    return {
      primaryLabel: `${safeTag} Connection`,
      tagLabel: 'Relationship Tag',
    };
  }

  return {
    primaryLabel: 'Private Connection',
    tagLabel: 'Protected by Default',
  };
}

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function parseEatDateForEc(eatDate: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(eatDate.trim());
  if (!m) return eatDate;
  const utc = Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]), 12, 0, 0);
  return formatEthiopianShort(new Date(utc));
}

function parseEatDateToNoonMs(eatDate: string | undefined): number | null {
  if (!eatDate) return null;
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(eatDate.trim());
  if (!m) return null;
  return Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]), 9, 0, 0);
}

export function formatMilestoneDateRange(
  startTs: number | null,
  endTs: number | null,
  fallbackStartEat?: string,
  fallbackEndEat?: string,
): string {
  const effectiveStart = startTs ?? parseEatDateToNoonMs(fallbackStartEat);
  const effectiveEnd = endTs ?? parseEatDateToNoonMs(fallbackEndEat) ?? effectiveStart;
  if (effectiveStart === null || effectiveEnd === null) {
    return 'All calls';
  }
  const lo = Math.min(effectiveStart, effectiveEnd);
  const hi = Math.max(effectiveStart, effectiveEnd);
  const startDate = new Date(lo);
  const endDate = new Date(hi);

  const sameYear = startDate.getFullYear() === endDate.getFullYear();
  const sameDay =
    sameYear &&
    startDate.getMonth() === endDate.getMonth() &&
    startDate.getDate() === endDate.getDate();

  if (sameDay) {
    return startDate.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  }

  if (sameYear) {
    const a = startDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    const b = endDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    return `${a} – ${b}`;
  }

  const formatWithShortYear = (d: Date) => {
    const md = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    const yr = String(d.getFullYear()).slice(-2);
    return `${md} '${yr}`;
  };
  return `${formatWithShortYear(startDate)} – ${formatWithShortYear(endDate)}`;
}

export function formatMilestoneHeaderDate(reachedDate: string): string {
  const ecLabel = parseEatDateForEc(reachedDate);
  return `${reachedDate} · ${ecLabel} EC`;
}

export type ParsedMilestoneCounter = {
  isNumeric: boolean;
  target: number;
  prefix: string;
  suffix: string;
  hasPlus: boolean;
  finalLabel: string;
};

/**
 * Parses a milestone medallion label (e.g. "5 days", "30 min", "1+ month", "3+ hrs")
 * so the count-up animation can smoothly interpolate 0 -> target in sync with the ring draw.
 */
export function parseAnimatedMilestoneLabel(label: string): ParsedMilestoneCounter {
  const clean = label.trim();
  const match = /^(\D*?)(\d+)(\+)?(.*)$/.exec(clean);
  if (!match) {
    return {
      isNumeric: false,
      target: 0,
      prefix: '',
      suffix: '',
      hasPlus: false,
      finalLabel: clean,
    };
  }
  const [, prefix, digits, plusSign, suffix] = match;
  const target = Math.max(0, parseInt(digits, 10));
  return {
    isNumeric: target > 0,
    target,
    prefix,
    suffix,
    hasPlus: Boolean(plusSign),
    finalLabel: clean,
  };
}

export function formatAnimatedMilestoneCounter(
  parsed: ParsedMilestoneCounter,
  progress: number,
): string {
  if (!parsed.isNumeric || progress >= 1) {
    return parsed.finalLabel;
  }
  const clamped = Math.max(0, Math.min(1, progress));
  const eased = 1 - Math.pow(1 - clamped, 3);
  const current = Math.min(parsed.target, Math.round(eased * parsed.target));
  const plus = parsed.hasPlus && current >= parsed.target ? '+' : '';
  return `${parsed.prefix}${current}${plus}${parsed.suffix}`;
}

export type MilestoneCardStat = {
  value: string;
  label: string;
  accent?: boolean;
};

export type MilestoneCardDisplayModel = {
  appName: string;
  headerDateLabel: string;
  isSpecial: boolean;
  isDaysKind: boolean;
  accentPrimary: string;
  accentDeep: string;
  ringGradientStart: string;
  ringGradientEnd: string;
  medallionMain: string;
  medallionFontSize: number;
  medallionSubLabel: string;
  milestoneTitle: string;
  primaryLabel: string;
  tagLabel: string;
  stats: MilestoneCardStat[];
};

export function buildMilestoneCardDisplayModel(
  options: MilestoneCardRenderOptions,
): MilestoneCardDisplayModel {
  const isSpecial = Boolean(options.isSpecialRecognition);
  const isDaysKind = options.milestoneKind === 'days';
  const accentPrimary = isSpecial ? '#F59E0B' : '#FF8A33';
  const accentDeep = isSpecial ? '#D97706' : '#FF6A00';
  const medallionMain = (
    options.milestoneLabel?.trim() ||
    (isDaysKind ? `${options.milestoneDays}d` : `${options.milestoneDays} min`)
  ).trim();
  const medallionFontSize =
    medallionMain.length >= 7
      ? 66
      : medallionMain.length >= 5
        ? 78
        : medallionMain.length >= 4
          ? 92
          : 112;
  const medallionSubLabel = isSpecial
    ? 'SPECIAL RECOGNITION'
    : isDaysKind
      ? 'DAY STREAK'
      : options.isStreakOnly
        ? 'TALK TIME'
        : 'CALL MILESTONE';

  const { primaryLabel, tagLabel } = resolveCardConnectionLabel({
    includeName: options.includeName,
    contactName: options.contactName,
    nickname: options.nickname,
    relationshipTag: options.relationshipTag,
  });

  const stats: MilestoneCardStat[] = [
    {
      value: `+${options.pointsAwarded} pts`,
      label: options.isStreakOnly ? 'Contact Score' : 'Milestone Reward',
      accent: true,
    },
    {
      value: medallionMain,
      label: isSpecial
        ? 'Special Tier'
        : isDaysKind
          ? 'Day Streak'
          : options.isStreakOnly
            ? 'Talk Time'
            : 'Time Badge',
    },
    {
      value: formatDuration(options.totalDurationSeconds ?? 0),
      label: options.dateRangeLabel?.trim() || 'Total Talk Time',
    },
  ];

  return {
    appName: APP_NAME,
    headerDateLabel: formatMilestoneHeaderDate(options.reachedDate),
    isSpecial,
    isDaysKind,
    accentPrimary,
    accentDeep,
    ringGradientStart: isSpecial ? '#FCD34D' : '#FF8A33',
    ringGradientEnd: accentDeep,
    medallionMain,
    medallionFontSize,
    medallionSubLabel,
    milestoneTitle: options.milestoneTitle,
    primaryLabel,
    tagLabel,
    stats,
  };
}

export function drawMilestoneCardCanvas(
  canvas: HTMLCanvasElement,
  options: MilestoneCardRenderOptions,
): void {
  const SIZE = 1080;
  canvas.width = SIZE;
  canvas.height = SIZE;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const model = buildMilestoneCardDisplayModel(options);

  // Background gradient (deep navy -> carbon dark)
  const bgGrad = ctx.createLinearGradient(0, 0, SIZE, SIZE);
  bgGrad.addColorStop(0, '#08246B');
  bgGrad.addColorStop(0.55, '#0D1B3E');
  bgGrad.addColorStop(1, '#111214');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, SIZE, SIZE);

  // Subtle warm orange glow behind medallion
  const glow = ctx.createRadialGradient(SIZE / 2, 435, 30, SIZE / 2, 435, 390);
  glow.addColorStop(0, 'rgba(255, 106, 0, 0.28)');
  glow.addColorStop(0.6, 'rgba(255, 106, 0, 0.08)');
  glow.addColorStop(1, 'rgba(255, 106, 0, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, SIZE, SIZE);

  // Subtle geometric orbital lines
  ctx.save();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
  ctx.lineWidth = 2;
  [250, 340, 440].forEach((radius) => {
    ctx.beginPath();
    ctx.arc(SIZE / 2, 435, radius, 0, Math.PI * 2);
    ctx.stroke();
  });
  ctx.restore();

  // Outer hairline frame
  ctx.save();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
  ctx.lineWidth = 2;
  drawRoundedRectPath(ctx, 44, 44, SIZE - 88, SIZE - 88, 42);
  ctx.stroke();
  ctx.restore();

  // Top Header: App Name + EAT Date
  ctx.save();
  ctx.fillStyle = '#FF6A00';
  drawRoundedRectPath(ctx, 88, 92, 14, 42, 7);
  ctx.fill();

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 32px system-ui, -apple-system, "Segoe UI", sans-serif';
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.fillText(model.appName, 120, 113);

  ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
  ctx.font = '600 24px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.textAlign = 'right';
  ctx.fillText(model.headerDateLabel, SIZE - 88, 113);
  ctx.restore();

  // Central Milestone Medallion
  const cx = SIZE / 2;
  const cy = 415;

  ctx.save();
  const ringGrad = ctx.createLinearGradient(cx - 180, cy - 180, cx + 180, cy + 180);
  ringGrad.addColorStop(0, model.ringGradientStart);
  ringGrad.addColorStop(1, model.ringGradientEnd);
  ctx.strokeStyle = ringGrad;
  ctx.lineWidth = model.isSpecial ? 16 : 14;
  ctx.beginPath();
  ctx.arc(cx, cy, 178, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = 'rgba(17, 18, 20, 0.78)';
  ctx.beginPath();
  ctx.arc(cx, cy, 162, 0, Math.PI * 2);
  ctx.fill();

  // Giant Milestone Label
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `800 ${model.medallionFontSize}px ui-monospace, SFMono-Regular, Menlo, monospace`;
  ctx.fillText(model.medallionMain, cx, cy - 12);

  ctx.fillStyle = model.accentPrimary;
  ctx.font = '700 24px system-ui, -apple-system, "Segoe UI", sans-serif';
  ctx.fillText(model.medallionSubLabel, cx, cy + 78);
  ctx.restore();

  // Milestone Title
  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = model.isSpecial ? '#FDE68A' : '#FFFFFF';
  ctx.font = '800 50px system-ui, -apple-system, "Segoe UI", sans-serif';
  ctx.fillText(model.milestoneTitle, cx, 668, SIZE - 140);

  // Nickname / Relationship Tag (never includes phone number or real name when includeName=false)
  ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
  ctx.font = '600 34px system-ui, -apple-system, "Segoe UI", sans-serif';
  ctx.fillText(model.primaryLabel, cx, 734, SIZE - 180);

  ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
  ctx.font = '500 24px system-ui, -apple-system, "Segoe UI", sans-serif';
  ctx.fillText(model.tagLabel, cx, 782, SIZE - 180);
  ctx.restore();

  // Bottom Stats Strip (Points & Badge only — never airtime/money)
  ctx.save();
  drawRoundedRectPath(ctx, 88, 856, SIZE - 176, 128, 28);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
  ctx.fill();
  ctx.strokeStyle = model.isSpecial ? 'rgba(245, 158, 11, 0.35)' : 'rgba(255, 255, 255, 0.14)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  const colWidth = (SIZE - 176) / 3;

  model.stats.forEach((stat, idx) => {
    const sx = 88 + colWidth * idx + colWidth / 2;
    if (idx > 0) {
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
      ctx.beginPath();
      ctx.moveTo(88 + colWidth * idx, 882);
      ctx.lineTo(88 + colWidth * idx, 958);
      ctx.stroke();
    }
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = stat.accent ? model.accentPrimary : '#FFFFFF';
    ctx.font = '700 30px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillText(stat.value, sx, 902, colWidth - 24);

    ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
    ctx.font = '500 21px system-ui, -apple-system, "Segoe UI", sans-serif';
    ctx.fillText(stat.label, sx, 942, colWidth - 24);
  });
  ctx.restore();
}

function canvasToBlob(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const fallbackToDataUrl = () => {
      try {
        const dataUrl = canvas.toDataURL('image/png');
        const base64 = dataUrl.split(',')[1] ?? '';
        if (!base64) {
          reject(new Error('Could not export canvas image.'));
          return;
        }
        const binary = atob(base64);
        const bytes = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i += 1) {
          bytes[i] = binary.charCodeAt(i);
        }
        resolve(new Blob([bytes], { type: 'image/png' }));
      } catch (err) {
        reject(err instanceof Error ? err : new Error('Could not export canvas image.'));
      }
    };

    if (typeof canvas.toBlob === 'function') {
      canvas.toBlob((blob) => {
        if (blob) resolve(blob);
        else fallbackToDataUrl();
      }, 'image/png');
    } else {
      fallbackToDataUrl();
    }
  });
}

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const res = typeof reader.result === 'string' ? reader.result : '';
      const commaIdx = res.indexOf(',');
      resolve(commaIdx >= 0 ? res.slice(commaIdx + 1) : res);
    };
    reader.onerror = () => reject(reader.error ?? new Error('Base64 conversion failed.'));
    reader.readAsDataURL(blob);
  });
}

export async function downloadMilestoneCardPng(
  canvas: HTMLCanvasElement,
  filename: string,
): Promise<'native' | 'shared' | 'downloaded'> {
  const blob = await canvasToBlob(canvas);
  const bytes = new Uint8Array(await blob.arrayBuffer());
  return saveAndShareBytes(filename, bytes, 'image/png', filename, false);
}

export async function shareMilestoneCardImage(
  canvas: HTMLCanvasElement,
  opts: {
    filename: string;
    title: string;
    text: string;
  },
): Promise<MilestoneShareResult> {
  const blob = await canvasToBlob(canvas);

  if (isNativeCapacitor()) {
    try {
      const base64 = await blobToBase64(blob);
      const written = await Filesystem.writeFile({
        path: opts.filename,
        data: base64,
        directory: Directory.Cache,
      });
      await Share.share({
        title: opts.title,
        text: opts.text,
        files: [written.uri],
        dialogTitle: opts.title,
      });
      return 'capacitor-share';
    } catch (err) {
      const msg = String((err as { message?: string })?.message ?? '').toLowerCase();
      if (msg.includes('cancel')) {
        return 'cancelled';
      }
      // Fall through to Web Share API / FileExport
    }
  }

  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      const file = new File([blob], opts.filename, { type: 'image/png' });
      if (typeof navigator.canShare === 'function' && navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: opts.title,
          text: opts.text,
        });
        return 'web-share';
      }
      await navigator.share({
        title: opts.title,
        text: opts.text,
      });
      return 'web-share';
    } catch (err) {
      if ((err as { name?: string })?.name === 'AbortError') {
        return 'cancelled';
      }
    }
  }

  const bytes = new Uint8Array(await blob.arrayBuffer());
  const delivery = await saveAndShareBytes(opts.filename, bytes, 'image/png', opts.title);
  return delivery === 'native' ? 'capacitor-share' : 'downloaded';
}
