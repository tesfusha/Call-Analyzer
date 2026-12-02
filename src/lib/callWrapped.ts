import { APP_NAME } from '@/src/lib/appInfo';
import { getContactKey } from '@/src/lib/contacts';
import { detectCarrier, isHiddenCallerNumber, normaliseEthPhone } from '@/src/lib/ethiopia';
import {
  getEthiopianMonthGregorianBounds,
  getEthiopianMonthName,
  toEthiopianDate,
} from '@/src/lib/ethiopianCalendar';
import { formatDuration, isPhoneLikeName } from '@/src/lib/format';
import { looksLikePhoneNumber } from '@/src/lib/milestoneShare';
import type { CallRecord, ContactProfile, StreakRecord } from '@/src/types/call';

export type WrappedLang = 'en' | 'am';

export type MonthlyCallWrappedData = {
  ethYear: number;
  ethMonth: number;
  monthLabelEn: string;
  monthLabelAm: string;
  totalCalls: number;
  incomingCalls: number;
  outgoingCalls: number;
  missedCalls: number;
  returnedMissedCalls: number;
  callbackRatePercent: number;
  totalTalkSeconds: number;
  avgTalkSeconds: number;
  activeDaysCount: number;
  longestStreakDays: number;
  busiestDayEn: string;
  busiestDayAm: string;
  etcSharePercent: number;
  sfcSharePercent: number;
  topCallerSafeLabelEn: string;
  topCallerSafeLabelAm: string;
  topCallerTalkSeconds: number;
};

const WEEKDAYS_EN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const WEEKDAYS_AM = ['እሁድ', 'ሰኞ', 'ማክሰኞ', 'ረቡዕ', 'ሐሙስ', 'ዓርብ', 'ቅዳሜ'];

function parseIsoDayStartMs(iso: string): number {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1, 0, 0, 0, 0).getTime();
}

function parseIsoDayEndMs(iso: string): number {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1, 23, 59, 59, 999).getTime();
}

export function stepEthiopianMonth(
  ethYear: number,
  ethMonth: number,
  delta: -1 | 1,
): { ethYear: number; ethMonth: number } {
  let m = ethMonth + delta;
  let y = ethYear;
  if (m < 1) {
    m = 13;
    y -= 1;
  } else if (m > 13) {
    m = 1;
    y += 1;
  }
  return { ethYear: y, ethMonth: m };
}

export function buildMonthlyCallWrapped(
  calls: readonly CallRecord[],
  contacts: Record<string, ContactProfile>,
  streak: StreakRecord | null | undefined,
  options: {
    ethYear?: number;
    ethMonth?: number;
    maskTopCaller?: boolean;
    now?: Date;
  } = {},
): MonthlyCallWrappedData {
  const now = options.now ?? new Date();
  const currentEc = toEthiopianDate(now);
  const ethYear = options.ethYear ?? currentEc.year;
  const ethMonth = options.ethMonth ?? currentEc.month;
  const maskTopCaller = options.maskTopCaller ?? true;

  const bounds = getEthiopianMonthGregorianBounds(ethYear, ethMonth);
  const startMs = parseIsoDayStartMs(bounds.start);
  const endMs = parseIsoDayEndMs(bounds.end);

  const monthCalls = calls.filter(
    (c) => c.timestamp >= startMs && c.timestamp <= endMs,
  );

  let incomingCalls = 0;
  let outgoingCalls = 0;
  let missedCalls = 0;
  let answeredCalls = 0;
  let totalTalkSeconds = 0;
  let etcCount = 0;
  let sfcCount = 0;
  const weekdayCounts = [0, 0, 0, 0, 0, 0, 0];
  const activeDaySet = new Set<string>();
  const answeredByContact = new Map<string, number[]>();
  const durationByContact = new Map<
    string,
    { seconds: number; name: string; tag: string }
  >();

  // Index answered timestamps across full history (up to 7d after month end) for accurate callback rate
  const callbackWindowEnd = endMs + 7 * 86_400_000;
  calls.forEach((c) => {
    if (c.timestamp < startMs || c.timestamp > callbackWindowEnd) return;
    if (isHiddenCallerNumber(c.number)) return;
    if (c.direction === 'outgoing' || (c.direction === 'incoming' && c.duration > 0)) {
      const k = normaliseEthPhone(c.number);
      if (!k) return;
      const arr = answeredByContact.get(k) ?? [];
      arr.push(c.timestamp);
      answeredByContact.set(k, arr);
    }
  });

  monthCalls.forEach((c) => {
    const d = new Date(c.timestamp);
    weekdayCounts[d.getDay()] += 1;
    activeDaySet.add(`${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`);

    if (c.direction === 'incoming') incomingCalls += 1;
    else if (c.direction === 'outgoing') outgoingCalls += 1;
    else if (c.direction === 'missed') missedCalls += 1;

    if (c.duration > 0) {
      answeredCalls += 1;
      totalTalkSeconds += c.duration;
    }

    const carrier = detectCarrier(c.number);
    if (carrier === 'ETC') etcCount += 1;
    else if (carrier === 'SFC') sfcCount += 1;

    if (!isHiddenCallerNumber(c.number) && c.duration > 0) {
      const key = getContactKey(c.number);
      const profile = contacts[key];
      const existing = durationByContact.get(key) ?? {
        seconds: 0,
        name: '',
        tag: '',
      };
      existing.seconds += c.duration;
      if (!existing.name) {
        const candidateName = profile?.name?.trim() || c.name?.trim() || '';
        if (
          candidateName &&
          !isPhoneLikeName(candidateName, c.number) &&
          !looksLikePhoneNumber(candidateName)
        ) {
          existing.name = candidateName;
        }
      }
      if (!existing.tag) {
        const candidateTag = profile?.tag?.trim() || c.tag?.trim() || '';
        if (candidateTag && !looksLikePhoneNumber(candidateTag)) {
          existing.tag = candidateTag;
        }
      }
      durationByContact.set(key, existing);
    }
  });

  // Callback rate: share of missed calls in this month followed by an answered call within 7 days
  let returnedMissedCalls = 0;
  monthCalls.forEach((c) => {
    if (c.direction !== 'missed' || isHiddenCallerNumber(c.number)) return;
    const k = normaliseEthPhone(c.number);
    const answeredList = answeredByContact.get(k);
    if (!answeredList) return;
    const wasReturned = answeredList.some(
      (ts) => ts > c.timestamp && ts - c.timestamp <= 7 * 86_400_000,
    );
    if (wasReturned) returnedMissedCalls += 1;
  });

  const callbackRatePercent =
    missedCalls > 0
      ? Math.round((returnedMissedCalls / missedCalls) * 100)
      : monthCalls.length > 0
        ? 100
        : 0;

  // Busiest day of week
  let busiestIdx = 0;
  for (let i = 1; i < 7; i += 1) {
    if (weekdayCounts[i] > weekdayCounts[busiestIdx]) busiestIdx = i;
  }

  // Carrier split (ETC vs SFC)
  const mobileTotal = etcCount + sfcCount;
  const etcSharePercent =
    mobileTotal > 0 ? Math.round((etcCount / mobileTotal) * 100) : 0;
  const sfcSharePercent = mobileTotal > 0 ? 100 - etcSharePercent : 0;

  // Top caller — STRICT PRIVACY: never emits phone numbers; respects maskTopCaller
  let topEntry: { seconds: number; name: string; tag: string } | null = null;
  durationByContact.forEach((entry) => {
    if (!topEntry || entry.seconds > topEntry.seconds) {
      topEntry = entry;
    }
  });

  let topCallerSafeLabelEn = 'Private Top Contact';
  let topCallerSafeLabelAm = 'የቅርብ ግንኙነት';
  let topCallerTalkSeconds = 0;

  if (topEntry) {
    const picked = topEntry as { seconds: number; name: string; tag: string };
    topCallerTalkSeconds = picked.seconds;
    if (!maskTopCaller && picked.name) {
      topCallerSafeLabelEn = picked.name;
      topCallerSafeLabelAm = picked.name;
    } else if (picked.tag) {
      topCallerSafeLabelEn = `${picked.tag} Circle`;
      topCallerSafeLabelAm = `${picked.tag} ግንኙነት`;
    }
  } else {
    topCallerSafeLabelEn = 'No talk time yet';
    topCallerSafeLabelAm = 'ገና ጥሪ የለም';
  }

  const longestStreakDays = Math.max(
    streak?.longestStreak ?? 0,
    streak?.currentStreak ?? 0,
    activeDaySet.size > 0 ? 1 : 0,
  );

  return {
    ethYear,
    ethMonth,
    monthLabelEn: `${getEthiopianMonthName(ethMonth, 'english')} ${ethYear} EC`,
    monthLabelAm: `${getEthiopianMonthName(ethMonth, 'amharic')} ${ethYear} ዓ.ም`,
    totalCalls: monthCalls.length,
    incomingCalls,
    outgoingCalls,
    missedCalls,
    returnedMissedCalls,
    callbackRatePercent,
    totalTalkSeconds,
    avgTalkSeconds:
      answeredCalls > 0 ? Math.round(totalTalkSeconds / answeredCalls) : 0,
    activeDaysCount: activeDaySet.size,
    longestStreakDays,
    busiestDayEn: monthCalls.length > 0 ? WEEKDAYS_EN[busiestIdx] : '—',
    busiestDayAm: monthCalls.length > 0 ? WEEKDAYS_AM[busiestIdx] : '—',
    etcSharePercent,
    sfcSharePercent,
    topCallerSafeLabelEn,
    topCallerSafeLabelAm,
    topCallerTalkSeconds,
  };
}

export function buildCallWrappedCaption(
  data: MonthlyCallWrappedData,
  lang: WrappedLang,
): string {
  const talk = formatDuration(data.totalTalkSeconds);
  if (lang === 'am') {
    return `${data.monthLabelAm} የጥሪ ማጠቃለያ — ${data.totalCalls} ጥሪዎች · ${talk} የንግግር ጊዜ · ${data.callbackRatePercent}% መልሶ መደወል · ${data.longestStreakDays} ቀን ተከታታይ። #CallAnalyzerETH`;
  }
  return `My ${data.monthLabelEn} Call Wrapped — ${data.totalCalls} calls · ${talk} talk time · ${data.callbackRatePercent}% callback rate · ${data.longestStreakDays}d streak. #CallAnalyzerETH`;
}

function drawRoundedRect(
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

export function drawCallWrappedCanvas(
  canvas: HTMLCanvasElement,
  data: MonthlyCallWrappedData,
  lang: WrappedLang,
): void {
  const W = 1080;
  const H = 1350;
  canvas.width = W;
  canvas.height = H;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const fontSans = "'Noto Sans Ethiopic', system-ui, -apple-system, 'Segoe UI', sans-serif";
  const fontMono = "ui-monospace, SFMono-Regular, Menlo, monospace";

  // Deep Ethio Navy -> Carbon editorial backdrop
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, '#08246B');
  bg.addColorStop(0.55, '#0D1B3E');
  bg.addColorStop(1, '#111214');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Subtle Signal Orange atmospheric glow
  const glow = ctx.createRadialGradient(W * 0.78, 280, 30, W * 0.78, 280, 480);
  glow.addColorStop(0, 'rgba(255, 106, 0, 0.28)');
  glow.addColorStop(0.55, 'rgba(255, 106, 0, 0.08)');
  glow.addColorStop(1, 'rgba(255, 106, 0, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  // Outer precision frame
  ctx.save();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
  ctx.lineWidth = 2;
  drawRoundedRect(ctx, 44, 44, W - 88, H - 88, 42);
  ctx.stroke();
  ctx.restore();

  // Header brand + Ethiopian Month
  ctx.save();
  ctx.fillStyle = '#FF6A00';
  drawRoundedRect(ctx, 88, 92, 14, 46, 7);
  ctx.fill();

  ctx.fillStyle = '#FFFFFF';
  ctx.font = `700 32px ${fontSans}`;
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.fillText(APP_NAME, 120, 115);

  ctx.fillStyle = '#FF8A33';
  ctx.font = `700 26px ${fontSans}`;
  ctx.textAlign = 'right';
  ctx.fillText(
    lang === 'am' ? data.monthLabelAm : data.monthLabelEn,
    W - 88,
    115,
  );
  ctx.restore();

  // Headline
  ctx.save();
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
  ctx.font = `600 26px ${fontSans}`;
  ctx.fillText(
    lang === 'am' ? 'ወርሃዊ የጥሪ ማጠቃለያ' : 'MONTHLY CALL WRAPPED',
    88,
    196,
  );

  // Giant Hero Metric: Total Calls + Talk Time
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `800 148px ${fontMono}`;
  ctx.fillText(String(data.totalCalls), 84, 244);

  ctx.fillStyle = '#FF8A33';
  ctx.font = `700 40px ${fontSans}`;
  ctx.fillText(
    lang === 'am'
      ? `ጥሪዎች · ${formatDuration(data.totalTalkSeconds)} ንግግር`
      : `calls · ${formatDuration(data.totalTalkSeconds)} talk time`,
    88,
    414,
    W - 176,
  );
  ctx.restore();

  // Hairline divider
  ctx.save();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(88, 496);
  ctx.lineTo(W - 88, 496);
  ctx.stroke();
  ctx.restore();

  // 2x2 Editorial KPI Grid
  const cards: Array<{ label: string; value: string; sub: string; accent?: boolean }> =
    lang === 'am'
      ? [
          {
            label: 'መልሶ የመደወል ምጣኔ',
            value: `${data.callbackRatePercent}%`,
            sub: `${data.returnedMissedCalls}/${data.missedCalls} ያመለጡ ተመልሰዋል`,
            accent: true,
          },
          {
            label: 'ረጅሙ ተከታታይ ቀናት',
            value: `${data.longestStreakDays} ቀን`,
            sub: `${data.activeDaysCount} ንቁ ቀናት በዚህ ወር`,
          },
          {
            label: 'በጣም ንቁ ቀን',
            value: data.busiestDayAm,
            sub: `አማካይ ጥሪ ${formatDuration(data.avgTalkSeconds)}`,
          },
          {
            label: 'ቀዳሚ ግንኙነት (ግላዊ)',
            value: data.topCallerSafeLabelAm,
            sub:
              data.topCallerTalkSeconds > 0
                ? `${formatDuration(data.topCallerTalkSeconds)} የንግግር ጊዜ`
                : 'ስልክ ቁጥር አይታይም',
          },
        ]
      : [
          {
            label: 'Callback Rate',
            value: `${data.callbackRatePercent}%`,
            sub: `${data.returnedMissedCalls}/${data.missedCalls} missed returned`,
            accent: true,
          },
          {
            label: 'Longest Streak',
            value: `${data.longestStreakDays} days`,
            sub: `${data.activeDaysCount} active days this month`,
          },
          {
            label: 'Busiest Day',
            value: data.busiestDayEn,
            sub: `Avg call ${formatDuration(data.avgTalkSeconds)}`,
          },
          {
            label: 'Top Connection',
            value: data.topCallerSafeLabelEn,
            sub:
              data.topCallerTalkSeconds > 0
                ? `${formatDuration(data.topCallerTalkSeconds)} talk time`
                : 'Phone numbers stay hidden',
          },
        ];

  const gridTop = 540;
  const colW = (W - 176 - 28) / 2;
  const rowH = 220;

  cards.forEach((card, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = 88 + col * (colW + 28);
    const y = gridTop + row * (rowH + 28);

    ctx.save();
    drawRoundedRect(ctx, x, y, colW, rowH, 28);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
    ctx.font = `600 22px ${fontSans}`;
    ctx.fillText(card.label, x + 32, y + 30, colW - 64);

    ctx.fillStyle = card.accent ? '#FF8A33' : '#FFFFFF';
    ctx.font = `800 48px ${fontSans}`;
    ctx.fillText(card.value, x + 32, y + 74, colW - 64);

    ctx.fillStyle = 'rgba(255, 255, 255, 0.68)';
    ctx.font = `500 21px ${fontSans}`;
    ctx.fillText(card.sub, x + 32, y + 154, colW - 64);
    ctx.restore();
  });

  // Carrier Split Bar (Ethio Telecom vs Safaricom)
  const barY = 1044;
  ctx.save();
  drawRoundedRect(ctx, 88, barY, W - 176, 134, 26);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
  ctx.font = `600 22px ${fontSans}`;
  ctx.fillText(
    lang === 'am' ? 'የኔትወርክ ክፍፍል (09x / 07x)' : 'Network Split (09x / 07x)',
    120,
    barY + 38,
  );

  ctx.textAlign = 'right';
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `700 22px ${fontMono}`;
  ctx.fillText(
    `ETC ${data.etcSharePercent}% · SFC ${data.sfcSharePercent}%`,
    W - 120,
    barY + 38,
  );

  const trackX = 120;
  const trackY = barY + 76;
  const trackW = W - 240;
  const trackH = 22;
  drawRoundedRect(ctx, trackX, trackY, trackW, trackH, 11);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
  ctx.fill();

  const etcW = Math.round((trackW * data.etcSharePercent) / 100);
  if (etcW > 0) {
    drawRoundedRect(ctx, trackX, trackY, Math.max(22, etcW), trackH, 11);
    ctx.fillStyle = '#FF6A00';
    ctx.fill();
  }
  if (data.sfcSharePercent > 0 && etcW < trackW) {
    const sfcX = trackX + etcW;
    const sfcW = trackW - etcW;
    drawRoundedRect(ctx, sfcX, trackY, Math.max(16, sfcW), trackH, 11);
    ctx.fillStyle = '#4FA3F7';
    ctx.fill();
  }
  ctx.restore();

  // Privacy Footer
  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = 'rgba(255, 255, 255, 0.52)';
  ctx.font = `500 21px ${fontSans}`;
  ctx.fillText(
    lang === 'am'
      ? 'የግል መረጃ የተጠበቀ · ስልክ ቁጥር አይጋራም · Call Analyzer - ETH'
      : 'Privacy-safe recap · No phone numbers exposed · Call Analyzer - ETH',
    W / 2,
    1244,
  );
  ctx.restore();
}
