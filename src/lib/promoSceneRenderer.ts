import { APP_NAME, APP_VERSION } from '@/src/lib/appInfo';
import { ETHIOPIAN_EMERGENCY_HOTLINES, ETHIOPIAN_USSD_CODES } from '@/src/lib/ethiopia';
import {
  getActiveCaptionCue,
  type PromoCaptionMode,
  type PromoQrMatrix,
} from '@/src/lib/promoKit';
import {
  getStoryScenePromoCopy,
  isPromoStorySceneId,
  type PromoStorySceneId,
} from '@/src/lib/promoStories';
import {
  isPromoShotCraftSceneId,
  renderShotCraftFrame,
  type PromoShotCraftSceneId,
} from '@/src/lib/promoShotCraftRenderer';
import {
  isPromoExplainerSceneId,
  renderExplainerFrame,
  type PromoExplainerSceneId,
} from '@/src/lib/promoExplainerRenderer';
import {
  isPromoHiggsfieldSceneId,
  renderHiggsfieldFrame,
  type PromoHiggsfieldSceneId,
} from '@/src/lib/promoHiggsfieldRenderer';
import { renderStorySceneContent } from '@/src/lib/promoStoryRenderer';

export type PromoPaletteKey = 'navy' | 'obsidian' | 'bright';
export type AppTabName = 'Calls' | 'Analytics' | 'Usage' | 'Calendar' | 'Settings';

export type PromoFeatureId =
  | 'hook'
  | 'tariffs'
  | 'topCallers'
  | 'trends'
  | 'ussd'
  | 'hotlines'
  | 'streaks'
  | 'calendar'
  | 'birthdayWish'
  | 'missedReminders'
  | 'reports'
  | 'profileSetup'
  | 'savedContacts'
  | 'privacy';

export type PromoSceneId =
  | PromoFeatureId
  | PromoStorySceneId
  | PromoShotCraftSceneId
  | PromoExplainerSceneId
  | PromoHiggsfieldSceneId;

export type PromoActiveScene = {
  id: PromoSceneId;
  shortTitle: string;
  durationSec: number;
  indexLabel: string;
  startSec: number;
  endSec: number;
};

export type PromoPalette = {
  label: string;
  bgTop: string;
  bgBottom: string;
  shellBg: string;
  shellBorder: string;
  cardBg: string;
  cardBorder: string;
  elevatedBg: string;
  tabTrackBg: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  accent: string;
  navy: string;
  blue: string;
  emerald: string;
  danger: string;
  isLightShell: boolean;
};

export interface RenderPromoFrameParams {
  ctx: CanvasRenderingContext2D;
  width: number;
  height: number;
  tSec: number;
  activeScenes: PromoActiveScene[];
  totalDurationSec: number;
  paletteKey: PromoPaletteKey;
  palette: PromoPalette;
  headline: string;
  ctaText: string;
  socialHandle: string;
  logoImage: HTMLImageElement | null;
  captionMode?: PromoCaptionMode;
  captionLinesByScene?: Record<string, string>;
  showEndCardQr?: boolean;
  qrMatrix?: PromoQrMatrix | null;
  qrLabel?: string;
  realScreenMedia?: CanvasImageSource | null;
  realScreenMaskPrivacy?: boolean;
}

const SANS = '"Plus Jakarta Sans", system-ui, -apple-system, sans-serif';
const MONO = '"JetBrains Mono", ui-monospace, monospace';
const APP_TABS: AppTabName[] = ['Calls', 'Analytics', 'Usage', 'Calendar', 'Settings'];

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function easeOutCubic(t: number): number {
  const x = clamp01(t);
  return 1 - Math.pow(1 - x, 3);
}

function easeInOutCubic(t: number): number {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

function easeOutBack(t: number): number {
  const x = clamp01(t);
  const c1 = 1.45;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function roundRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  const radius = Math.max(0, Math.min(r, w / 2, h / 2));
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function ellipsizeToWidth(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string {
  if (maxWidth <= 0) return '';
  if (ctx.measureText(text).width <= maxWidth) return text;
  let trimmed = text;
  while (trimmed.length > 1 && ctx.measureText(`${trimmed}…`).width > maxWidth) {
    trimmed = trimmed.slice(0, -1);
  }
  return `${trimmed.trimEnd()}…`;
}

function wrapTextLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines?: number,
): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  const lines: string[] = [];
  let current = words[0];
  for (let i = 1; i < words.length; i += 1) {
    const candidate = `${current} ${words[i]}`;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      lines.push(ellipsizeToWidth(ctx, current, maxWidth));
      current = words[i];
    }
  }
  lines.push(ellipsizeToWidth(ctx, current, maxWidth));

  if (maxLines && lines.length > maxLines) {
    const kept = lines.slice(0, maxLines);
    const overflowed = [kept[maxLines - 1], ...lines.slice(maxLines)].join(' ');
    kept[maxLines - 1] = ellipsizeToWidth(ctx, overflowed, maxWidth);
    return kept;
  }
  return lines;
}

function drawFittedLine(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  weight: number,
  fontSize: number,
  family: string,
  minScale = 0.62,
): number {
  let activeSize = Math.max(9, Math.round(fontSize));
  const floorSize = Math.max(9, Math.round(fontSize * minScale));
  ctx.font = `${weight} ${activeSize}px ${family}`;
  const measured = ctx.measureText(text).width;
  if (measured > maxWidth && measured > 0) {
    activeSize = Math.max(floorSize, Math.floor(activeSize * (maxWidth / measured)));
    ctx.font = `${weight} ${activeSize}px ${family}`;
  }
  const safeText = ellipsizeToWidth(ctx, text, maxWidth);
  ctx.fillText(safeText, x, y);
  return activeSize;
}

function drawWrappedBlock(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  maxLines: number,
): number {
  const lines = wrapTextLines(ctx, text, maxWidth, maxLines);
  lines.forEach((line, idx) => {
    ctx.fillText(line, x, y + idx * lineHeight);
  });
  return lines.length * lineHeight;
}

/**
 * Draws a razor-sharp, 100% scannable QR code directly onto the 2D canvas
 * with a crisp white quiet-zone card and integer-snapped high-contrast modules.
 */
function drawQrCodeCanvas(
  ctx: CanvasRenderingContext2D,
  matrix: PromoQrMatrix,
  x: number,
  y: number,
  boxSize: number,
): void {
  const radius = Math.max(8, Math.round(boxSize * 0.08));
  ctx.save();
  ctx.shadowColor = 'rgba(0, 0, 0, 0.28)';
  ctx.shadowBlur = Math.max(8, Math.round(boxSize * 0.08));
  ctx.shadowOffsetY = Math.max(3, Math.round(boxSize * 0.025));
  roundRectPath(ctx, x, y, boxSize, boxSize, radius);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.restore();

  ctx.save();
  roundRectPath(ctx, x, y, boxSize, boxSize, radius);
  ctx.strokeStyle = 'rgba(255, 106, 0, 0.45)';
  ctx.lineWidth = Math.max(1.5, boxSize * 0.012);
  ctx.stroke();

  // Minimum 2-module quiet zone for instant mobile camera recognition
  const quietFrac = 0.09;
  const innerPad = Math.max(6, Math.round(boxSize * quietFrac));
  const innerSize = Math.max(24, boxSize - innerPad * 2);
  const cell = innerSize / matrix.size;
  const startX = x + innerPad;
  const startY = y + innerPad;

  ctx.fillStyle = '#07132E';
  for (let row = 0; row < matrix.size; row += 1) {
    const ry = startY + row * cell;
    for (let col = 0; col < matrix.size; col += 1) {
      if (matrix.data[row * matrix.size + col]) {
        const rx = startX + col * cell;
        // Slight +0.35px overlap avoids hairline anti-alias seams at fractional scales
        ctx.fillRect(rx, ry, cell + 0.35, cell + 0.35);
      }
    }
  }
  ctx.restore();
}

export function getActiveSceneProgress(
  tSec: number,
  scenes: PromoActiveScene[],
  totalDurationSec: number,
): { scene: PromoActiveScene; sceneIndex: number; localT: number } {
  const safeTotal = Math.max(0.5, totalDurationSec);
  const wrapped = ((tSec % safeTotal) + safeTotal) % safeTotal;
  for (let i = 0; i < scenes.length; i += 1) {
    const s = scenes[i];
    if (wrapped >= s.startSec && wrapped < s.endSec) {
      const dur = Math.max(0.1, s.endSec - s.startSec);
      return {
        scene: s,
        sceneIndex: i,
        localT: clamp01((wrapped - s.startSec) / dur),
      };
    }
  }
  const last = scenes[scenes.length - 1];
  return { scene: last, sceneIndex: scenes.length - 1, localT: 1 };
}

// Draw clean crisp vector icons for the 5 bottom tabs
function drawNavIcon(
  ctx: CanvasRenderingContext2D,
  tab: AppTabName,
  cx: number,
  cy: number,
  size: number,
  color: string,
) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = Math.max(1.6, size * 0.11);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  const r = size * 0.44;

  if (tab === 'Calls') {
    // Classic phone receiver icon
    ctx.beginPath();
    ctx.moveTo(cx - r * 0.72, cy - r * 0.72);
    ctx.lineTo(cx - r * 0.22, cy - r * 0.72);
    ctx.lineTo(cx - r * 0.1, cy - r * 0.25);
    ctx.lineTo(cx - r * 0.35, cy - r * 0.05);
    ctx.quadraticCurveTo(cx - r * 0.12, cy + r * 0.25, cx + r * 0.1, cy + r * 0.36);
    ctx.lineTo(cx + r * 0.28, cy + r * 0.1);
    ctx.lineTo(cx + r * 0.74, cy + r * 0.24);
    ctx.lineTo(cx + r * 0.74, cy + r * 0.72);
    ctx.quadraticCurveTo(cx - r * 0.72, cy + r * 0.74, cx - r * 0.72, cy - r * 0.72);
    ctx.stroke();
  } else if (tab === 'Analytics') {
    // 3 vertical bars
    const bw = r * 0.34;
    const base = cy + r * 0.72;
    roundRectPath(ctx, cx - r * 0.78, base - r * 0.68, bw, r * 0.68, 2);
    ctx.fill();
    roundRectPath(ctx, cx - bw / 2, base - r * 1.38, bw, r * 1.38, 2);
    ctx.fill();
    roundRectPath(ctx, cx + r * 0.78 - bw, base - r * 1.0, bw, r * 1.0, 2);
    ctx.fill();
  } else if (tab === 'Usage') {
    // SIM card silhouette
    ctx.beginPath();
    ctx.moveTo(cx - r * 0.62, cy - r * 0.8);
    ctx.lineTo(cx + r * 0.22, cy - r * 0.8);
    ctx.lineTo(cx + r * 0.68, cy - r * 0.34);
    ctx.lineTo(cx + r * 0.68, cy + r * 0.8);
    ctx.lineTo(cx - r * 0.62, cy + r * 0.8);
    ctx.closePath();
    ctx.stroke();
    roundRectPath(ctx, cx - r * 0.28, cy - r * 0.1, r * 0.56, r * 0.52, 2);
    ctx.stroke();
  } else if (tab === 'Calendar') {
    roundRectPath(ctx, cx - r * 0.78, cy - r * 0.62, r * 1.56, r * 1.42, r * 0.22);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx - r * 0.78, cy - r * 0.15);
    ctx.lineTo(cx + r * 0.78, cy - r * 0.15);
    ctx.moveTo(cx - r * 0.35, cy - r * 0.85);
    ctx.lineTo(cx - r * 0.35, cy - r * 0.45);
    ctx.moveTo(cx + r * 0.35, cy - r * 0.85);
    ctx.lineTo(cx + r * 0.35, cy - r * 0.45);
    ctx.stroke();
  } else {
    // Settings sliders
    for (let i = -1; i <= 1; i += 1) {
      const ly = cy + i * r * 0.52;
      ctx.beginPath();
      ctx.moveTo(cx - r * 0.78, ly);
      ctx.lineTo(cx + r * 0.78, ly);
      ctx.stroke();
      const knobX = cx + (i === 0 ? r * 0.34 : -r * 0.26);
      ctx.beginPath();
      ctx.arc(knobX, ly, r * 0.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

// Draw clean directional call arrow icon (incoming / outgoing / missed)
function drawCallDirectionIcon(
  ctx: CanvasRenderingContext2D,
  kind: 'in' | 'out' | 'missed',
  cx: number,
  cy: number,
  size: number,
  color: string,
) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(1.8, size * 0.14);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  const r = size * 0.36;

  if (kind === 'in') {
    // Arrow pointing down-left
    ctx.beginPath();
    ctx.moveTo(cx + r, cy - r);
    ctx.lineTo(cx - r, cy + r);
    ctx.moveTo(cx - r, cy);
    ctx.lineTo(cx - r, cy + r);
    ctx.lineTo(cx, cy + r);
    ctx.stroke();
  } else if (kind === 'out') {
    // Arrow pointing up-right
    ctx.beginPath();
    ctx.moveTo(cx - r, cy + r);
    ctx.lineTo(cx + r, cy - r);
    ctx.moveTo(cx, cy - r);
    ctx.lineTo(cx + r, cy - r);
    ctx.lineTo(cx + r, cy);
    ctx.stroke();
  } else {
    // Bounced missed call arrow
    ctx.beginPath();
    ctx.moveTo(cx - r, cy - r * 0.3);
    ctx.lineTo(cx, cy + r * 0.65);
    ctx.lineTo(cx + r, cy - r * 0.45);
    ctx.moveTo(cx + r * 0.25, cy - r * 0.45);
    ctx.lineTo(cx + r, cy - r * 0.45);
    ctx.lineTo(cx + r, cy + r * 0.3);
    ctx.stroke();
  }
  ctx.restore();
}

// Realistic studio touch pointer + expanding tap ripple
function drawTouchPointer(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  u: number,
  opts: {
    visibleAlpha: number;
    pressProgress: number; // 0..1 during tap moment
    rippleColor: string;
  },
) {
  if (opts.visibleAlpha <= 0.01) return;
  ctx.save();
  ctx.globalAlpha *= opts.visibleAlpha;

  // Expanding ripple ring on tap
  if (opts.pressProgress > 0 && opts.pressProgress < 1) {
    const rip = easeOutCubic(opts.pressProgress);
    const ripR = u * (0.025 + rip * 0.095);
    ctx.beginPath();
    ctx.arc(x, y, ripR, 0, Math.PI * 2);
    ctx.strokeStyle = opts.rippleColor;
    ctx.globalAlpha = opts.visibleAlpha * (1 - rip) * 0.85;
    ctx.lineWidth = Math.max(2, u * 0.006);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(x, y, ripR * 0.62, 0, Math.PI * 2);
    ctx.fillStyle = opts.rippleColor;
    ctx.globalAlpha = opts.visibleAlpha * (1 - rip) * 0.22;
    ctx.fill();
  }

  // Tactile translucent finger touch indicator
  const tapDip = opts.pressProgress > 0 && opts.pressProgress < 0.45
    ? Math.sin((opts.pressProgress / 0.45) * Math.PI)
    : 0;
  const r = u * 0.036 * (1 - tapDip * 0.22);

  ctx.globalAlpha = opts.visibleAlpha * 0.92;
  ctx.shadowColor = 'rgba(0, 0, 0, 0.28)';
  ctx.shadowBlur = u * 0.025;
  ctx.shadowOffsetY = u * 0.008;

  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
  ctx.fill();

  ctx.shadowColor = 'transparent';
  ctx.lineWidth = Math.max(2, u * 0.0055);
  ctx.strokeStyle = opts.rippleColor;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(x, y, r * 0.34, 0, Math.PI * 2);
  ctx.fillStyle = opts.rippleColor;
  ctx.fill();

  ctx.restore();
}

// Helper for animated touch motion (glide -> tap -> fade)
function computeTouchMotion(
  localT: number,
  startX: number,
  startY: number,
  targetX: number,
  targetY: number,
  arriveStart: number,
  tapAt: number,
  fadeEnd: number,
) {
  const moveT = easeInOutCubic(clamp01((localT - arriveStart) / Math.max(0.05, tapAt - arriveStart)));
  const x = lerp(startX, targetX, moveT);
  const y = lerp(startY, targetY, moveT);
  const fadeIn = easeOutCubic(clamp01((localT - arriveStart) / 0.08));
  const fadeOut = 1 - easeOutCubic(clamp01((localT - (fadeEnd - 0.1)) / 0.1));
  const visibleAlpha = localT >= arriveStart && localT <= fadeEnd ? fadeIn * fadeOut : 0;
  const pressProgress = localT >= tapAt ? clamp01((localT - tapAt) / 0.24) : 0;
  return { x, y, visibleAlpha, pressProgress };
}

type ScenePromoCopy = {
  kicker: string;
  title: string;
  subtitle: string;
  bullet1: string;
  bullet2: string;
};

function getScenePromoCopy(id: PromoSceneId, headline: string): ScenePromoCopy {
  if (isPromoStorySceneId(id)) {
    return getStoryScenePromoCopy(id, headline);
  }
  if (isPromoShotCraftSceneId(id)) {
    return {
      kicker: 'Video ShotCraft',
      title: headline.trim() || 'Every Ethiopian call. Mastered.',
      subtitle: 'Cinematic motion recipes for Call Analyzer - ETH.',
      bullet1: 'Dual-SIM ETC & Safaricom ETB intelligence',
      bullet2: '100% private on-device call analytics',
    };
  }
  if (isPromoExplainerSceneId(id)) {
    return {
      kicker: 'Motion Graphics Explainer',
      title: headline.trim() || 'Every call. Every Birr.',
      subtitle: 'Studio motion graphics for Call Analyzer - ETH.',
      bullet1: 'Dual-SIM ETC & Safaricom ETB intelligence',
      bullet2: '100% private on-device call analytics',
    };
  }
  if (isPromoHiggsfieldSceneId(id)) {
    return {
      kicker: 'Higgsfield Creative Studio',
      title: headline.trim() || 'Where Did Every Birr Go?',
      subtitle: 'Editorial collage, paper diorama, channel-motion & studio cover promos.',
      bullet1: 'Dual-SIM ETC & Safaricom ETB intelligence',
      bullet2: '100% private on-device call analytics',
    };
  }
  switch (id) {
    case 'hook':
      return {
        kicker: 'Daily Calls & Usage',
        title: headline.trim() || 'Every Daily Call. Every Birr.',
        subtitle: 'Live Dual-SIM daily call log, exact talk time per contact & Birr spend built in.',
        bullet1: '14 calls today · 1h 12m · SIM 1 (ETC) & SIM 2 (SFC)',
        bullet2: '100% private on-device call intelligence',
      };
    case 'tariffs':
      return {
        kicker: 'Dual-SIM & Voice Packages',
        title: 'Track Every Birr & SIM Package',
        subtitle: 'Watch per-second tariffs & SIM 1 / SIM 2 packages update automatically across both SIMs.',
        bullet1: 'Live Ethio Telecom & Safaricom ETB spend',
        bullet2: 'Collapsible budgets & package progress in real time',
      };
    case 'topCallers':
      return {
        kicker: 'Exact Time Talked & Milestones',
        title: 'See Exact Time Talked Per Person',
        subtitle: 'Unlock Dual Day Streaks & Talk-Time Milestones (1h / 3h+ Special) for frequent callers.',
        bullet1: 'Dawit Bekele · 42m 10s · 14d Streak Milestone',
        bullet2: 'One-tap Call Now, Schedule, or Send Wish',
      };
    case 'trends':
      return {
        kicker: 'Talk-Time Trends',
        title: 'Compare Daily Incoming & Outgoing',
        subtitle: 'Spot your busiest days, peak calling hours, and week-over-week shifts.',
        bullet1: 'Interactive daily incoming vs outgoing bars',
        bullet2: 'Instant peak-hour and spend callouts',
      };
    case 'ussd':
      return {
        kicker: 'Ride, Delivery & Carrier USSD',
        title: '1-Tap Ride 8294, Yango & USSD',
        subtitle: 'Dial Ride 8294, Yango 8610, food delivery, *804# & *704# without memorizing numbers.',
        bullet1: 'Ride 8294, Yango 8610 & Addis delivery couriers',
        bullet2: 'Ethio Telecom & Safaricom USSD in one tap',
      };
    case 'hotlines':
      return {
        kicker: 'Ethiopian Emergency Dialer',
        title: '24/7 Police, Ambulance & Fire Access',
        subtitle: 'Reach 991, 907, 939, and utility hotlines in seconds with Amharic labels.',
        bullet1: 'Verified national & Addis Ababa shortcodes',
        bullet2: 'One-tap direct emergency call confirmation',
      };
    case 'streaks':
      return {
        kicker: 'Dual Day & Talk-Time Streaks',
        title: 'Unlock 1h & 3h+ Talk Milestones',
        subtitle: 'Build daily calling streaks, hit talk-time milestones, and celebrate special ties.',
        bullet1: 'Daily streak tracker tuned to EAT timezone',
        bullet2: 'Dual Day & Talk-Time milestone celebrations',
      };
    case 'calendar':
      return {
        kicker: '13-Month Ethiopian Calendar',
        title: 'Dual EC / GC Dates & Holidays',
        subtitle: 'Tap any Ethiopian date to view public holidays, birthdays, and scheduled calls.',
        bullet1: 'Authentic Enkutatash to Pagume conversion',
        bullet2: 'Color-coded holiday, birthday & call markers',
      };
    case 'birthdayWish':
      return {
        kicker: '7 AM Holiday & Birthday Wishes',
        title: 'Send Pre-Filled Wishes in 1 Tap',
        subtitle: 'Compact 7 AM holiday & 8 AM birthday alerts with instant SMS, WhatsApp, TG & IG templates.',
        bullet1: 'Horizontal Ethiopian holiday picker & 1-tap share',
        bullet2: 'Pre-filled SMS, WhatsApp, Telegram & Instagram wishes',
      };
    case 'missedReminders':
      return {
        kicker: 'Yesterday Recap, Check-Ins & Quiet Ties',
        title: 'Smart Summaries & Callback Alerts',
        subtitle: '8 AM Yesterday Call Summary, 10m Unanswered Check-In, Scheduled Calls & Quiet Contacts.',
        bullet1: 'Option A compact alerts with 1-tap Schedule +15m / Call',
        bullet2: 'Saved contacts only · respects quiet hours',
      };
    case 'reports':
      return {
        kicker: 'Reports & Full Backups',
        title: 'Export PDF Charts, CSV & JSON',
        subtitle: 'Generate visual PDF statements, spreadsheets, or private full-app backups anytime.',
        bullet1: 'Formatted PDF reports with charts & totals',
        bullet2: 'Zero-duplicate JSON & CSV restore',
      };
    case 'profileSetup':
      return {
        kicker: `New in v${APP_VERSION} · Profile & Auto Lock`,
        title: 'Guided Profile & Auto 5-Min Lock',
        subtitle: 'Set Username, Phone, Short BIO & Avatar with instant saving and automatic Fingerprint or PIN lock.',
        bullet1: 'Instant local-first profile & avatar saving',
        bullet2: 'Auto 5-min Fingerprint lock with PIN fallback',
      };
    case 'savedContacts':
      return {
        kicker: `New in v${APP_VERSION} · Saved Contacts`,
        title: 'Compact & Labeled Contact Cards',
        subtitle: 'Put Wish, Schedule & Details right up front — pick Compact or Labeled in Appearance.',
        bullet1: 'Clean cards with zero import-note clutter',
        bullet2: 'Switch Compact icons or Labeled buttons anytime',
      };
    case 'privacy':
      return {
        kicker: '100% On-Device Privacy',
        title: 'Protected by Fingerprint & 4-Digit PIN',
        subtitle: 'Your call history and contacts never leave your phone. Auto-locks privately after 5 minutes.',
        bullet1: 'Auto 5-min Fingerprint or salted PIN lock',
        bullet2: 'No cloud tracking of your personal call logs',
      };
  }
}

export function renderPromoFrame(params: RenderPromoFrameParams): void {
  const {
    ctx,
    width: W,
    height: H,
    tSec,
    activeScenes,
    totalDurationSec,
    paletteKey,
    palette,
    headline,
    ctaText,
    socialHandle,
    logoImage,
    captionMode = 'off',
    captionLinesByScene,
    showEndCardQr = false,
    qrMatrix = null,
    qrLabel = '',
    realScreenMedia = null,
    realScreenMaskPrivacy = false,
  } = params;

  const isLandscape = W > H;
  const isPortrait = H > W;
  const isSquare = !isLandscape && !isPortrait;
  const unit = Math.min(W, H);

  const { scene, sceneIndex, localT } = getActiveSceneProgress(tSec, activeScenes, totalDurationSec);

  if (isPromoShotCraftSceneId(scene.id)) {
    renderShotCraftFrame({
      ctx,
      width: W,
      height: H,
      tSec,
      totalDurationSec,
      sceneId: scene.id,
      sceneIndex,
      sceneCount: activeScenes.length,
      localT,
      isBrightPalette: paletteKey === 'bright',
      headline,
      ctaText,
      socialHandle,
      logoImage,
      captionMode,
      captionText: captionLinesByScene?.[scene.id] ?? '',
      showEndCardQr,
      qrMatrix,
      qrLabel,
      realScreenMedia,
      realScreenMaskPrivacy,
    });
    return;
  }

  if (isPromoExplainerSceneId(scene.id)) {
    renderExplainerFrame({
      ctx,
      width: W,
      height: H,
      tSec,
      totalDurationSec,
      sceneId: scene.id,
      sceneIndex,
      sceneCount: activeScenes.length,
      localT,
      isBrightPalette: paletteKey === 'bright',
      headline,
      ctaText,
      socialHandle,
      logoImage,
      captionMode,
      captionText: captionLinesByScene?.[scene.id] ?? '',
      showEndCardQr,
      qrMatrix,
      qrLabel,
      realScreenMedia,
      realScreenMaskPrivacy,
    });
    return;
  }

  if (isPromoHiggsfieldSceneId(scene.id)) {
    renderHiggsfieldFrame({
      ctx,
      width: W,
      height: H,
      tSec,
      totalDurationSec,
      sceneId: scene.id,
      sceneIndex,
      sceneCount: activeScenes.length,
      localT,
      isBrightPalette: paletteKey === 'bright',
      headline,
      ctaText,
      socialHandle,
      logoImage,
      captionMode,
      captionText: captionLinesByScene?.[scene.id] ?? '',
      showEndCardQr,
      qrMatrix,
      qrLabel,
      realScreenMedia,
      realScreenMaskPrivacy,
    });
    return;
  }

  const enter = sceneIndex === 0 && localT < 0.005 ? 1 : easeOutCubic(clamp01(localT / 0.18));
  const exit = 1 - easeInOutCubic(clamp01((localT - 0.9) / 0.1));
  const sceneAlpha = sceneIndex === activeScenes.length - 1 ? enter : enter * exit;
  const copy = getScenePromoCopy(scene.id, headline);

  // =========================================================================
  // 1. CINEMATIC STUDIO BACKDROP
  // =========================================================================
  const bgGrad = ctx.createLinearGradient(0, 0, W * 0.45, H);
  bgGrad.addColorStop(0, palette.bgTop);
  bgGrad.addColorStop(1, palette.bgBottom);
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, W, H);

  // Subtle architectural grid lines for depth
  ctx.save();
  ctx.strokeStyle = paletteKey === 'bright' ? 'rgba(8,36,107,0.035)' : 'rgba(255,255,255,0.032)';
  ctx.lineWidth = 1;
  const gridStep = Math.round(unit * 0.09);
  for (let gx = gridStep; gx < W; gx += gridStep) {
    ctx.beginPath();
    ctx.moveTo(gx, 0);
    ctx.lineTo(gx, H);
    ctx.stroke();
  }
  for (let gy = gridStep; gy < H; gy += gridStep) {
    ctx.beginPath();
    ctx.moveTo(0, gy);
    ctx.lineTo(W, gy);
    ctx.stroke();
  }
  ctx.restore();

  // Warm ambient brand glow behind the phone
  const orbX = W * (isPortrait ? 0.5 : 0.72) + Math.sin(tSec * 0.7) * unit * 0.03;
  const orbY = H * (isPortrait ? 0.56 : 0.46) + Math.cos(tSec * 0.55) * unit * 0.025;
  const orbGrad = ctx.createRadialGradient(orbX, orbY, 10, orbX, orbY, unit * 0.62);
  orbGrad.addColorStop(0, paletteKey === 'bright' ? 'rgba(255, 106, 0, 0.14)' : 'rgba(255, 106, 0, 0.22)');
  orbGrad.addColorStop(0.55, paletteKey === 'bright' ? 'rgba(8, 36, 107, 0.05)' : 'rgba(79, 163, 247, 0.08)');
  orbGrad.addColorStop(1, 'rgba(255, 106, 0, 0)');
  ctx.fillStyle = orbGrad;
  ctx.fillRect(0, 0, W, H);

  const padX = Math.round(W * (isPortrait ? 0.06 : 0.055));
  const topY = Math.round(H * (isPortrait ? 0.032 : 0.045));
  const contentW = W - padX * 2;
  const outerTextColor = paletteKey === 'bright' ? '#08246B' : '#FFFFFF';
  const outerSubColor = paletteKey === 'bright' ? '#4B5563' : 'rgba(226, 232, 240, 0.82)';

  // =========================================================================
  // 2. TOP BAR: BRAND MARK + OVERALL TIMELINE PROGRESS
  // =========================================================================
  const barW = Math.round(W * (isPortrait ? 0.28 : 0.2));
  const barH = Math.max(5, Math.round(unit * 0.007));
  const barX = W - padX - barW;
  const barY = topY + Math.round(unit * 0.016);

  ctx.save();
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = outerTextColor;
  drawFittedLine(
    ctx,
    `${APP_NAME} · v${APP_VERSION}`,
    padX,
    barY,
    barX - padX - 18,
    700,
    Math.round(unit * 0.023),
    SANS,
  );

  roundRectPath(ctx, barX, barY - barH / 2, barW, barH, barH / 2);
  ctx.fillStyle = paletteKey === 'bright' ? 'rgba(8,36,107,0.10)' : 'rgba(255,255,255,0.16)';
  ctx.fill();
  const totalProg = clamp01((tSec % totalDurationSec) / totalDurationSec);
  roundRectPath(ctx, barX, barY - barH / 2, Math.max(barH, barW * totalProg), barH, barH / 2);
  ctx.fillStyle = palette.accent;
  ctx.fill();
  ctx.restore();

  // =========================================================================
  // 3. COMPUTE RESPONSIVE STAGE GEOMETRY (Exact 1080×2340 Real Phone Proportions!)
  // =========================================================================
  const isTallPhone = isPortrait && H / W >= 2.05;
  const stageTop = topY + Math.round(unit * (isTallPhone ? 0.038 : 0.044));
  const stageBottom = H - Math.round(H * (isTallPhone ? 0.042 : isPortrait ? 0.05 : 0.072));
  const stageH = stageBottom - stageTop;

  // Compute exact 1080×2340 (19.5:9) inner OLED display + ultra-slim Galaxy flagship bezel
  const SCREEN_HEIGHT_OVER_WIDTH = 2340 / 1080; // Exact 19.5:9 Samsung Galaxy display ratio
  const BEZEL_FRAC = 0.032; // Ultra-slim metallic titanium rail + uniform black OLED border per side
  const fitRealPhone = (maxW: number, maxH: number) => {
    const swFromW = maxW / (1 + BEZEL_FRAC * 2);
    const swFromH = maxH / (SCREEN_HEIGHT_OVER_WIDTH + BEZEL_FRAC * 2);
    const screenW = Math.max(160, Math.floor(Math.min(swFromW, swFromH)));
    const screenH = Math.round(screenW * SCREEN_HEIGHT_OVER_WIDTH);
    const bezel = Math.max(5, Math.round(screenW * BEZEL_FRAC));
    return {
      screenW,
      screenH,
      bezel,
      outerW: screenW + bezel * 2,
      outerH: screenH + bezel * 2,
    };
  };

  let phoneX = 0;
  let phoneY = 0;
  let phoneW = 0;
  let phoneH = 0;
  let sw = 0;
  let sh = 0;
  let bezelPad = 0;

  // Editorial copy block rectangle
  let copyX = padX;
  let copyY = stageTop;
  let copyW = contentW;

  if (isPortrait) {
    // Portrait 9:16 & 19.5:9 Phone: crisp headline top, real flagship 1080×2340 phone centered below
    const headlineReserve = Math.round(stageH * (isTallPhone ? 0.125 : 0.165));
    copyX = padX;
    copyY = stageTop + Math.round(unit * 0.006);
    copyW = contentW;

    const availPhoneH = stageH - headlineReserve;
    const fitted = fitRealPhone(
      Math.round(contentW * (isTallPhone ? 0.96 : 0.92)),
      availPhoneH,
    );
    phoneW = fitted.outerW;
    phoneH = fitted.outerH;
    sw = fitted.screenW;
    sh = fitted.screenH;
    bezelPad = fitted.bezel;
    phoneX = Math.round((W - phoneW) / 2);
    phoneY = stageTop + headlineReserve + Math.round((availPhoneH - phoneH) / 2);
  } else if (isLandscape) {
    // Wide 16:9: 2-column flagship product launch layout (Copy Left, Real 19.5:9 Phone Right)
    const fitted = fitRealPhone(Math.round(W * 0.34), Math.round(stageH * 0.96));
    phoneW = fitted.outerW;
    phoneH = fitted.outerH;
    sw = fitted.screenW;
    sh = fitted.screenH;
    bezelPad = fitted.bezel;
    phoneX = W - padX - phoneW - Math.round(W * 0.045);
    phoneY = stageTop + Math.round((stageH - phoneH) / 2);

    copyX = padX;
    copyW = Math.max(260, phoneX - padX - Math.round(W * 0.06));
    copyY = stageTop + Math.round(stageH * 0.18);
  } else {
    // 1:1 Square: Balanced split (Copy Left, Real 19.5:9 Phone Right)
    const fitted = fitRealPhone(Math.round(W * 0.44), Math.round(stageH * 0.96));
    phoneW = fitted.outerW;
    phoneH = fitted.outerH;
    sw = fitted.screenW;
    sh = fitted.screenH;
    bezelPad = fitted.bezel;
    phoneX = W - padX - phoneW - Math.round(W * 0.015);
    phoneY = stageTop + Math.round((stageH - phoneH) / 2);

    copyX = padX;
    copyW = Math.max(220, phoneX - padX - Math.round(W * 0.045));
    copyY = stageTop + Math.round(stageH * 0.14);
  }

  // Subtle vertical spring slide + gentle ambient float on the phone
  const phoneOffsetY = (1 - enter) * Math.round(unit * 0.05) + Math.sin(tSec * 1.9) * Math.round(unit * 0.0035);
  const activePhoneY = phoneY + phoneOffsetY;

  // =========================================================================
  // 4. EDITORIAL COPY BLOCK (Outside the phone — clean typography, zero pill clutter)
  // =========================================================================
  ctx.save();
  ctx.globalAlpha = clamp01(sceneAlpha);
  const copyDrift = (1 - enter) * Math.round(unit * 0.025);

  if (isPortrait) {
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillStyle = palette.accent;
    drawFittedLine(
      ctx,
      `${scene.indexLabel} · ${copy.kicker}`,
      W / 2,
      copyY + copyDrift,
      copyW,
      700,
      Math.round(unit * 0.025),
      SANS,
    );

    const titleSize = Math.round(unit * 0.048);
    ctx.fillStyle = outerTextColor;
    ctx.font = `800 ${titleSize}px ${SANS}`;
    const usedH = drawWrappedBlock(
      ctx,
      copy.title,
      W / 2,
      copyY + Math.round(unit * 0.036) + copyDrift,
      copyW,
      Math.round(titleSize * 1.16),
      2,
    );

    ctx.fillStyle = outerSubColor;
    drawFittedLine(
      ctx,
      copy.subtitle,
      W / 2,
      copyY + Math.round(unit * 0.048) + usedH + copyDrift,
      copyW * 0.94,
      500,
      Math.round(unit * 0.022),
      SANS,
    );
  } else {
    // Left-aligned flagship product launch column for 16:9 & 1:1
    const cY = copyY + copyDrift;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';

    // Brand emblem + kicker
    if (logoImage) {
      const miniLogo = Math.round(unit * 0.058);
      roundRectPath(ctx, copyX, cY - miniLogo - Math.round(unit * 0.026), miniLogo, miniLogo, Math.round(miniLogo * 0.25));
      ctx.save();
      ctx.clip();
      ctx.drawImage(logoImage, copyX, cY - miniLogo - Math.round(unit * 0.026), miniLogo, miniLogo);
      ctx.restore();
    }

    ctx.fillStyle = palette.accent;
    drawFittedLine(
      ctx,
      `${scene.indexLabel}. ${copy.kicker}`,
      copyX,
      cY,
      copyW,
      700,
      Math.round(unit * (isSquare ? 0.024 : 0.027)),
      SANS,
    );

    const titleSize = Math.round(unit * (isSquare ? 0.048 : 0.056));
    ctx.fillStyle = outerTextColor;
    ctx.font = `800 ${titleSize}px ${SANS}`;
    const usedTitleH = drawWrappedBlock(
      ctx,
      copy.title,
      copyX,
      cY + Math.round(unit * 0.04),
      copyW,
      Math.round(titleSize * 1.14),
      3,
    );

    const subSize = Math.round(unit * (isSquare ? 0.023 : 0.026));
    ctx.fillStyle = outerSubColor;
    ctx.font = `500 ${subSize}px ${SANS}`;
    const usedSubH = drawWrappedBlock(
      ctx,
      copy.subtitle,
      copyX,
      cY + Math.round(unit * 0.058) + usedTitleH,
      copyW,
      Math.round(subSize * 1.42),
      3,
    );

    // Clean typographic feature callout lines (no bulky cards/pills)
    const bulletStartY = cY + Math.round(unit * 0.088) + usedTitleH + usedSubH;
    const bulletGap = Math.round(unit * 0.044);
    const bulletSize = Math.round(unit * (isSquare ? 0.02 : 0.022));
    [copy.bullet1, copy.bullet2].forEach((bText, bIdx) => {
      const by = bulletStartY + bIdx * bulletGap;
      const bRev = easeOutCubic(clamp01((localT - 0.14 - bIdx * 0.12) / 0.28));
      ctx.save();
      ctx.globalAlpha *= bRev;
      // Clean orange check tick
      ctx.strokeStyle = palette.accent;
      ctx.lineWidth = Math.max(2, unit * 0.003);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      const tickX = copyX + 4;
      const tickY = by + bulletSize * 0.55;
      ctx.beginPath();
      ctx.moveTo(tickX, tickY);
      ctx.lineTo(tickX + bulletSize * 0.25, tickY + bulletSize * 0.25);
      ctx.lineTo(tickX + bulletSize * 0.65, tickY - bulletSize * 0.28);
      ctx.stroke();

      ctx.fillStyle = outerTextColor;
      drawFittedLine(
        ctx,
        bText,
        copyX + bulletSize * 1.05,
        by,
        copyW - bulletSize * 1.1,
        600,
        bulletSize,
        SANS,
      );
      ctx.restore();
    });
  }
  ctx.restore();

  // =========================================================================
  // 5. PHOTOREALISTIC FLAGSHIP ANDROID SMARTPHONE (1080×2340 · 19.5:9 OLED)
  // =========================================================================
  ctx.save();
  ctx.globalAlpha = clamp01(sceneAlpha);

  const u = sw; // Scale all inner UI strictly to the exact 1080×2340 OLED screen width
  const frameThick = Math.max(3, Math.round(bezelPad * 0.48));
  const glassBezel = Math.max(3, bezelPad - frameThick);
  // Concentric radius math: outerRadius = glassRadius + frameThick = innerRadius + bezelPad
  const innerRadius = Math.max(16, Math.round(sw * 0.092));
  const glassRadius = innerRadius + glassBezel;
  const outerRadius = innerRadius + bezelPad;

  // 1) Multi-layer studio shadow (soft wide ambient + crisp grounded contact shadow)
  ctx.save();
  ctx.shadowColor = paletteKey === 'bright' ? 'rgba(8, 36, 107, 0.22)' : 'rgba(0, 0, 0, 0.62)';
  ctx.shadowBlur = Math.round(u * 0.18);
  ctx.shadowOffsetY = Math.round(u * 0.06);
  roundRectPath(ctx, phoneX, activePhoneY, phoneW, phoneH, outerRadius);
  ctx.fillStyle = '#0B0F19';
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.shadowColor = paletteKey === 'bright' ? 'rgba(8, 36, 107, 0.14)' : 'rgba(0, 0, 0, 0.42)';
  ctx.shadowBlur = Math.round(u * 0.045);
  ctx.shadowOffsetY = Math.round(u * 0.015);
  roundRectPath(ctx, phoneX, activePhoneY, phoneW, phoneH, outerRadius);
  ctx.fillStyle = '#111622';
  ctx.fill();
  ctx.restore();

  // 2) Machined Titanium Side Hardware Keys (Volume Rocker + Power Key on right rail)
  const sideBtnW = Math.max(3, Math.round(u * 0.009));
  const drawSideButton = (topFrac: number, heightFrac: number) => {
    const bx = phoneX + phoneW - 1;
    const by = activePhoneY + phoneH * topFrac;
    const bh = phoneH * heightFrac;
    const btnGrad = ctx.createLinearGradient(bx, by, bx, by + bh);
    btnGrad.addColorStop(0, '#475569');
    btnGrad.addColorStop(0.22, '#CBD5E1');
    btnGrad.addColorStop(0.52, '#64748B');
    btnGrad.addColorStop(0.85, '#334155');
    btnGrad.addColorStop(1, '#1E293B');
    roundRectPath(ctx, bx, by, sideBtnW, bh, sideBtnW * 0.45);
    ctx.fillStyle = btnGrad;
    ctx.fill();
  };
  drawSideButton(0.205, 0.115); // Volume up/down rocker
  drawSideButton(0.355, 0.062); // Power / side key

  // 3) Brushed Titanium / Anodized Graphite Outer Frame
  const frameGrad = ctx.createLinearGradient(phoneX, activePhoneY, phoneX + phoneW, activePhoneY + phoneH);
  frameGrad.addColorStop(0, '#525E73');
  frameGrad.addColorStop(0.16, '#262E3D');
  frameGrad.addColorStop(0.45, '#3A4458');
  frameGrad.addColorStop(0.78, '#1B212E');
  frameGrad.addColorStop(1, '#475569');
  roundRectPath(ctx, phoneX, activePhoneY, phoneW, phoneH, outerRadius);
  ctx.fillStyle = frameGrad;
  ctx.fill();

  // Subtle flush antenna band slits on left & right titanium rails
  const antH = Math.max(2, Math.round(u * 0.0055));
  ctx.fillStyle = 'rgba(10, 14, 24, 0.55)';
  [0.095, 0.905].forEach((frac) => {
    const ay = activePhoneY + phoneH * frac;
    ctx.fillRect(phoneX, ay, frameThick, antH);
    ctx.fillRect(phoneX + phoneW - frameThick, ay, frameThick, antH);
  });

  // Outer chamfered metallic catchlight rim
  const rimGrad = ctx.createLinearGradient(phoneX, activePhoneY, phoneX + phoneW, activePhoneY + phoneH);
  rimGrad.addColorStop(0, 'rgba(255, 255, 255, 0.55)');
  rimGrad.addColorStop(0.28, 'rgba(203, 213, 225, 0.18)');
  rimGrad.addColorStop(0.68, 'rgba(148, 163, 184, 0.12)');
  rimGrad.addColorStop(1, 'rgba(255, 255, 255, 0.32)');
  roundRectPath(ctx, phoneX + 0.75, activePhoneY + 0.75, phoneW - 1.5, phoneH - 1.5, outerRadius);
  ctx.strokeStyle = rimGrad;
  ctx.lineWidth = Math.max(1.4, u * 0.0032);
  ctx.stroke();

  // 4) Recessed Gloss-Black Front Display Glass Bezel
  const gx = phoneX + frameThick;
  const gy = activePhoneY + frameThick;
  const gw = phoneW - frameThick * 2;
  const gh = phoneH - frameThick * 2;
  roundRectPath(ctx, gx, gy, gw, gh, glassRadius);
  ctx.fillStyle = '#04060B';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.09)';
  ctx.lineWidth = 1;
  ctx.stroke();

  // Micro earpiece speaker slit nestled in top black glass bezel
  const spkW = Math.round(sw * 0.145);
  const spkH = Math.max(2, Math.round(glassBezel * 0.34));
  const spkX = phoneX + (phoneW - spkW) / 2;
  const spkY = gy + Math.max(1.5, (glassBezel - spkH) / 2);
  roundRectPath(ctx, spkX, spkY, spkW, spkH, spkH / 2);
  ctx.fillStyle = '#181E2A';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
  ctx.lineWidth = 0.75;
  ctx.stroke();

  // 5) Exact 1080×2340 OLED Inner Screen Rect
  const sx = phoneX + bezelPad;
  const sy = activePhoneY + bezelPad;

  ctx.save();
  roundRectPath(ctx, sx, sy, sw, sh, innerRadius);
  ctx.fillStyle = palette.shellBg;
  ctx.fill();
  ctx.clip();

  const useRealScreenCapture =
    Boolean(realScreenMedia) && !(scene.id === 'privacy' && localT >= 0.58);

  if (useRealScreenCapture && realScreenMedia) {
    const mediaW =
      realScreenMedia instanceof HTMLVideoElement
        ? realScreenMedia.videoWidth
        : realScreenMedia instanceof HTMLImageElement
          ? realScreenMedia.naturalWidth || realScreenMedia.width
          : (realScreenMedia as { width?: number }).width ?? 0;
    const mediaH =
      realScreenMedia instanceof HTMLVideoElement
        ? realScreenMedia.videoHeight
        : realScreenMedia instanceof HTMLImageElement
          ? realScreenMedia.naturalHeight || realScreenMedia.height
          : (realScreenMedia as { height?: number }).height ?? 0;

    if (mediaW > 0 && mediaH > 0) {
      const targetRatio = sw / sh;
      const srcRatio = mediaW / mediaH;
      let drawW = sw;
      let drawH = sh;
      let drawX = sx;
      let drawY = sy;
      if (srcRatio > targetRatio) {
        drawH = sh;
        drawW = sh * srcRatio;
        drawX = sx - (drawW - sw) / 2;
      } else {
        drawW = sw;
        drawH = sw / srcRatio;
        drawY = sy - (drawH - sh) / 2;
      }
      ctx.drawImage(realScreenMedia, drawX, drawY, drawW, drawH);

      if (realScreenMaskPrivacy) {
        const maskH = Math.round(sh * 0.105);
        const maskY = sy + Math.round(sh * 0.055);
        ctx.fillStyle = 'rgba(8, 36, 107, 0.92)';
        roundRectPath(ctx, sx + sw * 0.04, maskY, sw * 0.92, maskH, Math.round(sw * 0.032));
        ctx.fill();
        ctx.strokeStyle = 'rgba(255, 106, 0, 0.65)';
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#FFFFFF';
        drawFittedLine(
          ctx,
          'Dawit Bekele · +251 911 000 101',
          sx + sw * 0.08,
          maskY + maskH * 0.36,
          sw * 0.84,
          700,
          sw * 0.032,
          SANS,
        );
        ctx.fillStyle = '#93C5FD';
        drawFittedLine(
          ctx,
          'Sample Ethiopian Demo · 100% On-Device Privacy',
          sx + sw * 0.08,
          maskY + maskH * 0.72,
          sw * 0.84,
          600,
          sw * 0.023,
          MONO,
        );
      }

      const realSheen = ctx.createLinearGradient(sx, sy, sx + sw * 0.75, sy + sh * 0.35);
      realSheen.addColorStop(0, 'rgba(255, 255, 255, 0.07)');
      realSheen.addColorStop(0.5, 'rgba(255, 255, 255, 0.01)');
      realSheen.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = realSheen;
      ctx.fillRect(sx, sy, sw, sh * 0.4);
    }
  }

  // --- Samsung One UI 8 / 9 Status Bar (Clock · Punch-Hole · Wi-Fi · Signal · Pill Battery) ---
  const statusH = Math.round(u * 0.068);
  const navH = Math.round(u * 0.135);
  const gestureH = Math.round(u * 0.056);
  const navY = sy + sh - navH - gestureH;

  if (!useRealScreenCapture) {
  const statusMidY = sy + statusH * 0.52;
  const statusTextColor = palette.isLightShell ? '#111827' : '#FFFFFF';
  const statusInverseColor = palette.isLightShell ? '#FFFFFF' : '#0F172A';
  ctx.fillStyle = palette.cardBg;
  ctx.fillRect(sx, sy, sw, statusH);

  // Samsung Infinity-O Punch-Hole Selfie Camera
  const camOuterR = Math.max(4.5, Math.round(u * 0.017));
  const camCx = sx + sw / 2;
  const camCy = sy + statusH * 0.5;
  ctx.beginPath();
  ctx.arc(camCx, camCy, camOuterR, 0, Math.PI * 2);
  ctx.fillStyle = '#05070C';
  ctx.fill();
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.24)';
  ctx.lineWidth = Math.max(0.8, u * 0.0018);
  ctx.stroke();
  const lensR = camOuterR * 0.54;
  const lensGrad = ctx.createRadialGradient(
    camCx - lensR * 0.25,
    camCy - lensR * 0.25,
    lensR * 0.1,
    camCx,
    camCy,
    lensR,
  );
  lensGrad.addColorStop(0, '#3B82F6');
  lensGrad.addColorStop(0.45, '#1E3A8A');
  lensGrad.addColorStop(1, '#020617');
  ctx.beginPath();
  ctx.arc(camCx, camCy, lensR, 0, Math.PI * 2);
  ctx.fillStyle = lensGrad;
  ctx.fill();
  ctx.beginPath();
  ctx.arc(camCx - lensR * 0.32, camCy - lensR * 0.32, Math.max(1, lensR * 0.22), 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
  ctx.fill();

  // Left: Samsung One UI 8/9 Clean Sans Clock (9:41)
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = statusTextColor;
  drawFittedLine(ctx, '9:41', sx + u * 0.072, statusMidY, u * 0.16, 600, u * 0.032, SANS);

  // Right Cluster (One UI 8/9 order: Wi-Fi -> 4-Bar Cellular Signal -> Solid Pill Battery "100")
  const rightEdge = sx + sw - u * 0.062;

  // 1) Iconic Samsung One UI 8/9 Pill Charge Icon ("100" inside solid rounded capsule)
  const batW = Math.round(u * 0.082);
  const batH = Math.round(u * 0.035);
  const batX = rightEdge - batW;
  const batY = statusMidY - batH / 2;
  roundRectPath(ctx, batX, batY, batW, batH, batH / 2);
  ctx.fillStyle = statusTextColor;
  ctx.fill();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = statusInverseColor;
  drawFittedLine(ctx, '100', batX + batW / 2, statusMidY + 0.4, batW - 4, 800, u * 0.0225, SANS);

  // 2) Samsung One UI 8/9 4-Bar Rounded Ascending Network Signal
  const sigBarW = Math.max(2, u * 0.0065);
  const sigBarGap = Math.max(1.8, u * 0.005);
  const sigTotalW = sigBarW * 4 + sigBarGap * 3;
  const sigStartX = batX - u * 0.018 - sigTotalW;
  const sigMaxH = batH * 0.86;
  const sigBottomY = statusMidY + sigMaxH / 2;
  const sigHeights = [0.36, 0.56, 0.78, 1.0];
  for (let b = 0; b < 4; b += 1) {
    const bh = sigMaxH * sigHeights[b];
    const bx = sigStartX + b * (sigBarW + sigBarGap);
    roundRectPath(ctx, bx, sigBottomY - bh, sigBarW, bh, sigBarW / 2);
    ctx.fillStyle = statusTextColor;
    ctx.fill();
  }

  // 3) Samsung One UI 8/9 Crisp 3-Arc Wi-Fi Icon
  const wifiCx = sigStartX - u * 0.029;
  const wifiBaseY = sigBottomY - Math.max(1.2, u * 0.0025);
  ctx.save();
  ctx.strokeStyle = statusTextColor;
  ctx.lineWidth = Math.max(1.4, u * 0.0042);
  ctx.lineCap = 'round';
  const arcStart = -Math.PI * 0.76;
  const arcEnd = -Math.PI * 0.24;
  [u * 0.0115, u * 0.0195, u * 0.0275].forEach((r) => {
    ctx.beginPath();
    ctx.arc(wifiCx, wifiBaseY, r, arcStart, arcEnd);
    ctx.stroke();
  });
  ctx.beginPath();
  ctx.arc(wifiCx, wifiBaseY - u * 0.002, Math.max(1.4, u * 0.0038), 0, Math.PI * 2);
  ctx.fillStyle = statusTextColor;
  ctx.fill();
  ctx.restore();

  // --- Helper: Draw Samsung One UI 3-Button System Navigation Bar (|||  ○  <) ---
  const drawSamsungNavBar = (color: string) => {
    const cy = sy + sh - gestureH * 0.52;
    const strokeW = Math.max(1.4, u * 0.0042);
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = strokeW;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Left: Recents (|||)
    const recX = sx + sw * 0.24;
    const recH = u * 0.026;
    const recGap = u * 0.01;
    for (let i = -1; i <= 1; i += 1) {
      const lx = recX + i * recGap;
      ctx.beginPath();
      ctx.moveTo(lx, cy - recH / 2);
      ctx.lineTo(lx, cy + recH / 2);
      ctx.stroke();
    }

    // Center: Home (○)
    const homeR = u * 0.0135;
    ctx.beginPath();
    ctx.arc(sx + sw * 0.5, cy, homeR, 0, Math.PI * 2);
    ctx.stroke();

    // Right: Back (<)
    const backX = sx + sw * 0.76;
    const backW = u * 0.011;
    const backH = u * 0.024;
    ctx.beginPath();
    ctx.moveTo(backX + backW * 0.5, cy - backH / 2);
    ctx.lineTo(backX - backW * 0.5, cy);
    ctx.lineTo(backX + backW * 0.5, cy + backH / 2);
    ctx.stroke();
    ctx.restore();
  };

  const drawPhoneAppChrome = (opts: {
    activeTab: AppTabName;
    pageTitle: string;
    pageSub: string;
    subTabs?: string[];
    activeSubTabFloat?: number; // Supports smooth animated sliding between tabs!
    bellCount?: number;
  }): {
    bodyX: number;
    bodyY: number;
    bodyW: number;
    bodyH: number;
    subTabRects: Array<{ x: number; y: number; w: number; h: number }>;
    headerBottomY: number;
  } => {
    const appHeaderH = Math.round(u * 0.115);
    const headerY = sy + statusH;
    ctx.fillStyle = palette.cardBg;
    ctx.fillRect(sx, headerY, sw, appHeaderH);
    ctx.fillStyle = palette.cardBorder;
    ctx.fillRect(sx, headerY + appHeaderH - 1, sw, 1);

    const hPad = Math.round(u * 0.042);
    const logoS = Math.round(appHeaderH * 0.62);
    const logoY = headerY + (appHeaderH - logoS) / 2;
    if (logoImage) {
      roundRectPath(ctx, sx + hPad, logoY, logoS, logoS, Math.round(logoS * 0.26));
      ctx.save();
      ctx.clip();
      ctx.drawImage(logoImage, sx + hPad, logoY, logoS, logoS);
      ctx.restore();
    } else {
      roundRectPath(ctx, sx + hPad, logoY, logoS, logoS, Math.round(logoS * 0.26));
      ctx.fillStyle = palette.accent;
      ctx.fill();
    }

    const tx = sx + hPad + logoS + Math.round(u * 0.024);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = palette.textPrimary;
    drawFittedLine(ctx, APP_NAME, tx, headerY + appHeaderH * 0.36, sw * 0.52, 800, u * 0.036, SANS);
    ctx.fillStyle = palette.textSecondary;
    drawFittedLine(ctx, 'Hidar 15, 2019 EC · ኅዳር 15', tx, headerY + appHeaderH * 0.7, sw * 0.52, 500, u * 0.025, MONO);

    // Notification Bell circle button on right
    const bellS = Math.round(appHeaderH * 0.56);
    const bellX = sx + sw - hPad - bellS;
    const bellY = headerY + (appHeaderH - bellS) / 2;
    roundRectPath(ctx, bellX, bellY, bellS, bellS, bellS / 2);
    ctx.fillStyle = palette.elevatedBg;
    ctx.fill();
    // Bell silhouette
    const bcx = bellX + bellS / 2;
    const bcy = bellY + bellS / 2;
    ctx.strokeStyle = palette.textPrimary;
    ctx.lineWidth = Math.max(1.5, u * 0.0042);
    ctx.beginPath();
    ctx.arc(bcx, bcy - bellS * 0.04, bellS * 0.22, Math.PI, 0);
    ctx.lineTo(bcx + bellS * 0.26, bcy + bellS * 0.2);
    ctx.lineTo(bcx - bellS * 0.26, bcy + bellS * 0.2);
    ctx.closePath();
    ctx.stroke();

    if ((opts.bellCount ?? 2) > 0) {
      const bDotR = Math.max(5, u * 0.017);
      ctx.beginPath();
      ctx.arc(bellX + bellS - bDotR * 0.55, bellY + bDotR * 0.55, bDotR, 0, Math.PI * 2);
      ctx.fillStyle = palette.accent;
      ctx.fill();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#FFFFFF';
      drawFittedLine(ctx, String(opts.bellCount ?? 2), bellX + bellS - bDotR * 0.55, bellY + bDotR * 0.6, bDotR * 1.8, 800, u * 0.02, MONO);
    }

    // --- Inner Page Heading + Animated Segmented Tabs ---
    const bPad = Math.round(u * 0.04);
    let curY = headerY + appHeaderH + Math.round(u * 0.032);
    const bodyW = sw - bPad * 2;

    if (opts.pageTitle) {
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillStyle = palette.textPrimary;
      drawFittedLine(ctx, opts.pageTitle, sx + bPad, curY, bodyW, 800, u * 0.046, SANS);
      curY += Math.round(u * 0.056);

      ctx.fillStyle = palette.textSecondary;
      drawFittedLine(ctx, opts.pageSub, sx + bPad, curY, bodyW, 500, u * 0.027, SANS);
      curY += Math.round(u * 0.042);
    }

    const subTabRects: Array<{ x: number; y: number; w: number; h: number }> = [];
    if (opts.subTabs && opts.subTabs.length > 0) {
      const trackH = Math.round(u * 0.078);
      roundRectPath(ctx, sx + bPad, curY, bodyW, trackH, Math.round(u * 0.024));
      ctx.fillStyle = palette.tabTrackBg;
      ctx.fill();
      ctx.strokeStyle = palette.cardBorder;
      ctx.lineWidth = 1.2;
      ctx.stroke();

      const tPad = 3;
      const sW = (bodyW - tPad * 2) / opts.subTabs.length;
      const activeFloat = opts.activeSubTabFloat ?? 0;

      // Sliding active tab pill
      const pillX = sx + bPad + tPad + activeFloat * sW;
      roundRectPath(ctx, pillX, curY + tPad, sW, trackH - tPad * 2, Math.round(u * 0.018));
      ctx.fillStyle = palette.accent;
      ctx.fill();

      opts.subTabs.forEach((st, idx) => {
        const txTab = sx + bPad + tPad + idx * sW;
        subTabRects.push({ x: txTab, y: curY + tPad, w: sW, h: trackH - tPad * 2 });
        const dist = Math.abs(activeFloat - idx);
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = dist < 0.5 ? '#FFFFFF' : palette.textSecondary;
        drawFittedLine(ctx, st, txTab + sW / 2, curY + trackH / 2, sW - 6, 700, u * 0.027, SANS);
      });
      curY += trackH + Math.round(u * 0.032);
    }

    return {
      bodyX: sx + bPad,
      bodyY: curY,
      bodyW,
      bodyH: Math.max(80, navY - curY - Math.round(u * 0.026)),
      subTabRects,
      headerBottomY: headerY + appHeaderH,
    };
  };

  // Bottom nav bar drawn LAST inside screen so content scrolls cleanly behind it
  const drawBottomNavAndGesture = (activeTab: AppTabName) => {
    ctx.fillStyle = palette.cardBg;
    ctx.fillRect(sx, navY, sw, navH + gestureH);
    ctx.fillStyle = palette.cardBorder;
    ctx.fillRect(sx, navY, sw, 1);

    const tabW = sw / APP_TABS.length;
    APP_TABS.forEach((tab, idx) => {
      const tx = sx + idx * tabW;
      const cx = tx + tabW / 2;
      const isAct = tab === activeTab;
      if (isAct) {
        const indW = tabW * 0.68;
        const indH = navH * 0.44;
        roundRectPath(ctx, cx - indW / 2, navY + navH * 0.1, indW, indH, indH / 2);
        ctx.fillStyle = palette.isLightShell ? '#FFF0E6' : 'rgba(255,106,0,0.18)';
        ctx.fill();
      }
      const iconColor = isAct ? palette.accent : palette.textSecondary;
      drawNavIcon(ctx, tab, cx, navY + navH * 0.32, u * 0.044, iconColor);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = iconColor;
      drawFittedLine(ctx, tab, cx, navY + navH * 0.77, tabW - 4, isAct ? 700 : 600, u * 0.024, SANS);
    });

    // Samsung One UI 3-button system navigation bar
    drawSamsungNavBar(
      palette.isLightShell ? 'rgba(17, 24, 39, 0.42)' : 'rgba(255, 255, 255, 0.55)',
    );
  };

  // Helper to draw a realistic sliding in-app bottom sheet overlay
  const drawBottomSheet = (
    progress: number,
    sheetH: number,
    renderSheetBody: (rect: { x: number; y: number; w: number; h: number }) => void,
  ) => {
    if (progress <= 0.01) return;
    const p = easeOutCubic(progress);
    // Dimmed backdrop over screen
    ctx.fillStyle = `rgba(6, 12, 26, ${0.46 * p})`;
    ctx.fillRect(sx, sy + statusH, sw, sh - statusH);

    const actualY = sy + sh - sheetH * p;
    ctx.save();
    roundRectPath(ctx, sx, actualY, sw, sheetH + 24, Math.round(u * 0.062));
    ctx.fillStyle = palette.cardBg;
    ctx.fill();
    ctx.strokeStyle = palette.cardBorder;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.clip();

    // Drag handle
    const hW = sw * 0.16;
    const hH = Math.max(3.5, u * 0.011);
    roundRectPath(ctx, sx + (sw - hW) / 2, actualY + u * 0.026, hW, hH, hH / 2);
    ctx.fillStyle = palette.cardBorder;
    ctx.fill();

    const sp = Math.round(u * 0.046);
    renderSheetBody({
      x: sx + sp,
      y: actualY + u * 0.056,
      w: sw - sp * 2,
      h: sheetH - u * 0.08 - gestureH,
    });
    ctx.restore();
  };

  // =========================================================================
  // STORYTELLING SCENARIO SCENES (5 Stories · 20 Bespoke Animated Acts)
  // =========================================================================
  if (isPromoStorySceneId(scene.id)) {
    renderStorySceneContent(scene.id, {
      ctx,
      sx,
      sy,
      sw,
      sh,
      u,
      p: localT,
      tSec,
      statusH,
      gestureH,
      palette,
      ctaText,
      socialHandle,
      showEndCardQr,
      qrMatrix,
      qrLabel,
      drawQrCode: drawQrCodeCanvas,
      clamp01,
      easeOutCubic,
      easeInOutCubic,
      easeOutBack,
      lerp,
      roundRectPath,
      drawFittedLine: (c, text, x, y, maxWidth, weight, sizePx, fontFamily = SANS) => {
        drawFittedLine(c, text, x, y, maxWidth, weight, sizePx, fontFamily);
      },
      drawWrappedBlock,
      drawCallDirectionIcon: (c, type, cx, cy, size, color) => {
        drawCallDirectionIcon(
          c,
          type === 'incoming' ? 'in' : type === 'outgoing' ? 'out' : 'missed',
          cx,
          cy,
          size,
          color,
        );
      },
      drawTouchPointer,
      computeTouchMotion: (pVal, startX, startY, targetX, targetY, moveStart, tapAt, fadeOutEnd) => {
        const motion = computeTouchMotion(
          pVal,
          startX,
          startY,
          targetX,
          targetY,
          moveStart,
          tapAt,
          fadeOutEnd ?? Math.min(1, tapAt + 0.16),
        );
        return {
          x: motion.x,
          y: motion.y,
          alpha: motion.visibleAlpha,
          press: motion.pressProgress,
        };
      },
      drawPhoneAppChrome,
      drawBottomNavAndGesture,
      drawBottomSheet,
    });
  }

  // =========================================================================
  // SCENE 01: BRAND HOOK — LIVE CALLS FEED + NEW CALL SLIDE-IN
  // =========================================================================
  if (scene.id === 'hook') {
    const { bodyX, bodyY, bodyW, bodyH } = drawPhoneAppChrome({
      activeTab: 'Calls',
      pageTitle: 'Recent Calls',
      pageSub: 'Today · Dual-SIM Live Call Log',
      subTabs: ['All (14)', 'SIM 1', 'SIM 2', 'Missed'],
      activeSubTabFloat: 0,
      bellCount: 2,
    });

    // Top live summary strip
    const sumH = Math.round(u * 0.145);
    roundRectPath(ctx, bodyX, bodyY, bodyW, sumH, Math.round(u * 0.036));
    ctx.fillStyle = palette.navy;
    ctx.fill();

    const kpis = [
      { label: 'CALLS', val: `${Math.round(14 * easeOutCubic(clamp01(localT / 0.4)))}`, c: '#FFFFFF' },
      { label: 'TALK TIME', val: '1h 12m', c: '#4FA3F7' },
      { label: 'EST. SPEND', val: `${(24.8 * easeOutCubic(clamp01(localT / 0.5))).toFixed(2)} ETB`, c: '#FF6A00' },
    ];
    const kw = bodyW / 3;
    kpis.forEach((k, idx) => {
      const kx = bodyX + idx * kw + kw / 2;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillStyle = 'rgba(226, 232, 240, 0.72)';
      drawFittedLine(ctx, k.label, kx, bodyY + sumH * 0.2, kw - 10, 700, u * 0.022, SANS);
      ctx.fillStyle = k.c;
      drawFittedLine(ctx, k.val, kx, bodyY + sumH * 0.5, kw - 10, 800, u * 0.034, MONO);
    });

    // Live Call Rows (with a brand-new incoming call sliding in at localT > 0.34!)
    const listY = bodyY + sumH + Math.round(u * 0.03);
    const listH = bodyH - sumH - Math.round(u * 0.03);
    const rowGap = Math.round(u * 0.024);
    const rowH = Math.min(Math.round(u * 0.165), (listH - rowGap * 3) / 4);

    const newCallPop = easeOutBack(clamp01((localT - 0.32) / 0.26));
    const callRows: Array<{
      name: string;
      sim: string;
      time: string;
      dur: string;
      cost: string;
      kind: 'in' | 'out' | 'missed';
      isNew?: boolean;
    }> = [
      { name: 'Hanna Girma', sim: 'SIM 1 · ETC', time: 'Just now', dur: '3m 12s', cost: '1.60 ETB', kind: 'out', isNew: true },
      { name: 'Dawit Bekele', sim: 'SIM 1 · ETC', time: '9:18 AM', dur: '8m 40s', cost: '4.35 ETB', kind: 'out' },
      { name: 'Selamawit Tadesse', sim: 'SIM 2 · SFC', time: '8:52 AM', dur: '5m 05s', cost: 'Incoming', kind: 'in' },
      { name: 'Abebe Kebede', sim: 'SIM 1 · ETC', time: '8:15 AM', dur: 'Missed', cost: 'Callback', kind: 'missed' },
    ];

    ctx.save();
    ctx.beginPath();
    ctx.rect(sx, listY - 4, sw, listH + 10);
    ctx.clip();

    callRows.forEach((row, idx) => {
      const shift = idx === 0 ? 0 : (rowH + rowGap) * clamp01(newCallPop);
      const baseIdx = idx === 0 ? 0 : idx - 1;
      const ry = idx === 0
        ? listY - (1 - clamp01(newCallPop)) * rowH * 0.7
        : listY + baseIdx * (rowH + rowGap) + shift;
      const alpha = idx === 0 ? clamp01((localT - 0.32) / 0.16) : easeOutCubic(clamp01((localT - idx * 0.06) / 0.25));
      if (alpha <= 0.01) return;

      ctx.save();
      ctx.globalAlpha *= alpha;
      roundRectPath(ctx, bodyX, ry, bodyW, rowH, Math.round(u * 0.032));
      ctx.fillStyle = palette.cardBg;
      ctx.fill();
      ctx.strokeStyle = row.isNew ? palette.accent : palette.cardBorder;
      ctx.lineWidth = row.isNew ? 1.8 : 1.2;
      ctx.stroke();

      const iconS = Math.round(rowH * 0.56);
      const iconX = bodyX + u * 0.03;
      const iconY = ry + (rowH - iconS) / 2;
      const kindColor = row.kind === 'in' ? palette.emerald : row.kind === 'out' ? palette.accent : palette.danger;

      roundRectPath(ctx, iconX, iconY, iconS, iconS, iconS / 2);
      ctx.fillStyle = row.kind === 'in'
        ? 'rgba(16,185,129,0.14)'
        : row.kind === 'out'
          ? 'rgba(255,106,0,0.14)'
          : 'rgba(239,68,68,0.14)';
      ctx.fill();
      drawCallDirectionIcon(ctx, row.kind, iconX + iconS / 2, iconY + iconS / 2, iconS * 0.6, kindColor);

      const tx = iconX + iconS + u * 0.028;
      const rightX = bodyX + bodyW - u * 0.03;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillStyle = palette.textPrimary;
      drawFittedLine(ctx, row.name, tx, ry + rowH * 0.2, bodyW * 0.52, 700, u * 0.035, SANS);
      ctx.fillStyle = palette.textSecondary;
      drawFittedLine(ctx, `${row.sim} · ${row.time}`, tx, ry + rowH * 0.56, bodyW * 0.54, 500, u * 0.024, MONO);

      ctx.textAlign = 'right';
      ctx.fillStyle = kindColor;
      drawFittedLine(ctx, row.cost, rightX, ry + rowH * 0.2, bodyW * 0.3, 800, u * 0.031, MONO);
      ctx.fillStyle = palette.textSecondary;
      drawFittedLine(ctx, row.dur, rightX, ry + rowH * 0.56, bodyW * 0.28, 600, u * 0.024, MONO);
      ctx.restore();
    });
    ctx.restore();

    drawBottomNavAndGesture('Calls');
  }

  // =========================================================================
  // SCENE 02: DUAL-SIM TARIFFS & VOICE BUNDLES — LIVE TAB SWITCH (SIM -> BUNDLES)
  // =========================================================================
  if (scene.id === 'tariffs') {
    const tabSwitchT = easeInOutCubic(clamp01((localT - 0.44) / 0.16));
    const { bodyX, bodyY, bodyW, bodyH, subTabRects } = drawPhoneAppChrome({
      activeTab: 'Usage',
      pageTitle: 'Usage & Bundles',
      pageSub: 'Dual-SIM ETB spend & live voice packages',
      subTabs: ['SIM Usage', 'Bundles', 'Carrier'],
      activeSubTabFloat: tabSwitchT,
    });

    const gap = Math.round(u * 0.028);
    const cardH = Math.round((bodyH - gap) / 2);

    const drawUsageCard = (
      y: number,
      simLabel: string,
      carrier: string,
      rateLine: string,
      etbVal: number,
      bundleTitle: string,
      minsLeft: number,
      totalMins: number,
      accent: string,
    ) => {
      ctx.save();
      roundRectPath(ctx, bodyX, y, bodyW, cardH, Math.round(u * 0.038));
      ctx.fillStyle = palette.cardBg;
      ctx.fill();
      ctx.strokeStyle = tabSwitchT > 0.5 ? accent : palette.cardBorder;
      ctx.lineWidth = tabSwitchT > 0.5 ? 1.8 : 1.3;
      ctx.stroke();
      ctx.clip();

      const ip = Math.round(u * 0.042);
      const iw = bodyW - ip * 2;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillStyle = accent;
      drawFittedLine(ctx, `${simLabel} · ${carrier}`, bodyX + ip, y + ip, iw, 700, u * 0.031, SANS);

      ctx.fillStyle = palette.textSecondary;
      drawFittedLine(
        ctx,
        tabSwitchT < 0.5 ? rateLine : bundleTitle,
        bodyX + ip,
        y + ip + u * 0.042,
        iw,
        500,
        u * 0.025,
        SANS,
      );

      // Cross-fade metric between ETB Spend (SIM Usage tab) and Remaining Minutes (Bundles tab)
      const countAnim = easeOutCubic(clamp01((localT - 0.08) / 0.35));
      const primaryMetric = tabSwitchT < 0.5
        ? `${(etbVal * countAnim).toFixed(2)} ETB`
        : `${Math.round(minsLeft * easeOutCubic(clamp01((localT - 0.46) / 0.25)))} min left`;

      ctx.fillStyle = palette.textPrimary;
      drawFittedLine(ctx, primaryMetric, bodyX + ip, y + cardH * 0.38, iw, 800, u * 0.072, MONO);

      const pbH = Math.max(8, Math.round(u * 0.022));
      const pbY = y + cardH - ip - pbH - u * 0.044;
      roundRectPath(ctx, bodyX + ip, pbY, iw, pbH, pbH / 2);
      ctx.fillStyle = palette.elevatedBg;
      ctx.fill();

      const targetRatio = minsLeft / totalMins;
      const barProg = targetRatio * easeOutCubic(clamp01((localT - 0.14) / 0.45));
      roundRectPath(ctx, bodyX + ip, pbY, Math.max(pbH, iw * barProg), pbH, pbH / 2);
      ctx.fillStyle = accent;
      ctx.fill();

      ctx.fillStyle = palette.textSecondary;
      const footText = tabSwitchT < 0.5
        ? `Active Bundle: ${minsLeft} / ${totalMins} min left`
        : `${Math.round(targetRatio * 100)}% remaining · Renews in 12 days`;
      drawFittedLine(ctx, footText, bodyX + ip, pbY + pbH + u * 0.016, iw, 600, u * 0.025, MONO);
      ctx.restore();
    };

    drawUsageCard(
      bodyY,
      'SIM 1',
      'Ethio Telecom (ETC)',
      '0.50 ETB/min · Per-second billing',
      164.5,
      'Monthly Voice 200m · Active',
      142,
      200,
      palette.accent,
    );
    drawUsageCard(
      bodyY + cardH + gap,
      'SIM 2',
      'Safaricom (SFC)',
      '0.55 ETB/min · Monthly package',
      84.0,
      'Safaricom Voice 150m · Active',
      84,
      150,
      palette.blue,
    );

    drawBottomNavAndGesture('Usage');

    // Touch glides to "Bundles" tab and taps!
    const targetTab = subTabRects[1] ?? { x: bodyX + bodyW * 0.34, y: bodyY - u * 0.07, w: bodyW * 0.3, h: u * 0.06 };
    const touch = computeTouchMotion(
      localT,
      bodyX + bodyW * 0.72,
      bodyY + cardH * 0.6,
      targetTab.x + targetTab.w / 2,
      targetTab.y + targetTab.h / 2,
      0.24,
      0.42,
      0.66,
    );
    drawTouchPointer(ctx, touch.x, touch.y, u, {
      visibleAlpha: touch.visibleAlpha,
      pressProgress: touch.pressProgress,
      rippleColor: palette.accent,
    });
  }

  // =========================================================================
  // SCENE 03: TOP CALLERS — TAP DAWIT OPENS CONTACT DETAIL SHEET
  // =========================================================================
  if (scene.id === 'topCallers') {
    const { bodyX, bodyY, bodyW, bodyH } = drawPhoneAppChrome({
      activeTab: 'Analytics',
      pageTitle: 'Top Callers',
      pageSub: 'Ranked by talk time · Hidar 2019 EC',
      subTabs: ['Overview', 'Trends', 'Top Callers'],
      activeSubTabFloat: 2,
    });

    const callers = [
      { initial: 'D', name: 'Dawit Bekele', tag: 'Work · VIP', meta: '18 calls · SIM 1 · 21.50 ETB', mins: '42m 10s', ratio: 0.94, color: palette.accent },
      { initial: 'S', name: 'Selamawit Tadesse', tag: 'Family', meta: '12 calls · SIM 2 · 15.80 ETB', mins: '31m 40s', ratio: 0.72, color: palette.blue },
      { initial: 'A', name: 'Abebe Kebede', tag: 'Client', meta: '9 calls · SIM 1 · 9.60 ETB', mins: '19m 15s', ratio: 0.48, color: palette.emerald },
      { initial: 'H', name: 'Hanna Girma', tag: 'Friend', meta: '7 calls · SIM 2 · 7.10 ETB', mins: '14m 20s', ratio: 0.36, color: palette.accent },
    ];
    const rowGap = Math.round(u * 0.022);
    const rowH = Math.min(Math.round(u * 0.19), (bodyH - rowGap * 3) / 4);
    const sheetOpen = clamp01((localT - 0.46) / 0.2);

    callers.forEach((c, idx) => {
      const ry = bodyY + idx * (rowH + rowGap);
      const rev = easeOutCubic(clamp01((localT - idx * 0.06) / 0.28));
      const isPressed = idx === 0 && localT >= 0.40 && localT <= 0.50;
      ctx.save();
      ctx.globalAlpha *= rev;
      if (isPressed) {
        ctx.translate(bodyX + bodyW / 2, ry + rowH / 2);
        ctx.scale(0.97, 0.97);
        ctx.translate(-(bodyX + bodyW / 2), -(ry + rowH / 2));
      }
      roundRectPath(ctx, bodyX, ry, bodyW, rowH, Math.round(u * 0.032));
      ctx.fillStyle = palette.cardBg;
      ctx.fill();
      ctx.strokeStyle = idx === 0 && localT >= 0.4 ? palette.accent : palette.cardBorder;
      ctx.lineWidth = idx === 0 && localT >= 0.4 ? 1.8 : 1.2;
      ctx.stroke();

      const rp = Math.round(u * 0.03);
      const avS = Math.round(rowH * 0.56);
      const avX = bodyX + rp;
      const avY = ry + (rowH - avS) / 2;
      roundRectPath(ctx, avX, avY, avS, avS, avS / 2);
      ctx.fillStyle = c.color;
      ctx.fill();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#FFFFFF';
      drawFittedLine(ctx, c.initial, avX + avS / 2, avY + avS / 2, avS, 800, avS * 0.48, SANS);

      const tx = avX + avS + u * 0.028;
      const tw = bodyW - rp * 2 - avS - u * 0.028;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillStyle = palette.textPrimary;
      drawFittedLine(ctx, c.name, tx, ry + rp * 0.7, tw * 0.68, 700, u * 0.035, SANS);
      ctx.textAlign = 'right';
      ctx.fillStyle = c.color;
      drawFittedLine(ctx, c.mins, bodyX + bodyW - rp, ry + rp * 0.7, tw * 0.3, 800, u * 0.033, MONO);
      ctx.textAlign = 'left';
      ctx.fillStyle = palette.textSecondary;
      drawFittedLine(ctx, `${c.tag} · ${c.meta}`, tx, ry + rp * 0.7 + u * 0.044, tw, 500, u * 0.024, MONO);

      const bh = Math.max(5, u * 0.012);
      const by = ry + rowH - rp * 0.75 - bh;
      roundRectPath(ctx, tx, by, tw, bh, bh / 2);
      ctx.fillStyle = palette.elevatedBg;
      ctx.fill();
      roundRectPath(ctx, tx, by, Math.max(bh, tw * c.ratio * rev), bh, bh / 2);
      ctx.fillStyle = c.color;
      ctx.fill();
      ctx.restore();
    });

    drawBottomNavAndGesture('Analytics');

    // Slide-up Contact Detail Bottom Sheet after tapping Dawit Bekele
    drawBottomSheet(sheetOpen, Math.round(sh * 0.47), (rect) => {
      const avS = Math.round(u * 0.125);
      roundRectPath(ctx, rect.x, rect.y, avS, avS, avS / 2);
      ctx.fillStyle = palette.accent;
      ctx.fill();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#FFFFFF';
      drawFittedLine(ctx, 'DB', rect.x + avS / 2, rect.y + avS / 2, avS, 800, avS * 0.42, SANS);

      const tx = rect.x + avS + u * 0.032;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillStyle = palette.textPrimary;
      drawFittedLine(ctx, 'Dawit Bekele', tx, rect.y + u * 0.008, rect.w - avS - u * 0.04, 800, u * 0.044, SANS);
      ctx.fillStyle = palette.textSecondary;
      drawFittedLine(ctx, '+251 911 000 101 · 14d Streak · 1h Milestone', tx, rect.y + u * 0.062, rect.w - avS - u * 0.04, 600, u * 0.023, MONO);

      // 3 KPI stats inside sheet
      const statsY = rect.y + avS + u * 0.04;
      const statsH = Math.round(u * 0.135);
      const sGap = Math.round(u * 0.02);
      const sW = (rect.w - sGap * 2) / 3;
      [
        { l: 'CALLS', v: '18', c: palette.textPrimary },
        { l: 'TALK TIME', v: '42m 10s', c: palette.blue },
        { l: 'SPEND', v: '21.50 ETB', c: palette.accent },
      ].forEach((st, i) => {
        const bx = rect.x + i * (sW + sGap);
        roundRectPath(ctx, bx, statsY, sW, statsH, Math.round(u * 0.026));
        ctx.fillStyle = palette.elevatedBg;
        ctx.fill();
        ctx.textAlign = 'center';
        ctx.fillStyle = palette.textSecondary;
        drawFittedLine(ctx, st.l, bx + sW / 2, statsY + statsH * 0.2, sW - 8, 700, u * 0.021, SANS);
        ctx.fillStyle = st.c;
        drawFittedLine(ctx, st.v, bx + sW / 2, statsY + statsH * 0.54, sW - 8, 800, u * 0.031, MONO);
      });

      // Action buttons
      const btnY = rect.y + rect.h - Math.round(u * 0.105);
      const btnH = Math.round(u * 0.098);
      const bW = (rect.w - sGap) / 2;
      roundRectPath(ctx, rect.x, btnY, bW, btnH, Math.round(u * 0.028));
      ctx.fillStyle = palette.accent;
      ctx.fill();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#FFFFFF';
      drawFittedLine(ctx, 'Call Now', rect.x + bW / 2, btnY + btnH / 2, bW - 12, 700, u * 0.033, SANS);

      roundRectPath(ctx, rect.x + bW + sGap, btnY, bW, btnH, Math.round(u * 0.028));
      ctx.fillStyle = palette.elevatedBg;
      ctx.fill();
      ctx.fillStyle = palette.textPrimary;
      drawFittedLine(ctx, 'Send Wish', rect.x + bW + sGap + bW / 2, btnY + btnH / 2, bW - 12, 700, u * 0.033, SANS);
    });

    const touch = computeTouchMotion(
      localT,
      bodyX + bodyW * 0.72,
      bodyY + rowH * 2.4,
      bodyX + bodyW * 0.48,
      bodyY + rowH * 0.5,
      0.24,
      0.42,
      0.56,
    );
    drawTouchPointer(ctx, touch.x, touch.y, u, {
      visibleAlpha: touch.visibleAlpha,
      pressProgress: touch.pressProgress,
      rippleColor: palette.accent,
    });
  }

  // =========================================================================
  // SCENE 04: TALK-TIME TRENDS — INTERACTIVE BAR TAP + FLOATING TOOLTIP
  // =========================================================================
  if (scene.id === 'trends') {
    const { bodyX, bodyY, bodyW, bodyH } = drawPhoneAppChrome({
      activeTab: 'Analytics',
      pageTitle: 'Talk-Time Trends',
      pageSub: 'Last 7 Days · Peak Hours & Spend',
      subTabs: ['Overview', 'Trends', 'Top Callers'],
      activeSubTabFloat: 1,
    });

    const gap = Math.round(u * 0.024);
    const kpiH = Math.round(u * 0.145);
    const kW = (bodyW - gap) / 2;
    const countP = easeOutCubic(clamp01(localT / 0.42));

    const kpis = [
      { label: 'TOTAL CALLS', val: `${Math.round(64 * countP)}`, c: palette.textPrimary },
      { label: 'TALK TIME', val: '3h 48m', c: palette.blue },
      { label: 'MISSED', val: `${Math.round(5 * countP)}`, c: palette.danger },
      { label: 'EST. SPEND', val: `${Math.round(164 * countP)} ETB`, c: palette.accent },
    ];
    // Compact 2x2 KPI grid for phone readability
    const kCellH = Math.round(kpiH * 0.74);
    kpis.forEach((k, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const kx = bodyX + col * (kW + gap);
      const ky = bodyY + row * (kCellH + Math.round(gap * 0.65));
      roundRectPath(ctx, kx, ky, kW, kCellH, Math.round(u * 0.028));
      ctx.fillStyle = palette.cardBg;
      ctx.fill();
      ctx.strokeStyle = palette.cardBorder;
      ctx.lineWidth = 1.2;
      ctx.stroke();

      const kp = Math.round(u * 0.026);
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillStyle = palette.textSecondary;
      drawFittedLine(ctx, k.label, kx + kp, ky + kp * 0.75, kW - kp * 2, 700, u * 0.021, SANS);
      ctx.fillStyle = k.c;
      drawFittedLine(ctx, k.val, kx + kp, ky + kCellH - kp * 0.7 - u * 0.042, kW - kp * 2, 800, u * 0.04, MONO);
    });

    const chartY = bodyY + kCellH * 2 + Math.round(gap * 1.45);
    const chartH = bodyH - (chartY - bodyY);
    ctx.save();
    roundRectPath(ctx, bodyX, chartY, bodyW, chartH, Math.round(u * 0.036));
    ctx.fillStyle = palette.cardBg;
    ctx.fill();
    ctx.strokeStyle = palette.cardBorder;
    ctx.lineWidth = 1.3;
    ctx.stroke();

    const ip = Math.round(u * 0.036);
    const iw = bodyW - ip * 2;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillStyle = palette.textPrimary;
    drawFittedLine(ctx, 'Daily Call Minutes', bodyX + ip, chartY + ip, iw * 0.64, 700, u * 0.034, SANS);
    ctx.textAlign = 'right';
    ctx.fillStyle = palette.emerald;
    drawFittedLine(ctx, '+24% wk', bodyX + ip + iw, chartY + ip + 2, iw * 0.34, 700, u * 0.028, MONO);

    const trendDays = [
      { day: 'M', inVal: 0.42, outVal: 0.56 },
      { day: 'T', inVal: 0.62, outVal: 0.46 },
      { day: 'W', inVal: 0.5, outVal: 0.74 },
      { day: 'T', inVal: 0.78, outVal: 0.6 },
      { day: 'F', inVal: 0.74, outVal: 0.94 },
      { day: 'S', inVal: 0.46, outVal: 0.52 },
      { day: 'S', inVal: 0.58, outVal: 0.68 },
    ];
    const cTop = chartY + ip + u * 0.14;
    const cBot = chartY + chartH - ip - u * 0.095;
    const cH = Math.max(48, cBot - cTop);
    const colW = iw / trendDays.length;
    const bW = Math.max(6, Math.round(colW * 0.28));
    const friSelected = easeOutCubic(clamp01((localT - 0.50) / 0.16));

    let friCenterX = bodyX + ip + 4 * colW + colW / 2;
    let friBarTopY = cBot - cH * 0.94;

    trendDays.forEach((d, idx) => {
      const anim = easeOutCubic(clamp01((localT - idx * 0.045) / 0.36));
      const cx = bodyX + ip + idx * colW + colW / 2;
      const isPeak = idx === 4;
      const dimOthers = friSelected > 0.1 && !isPeak ? 1 - friSelected * 0.42 : 1;

      ctx.save();
      ctx.globalAlpha *= dimOthers;
      const hIn = Math.max(6, cH * d.inVal * anim);
      roundRectPath(ctx, cx - bW - 1.5, cBot - hIn, bW, hIn, 4);
      ctx.fillStyle = palette.blue;
      ctx.fill();

      const hOut = Math.max(6, cH * d.outVal * anim);
      roundRectPath(ctx, cx + 1.5, cBot - hOut, bW, hOut, 4);
      ctx.fillStyle = palette.accent;
      ctx.fill();

      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillStyle = isPeak && friSelected > 0.3 ? palette.accent : palette.textSecondary;
      drawFittedLine(ctx, d.day, cx, cBot + u * 0.016, colW, isPeak ? 800 : 600, u * 0.026, MONO);
      ctx.restore();
    });

    // Floating interactive tooltip above Friday bar when tapped!
    if (friSelected > 0.02) {
      const tipW = iw * 0.72;
      const tipH = u * 0.095;
      const tipX = Math.min(bodyX + ip + iw - tipW, Math.max(bodyX + ip, friCenterX - tipW * 0.65));
      const tipY = chartY + ip + u * 0.056 - (1 - friSelected) * u * 0.02;
      ctx.save();
      ctx.globalAlpha *= friSelected;
      roundRectPath(ctx, tipX, tipY, tipW, tipH, Math.round(u * 0.024));
      ctx.fillStyle = palette.navy;
      ctx.fill();
      ctx.strokeStyle = palette.accent;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillStyle = palette.accent;
      drawFittedLine(ctx, 'FRIDAY PEAK · 5–7 PM', tipX + u * 0.026, tipY + u * 0.016, tipW - u * 0.05, 700, u * 0.022, SANS);
      ctx.fillStyle = '#FFFFFF';
      drawFittedLine(ctx, '54 min · 24.80 ETB', tipX + u * 0.026, tipY + u * 0.048, tipW - u * 0.05, 800, u * 0.03, MONO);
      ctx.restore();
    }

    // Legend
    ctx.textAlign = 'left';
    ctx.textBaseline = 'bottom';
    ctx.font = `600 ${Math.round(u * 0.025)}px ${SANS}`;
    ctx.fillStyle = palette.blue;
    ctx.fillText('● Incoming', bodyX + ip, chartY + chartH - ip * 0.4);
    ctx.fillStyle = palette.accent;
    ctx.fillText('● Outgoing', bodyX + ip + iw * 0.42, chartY + chartH - ip * 0.4);
    ctx.restore();

    drawBottomNavAndGesture('Analytics');

    const touch = computeTouchMotion(
      localT,
      bodyX + ip + colW * 1.5,
      cBot - cH * 0.35,
      friCenterX,
      friBarTopY + cH * 0.25,
      0.28,
      0.48,
      0.72,
    );
    drawTouchPointer(ctx, touch.x, touch.y, u, {
      visibleAlpha: touch.visibleAlpha,
      pressProgress: touch.pressProgress,
      rippleColor: palette.accent,
    });
  }

  // =========================================================================
  // SCENE 05: RIDE, DELIVERY & CARRIER USSD — TAP *804# LAUNCHES LIVE DIALER
  // =========================================================================
  if (scene.id === 'ussd') {
    const { bodyX, bodyY, bodyW, bodyH } = drawPhoneAppChrome({
      activeTab: 'Usage',
      pageTitle: 'Ride, Delivery & USSD',
      pageSub: '1-tap Ride 8294, Yango 8610, Delivery & Carrier',
      subTabs: ['Ride & USSD', 'Safaricom'],
      activeSubTabFloat: 0,
    });

    const quickCodes: Array<{ carrierLabel: string; code: string; label: string; color: string }> = [
      { carrierLabel: 'ETC · SIM 1', code: ETHIOPIAN_USSD_CODES[0]?.code ?? '*804#', label: 'Check Balance', color: palette.accent },
      { carrierLabel: 'RIDE · 1-TAP', code: '8294', label: 'Ride Addis Dispatch', color: palette.emerald },
      { carrierLabel: 'YANGO · CAB', code: '8610', label: 'Yango Ethiopia', color: palette.blue },
      { carrierLabel: 'DELIVERY', code: 'BeU / Zmall', label: 'Addis Food & Courier', color: palette.accent },
      { carrierLabel: 'ETC · BUNDLES', code: ETHIOPIAN_USSD_CODES[1]?.code ?? '*999#', label: 'Voice Packages', color: palette.accent },
      { carrierLabel: 'SFC · SIM 2', code: ETHIOPIAN_USSD_CODES[4]?.code ?? '*704#', label: 'Safaricom Balance', color: palette.blue },
    ];
    const gap = Math.round(u * 0.022);
    const cellW = (bodyW - gap) / 2;
    const cellH = (bodyH - gap * 2) / 3;
    const dialOpen = clamp01((localT - 0.42) / 0.16);
    const resolvedBalance = clamp01((localT - 0.62) / 0.14);

    quickCodes.forEach((code, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const cx = bodyX + col * (cellW + gap);
      const cy = bodyY + row * (cellH + gap);
      const rev = easeOutCubic(clamp01((localT - idx * 0.05) / 0.26));
      const cColor = code.color;
      const isTapped = idx === 0 && localT >= 0.36 && localT <= 0.46;

      ctx.save();
      ctx.globalAlpha *= rev;
      if (isTapped) {
        ctx.translate(cx + cellW / 2, cy + cellH / 2);
        ctx.scale(0.95, 0.95);
        ctx.translate(-(cx + cellW / 2), -(cy + cellH / 2));
      }
      roundRectPath(ctx, cx, cy, cellW, cellH, Math.round(u * 0.032));
      ctx.fillStyle = palette.cardBg;
      ctx.fill();
      ctx.strokeStyle = idx === 0 && localT >= 0.36 ? palette.accent : palette.cardBorder;
      ctx.lineWidth = idx === 0 && localT >= 0.36 ? 2 : 1.2;
      ctx.stroke();

      const cp = Math.round(u * 0.026);
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillStyle = cColor;
      drawFittedLine(ctx, code.carrierLabel, cx + cp, cy + cp, cellW - cp * 2, 700, u * 0.021, SANS);
      ctx.fillStyle = palette.textPrimary;
      drawFittedLine(ctx, code.code, cx + cp, cy + cp + u * 0.032, cellW - cp * 2, 800, u * 0.04, MONO);
      ctx.fillStyle = palette.textSecondary;
      drawFittedLine(ctx, code.label, cx + cp, cy + cellH - cp - u * 0.034, cellW - cp * 2, 600, u * 0.025, SANS);
      ctx.restore();
    });

    drawBottomNavAndGesture('Usage');

    // Realistic Android USSD Dialog Overlay after tapping *804#
    if (dialOpen > 0.01) {
      const p = easeOutCubic(dialOpen);
      ctx.fillStyle = `rgba(6, 12, 26, ${0.52 * p})`;
      ctx.fillRect(sx, sy + statusH, sw, sh - statusH);

      const dW = sw * 0.84;
      const dH = u * 0.48;
      const dX = sx + (sw - dW) / 2;
      const dY = sy + (sh - dH) / 2 + (1 - p) * u * 0.06;

      ctx.save();
      ctx.globalAlpha *= p;
      roundRectPath(ctx, dX, dY, dW, dH, Math.round(u * 0.048));
      ctx.fillStyle = palette.cardBg;
      ctx.fill();
      ctx.strokeStyle = palette.accent;
      ctx.lineWidth = 2;
      ctx.stroke();

      const dp = Math.round(u * 0.048);
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillStyle = palette.accent;
      drawFittedLine(ctx, 'SIM 1 · ETHIO TELECOM USSD', dX + dp, dY + dp, dW - dp * 2, 700, u * 0.024, SANS);

      if (resolvedBalance < 0.35) {
        ctx.fillStyle = palette.textPrimary;
        drawFittedLine(ctx, 'Running USSD code *804#…', dX + dp, dY + dp + u * 0.065, dW - dp * 2, 700, u * 0.038, MONO);
        // Spinning ring
        const spinX = dX + dW / 2;
        const spinY = dY + dH * 0.66;
        const ang = tSec * 7;
        ctx.beginPath();
        ctx.arc(spinX, spinY, u * 0.045, ang, ang + Math.PI * 1.4);
        ctx.strokeStyle = palette.accent;
        ctx.lineWidth = 3.5;
        ctx.stroke();
      } else {
        ctx.fillStyle = palette.emerald;
        drawFittedLine(ctx, 'Balance: 142.50 ETB', dX + dp, dY + dp + u * 0.058, dW - dp * 2, 800, u * 0.048, MONO);
        ctx.fillStyle = palette.textPrimary;
        ctx.font = `500 ${Math.round(u * 0.03)}px ${SANS}`;
        drawWrappedBlock(
          ctx,
          'Voice Bundle: 142 min remaining.\nValid for 12 more days on SIM 1.',
          dX + dp,
          dY + dp + u * 0.135,
          dW - dp * 2,
          Math.round(u * 0.044),
          3,
        );
        const okW = dW * 0.34;
        const okH = u * 0.076;
        roundRectPath(ctx, dX + dW - dp - okW, dY + dH - dp - okH, okW, okH, Math.round(u * 0.022));
        ctx.fillStyle = palette.accent;
        ctx.fill();
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#FFFFFF';
        drawFittedLine(ctx, 'OK', dX + dW - dp - okW / 2, dY + dH - dp - okH / 2, okW, 800, u * 0.032, SANS);
      }
      ctx.restore();
    }

    const touch = computeTouchMotion(
      localT,
      bodyX + bodyW * 0.68,
      bodyY + cellH * 1.8,
      bodyX + cellW * 0.5,
      bodyY + cellH * 0.5,
      0.2,
      0.38,
      0.52,
    );
    drawTouchPointer(ctx, touch.x, touch.y, u, {
      visibleAlpha: touch.visibleAlpha,
      pressProgress: touch.pressProgress,
      rippleColor: palette.accent,
    });
  }

  // =========================================================================
  // SCENE 06: EMERGENCY HOTLINES — TAP 907 LAUNCHES LIVE CALLING SHEET
  // =========================================================================
  if (scene.id === 'hotlines') {
    const { bodyX, bodyY, bodyW, bodyH } = drawPhoneAppChrome({
      activeTab: 'Calls',
      pageTitle: 'Emergency Hotlines',
      pageSub: '24/7 Police, Ambulance, Fire & Utilities',
      subTabs: ['USSD', 'Emergency'],
      activeSubTabFloat: 1,
    });

    const hotlines = ETHIOPIAN_EMERGENCY_HOTLINES.slice(0, 6);
    const gap = Math.round(u * 0.022);
    const cellW = (bodyW - gap) / 2;
    const cellH = (bodyH - gap * 2) / 3;
    const callSheetOpen = clamp01((localT - 0.44) / 0.18);

    hotlines.forEach((h, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const cx = bodyX + col * (cellW + gap);
      const cy = bodyY + row * (cellH + gap);
      const rev = easeOutCubic(clamp01((localT - idx * 0.05) / 0.25));
      const badgeColor =
        h.category === 'medical' ? palette.emerald : h.category === 'utility' ? palette.blue : palette.danger;

      ctx.save();
      ctx.globalAlpha *= rev;
      roundRectPath(ctx, cx, cy, cellW, cellH, Math.round(u * 0.032));
      ctx.fillStyle = palette.cardBg;
      ctx.fill();
      ctx.strokeStyle = badgeColor;
      ctx.lineWidth = idx === 1 && localT >= 0.38 ? 2.2 : 1.3;
      ctx.stroke();

      const cp = Math.round(u * 0.026);
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillStyle = badgeColor;
      drawFittedLine(ctx, h.number, cx + cp, cy + cp, cellW * 0.55, 800, u * 0.048, MONO);
      ctx.fillStyle = palette.textPrimary;
      drawFittedLine(ctx, h.label, cx + cp, cy + cp + u * 0.064, cellW - cp * 2, 700, u * 0.028, SANS);
      ctx.fillStyle = palette.textSecondary;
      drawFittedLine(ctx, h.amharicLabel, cx + cp, cy + cellH - cp - u * 0.032, cellW - cp * 2, 600, u * 0.025, SANS);
      ctx.restore();
    });

    drawBottomNavAndGesture('Calls');

    // Authentic Calling Sheet for 907 Ambulance
    drawBottomSheet(callSheetOpen, Math.round(sh * 0.45), (rect) => {
      const cx = rect.x + rect.w / 2;
      const ringY = rect.y + u * 0.11;
      for (let r = 0; r < 2; r += 1) {
        const phase = (localT * 2.8 + r * 0.5) % 1;
        ctx.beginPath();
        ctx.arc(cx, ringY, u * (0.065 + phase * 0.08), 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(16, 185, 129, ${(1 - phase) * 0.55})`;
        ctx.lineWidth = 2.5;
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(cx, ringY, u * 0.072, 0, Math.PI * 2);
      ctx.fillStyle = palette.emerald;
      ctx.fill();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#FFFFFF';
      drawFittedLine(ctx, '907', cx, ringY, u * 0.12, 800, u * 0.042, MONO);

      ctx.textBaseline = 'top';
      ctx.fillStyle = palette.textPrimary;
      drawFittedLine(ctx, 'Calling Ambulance · አምቡላንስ', cx, ringY + u * 0.095, rect.w, 800, u * 0.038, SANS);
      ctx.fillStyle = palette.emerald;
      drawFittedLine(ctx, '24/7 Toll-Free Ethiopian Emergency Line', cx, ringY + u * 0.148, rect.w, 600, u * 0.026, SANS);

      const endW = rect.w * 0.54;
      const endH = u * 0.092;
      roundRectPath(ctx, cx - endW / 2, rect.y + rect.h - endH, endW, endH, endH / 2);
      ctx.fillStyle = palette.danger;
      ctx.fill();
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#FFFFFF';
      drawFittedLine(ctx, 'End Call', cx, rect.y + rect.h - endH / 2, endW, 700, u * 0.032, SANS);
    });

    const touch = computeTouchMotion(
      localT,
      bodyX + bodyW * 0.3,
      bodyY + cellH * 1.8,
      bodyX + cellW + gap + cellW * 0.5,
      bodyY + cellH * 0.5,
      0.22,
      0.40,
      0.54,
    );
    drawTouchPointer(ctx, touch.x, touch.y, u, {
      visibleAlpha: touch.visibleAlpha,
      pressProgress: touch.pressProgress,
      rippleColor: palette.emerald,
    });
  }

  // =========================================================================
  // SCENE 07: STREAKS & BADGES — LIVE DAY LOCK-IN + BADGE UNLOCKED TOAST
  // =========================================================================
  if (scene.id === 'streaks') {
    const { bodyX, bodyY, bodyW, bodyH, headerBottomY } = drawPhoneAppChrome({
      activeTab: 'Settings',
      pageTitle: 'Score & Streaks',
      pageSub: 'EAT Timezone · Weekly Goal 3/3',
      subTabs: ['Streaks', 'Badges (6)'],
      activeSubTabFloat: 0,
    });

    const gap = Math.round(u * 0.026);
    const streakH = Math.round(bodyH * 0.44);
    const badgeY = bodyY + streakH + gap;
    const badgeH = bodyH - streakH - gap;

    // Top Streak Card
    roundRectPath(ctx, bodyX, bodyY, bodyW, streakH, Math.round(u * 0.036));
    ctx.fillStyle = palette.cardBg;
    ctx.fill();
    ctx.strokeStyle = palette.cardBorder;
    ctx.lineWidth = 1.3;
    ctx.stroke();

    const ip = Math.round(u * 0.038);
    const iw = bodyW - ip * 2;
    const SundayLocked = localT >= 0.48;
    const streakNum = SundayLocked ? 14 : 13;
    const ptsNum = Math.round(lerp(1130, 1280, easeOutCubic(clamp01((localT - 0.35) / 0.25))));

    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillStyle = palette.emerald;
    drawFittedLine(ctx, 'ACTIVE CALLING STREAK', bodyX + ip, bodyY + ip, iw, 700, u * 0.024, SANS);
    ctx.fillStyle = palette.textPrimary;
    drawFittedLine(ctx, `${streakNum} Days · ${ptsNum.toLocaleString()} pts`, bodyX + ip, bodyY + ip + u * 0.038, iw, 800, u * 0.052, SANS);

    // 7 Day Pills lighting up one by one
    const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
    const pGap = Math.round(u * 0.016);
    const pW = (iw - pGap * 6) / 7;
    const pH = Math.min(Math.round(u * 0.095), streakH * 0.34);
    const pY = bodyY + streakH - ip - pH;
    days.forEach((d, idx) => {
      const px = bodyX + ip + idx * (pW + pGap);
      const litAt = idx * 0.068 + 0.08;
      const isLit = localT >= litAt;
      const pop = isLit ? easeOutBack(clamp01((localT - litAt) / 0.14)) : 1;
      ctx.save();
      ctx.translate(px + pW / 2, pY + pH / 2);
      ctx.scale(0.85 + 0.15 * pop, 0.85 + 0.15 * pop);
      ctx.translate(-(px + pW / 2), -(pY + pH / 2));
      roundRectPath(ctx, px, pY, pW, pH, Math.round(u * 0.02));
      ctx.fillStyle = isLit ? palette.emerald : palette.elevatedBg;
      ctx.fill();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = isLit ? '#FFFFFF' : palette.textSecondary;
      drawFittedLine(ctx, d, px + pW / 2, pY + pH / 2, pW - 4, 800, u * 0.028, MONO);
      ctx.restore();
    });

    // Badges List
    const badges = [
      { title: 'Inner Circle Tier', sub: '100+ min with Dawit Bekele', color: palette.accent },
      { title: 'Zero Missed Callbacks', sub: 'Returned 10/10 missed calls', color: palette.emerald },
      { title: 'Holiday Greeter', sub: 'Sent Enkutatash wishes', color: palette.blue },
    ];
    const bGap = Math.round(u * 0.02);
    const bRowH = (badgeH - bGap * 2) / 3;
    badges.forEach((b, idx) => {
      const by = badgeY + idx * (bRowH + bGap);
      const rev = easeOutCubic(clamp01((localT - idx * 0.09) / 0.28));
      ctx.save();
      ctx.globalAlpha *= rev;
      roundRectPath(ctx, bodyX, by, bodyW, bRowH, Math.round(u * 0.03));
      ctx.fillStyle = palette.cardBg;
      ctx.fill();
      ctx.strokeStyle = idx === 0 && SundayLocked ? palette.accent : palette.cardBorder;
      ctx.lineWidth = idx === 0 && SundayLocked ? 1.8 : 1.2;
      ctx.stroke();

      const bp = Math.round(u * 0.03);
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillStyle = b.color;
      drawFittedLine(ctx, b.title, bodyX + bp, by + bRowH * 0.2, bodyW - bp * 2, 700, u * 0.033, SANS);
      ctx.fillStyle = palette.textSecondary;
      drawFittedLine(ctx, b.sub, bodyX + bp, by + bRowH * 0.58, bodyW - bp * 2, 500, u * 0.024, SANS);
      ctx.restore();
    });

    drawBottomNavAndGesture('Settings');

    // Achievement Unlocked Toast dropping from top!
    const toastP = easeOutBack(clamp01((localT - 0.50) / 0.18));
    if (localT >= 0.50) {
      const tW = bodyW;
      const tH = u * 0.125;
      const tY = lerp(headerBottomY - tH - 12, headerBottomY + u * 0.02, clamp01(toastP));
      ctx.save();
      ctx.shadowColor = 'rgba(0,0,0,0.28)';
      ctx.shadowBlur = u * 0.04;
      roundRectPath(ctx, bodyX, tY, tW, tH, Math.round(u * 0.032));
      ctx.fillStyle = palette.navy;
      ctx.fill();
      ctx.strokeStyle = palette.accent;
      ctx.lineWidth = 1.8;
      ctx.stroke();

      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillStyle = palette.accent;
      drawFittedLine(ctx, 'BADGE UNLOCKED · +150 PTS', bodyX + u * 0.038, tY + tH * 0.18, tW - u * 0.07, 800, u * 0.023, SANS);
      ctx.fillStyle = '#FFFFFF';
      drawFittedLine(ctx, '14-Day Streak · Inner Circle Tier', bodyX + u * 0.038, tY + tH * 0.52, tW - u * 0.07, 700, u * 0.032, SANS);
      ctx.restore();
    }
  }

  // =========================================================================
  // SCENE 08: ETHIOPIAN CALENDAR — TAP DAY 21 OPENS HOLIDAY & SCHEDULE SHEET
  // =========================================================================
  if (scene.id === 'calendar') {
    const { bodyX, bodyY, bodyW, bodyH } = drawPhoneAppChrome({
      activeTab: 'Calendar',
      pageTitle: 'Ethiopian Calendar',
      pageSub: 'Hidar (ኅዳር) 2019 EC · Nov – Dec 2026',
      subTabs: ['Month', 'Holidays (6)', 'Events'],
      activeSubTabFloat: 0,
    });

    roundRectPath(ctx, bodyX, bodyY, bodyW, bodyH, Math.round(u * 0.036));
    ctx.fillStyle = palette.cardBg;
    ctx.fill();
    ctx.strokeStyle = palette.cardBorder;
    ctx.lineWidth = 1.3;
    ctx.stroke();

    const ip = Math.round(u * 0.032);
    const iw = bodyW - ip * 2;
    const weekDays = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
    const cGap = Math.round(u * 0.012);
    const colW = (iw - cGap * 6) / 7;
    const hdH = Math.round(u * 0.044);
    const gridH = bodyH - ip * 2 - hdH - u * 0.07;
    const cellH = (gridH - cGap * 3) / 4;

    weekDays.forEach((wd, col) => {
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillStyle = palette.textSecondary;
      drawFittedLine(ctx, wd, bodyX + ip + col * (colW + cGap) + colW / 2, bodyY + ip, colW, 700, u * 0.024, SANS);
    });

    const selectedDay = localT >= 0.42 ? 21 : 15;
    let day21X = bodyX + ip;
    let day21Y = bodyY + ip;

    for (let r = 0; r < 4; r += 1) {
      for (let c = 0; c < 7; c += 1) {
        const ecDay = r * 7 + c + 1;
        const gcDay = ((ecDay + 9 - 1) % 30) + 1;
        const cx = bodyX + ip + c * (colW + cGap);
        const cy = bodyY + ip + hdH + r * (cellH + cGap);
        if (ecDay === 21) {
          day21X = cx + colW / 2;
          day21Y = cy + cellH / 2;
        }
        const isSel = ecDay === selectedDay;
        const isHoliday = ecDay === 21 || ecDay === 29;
        const hasCall = ecDay === 15 || ecDay === 21;

        roundRectPath(ctx, cx, cy, colW, cellH, Math.round(u * 0.018));
        ctx.fillStyle = isSel
          ? palette.isLightShell
            ? '#FFF0E6'
            : 'rgba(255,106,0,0.22)'
          : 'transparent';
        ctx.fill();
        ctx.strokeStyle = isSel ? palette.accent : palette.cardBorder;
        ctx.lineWidth = isSel ? 1.8 : 0.9;
        ctx.stroke();

        const cp = Math.max(3, Math.round(colW * 0.1));
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillStyle = isSel ? palette.accent : palette.textPrimary;
        drawFittedLine(ctx, String(ecDay), cx + cp, cy + cp, colW * 0.65, 800, u * 0.03, MONO);
        ctx.textAlign = 'right';
        ctx.fillStyle = palette.textMuted;
        drawFittedLine(ctx, String(gcDay), cx + colW - cp, cy + cp + 1, colW * 0.45, 500, u * 0.019, MONO);

        // Dots
        let dx = cx + cp + 3;
        const dy = cy + cellH - cp - 3;
        const dr = Math.max(2.2, u * 0.0065);
        if (isHoliday) {
          ctx.beginPath();
          ctx.arc(dx, dy, dr, 0, Math.PI * 2);
          ctx.fillStyle = palette.accent;
          ctx.fill();
          dx += dr * 2.8;
        }
        if (hasCall) {
          ctx.beginPath();
          ctx.arc(dx, dy, dr, 0, Math.PI * 2);
          ctx.fillStyle = palette.emerald;
          ctx.fill();
        }
      }
    }

    // Legend
    const legY = bodyY + bodyH - ip - u * 0.016;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.font = `600 ${Math.round(u * 0.023)}px ${SANS}`;
    ctx.fillStyle = palette.accent;
    ctx.fillText('● Holiday', bodyX + ip, legY);
    ctx.fillStyle = palette.emerald;
    ctx.fillText('● Scheduled Call', bodyX + ip + iw * 0.42, legY);

    drawBottomNavAndGesture('Calendar');

    // Slide-up Day Detail Bottom Sheet for Hidar 21 (Hidar Tsion)
    const daySheet = clamp01((localT - 0.46) / 0.18);
    drawBottomSheet(daySheet, Math.round(sh * 0.36), (rect) => {
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillStyle = palette.accent;
      drawFittedLine(ctx, 'HIDAR 21, 2019 EC · NOV 30, 2026', rect.x, rect.y, rect.w, 700, u * 0.025, MONO);
      ctx.fillStyle = palette.textPrimary;
      drawFittedLine(ctx, 'Hidar Tsion (ኅዳር ጽዮን)', rect.x, rect.y + u * 0.038, rect.w, 800, u * 0.044, SANS);

      const evY = rect.y + u * 0.11;
      const evH = u * 0.115;
      roundRectPath(ctx, rect.x, evY, rect.w, evH, Math.round(u * 0.028));
      ctx.fillStyle = palette.elevatedBg;
      ctx.fill();
      ctx.fillStyle = palette.emerald;
      drawFittedLine(ctx, 'SCHEDULED CALLBACK · 6:00 PM', rect.x + u * 0.032, evY + evH * 0.18, rect.w - u * 0.06, 700, u * 0.022, SANS);
      ctx.fillStyle = palette.textPrimary;
      drawFittedLine(ctx, 'Call Mom · Send Hidar Tsion Greeting', rect.x + u * 0.032, evY + evH * 0.54, rect.w - u * 0.06, 700, u * 0.03, SANS);
    });

    const touch = computeTouchMotion(
      localT,
      bodyX + bodyW * 0.25,
      bodyY + bodyH * 0.55,
      day21X,
      day21Y,
      0.22,
      0.40,
      0.54,
    );
    drawTouchPointer(ctx, touch.x, touch.y, u, {
      visibleAlpha: touch.visibleAlpha,
      pressProgress: touch.pressProgress,
      rippleColor: palette.accent,
    });
  }

  // =========================================================================
  // SCENE 09: BIRTHDAY ALERTS & WISH COMPOSER — TYPE AMHARIC WISH + TAP TELEGRAM
  // =========================================================================
  if (scene.id === 'birthdayWish') {
    const { bodyX, bodyY, bodyW, bodyH, headerBottomY } = drawPhoneAppChrome({
      activeTab: 'Calendar',
      pageTitle: 'Wish Composer',
      pageSub: 'Birthday alerts & 1-tap Amharic wishes',
      subTabs: ['Amharic', 'English'],
      activeSubTabFloat: 0,
    });

    const sentState = localT >= 0.72;
    // Composer card
    roundRectPath(ctx, bodyX, bodyY, bodyW, bodyH, Math.round(u * 0.036));
    ctx.fillStyle = palette.cardBg;
    ctx.fill();
    ctx.strokeStyle = palette.cardBorder;
    ctx.lineWidth = 1.3;
    ctx.stroke();

    const ip = Math.round(u * 0.038);
    const iw = bodyW - ip * 2;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillStyle = palette.accent;
    drawFittedLine(ctx, 'TO: HANNA GIRMA · HIDAR 15 EC', bodyX + ip, bodyY + ip, iw, 700, u * 0.024, SANS);

    // Message box with live typing
    const msgY = bodyY + ip + u * 0.05;
    const btnH = Math.round(u * 0.1);
    const msgH = Math.max(80, bodyH - ip * 2 - u * 0.05 - btnH * 2 - u * 0.05);
    roundRectPath(ctx, bodyX + ip, msgY, iw, msgH, Math.round(u * 0.028));
    ctx.fillStyle = palette.elevatedBg;
    ctx.fill();

    const fullWish = 'መልካም ልደት ሃና! ጤና፣ ደስታ እና ስኬት የሞላበት አዲስ ዓመት ይሁንልሽ። — Melkam Lidet!';
    const charsVis = Math.max(8, Math.floor(fullWish.length * easeOutCubic(clamp01((localT - 0.14) / 0.44))));
    ctx.fillStyle = palette.textPrimary;
    ctx.font = `600 ${Math.round(u * 0.034)}px ${SANS}`;
    drawWrappedBlock(ctx, fullWish.slice(0, charsVis), bodyX + ip * 1.4, msgY + ip * 0.8, iw - ip * 0.8, Math.round(u * 0.05), 4);

    // 2x2 Pre-Filled Social Channels (SMS, WhatsApp, Telegram, Instagram)
    const channels = ['SMS', 'WhatsApp', 'Telegram', 'Instagram'];
    const bGap = Math.round(u * 0.02);
    const bW = (iw - bGap) / 2;
    const gridY = bodyY + bodyH - ip - btnH * 2 - bGap;
    const tgBtnCenterX = bodyX + ip + bW / 2;
    const tgBtnCenterY = gridY + btnH + bGap + btnH / 2;

    channels.forEach((ch, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const bx = bodyX + ip + col * (bW + bGap);
      const by = gridY + row * (btnH + bGap);
      const isTg = idx === 2;
      const bg = isTg ? (sentState ? palette.emerald : palette.accent) : palette.elevatedBg;
      const fg = isTg ? '#FFFFFF' : palette.textPrimary;

      roundRectPath(ctx, bx, by, bW, btnH, Math.round(u * 0.026));
      ctx.fillStyle = bg;
      ctx.fill();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = fg;
      drawFittedLine(ctx, isTg && sentState ? 'Sent ✓' : ch, bx + bW / 2, by + btnH / 2, bW - 10, 700, u * 0.031, SANS);
    });

    drawBottomNavAndGesture('Calendar');

    // Morning Heads-Up Option A Compact Inline Alert dropping briefly at top
    const notifIn = easeOutBack(clamp01(localT / 0.16));
    const notifOut = 1 - easeOutCubic(clamp01((localT - 0.36) / 0.12));
    if (notifOut > 0.01) {
      const nH = u * 0.11;
      const nY = lerp(headerBottomY - nH - 12, headerBottomY + u * 0.014, clamp01(notifIn));
      ctx.save();
      ctx.globalAlpha *= notifOut;
      ctx.shadowColor = 'rgba(0,0,0,0.32)';
      ctx.shadowBlur = u * 0.038;
      roundRectPath(ctx, bodyX, nY, bodyW, nH, Math.round(u * 0.024));
      ctx.fillStyle = '#0F172A';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.12)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Left 3.5px emerald Option-A accent bar
      roundRectPath(ctx, bodyX, nY + 4, 4, nH - 8, 2);
      ctx.fillStyle = palette.emerald;
      ctx.fill();

      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillStyle = palette.emerald;
      drawFittedLine(ctx, '7 AM HOLIDAY · 8 AM BIRTHDAY', bodyX + u * 0.032, nY + nH * 0.16, bodyW - u * 0.24, 800, u * 0.02, SANS);
      ctx.fillStyle = '#FFFFFF';
      drawFittedLine(ctx, 'Hanna Girma · Pre-filled wishes ready', bodyX + u * 0.032, nY + nH * 0.5, bodyW - u * 0.24, 700, u * 0.028, SANS);

      // Compact inline action chip
      const cW = u * 0.17;
      const cH = nH * 0.54;
      roundRectPath(ctx, bodyX + bodyW - u * 0.024 - cW, nY + (nH - cH) / 2, cW, cH, cH / 2);
      ctx.fillStyle = palette.emerald;
      ctx.fill();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#FFFFFF';
      drawFittedLine(ctx, 'Send Wish', bodyX + bodyW - u * 0.024 - cW / 2, nY + nH / 2, cW - 8, 800, u * 0.022, SANS);
      ctx.restore();
    }

    const touch = computeTouchMotion(
      localT,
      bodyX + bodyW * 0.72,
      msgY + msgH * 0.5,
      tgBtnCenterX,
      tgBtnCenterY,
      0.52,
      0.70,
      0.88,
    );
    drawTouchPointer(ctx, touch.x, touch.y, u, {
      visibleAlpha: touch.visibleAlpha,
      pressProgress: touch.pressProgress,
      rippleColor: palette.emerald,
    });
  }

  // =========================================================================
  // SCENE 10: YESTERDAY RECAP, UNANSWERED CHECK-IN, SCHEDULE & QUIET CONTACTS
  // =========================================================================
  if (scene.id === 'missedReminders') {
    const { bodyX, bodyY, bodyW, bodyH, headerBottomY } = drawPhoneAppChrome({
      activeTab: 'Calls',
      pageTitle: 'Alerts, Recaps & Schedule',
      pageSub: 'Yesterday recap, check-ins & quiet contacts',
      subTabs: ['Check-In', 'Scheduled', 'Quiet'],
      activeSubTabFloat: 0,
    });

    const calledBack = localT >= 0.50;
    const gap = Math.round(u * 0.022);
    const recapH = Math.round(u * 0.112);
    const cardAreaY = bodyY + recapH + gap;
    const cardH = Math.round((bodyH - recapH - gap * 2) / 2);
    let callBtnX = bodyX;
    let callBtnY = cardAreaY;

    // Top 8:00 AM Yesterday Summary Bar (Option A Compact Dark Banner)
    roundRectPath(ctx, bodyX, bodyY, bodyW, recapH, Math.round(u * 0.024));
    ctx.fillStyle = '#0F172A';
    ctx.fill();
    roundRectPath(ctx, bodyX, bodyY + 4, 4, recapH - 8, 2);
    ctx.fillStyle = '#38BDF8';
    ctx.fill();
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillStyle = '#38BDF8';
    drawFittedLine(ctx, '8:00 AM · YESTERDAY CALL RECAP', bodyX + u * 0.03, bodyY + recapH * 0.15, bodyW - u * 0.06, 800, u * 0.02, MONO);
    ctx.fillStyle = '#FFFFFF';
    drawFittedLine(ctx, '25 calls · 11m talked · ~2.00 ETB · 5 missed', bodyX + u * 0.03, bodyY + recapH * 0.5, bodyW - u * 0.06, 700, u * 0.027, SANS);

    const cards = [
      {
        kicker: calledBack ? 'CALLING BACK · SIM 1 (ETC)' : 'UNANSWERED 10M CHECK-IN · SCHEDULED',
        color: calledBack ? palette.emerald : palette.accent,
        title: 'Dawit Bekele · +251 911 000 101',
        sub: calledBack ? 'Connected · +15m reminder cleared ✓' : 'Missed callback or unanswered outgoing · Call / +15m',
        cta: calledBack ? 'Calling… 00:04' : 'Call Back',
      },
      {
        kicker: calledBack ? 'RECONNECT LOGGED · STREAK UPDATED ✓' : 'QUIET CONTACT · 28 DAYS QUIET',
        color: palette.blue,
        title: 'Selamawit Tadesse',
        sub: 'Reconnect before ties fade · Respects quiet hours',
        cta: 'Call Now',
      },
    ];

    cards.forEach((c, idx) => {
      const cy = cardAreaY + idx * (cardH + gap);
      const rev = easeOutCubic(clamp01((localT - idx * 0.1) / 0.28));
      ctx.save();
      ctx.globalAlpha *= rev;
      roundRectPath(ctx, bodyX, cy, bodyW, cardH, Math.round(u * 0.034));
      ctx.fillStyle = palette.cardBg;
      ctx.fill();
      ctx.strokeStyle = c.color;
      ctx.lineWidth = idx === 0 && calledBack ? 2.2 : 1.4;
      ctx.stroke();

      const ip = Math.round(u * 0.032);
      const iw = bodyW - ip * 2;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillStyle = c.color;
      drawFittedLine(ctx, c.kicker, bodyX + ip, cy + ip, iw, 700, u * 0.021, SANS);
      ctx.fillStyle = palette.textPrimary;
      drawFittedLine(ctx, c.title, bodyX + ip, cy + ip + u * 0.035, iw, 800, u * 0.038, SANS);
      ctx.fillStyle = palette.textSecondary;
      drawFittedLine(ctx, c.sub, bodyX + ip, cy + ip + u * 0.084, iw, 500, u * 0.023, SANS);

      const btnH = Math.round(u * 0.084);
      const btnY = cy + cardH - ip - btnH;
      const bW = iw * 0.56;
      if (idx === 0) {
        callBtnX = bodyX + ip + bW / 2;
        callBtnY = btnY + btnH / 2;
      }
      roundRectPath(ctx, bodyX + ip, btnY, bW, btnH, Math.round(u * 0.024));
      ctx.fillStyle = c.color;
      ctx.fill();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#FFFFFF';
      drawFittedLine(ctx, c.cta, bodyX + ip + bW / 2, btnY + btnH / 2, bW - 10, 700, u * 0.029, SANS);

      const sX = bodyX + ip + bW + u * 0.02;
      const sW = iw - bW - u * 0.02;
      roundRectPath(ctx, sX, btnY, sW, btnH, Math.round(u * 0.024));
      ctx.fillStyle = palette.elevatedBg;
      ctx.fill();
      ctx.fillStyle = palette.textPrimary;
      drawFittedLine(ctx, idx === 0 ? 'Schedule +15m' : 'Snooze', sX + sW / 2, btnY + btnH / 2, sW - 8, 600, u * 0.026, SANS);
      ctx.restore();
    });

    drawBottomNavAndGesture('Calls');

    // Slide-in Option A Compact Toast preview briefly after 10 min unanswered trigger
    if (localT >= 0.14 && localT <= 0.44) {
      const popP = easeOutBack(clamp01((localT - 0.14) / 0.12));
      const popOut = 1 - easeOutCubic(clamp01((localT - 0.34) / 0.1));
      const pH = u * 0.105;
      const pY = lerp(headerBottomY - pH - 10, headerBottomY + u * 0.01, popP);
      ctx.save();
      ctx.globalAlpha *= popOut;
      roundRectPath(ctx, bodyX, pY, bodyW, pH, Math.round(u * 0.022));
      ctx.fillStyle = '#0F172A';
      ctx.fill();
      roundRectPath(ctx, bodyX, pY + 4, 4, pH - 8, 2);
      ctx.fillStyle = '#F59E0B';
      ctx.fill();
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#FFFFFF';
      drawFittedLine(ctx, 'No reply from Dawit (10m) — Retry?', bodyX + u * 0.028, pY + pH / 2, bodyW - u * 0.2, 700, u * 0.025, SANS);
      const aW = u * 0.13;
      const aH = pH * 0.56;
      roundRectPath(ctx, bodyX + bodyW - u * 0.02 - aW, pY + (pH - aH) / 2, aW, aH, aH / 2);
      ctx.fillStyle = '#F59E0B';
      ctx.fill();
      ctx.textAlign = 'center';
      drawFittedLine(ctx, 'Call', bodyX + bodyW - u * 0.02 - aW / 2, pY + pH / 2, aW - 6, 800, u * 0.023, SANS);
      ctx.restore();
    }

    const touch = computeTouchMotion(
      localT,
      bodyX + bodyW * 0.72,
      cardAreaY + cardH * 1.4,
      callBtnX,
      callBtnY,
      0.26,
      0.46,
      0.66,
    );
    drawTouchPointer(ctx, touch.x, touch.y, u, {
      visibleAlpha: touch.visibleAlpha,
      pressProgress: touch.pressProgress,
      rippleColor: palette.emerald,
    });
  }

  // =========================================================================
  // SCENE 11: PDF REPORTS, CSV & BACKUP — TAP EXPORT ANIMATES LIVE PROGRESS
  // =========================================================================
  if (scene.id === 'reports') {
    const { bodyX, bodyY, bodyW, bodyH } = drawPhoneAppChrome({
      activeTab: 'Settings',
      pageTitle: 'Export & Backup',
      pageSub: 'PDF charts, CSV statements & JSON restore',
      subTabs: ['PDF Report', 'CSV', 'Backup'],
      activeSubTabFloat: 0,
    });

    const gap = Math.round(u * 0.024);
    const rowH = Math.round((bodyH - gap * 2) / 3);
    const items = [
      { tag: 'PDF', title: 'PDF Report (with charts)', sub: 'Dual-SIM spend, Top Callers & trends', color: palette.accent },
      { tag: 'CSV', title: 'CSV & HTML Statement', sub: 'Filter by date range, SIM & tag', color: palette.blue },
      { tag: 'JSON', title: 'Full JSON Backup', sub: 'Contacts, birthdays, milestones & events', color: palette.emerald },
    ];

    items.forEach((it, idx) => {
      const iy = bodyY + idx * (rowH + gap);
      const rev = easeOutCubic(clamp01((localT - idx * 0.08) / 0.25));
      ctx.save();
      ctx.globalAlpha *= rev;
      roundRectPath(ctx, bodyX, iy, bodyW, rowH, Math.round(u * 0.034));
      ctx.fillStyle = palette.cardBg;
      ctx.fill();
      ctx.strokeStyle = idx === 0 && localT >= 0.36 ? palette.accent : palette.cardBorder;
      ctx.lineWidth = idx === 0 && localT >= 0.36 ? 2 : 1.2;
      ctx.stroke();

      const ip = Math.round(u * 0.036);
      const tagW = Math.round(u * 0.14);
      const tagH = Math.round(rowH * 0.56);
      roundRectPath(ctx, bodyX + ip, iy + (rowH - tagH) / 2, tagW, tagH, Math.round(u * 0.024));
      ctx.fillStyle = it.color;
      ctx.fill();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#FFFFFF';
      drawFittedLine(ctx, it.tag, bodyX + ip + tagW / 2, iy + rowH / 2, tagW - 8, 800, u * 0.03, MONO);

      const tx = bodyX + ip + tagW + u * 0.03;
      const tw = bodyW - ip * 2 - tagW - u * 0.03;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillStyle = palette.textPrimary;
      drawFittedLine(ctx, it.title, tx, iy + rowH * 0.22, tw, 700, u * 0.034, SANS);
      ctx.fillStyle = palette.textSecondary;
      drawFittedLine(ctx, it.sub, tx, iy + rowH * 0.58, tw, 500, u * 0.024, SANS);
      ctx.restore();
    });

    drawBottomNavAndGesture('Settings');

    // Slide-up Export Progress Sheet with miniature PDF preview!
    const sheetP = clamp01((localT - 0.42) / 0.16);
    const exportPct = easeOutCubic(clamp01((localT - 0.48) / 0.32));
    drawBottomSheet(sheetP, Math.round(sh * 0.44), (rect) => {
      const done = exportPct >= 0.99;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillStyle = done ? palette.emerald : palette.accent;
      drawFittedLine(
        ctx,
        done ? 'PDF EXPORT READY ✓' : `GENERATING PDF REPORT · ${Math.round(exportPct * 100)}%`,
        rect.x,
        rect.y,
        rect.w,
        800,
        u * 0.026,
        MONO,
      );

      // Miniature PDF Document Preview Card
      const docY = rect.y + u * 0.052;
      const docH = u * 0.2;
      roundRectPath(ctx, rect.x, docY, rect.w, docH, Math.round(u * 0.028));
      ctx.fillStyle = palette.elevatedBg;
      ctx.fill();

      const dp = u * 0.03;
      ctx.fillStyle = palette.textPrimary;
      drawFittedLine(ctx, 'call-report-hidar-2019.pdf', rect.x + dp, docY + dp, rect.w - dp * 2, 700, u * 0.031, MONO);
      ctx.fillStyle = palette.textSecondary;
      drawFittedLine(ctx, '64 Calls · 3h 48m · 248.50 ETB · Dual-SIM', rect.x + dp, docY + dp + u * 0.044, rect.w - dp * 2, 500, u * 0.023, SANS);

      // Mini embedded chart bars inside PDF preview
      const mbY = docY + docH - dp;
      [0.45, 0.72, 0.58, 0.92, 0.68, 0.84].forEach((v, bIdx) => {
        const mbW = u * 0.034;
        const mbX = rect.x + dp + bIdx * (mbW + u * 0.016);
        const h = u * 0.065 * v * Math.max(0.2, exportPct);
        roundRectPath(ctx, mbX, mbY - h, mbW, h, 3);
        ctx.fillStyle = bIdx % 2 === 0 ? palette.accent : palette.blue;
        ctx.fill();
      });

      // Progress bar
      const pbY = docY + docH + u * 0.032;
      const pbH = Math.max(7, u * 0.018);
      roundRectPath(ctx, rect.x, pbY, rect.w, pbH, pbH / 2);
      ctx.fillStyle = palette.elevatedBg;
      ctx.fill();
      roundRectPath(ctx, rect.x, pbY, Math.max(pbH, rect.w * exportPct), pbH, pbH / 2);
      ctx.fillStyle = done ? palette.emerald : palette.accent;
      ctx.fill();
    });

    const touch = computeTouchMotion(
      localT,
      bodyX + bodyW * 0.7,
      bodyY + rowH * 2.1,
      bodyX + bodyW * 0.45,
      bodyY + rowH * 0.5,
      0.2,
      0.38,
      0.52,
    );
    drawTouchPointer(ctx, touch.x, touch.y, u, {
      visibleAlpha: touch.visibleAlpha,
      pressProgress: touch.pressProgress,
      rippleColor: palette.accent,
    });
  }

  // =========================================================================
  // SCENE 12: v1.0.9 PROFILE CARD, INSTANT SAVE & AUTO 5-MIN APP LOCK
  // =========================================================================
  if (scene.id === 'profileSetup') {
    const { bodyX, bodyY, bodyW, bodyH } = drawPhoneAppChrome({
      activeTab: 'Settings',
      pageTitle: 'Profile & Security',
      pageSub: `New in v${APP_VERSION} · Instant Save & Auto Lock`,
      subTabs: ['Profile', 'Security', 'Appearance'],
      activeSubTabFloat: localT > 0.62 ? easeInOutCubic(clamp01((localT - 0.62) / 0.16)) : 0,
    });

    const cardR = Math.round(u * 0.036);
    const profCardH = Math.round(bodyH * 0.56);
    const profRev = easeOutCubic(clamp01(localT / 0.22));
    ctx.save();
    ctx.globalAlpha *= profRev;
    roundRectPath(ctx, bodyX, bodyY, bodyW, profCardH, cardR);
    ctx.fillStyle = palette.cardBg;
    ctx.fill();
    ctx.strokeStyle = localT >= 0.42 && localT < 0.68 ? palette.accent : palette.cardBorder;
    ctx.lineWidth = localT >= 0.42 && localT < 0.68 ? 2 : 1.2;
    ctx.stroke();

    const pad = Math.round(u * 0.036);
    const avS = Math.round(u * 0.135);
    const avX = bodyX + pad;
    const avY = bodyY + pad;
    roundRectPath(ctx, avX, avY, avS, avS, avS / 2);
    ctx.fillStyle = '#FF6A00';
    ctx.fill();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#FFFFFF';
    drawFittedLine(ctx, 'DB', avX + avS / 2, avY + avS / 2, avS * 0.72, 800, avS * 0.42, SANS);

    const tx = avX + avS + u * 0.032;
    const tw = bodyW - pad * 2 - avS - u * 0.032;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillStyle = palette.textPrimary;
    drawFittedLine(ctx, 'Dawit Bekele · +251 911 000 101', tx, avY + u * 0.01, tw, 800, u * 0.034, SANS);
    ctx.fillStyle = palette.textSecondary;
    drawFittedLine(ctx, 'Product Designer · Addis Ababa', tx, avY + u * 0.06, tw, 500, u * 0.026, SANS);
    ctx.fillStyle = palette.accent;
    drawFittedLine(ctx, 'Outfit · Large · Smooth 1-Tap Dial', tx, avY + u * 0.102, tw, 700, u * 0.022, MONO);

    // Hairline divider
    const divY = avY + avS + u * 0.034;
    ctx.strokeStyle = palette.cardBorder;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(bodyX + pad, divY);
    ctx.lineTo(bodyX + bodyW - pad, divY);
    ctx.stroke();

    // 2x2 action grid: Edit profile, Share contact, Sync now, Sign out
    const actions = ['Edit profile', 'Share contact', 'Sync now', 'Sign out'];
    const btnGap = Math.round(u * 0.02);
    const btnW = Math.round((bodyW - pad * 2 - btnGap) / 2);
    const btnH = Math.round((bodyY + profCardH - pad - (divY + u * 0.024) - btnGap) / 2);
    actions.forEach((label, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const bx = bodyX + pad + col * (btnW + btnGap);
      const by = divY + u * 0.024 + row * (btnH + btnGap);
      const isActive = idx === 0 && localT >= 0.34 && localT < 0.62;
      roundRectPath(ctx, bx, by, btnW, btnH, Math.round(u * 0.022));
      ctx.fillStyle = isActive ? palette.accent : palette.elevatedBg;
      ctx.fill();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = isActive ? '#FFFFFF' : palette.textPrimary;
      drawFittedLine(ctx, label, bx + btnW / 2, by + btnH / 2, btnW - 12, 700, u * 0.026, SANS);
    });
    ctx.restore();

    // Auto 5-Min App Lock Card
    const lockY = bodyY + profCardH + u * 0.028;
    const lockH = Math.max(u * 0.22, bodyH - profCardH - u * 0.028);
    const lockRev = easeOutCubic(clamp01((localT - 0.16) / 0.24));
    ctx.save();
    ctx.globalAlpha *= lockRev;
    roundRectPath(ctx, bodyX, lockY, bodyW, lockH, cardR);
    ctx.fillStyle = palette.cardBg;
    ctx.fill();
    ctx.strokeStyle = localT >= 0.62 ? palette.emerald : palette.cardBorder;
    ctx.lineWidth = localT >= 0.62 ? 2 : 1.2;
    ctx.stroke();

    const badgeS = Math.round(Math.min(lockH * 0.56, u * 0.11));
    const bx = bodyX + pad;
    const by = lockY + (lockH - badgeS) / 2;
    roundRectPath(ctx, bx, by, badgeS, badgeS, Math.round(badgeS * 0.3));
    ctx.fillStyle = palette.emerald;
    ctx.fill();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#FFFFFF';
    drawFittedLine(ctx, '5m', bx + badgeS / 2, by + badgeS / 2, badgeS * 0.8, 800, badgeS * 0.42, MONO);

    const ltx = bx + badgeS + u * 0.03;
    const ltw = bodyW - pad * 2 - badgeS - u * 0.03;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillStyle = palette.textPrimary;
    drawFittedLine(ctx, 'Auto App Lock · ON (5 Min)', ltx, lockY + lockH * 0.22, ltw, 800, u * 0.033, SANS);
    ctx.fillStyle = palette.textSecondary;
    drawFittedLine(ctx, 'Fingerprint primary · PIN fallback ready', ltx, lockY + lockH * 0.56, ltw, 600, u * 0.024, SANS);
    ctx.restore();

    // Instant Saved Toast Banner
    if (localT >= 0.48) {
      const toastP = easeOutBack(clamp01((localT - 0.48) / 0.16));
      const tw2 = bodyW * 0.86;
      const th2 = Math.round(u * 0.088);
      const tx2 = sx + (sw - tw2) / 2;
      const ty2 = bodyY + bodyH - th2 - u * 0.02 + lerp(16, 0, toastP);
      ctx.save();
      ctx.globalAlpha *= clamp01(toastP);
      roundRectPath(ctx, tx2, ty2, tw2, th2, th2 / 2);
      ctx.fillStyle = palette.emerald;
      ctx.fill();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#FFFFFF';
      drawFittedLine(ctx, '✓ Profile & Avatar Saved Instantly', sx + sw / 2, ty2 + th2 / 2, tw2 - 20, 800, u * 0.026, SANS);
      ctx.restore();
    }

    drawBottomNavAndGesture('Settings');

    const touch = computeTouchMotion(
      localT,
      bodyX + bodyW * 0.72,
      bodyY + bodyH * 0.76,
      bodyX + pad + btnW * 0.5,
      divY + u * 0.024 + btnH * 0.5,
      0.2,
      0.38,
      0.56,
    );
    drawTouchPointer(ctx, touch.x, touch.y, u, {
      visibleAlpha: touch.visibleAlpha,
      pressProgress: touch.pressProgress,
      rippleColor: palette.accent,
    });
  }

  // =========================================================================
  // SCENE 13: v1.0.9 SAVED CONTACTS — COMPACT FRONT ICONS vs LABELED CHOICE
  // =========================================================================
  if (scene.id === 'savedContacts') {
    const isLabeledMode = localT >= 0.54;
    const { bodyX, bodyY, bodyW, bodyH } = drawPhoneAppChrome({
      activeTab: 'Usage',
      pageTitle: 'Saved Contacts',
      pageSub: 'Clean cards · Compact or Labeled in Appearance',
      subTabs: ['SIM & Usage', 'Bundles', 'Saved Contacts'],
      activeSubTabFloat: 2,
    });

    // Live Appearance mode toggle strip at top of Saved Contacts preview
    const togH = Math.round(u * 0.088);
    roundRectPath(ctx, bodyX, bodyY, bodyW, togH, Math.round(u * 0.026));
    ctx.fillStyle = palette.cardBg;
    ctx.fill();
    ctx.strokeStyle = palette.cardBorder;
    ctx.lineWidth = 1.2;
    ctx.stroke();

    const segPad = 4;
    const segW = (bodyW - segPad * 2) / 2;
    const segX = bodyX + segPad + (isLabeledMode ? segW : 0);
    roundRectPath(ctx, segX, bodyY + segPad, segW, togH - segPad * 2, Math.round(u * 0.02));
    ctx.fillStyle = palette.accent;
    ctx.fill();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = isLabeledMode ? palette.textSecondary : '#FFFFFF';
    drawFittedLine(ctx, 'Compact (Front Icons)', bodyX + segPad + segW * 0.5, bodyY + togH / 2, segW - 10, 700, u * 0.024, SANS);
    ctx.fillStyle = isLabeledMode ? '#FFFFFF' : palette.textSecondary;
    drawFittedLine(ctx, 'Labeled (Text Row)', bodyX + segPad + segW * 1.5, bodyY + togH / 2, segW - 10, 700, u * 0.024, SANS);

    const contactsDemo = [
      { initials: 'DB', name: 'Dawit Bekele', phone: '+251 911 000 101 · ETC', stat: '42m talked (18 calls)', bg: '#14B8A6' },
      { initials: 'ST', name: 'Selamawit Tadesse', phone: '+251 912 000 202 · SFC', stat: '28d quiet · Reconnect', bg: '#2563EB' },
      { initials: 'AK', name: 'Abebe Kebede', phone: '+251 711 000 303 · SFC', stat: 'Birthday in 3d', bg: '#1D4ED8' },
      { initials: 'HG', name: 'Hanna Girma', phone: '+251 913 000 404 · ETC', stat: 'Scheduled 4:00 PM', bg: '#65A30D' },
    ];

    const listTop = bodyY + togH + u * 0.022;
    const listH = bodyH - togH - u * 0.022;
    const shown = isLabeledMode ? contactsDemo.slice(0, 3) : contactsDemo;
    const rowGap = Math.round(u * 0.018);
    const rowH = Math.round((listH - rowGap * (shown.length - 1)) / shown.length);

    shown.forEach((c, idx) => {
      const ry = listTop + idx * (rowH + rowGap);
      const rev = easeOutCubic(clamp01((localT - idx * 0.06) / 0.22));
      ctx.save();
      ctx.globalAlpha *= rev;
      roundRectPath(ctx, bodyX, ry, bodyW, rowH, Math.round(u * 0.03));
      ctx.fillStyle = palette.cardBg;
      ctx.fill();
      ctx.strokeStyle = palette.cardBorder;
      ctx.lineWidth = 1.2;
      ctx.stroke();

      const ip = Math.round(u * 0.028);
      const avS = Math.round(Math.min(u * 0.095, rowH * (isLabeledMode ? 0.38 : 0.6)));
      const avX = bodyX + ip;
      const avY = isLabeledMode ? ry + ip : ry + (rowH - avS) / 2;
      roundRectPath(ctx, avX, avY, avS, avS, avS / 2);
      ctx.fillStyle = c.bg;
      ctx.fill();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#FFFFFF';
      drawFittedLine(ctx, c.initials, avX + avS / 2, avY + avS / 2, avS * 0.72, 800, avS * 0.42, SANS);

      const tx = avX + avS + u * 0.024;
      if (!isLabeledMode) {
        // Compact: front-row icon buttons (Wish, Schedule, Details) on the right
        const iconS = Math.round(Math.min(u * 0.076, rowH * 0.56));
        const iconGap = Math.round(u * 0.012);
        const iconsTotalW = iconS * 3 + iconGap * 2;
        const tw = bodyW - ip * 2 - avS - u * 0.028 - iconsTotalW - u * 0.016;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillStyle = palette.textPrimary;
        drawFittedLine(ctx, c.name, tx, ry + rowH * 0.16, tw, 700, u * 0.03, SANS);
        ctx.fillStyle = palette.textSecondary;
        drawFittedLine(ctx, c.phone, tx, ry + rowH * 0.46, tw, 500, u * 0.022, MONO);
        ctx.fillStyle = idx === 2 ? palette.accent : palette.textMuted;
        drawFittedLine(ctx, c.stat, tx, ry + rowH * 0.71, tw, 600, u * 0.02, SANS);

        const icons = ['🎁', '🕒', '👤'];
        const ixStart = bodyX + bodyW - ip - iconsTotalW;
        const iy = ry + (rowH - iconS) / 2;
        icons.forEach((glyph, gIdx) => {
          const ix = ixStart + gIdx * (iconS + iconGap);
          roundRectPath(ctx, ix, iy, iconS, iconS, Math.round(iconS * 0.28));
          ctx.fillStyle = gIdx === 2 ? palette.elevatedBg : palette.shellBg;
          ctx.fill();
          ctx.strokeStyle = palette.cardBorder;
          ctx.lineWidth = 1;
          ctx.stroke();
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = palette.accent;
          drawFittedLine(ctx, glyph, ix + iconS / 2, iy + iconS / 2, iconS * 0.7, 700, iconS * 0.46, SANS);
        });
      } else {
        // Labeled: Wish, Schedule, Details buttons below contact info
        const tw = bodyW - ip * 2 - avS - u * 0.024;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillStyle = palette.textPrimary;
        drawFittedLine(ctx, c.name, tx, avY, tw, 700, u * 0.031, SANS);
        ctx.fillStyle = palette.textSecondary;
        drawFittedLine(ctx, `${c.phone} · ${c.stat}`, tx, avY + u * 0.044, tw, 500, u * 0.021, MONO);

        const labels = ['Wish', 'Schedule', 'Details'];
        const bGap = Math.round(u * 0.016);
        const bH = Math.round(u * 0.068);
        const bY = ry + rowH - ip - bH;
        const bW = Math.round((bodyW - ip * 2 - bGap * 2) / 3);
        labels.forEach((lbl, lIdx) => {
          const bx = bodyX + ip + lIdx * (bW + bGap);
          roundRectPath(ctx, bx, bY, bW, bH, Math.round(u * 0.018));
          ctx.fillStyle = lIdx === 2 ? palette.elevatedBg : palette.shellBg;
          ctx.fill();
          ctx.strokeStyle = palette.cardBorder;
          ctx.lineWidth = 1;
          ctx.stroke();
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = lIdx === 0 ? palette.accent : palette.textPrimary;
          drawFittedLine(ctx, lbl, bx + bW / 2, bY + bH / 2, bW - 10, 700, u * 0.022, SANS);
        });
      }
      ctx.restore();
    });

    drawBottomNavAndGesture('Usage');

    const touch = computeTouchMotion(
      localT,
      bodyX + bodyW * 0.35,
      bodyY + bodyH * 0.48,
      bodyX + segPad + segW * 1.5,
      bodyY + togH / 2,
      0.34,
      0.52,
      0.66,
    );
    drawTouchPointer(ctx, touch.x, touch.y, u, {
      visibleAlpha: touch.visibleAlpha,
      pressProgress: touch.pressProgress,
      rippleColor: palette.accent,
    });
  }

  // =========================================================================
  // SCENE 14: PRIVACY, LIVE 4-DIGIT PIN UNLOCK & DOWNLOAD CTA
  // =========================================================================
  if (scene.id === 'privacy') {
    const unlocked = localT >= 0.58;
    const unlockP = easeOutCubic(clamp01((localT - 0.58) / 0.2));

    // Full-screen App Lock / Privacy Launch Canvas inside phone
    ctx.fillStyle = palette.navy;
    ctx.fillRect(sx, sy + statusH, sw, sh - statusH);

    const cx = sx + sw / 2;
    const topLogoS = Math.round(u * 0.16);
    const topLogoY = sy + statusH + Math.round(u * 0.075);

    if (logoImage) {
      roundRectPath(ctx, cx - topLogoS / 2, topLogoY, topLogoS, topLogoS, Math.round(topLogoS * 0.26));
      ctx.save();
      ctx.clip();
      ctx.drawImage(logoImage, cx - topLogoS / 2, topLogoY, topLogoS, topLogoS);
      ctx.restore();
    }

    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillStyle = unlocked ? palette.emerald : palette.accent;
    drawFittedLine(
      ctx,
      unlocked ? 'UNLOCKED · 100% ON-DEVICE PRIVACY ✓' : 'ENTER 4-DIGIT APP PIN',
      cx,
      topLogoY + topLogoS + u * 0.04,
      sw * 0.88,
      700,
      u * 0.027,
      SANS,
    );

    ctx.fillStyle = '#FFFFFF';
    drawFittedLine(ctx, APP_NAME, cx, topLogoY + topLogoS + u * 0.082, sw * 0.88, 800, u * 0.056, SANS);

    // 4 PIN dots filling sequentially (2 -> 0 -> 1 -> 9)
    const pinTimes = [0.14, 0.26, 0.38, 0.50];
    const enteredCount = pinTimes.filter((pt) => localT >= pt).length;
    const dotY = topLogoY + topLogoS + u * 0.175;
    const dotR = Math.round(u * 0.02);
    const dotGap = Math.round(u * 0.078);
    for (let d = 0; d < 4; d += 1) {
      const dx = cx + (d - 1.5) * dotGap;
      ctx.beginPath();
      ctx.arc(dx, dotY, dotR, 0, Math.PI * 2);
      if (d < enteredCount) {
        ctx.fillStyle = unlocked ? palette.emerald : palette.accent;
        ctx.fill();
      } else {
        ctx.strokeStyle = 'rgba(255,255,255,0.42)';
        ctx.lineWidth = 2;
        ctx.stroke();
      }
    }

    // Phase A: Live Numeric Keypad (fades cleanly into Final Download CTA once unlocked!)
    const padAlpha = 1 - unlockP;
    const padTop = dotY + u * 0.085;
    const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '⌫'];
    const kGap = Math.round(u * 0.036);
    const kSize = Math.min(Math.round(u * 0.165), Math.round((sh - (padTop - sy) - gestureH - kGap * 4) / 4));
    const gridW = kSize * 3 + kGap * 2;
    const gridStartX = cx - gridW / 2;

    // Active key index for 2, 0, 1, 9
    const seqKeys = ['2', '0', '1', '9'];
    let activeKey = '';
    let activeKeyX = cx;
    let activeKeyY = padTop;
    let activePress = 0;
    pinTimes.forEach((pt, i) => {
      if (localT >= pt - 0.04 && localT <= pt + 0.1) {
        activeKey = seqKeys[i];
        activePress = clamp01((localT - pt) / 0.12);
      }
    });

    if (padAlpha > 0.02) {
      ctx.save();
      ctx.globalAlpha *= padAlpha;
      keys.forEach((k, idx) => {
        if (!k) return;
        const col = idx % 3;
        const row = Math.floor(idx / 3);
        const kx = gridStartX + col * (kSize + kGap);
        const ky = padTop + row * (kSize + kGap);
        const hit = k === activeKey;
        if (hit) {
          activeKeyX = kx + kSize / 2;
          activeKeyY = ky + kSize / 2;
        }
        roundRectPath(ctx, kx, ky, kSize, kSize, kSize / 2);
        ctx.fillStyle = hit ? palette.accent : 'rgba(255,255,255,0.10)';
        ctx.fill();
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#FFFFFF';
        drawFittedLine(ctx, k, kx + kSize / 2, ky + kSize / 2, kSize, 700, kSize * 0.42, MONO);
      });
      ctx.restore();
    }

    // Phase B: Unlocked Download CTA Card (with optional Scannable QR Code)
    if (unlockP > 0.02) {
      const hasQr = Boolean(showEndCardQr && qrMatrix);
      ctx.save();
      ctx.globalAlpha *= unlockP;
      const ctaY = dotY + u * (hasQr ? 0.075 : 0.11) + (1 - unlockP) * u * 0.05;
      const cardW = sw * 0.86;
      const cardH = hasQr ? Math.min(u * 0.96, sy + sh - gestureH - ctaY - u * 0.045) : u * 0.46;
      const cardX = cx - cardW / 2;

      roundRectPath(ctx, cardX, ctaY, cardW, cardH, Math.round(u * 0.046));
      ctx.fillStyle = 'rgba(255,255,255,0.08)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.18)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillStyle = 'rgba(226, 232, 240, 0.88)';
      ctx.font = `500 ${Math.round(u * (hasQr ? 0.028 : 0.032))}px ${SANS}`;
      const descH = drawWrappedBlock(
        ctx,
        'Calls, contacts & Birr spend stay strictly on your Android device.',
        cx,
        ctaY + u * 0.04,
        cardW - u * 0.08,
        Math.round(u * (hasQr ? 0.04 : 0.048)),
        hasQr ? 2 : 3,
      );

      // Pulsing Primary Download CTA button
      const pulse = 1 + Math.sin(tSec * 5) * 0.018;
      const btnW = cardW * 0.86;
      const btnH = u * 0.12;
      const btnX = cx - btnW / 2;
      const btnY = ctaY + cardH - u * 0.21;

      if (hasQr && qrMatrix) {
        const qrAreaTop = ctaY + u * 0.055 + descH;
        const qrAreaBottom = btnY - u * 0.03;
        const availH = Math.max(u * 0.3, qrAreaBottom - qrAreaTop);
        const qrSize = Math.min(u * 0.39, Math.max(u * 0.24, availH - u * 0.085));
        const qrBlockH = qrSize + u * 0.068;
        const qrTopY = qrAreaTop + Math.max(0, (availH - qrBlockH) / 2);

        drawQrCodeCanvas(ctx, qrMatrix, cx - qrSize / 2, qrTopY, qrSize);

        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.fillStyle = '#FFB37A';
        drawFittedLine(
          ctx,
          qrLabel ? `SCAN · ${qrLabel}` : 'SCAN TO DOWNLOAD',
          cx,
          qrTopY + qrSize + u * 0.024,
          cardW - u * 0.08,
          700,
          u * 0.024,
          MONO,
        );
      }

      ctx.save();
      ctx.translate(cx, btnY + btnH / 2);
      ctx.scale(pulse, pulse);
      ctx.translate(-cx, -(btnY + btnH / 2));
      roundRectPath(ctx, btnX, btnY, btnW, btnH, Math.round(u * 0.034));
      ctx.fillStyle = palette.accent;
      ctx.fill();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#FFFFFF';
      drawFittedLine(ctx, ctaText.trim() || `Download v${APP_VERSION}`, cx, btnY + btnH / 2, btnW - 20, 800, u * 0.036, SANS);
      ctx.restore();

      if (socialHandle.trim()) {
        ctx.textBaseline = 'top';
        ctx.fillStyle = 'rgba(226, 232, 240, 0.78)';
        drawFittedLine(ctx, socialHandle.trim(), cx, btnY + btnH + u * 0.024, cardW - 16, 600, u * 0.028, MONO);
      }
      ctx.restore();
    }

    // Samsung One UI 3-button system navigation bar on dark lock screen
    drawSamsungNavBar('rgba(255, 255, 255, 0.58)');

    if (activeKey && padAlpha > 0.2) {
      drawTouchPointer(ctx, activeKeyX, activeKeyY, u, {
        visibleAlpha: padAlpha,
        pressProgress: activePress,
        rippleColor: palette.accent,
      });
    }
  }

  } // End !useRealScreenCapture

  // Subtle top glass specular reflection sheen on the smartphone screen
  if (!useRealScreenCapture) {
    const sheen = ctx.createLinearGradient(sx, sy, sx + sw * 0.75, sy + sh * 0.35);
    sheen.addColorStop(0, 'rgba(255, 255, 255, 0.07)');
    sheen.addColorStop(0.5, 'rgba(255, 255, 255, 0.01)');
    sheen.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = sheen;
    ctx.fillRect(sx, sy, sw, sh * 0.4);
  }

  ctx.restore(); // End inner screen clip
  ctx.restore(); // End phone alpha

  // =========================================================================
  // 5B. AUTO-SYNCED BURNED-IN CAPTIONS (Amharic / English · Live & Export)
  // =========================================================================
  if (captionMode !== 'off') {
    const rawCaptionLine = captionLinesByScene?.[scene.id] ?? '';
    const cue = getActiveCaptionCue(rawCaptionLine, localT);
    if (cue && cue.text) {
      const capFadeIn = easeOutCubic(clamp01(localT / 0.1));
      const capFadeOut =
        sceneIndex === activeScenes.length - 1
          ? 1
          : 1 - easeInOutCubic(clamp01((localT - 0.93) / 0.07));
      const capAlpha = clamp01(capFadeIn * capFadeOut);

      if (capAlpha > 0.02) {
        const capFontSize = Math.max(
          15,
          Math.round(unit * (isPortrait ? 0.029 : isSquare ? 0.025 : 0.027)),
        );
        const capLineH = Math.round(capFontSize * 1.32);
        const capPadX = Math.round(unit * 0.028);
        const capPadY = Math.round(unit * 0.018);

        const maxBoxW = isPortrait
          ? Math.round(W * 0.9)
          : Math.max(240, Math.round(copyW));
        const maxTextW = maxBoxW - capPadX * 2;

        ctx.save();
        ctx.globalAlpha = capAlpha;
        ctx.font = `700 ${capFontSize}px ${SANS}`;

        const lines = wrapTextLines(ctx, cue.text, maxTextW, 2);

        if (lines.length > 0) {
          let widestLine = 0;
          for (const ln of lines) {
            widestLine = Math.max(widestLine, ctx.measureText(ln).width);
          }
          const boxW = Math.min(maxBoxW, Math.round(widestLine + capPadX * 2));
          const boxH = lines.length * capLineH + capPadY * 2;

          const footerSafeTop = H - Math.round(H * (isPortrait ? 0.062 : 0.088));
          const boxX = isPortrait ? Math.round((W - boxW) / 2) : copyX;
          const boxY = Math.max(stageTop + 12, footerSafeTop - boxH);
          const boxRadius = Math.max(10, Math.round(unit * 0.018));

          // Crisp high-contrast dark glass subtitle bar
          ctx.save();
          ctx.shadowColor = 'rgba(0, 0, 0, 0.36)';
          ctx.shadowBlur = Math.round(unit * 0.032);
          ctx.shadowOffsetY = Math.round(unit * 0.008);
          roundRectPath(ctx, boxX, boxY, boxW, boxH, boxRadius);
          ctx.fillStyle = 'rgba(6, 12, 26, 0.88)';
          ctx.fill();
          ctx.restore();

          roundRectPath(ctx, boxX, boxY, boxW, boxH, boxRadius);
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
          ctx.lineWidth = 1.25;
          ctx.stroke();

          // Subtle progress accent underline along bottom of caption bar
          const progBarW = Math.max(12, Math.round((boxW - boxRadius * 1.4) * clamp01(cue.chunkProgress)));
          const progBarH = Math.max(2.5, Math.round(unit * 0.0038));
          roundRectPath(
            ctx,
            boxX + boxRadius * 0.7,
            boxY + boxH - progBarH - 2,
            progBarW,
            progBarH,
            progBarH / 2,
          );
          ctx.fillStyle = palette.accent;
          ctx.fill();

          // Render wrapped caption lines with subtle word-by-word highlight
          ctx.textBaseline = 'top';
          ctx.textAlign = 'left';
          const allWords = lines.join(' ').split(/\s+/).filter(Boolean);
          const activeWordIdx = Math.min(
            Math.max(0, allWords.length - 1),
            Math.floor(clamp01(cue.chunkProgress) * allWords.length),
          );

          let globalWordCursor = 0;
          lines.forEach((line, lineIdx) => {
            const ly = boxY + capPadY + lineIdx * capLineH;
            const lineWords = line.split(/\s+/).filter(Boolean);
            const lineTotalW = ctx.measureText(line).width;
            let wx = isPortrait ? boxX + (boxW - lineTotalW) / 2 : boxX + capPadX;
            const spaceW = ctx.measureText(' ').width;

            lineWords.forEach((word) => {
              if (globalWordCursor === activeWordIdx) {
                ctx.fillStyle = '#FFD19E';
              } else if (globalWordCursor < activeWordIdx) {
                ctx.fillStyle = '#FFFFFF';
              } else {
                ctx.fillStyle = 'rgba(226, 232, 240, 0.84)';
              }
              ctx.fillText(word, wx, ly);
              wx += ctx.measureText(word).width + spaceW;
              globalWordCursor += 1;
            });
          });
        }
        ctx.restore();
      }
    }
  }

  // =========================================================================
  // 6. BOTTOM FOOTER INDICATOR (Clean Unboxed Editorial Metadata)
  // =========================================================================
  const footerY = H - Math.round(H * 0.028);
  ctx.save();
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = outerSubColor;
  drawFittedLine(
    ctx,
    `${scene.indexLabel} / ${String(activeScenes.length).padStart(2, '0')} · ${scene.shortTitle}`,
    padX,
    footerY,
    contentW * 0.58,
    600,
    Math.round(unit * 0.019),
    MONO,
  );

  ctx.textAlign = 'right';
  drawFittedLine(
    ctx,
    socialHandle.trim() || APP_NAME,
    W - padX,
    footerY,
    contentW * 0.36,
    600,
    Math.round(unit * 0.019),
    MONO,
  );
  ctx.restore();
}
