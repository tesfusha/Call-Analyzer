import { APP_NAME, APP_TELEGRAM_HANDLE, APP_VERSION } from '@/src/lib/appInfo';
import {
  drawFramedRealScreenOverlay,
  getActiveCaptionCue,
  type PromoCaptionMode,
  type PromoQrMatrix,
} from '@/src/lib/promoKit';

export type PromoExplainerPackId = 'highEnergy' | 'engaging' | 'defaultDemo';

export type PromoExplainerSceneId =
  | 'exp_he_spark'
  | 'exp_he_triplet'
  | 'exp_he_signature'
  | 'exp_he_outro'
  | 'exp_eng_station_log'
  | 'exp_eng_station_birr'
  | 'exp_eng_station_wish'
  | 'exp_eng_pullback'
  | 'exp_def_hook'
  | 'exp_def_typing_search'
  | 'exp_def_schedule_wish'
  | 'exp_def_close';

export interface PromoExplainerSceneDef {
  id: PromoExplainerSceneId;
  shortTitle: string;
  styleTag: string;
  durationSec: number;
  summary: string;
}

export interface PromoExplainerPackDef {
  id: PromoExplainerPackId;
  title: string;
  shortLabel: string;
  skillName: 'explainer-high-energy' | 'explainer-engaging' | 'explainer-default';
  tagline: string;
  defaultHeadline: string;
  scenes: PromoExplainerSceneDef[];
}

export const PROMO_EXPLAINER_SCENE_CATALOG: Record<PromoExplainerSceneId, PromoExplainerSceneDef> = {
  exp_he_spark: {
    id: 'exp_he_spark',
    shortTitle: 'Spark Flood & Slam',
    styleTag: '128 BPM · spark-flood',
    durationSec: 3.6,
    summary: 'Dark technical grid ignites into Daily Calls, Exact Talk Time, Ride 8294 & Smart Alerts hook',
  },
  exp_he_triplet: {
    id: 'exp_he_triplet',
    shortTitle: 'Kinetic Triplet',
    styleTag: '128 BPM · beat-triplet',
    durationSec: 3.6,
    summary: 'Beat-locked trio: 42m w/ DAWIT & 14 CALLS, USAGE + RIDE 8294 / DELIVERY, and 8 AM RECAP + QUIET',
  },
  exp_he_signature: {
    id: 'exp_he_signature',
    shortTitle: '3D Field & UI Tap',
    styleTag: '128 BPM · micro-moment',
    durationSec: 4.0,
    summary: 'Rippling 3D prism field + tilted card flipping Dual-SIM usage, 8 AM Recap, Schedule +15m & Wishes',
  },
  exp_he_outro: {
    id: 'exp_he_outro',
    shortTitle: 'Morph Ring & QR Close',
    styleTag: '128 BPM · morph-lockup',
    durationSec: 4.0,
    summary: 'Ring pulse collapses into brand dot, Telegram CTA pill, and scannable QR lockup',
  },
  exp_eng_station_log: {
    id: 'exp_eng_station_log',
    shortTitle: 'Station 1 · Talk Time & Recap',
    styleTag: 'One-Take · station-1',
    durationSec: 4.0,
    summary: 'Hero orange orb activates Dawit Bekele (42m 10s · 14 calls) + 8 AM Yesterday Recap & 10m Check-In',
  },
  exp_eng_station_birr: {
    id: 'exp_eng_station_birr',
    shortTitle: 'Station 2 · Usage & Ride 8294',
    styleTag: 'One-Take · station-2',
    durationSec: 4.0,
    summary: 'Hero orb glides across ETC/Safaricom Usage Packages + 1-tap Ride 8294, Yango 8610 & Delivery',
  },
  exp_eng_station_wish: {
    id: 'exp_eng_station_wish',
    shortTitle: 'Station 3 · Wishes & Quiet +15m',
    styleTag: 'One-Take · station-3',
    durationSec: 4.0,
    summary: 'Orb bounces onto 7 AM Pre-Filled Social Wishes (SMS/WA/TG/IG), Selamawit 28d Quiet & +15m Schedule',
  },
  exp_eng_pullback: {
    id: 'exp_eng_pullback',
    shortTitle: 'Full Course Pull-Out',
    styleTag: 'One-Take · world-reveal',
    durationSec: 4.0,
    summary: 'Camera zooms out to reveal the entire connected workflow path + Telegram QR',
  },
  exp_def_hook: {
    id: 'exp_def_hook',
    shortTitle: 'Editorial Camera Push',
    styleTag: 'Demo · push-in',
    durationSec: 4.2,
    summary: 'Editorial push into talk time per person, daily calls, Ride 8294, usage, recap & smart alerts',
  },
  exp_def_typing_search: {
    id: 'exp_def_typing_search',
    shortTitle: 'Macro Search & Talk Time',
    styleTag: 'Demo · macro-type',
    durationSec: 5.2,
    summary: 'Macro search reveals Dawit Bekele (42m 10s · 10m Check-In) & Selamawit Tadesse (28d Quiet)',
  },
  exp_def_schedule_wish: {
    id: 'exp_def_schedule_wish',
    shortTitle: 'Macro Schedule, Recap & Wish',
    styleTag: 'Demo · macro-action',
    durationSec: 5.2,
    summary: 'Up-close 8 AM Yesterday Recap, +15m callback schedule & 1-tap SMS/WhatsApp/TG/IG wishes',
  },
  exp_def_close: {
    id: 'exp_def_close',
    shortTitle: 'Studio Brand & QR Close',
    styleTag: 'Demo · clean-close',
    durationSec: 5.4,
    summary: `Calm studio pull-back to Call Analyzer ETH v${APP_VERSION}, privacy shield & QR`,
  },
};

export const PROMO_EXPLAINER_PACKS: ReadonlyArray<PromoExplainerPackDef> = [
  {
    id: 'highEnergy',
    title: '01. High-Energy Hype Reel (15s)',
    shortLabel: 'High-Energy 15s',
    skillName: 'explainer-high-energy',
    tagline: 'Beat-locked kinetic type, spark flood, 3D field & UI micro-moment built for Reels & TikTok.',
    defaultHeadline: 'EVERY CALL. EVERY BIRR.',
    scenes: [
      PROMO_EXPLAINER_SCENE_CATALOG.exp_he_spark,
      PROMO_EXPLAINER_SCENE_CATALOG.exp_he_triplet,
      PROMO_EXPLAINER_SCENE_CATALOG.exp_he_signature,
      PROMO_EXPLAINER_SCENE_CATALOG.exp_he_outro,
    ],
  },
  {
    id: 'engaging',
    title: '02. One-Take Workflow Journey (16s)',
    shortLabel: 'One-Take Story',
    skillName: 'explainer-engaging',
    tagline: 'Continuous one-take camera following a single hero orb across call logs, ETB tariffs & holiday wishes.',
    defaultHeadline: 'From Ring to Clear Insight.',
    scenes: [
      PROMO_EXPLAINER_SCENE_CATALOG.exp_eng_station_log,
      PROMO_EXPLAINER_SCENE_CATALOG.exp_eng_station_birr,
      PROMO_EXPLAINER_SCENE_CATALOG.exp_eng_station_wish,
      PROMO_EXPLAINER_SCENE_CATALOG.exp_eng_pullback,
    ],
  },
  {
    id: 'defaultDemo',
    title: '03. Up-Close Product Demo (20s)',
    shortLabel: 'Product Demo',
    skillName: 'explainer-default',
    tagline: 'Clean editorial demo: smooth camera push-ins, macro live typing search, scheduling & QR close.',
    defaultHeadline: 'Every Ethiopian call, decoded.',
    scenes: [
      PROMO_EXPLAINER_SCENE_CATALOG.exp_def_hook,
      PROMO_EXPLAINER_SCENE_CATALOG.exp_def_typing_search,
      PROMO_EXPLAINER_SCENE_CATALOG.exp_def_schedule_wish,
      PROMO_EXPLAINER_SCENE_CATALOG.exp_def_close,
    ],
  },
];

export function getPromoExplainerPackById(id: PromoExplainerPackId): PromoExplainerPackDef {
  return PROMO_EXPLAINER_PACKS.find((p) => p.id === id) ?? PROMO_EXPLAINER_PACKS[0];
}

export function isPromoExplainerSceneId(id: string): id is PromoExplainerSceneId {
  return Object.prototype.hasOwnProperty.call(PROMO_EXPLAINER_SCENE_CATALOG, id);
}

export const AMHARIC_EXPLAINER_SCENE_LINES: Record<PromoExplainerSceneId, string> = {
  exp_he_spark: 'ኮል አናላይዘር ኢትዮጵያ — ከዳዊት በቀለ ጋር ያወሩትን ደቂቃ፣ የዕለት ጥሪ፣ ራይድ 8294 እና ወጪ በቅጽበት ይዩ!',
  exp_he_triplet: '42 ደቂቃ የጥሪ ጊዜ፣ የUsage ፓኬጅ እና ራይድ 8294፣ በ8 AM የትናንት ማጠቃለያ እና ዝም ያሉ ወዳጆች!',
  exp_he_signature: 'የኢትዮ ቴሌኮም እና ሳፋሪኮም Usage፣ የ10 ደቂቃ Check-In እና 1-ንክኪ ምኞት በአንድ ገጽታ።',
  exp_he_outro: 'ኮል አናላይዘር ኢትዮጵያ — ዛሬውኑ በቴሌግራም በነጻ ያውርዱት!',
  exp_eng_station_log: 'ከዳዊት በቀለ ጋር 42m 10s እና 14 የዕለት ጥሪዎች፤ የ8 AM የትናንት ማጠቃለያ እና የ10m Check-In አብሮ ይታያል።',
  exp_eng_station_birr: 'የሁለቱንም ሲም የUsage ብር ወጪ ሲከታተሉ፣ ራይድ 8294፣ ያንጎ 8610 እና ዴሊቨሪ በ1 ንክኪ ይደውሉ።',
  exp_eng_station_wish: 'በ7 AM የተዘጋጀ ምኞት በSMS/WhatsApp/Telegram ይላኩ፤ የSelamawit 28d ዝምታ እና +15m ቀጠሮ አይርሱ።',
  exp_eng_pullback: 'ከጥሪ ጊዜ እስከ ትናንት ማጠቃለያ፣ ራይድ እና ቀጠሮ — ሁሉም በአንድ የተሳሰረ ዘመናዊ ገጽታ።',
  exp_def_hook: 'የጥሪ ጊዜ፣ የዕለት ጥሪዎች፣ ራይድ 8294፣ Usage፣ የ8 AM ማጠቃለያ እና ዝም ያሉ ወዳጆች በአንድ ቦታ።',
  exp_def_typing_search: 'ዳዊት ወይም ሰላማዊትን ሲፈልጉ ትክክለኛ የንግግር ደቂቃ፣ 28d ዝምታ እና የUsage ብር ወዲያው ይታያል።',
  exp_def_schedule_wish: 'ጠዋት 8:00 AM የትናንት ማጠቃለያ፣ +15 ደቂቃ ቀጠሮ እና 1-ንክኪ SMS/WhatsApp/TG ምኞት በቅጽበት።',
  exp_def_close: 'ኮል አናላይዘር ኢትዮጵያ — መቶ በመቶ የግል መረጃ ጥበቃ። አሁኑኑ ይጫኑት!',
};

export const ENGLISH_EXPLAINER_SCENE_LINES: Record<PromoExplainerSceneId, string> = {
  exp_he_spark: 'Call Analyzer Ethiopia — exact talk time, daily calls, Ride 8294, and smart alerts at speed.',
  exp_he_triplet: '42m with Dawit & 14 daily calls. Usage packages & Ride 8294/Delivery. 8 AM recap & local vault.',
  exp_he_signature: 'Compare ETC & Safaricom usage, check yesterday’s 25 calls, and arm +15m callbacks in one view.',
  exp_he_outro: `Download Call Analyzer Ethiopia v${APP_VERSION} free on Telegram today.`,
  exp_eng_station_log: 'See 42m 10s with Dawit Bekele, 14 daily calls, 8 AM yesterday recap & 10m unanswered check-in.',
  exp_eng_station_birr: 'Slide through Dual-SIM ETB usage while calling Ride 8294, Yango 8610, or food delivery in one tap.',
  exp_eng_station_wish: 'Spot 28-day quiet contacts like Selamawit, schedule +15m callbacks & send pre-filled SMS/WA/TG wishes.',
  exp_eng_pullback: 'Talk time, daily calls, Ride, yesterday recap, quiet friends & smart alerts in one workflow.',
  exp_def_hook: 'Every answer decoded: talk time per person, daily calls, Ride 8294, usage, recap & smart alerts.',
  exp_def_typing_search: 'Search Dawit or Selamawit to see 42m 10s talked, 28d quiet status & 10m missed check-ins.',
  exp_def_schedule_wish: 'Check 8 AM yesterday recap (25 calls · 5 missed), schedule +15m & send SMS/WhatsApp/TG/IG wishes.',
  exp_def_close: `Call Analyzer Ethiopia v${APP_VERSION} — 100% private on-device. Scan to get started.`,
};

export interface RenderExplainerFrameParams {
  ctx: CanvasRenderingContext2D;
  width: number;
  height: number;
  tSec: number;
  totalDurationSec: number;
  sceneId: PromoExplainerSceneId;
  sceneIndex: number;
  sceneCount: number;
  localT: number;
  isBrightPalette: boolean;
  headline: string;
  ctaText: string;
  socialHandle: string;
  logoImage: HTMLImageElement | null;
  captionMode?: PromoCaptionMode;
  captionText?: string;
  showEndCardQr?: boolean;
  qrMatrix?: PromoQrMatrix | null;
  qrLabel?: string;
  realScreenMedia?: CanvasImageSource | null;
  realScreenMaskPrivacy?: boolean;
}

const SANS = '"Plus Jakarta Sans", system-ui, -apple-system, sans-serif';
const MONO = '"JetBrains Mono", ui-monospace, monospace';

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function easeOutCubic(t: number): number {
  const x = clamp01(t);
  return 1 - Math.pow(1 - x, 3);
}

function easeOutExpo(t: number): number {
  const x = clamp01(t);
  return x >= 1 ? 1 : 1 - Math.pow(2, -10 * x);
}

function easeInOutCubic(t: number): number {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

function easeOutBack(t: number): number {
  const x = clamp01(t);
  const c1 = 1.65;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
}

function roundRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  const radius = Math.max(0, Math.min(r, w / 2, h / 2));
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function ellipsize(ctx: CanvasRenderingContext2D, text: string, maxW: number): string {
  if (maxW <= 0) return '';
  if (ctx.measureText(text).width <= maxW) return text;
  let s = text;
  while (s.length > 1 && ctx.measureText(`${s}…`).width > maxW) {
    s = s.slice(0, -1);
  }
  return `${s.trimEnd()}…`;
}

function drawFittedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxW: number,
  weight: number,
  size: number,
  family: string,
): void {
  let activeSize = Math.max(10, Math.round(size));
  const minSize = Math.max(10, Math.round(size * 0.58));
  ctx.font = `${weight} ${activeSize}px ${family}`;
  const measured = ctx.measureText(text).width;
  if (measured > maxW && measured > 0) {
    activeSize = Math.max(minSize, Math.floor(activeSize * (maxW / measured)));
    ctx.font = `${weight} ${activeSize}px ${family}`;
  }
  ctx.fillText(ellipsize(ctx, text, maxW), x, y);
}

function drawGridStage(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  dark: boolean,
  gridAlpha = 0.08,
): void {
  const grad = ctx.createLinearGradient(0, 0, 0, H);
  if (dark) {
    grad.addColorStop(0, '#070B14');
    grad.addColorStop(1, '#0D1528');
  } else {
    grad.addColorStop(0, '#F7F9FC');
    grad.addColorStop(1, '#E9EFF7');
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  ctx.save();
  ctx.strokeStyle = dark
    ? `rgba(255,255,255,${gridAlpha})`
    : `rgba(8,36,107,${gridAlpha * 0.85})`;
  ctx.lineWidth = 1;
  const step = Math.max(36, Math.round(Math.min(W, H) * 0.065));
  for (let x = step; x < W; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, H);
    ctx.stroke();
  }
  for (let y = step; y < H; y += step) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }
  ctx.restore();
}

function drawQrBox(
  ctx: CanvasRenderingContext2D,
  matrix: PromoQrMatrix,
  x: number,
  y: number,
  size: number,
): void {
  const pad = Math.round(size * 0.085);
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.22)';
  ctx.shadowBlur = Math.round(size * 0.09);
  roundRectPath(ctx, x, y, size, size, Math.round(size * 0.08));
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.restore();

  const cell = (size - pad * 2) / matrix.size;
  ctx.fillStyle = '#08246B';
  for (let r = 0; r < matrix.size; r += 1) {
    for (let c = 0; c < matrix.size; c += 1) {
      if (matrix.data[r * matrix.size + c]) {
        ctx.fillRect(
          x + pad + c * cell,
          y + pad + r * cell,
          Math.ceil(cell),
          Math.ceil(cell),
        );
      }
    }
  }
}

function drawExplainerCaption(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  unit: number,
  localT: number,
  rawText: string,
): void {
  const cue = getActiveCaptionCue(rawText, localT);
  if (!cue || !cue.text) return;

  ctx.save();
  const fontSize = Math.max(15, Math.round(unit * 0.027));
  ctx.font = `700 ${fontSize}px ${SANS}`;
  const maxW = Math.round(W * 0.84);
  const words = cue.text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let cur = '';
  for (const w of words) {
    const cand = cur ? `${cur} ${w}` : w;
    if (ctx.measureText(cand).width <= maxW) cur = cand;
    else {
      if (cur) lines.push(cur);
      cur = w;
    }
  }
  if (cur) lines.push(cur);
  const clipped = lines.slice(0, 2);

  const lineH = Math.round(fontSize * 1.32);
  const padX = Math.round(unit * 0.028);
  const padY = Math.round(unit * 0.016);
  const widest = clipped.reduce((m, l) => Math.max(m, ctx.measureText(l).width), 0);
  const boxW = Math.min(Math.round(W * 0.92), Math.round(widest + padX * 2));
  const boxH = clipped.length * lineH + padY * 2;
  const boxX = Math.round((W - boxW) / 2);
  const boxY = Math.round(H - H * 0.072 - boxH);

  roundRectPath(ctx, boxX, boxY, boxW, boxH, Math.round(unit * 0.018));
  ctx.fillStyle = 'rgba(6, 12, 26, 0.88)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.16)';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  ctx.fillStyle = '#FFFFFF';
  clipped.forEach((ln, idx) => {
    ctx.fillText(ln, W / 2, boxY + padY + idx * lineH);
  });
  ctx.restore();
}

// ===========================================================================
// CAMPAIGN 1: HIGH-ENERGY EXPLAINER (128 BPM beat-locked motion graphics)
// ===========================================================================
function drawHighEnergySpark(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  unit: number,
  localT: number,
  headline: string,
): void {
  // Phase 1: Spark & horizontal hairline (0..0.34)
  // Phase 2: Full-screen orange flood -> brand navy slam (0.34..1.0)
  const lineGrow = easeOutExpo(clamp01(localT / 0.24));
  const floodT = easeInOutCubic(clamp01((localT - 0.28) / 0.2));
  const slamT = easeOutExpo(clamp01((localT - 0.45) / 0.26));
  const dotDetachT = easeOutBack(clamp01((localT - 0.72) / 0.24));

  drawGridStage(ctx, W, H, true, 0.09);

  if (floodT < 1) {
    // Glowing spark & expanding horizontal hairline
    const lineW = W * 0.76 * lineGrow;
    const lineH = lerp(Math.max(3, unit * 0.005), H, floodT);
    ctx.save();
    ctx.fillStyle = '#FF6A00';
    ctx.fillRect(W / 2 - lineW / 2, H / 2 - lineH / 2, lineW, lineH);
    if (floodT < 0.15) {
      ctx.textAlign = 'center';
      ctx.textBaseline = 'bottom';
      ctx.fillStyle = 'rgba(255,255,255,0.82)';
      drawFittedText(
        ctx,
        `${APP_NAME.toUpperCase()} // v${APP_VERSION}`,
        W / 2,
        H / 2 - unit * 0.028,
        W * 0.8,
        700,
        Math.round(unit * 0.022),
        MONO,
      );
    }
    ctx.restore();
  }

  if (floodT > 0.15) {
    ctx.save();
    const bgGrad = ctx.createLinearGradient(0, 0, W, H);
    bgGrad.addColorStop(0, '#08246B');
    bgGrad.addColorStop(1, '#040E2A');
    ctx.globalAlpha = clamp01((floodT - 0.15) / 0.85);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // Subtle diagonal accent stripe
    ctx.fillStyle = 'rgba(255, 106, 0, 0.14)';
    ctx.beginPath();
    ctx.moveTo(0, H * 0.72);
    ctx.lineTo(W, H * 0.42);
    ctx.lineTo(W, H * 0.54);
    ctx.lineTo(0, H * 0.84);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  if (slamT > 0.01) {
    ctx.save();
    const yShift = lerp(unit * 0.07, 0, slamT);
    ctx.globalAlpha = clamp01(slamT * 1.4);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    ctx.fillStyle = '#FFB37A';
    drawFittedText(
      ctx,
      `INTRODUCING — v${APP_VERSION}`,
      W / 2,
      H * 0.37 + yShift,
      W * 0.84,
      700,
      Math.round(unit * 0.024),
      MONO,
    );

    ctx.fillStyle = '#FFFFFF';
    drawFittedText(
      ctx,
      headline.trim() || 'EVERY CALL. EVERY BIRR.',
      W / 2,
      H * 0.48 + yShift,
      W * 0.88,
      900,
      Math.round(unit * 0.088),
      SANS,
    );

    ctx.fillStyle = '#CBD5E1';
    drawFittedText(
      ctx,
      'Daily Calls · Talk Time · Ride 8294 · 8 AM Recap · Wishes',
      W / 2,
      H * 0.57 + yShift,
      W * 0.86,
      600,
      Math.round(unit * 0.028),
      SANS,
    );

    // Detaching orange accent dot carrying eye into next scene
    const dotR = lerp(unit * 0.014, unit * 0.045, dotDetachT);
    const dotY = lerp(H * 0.64, H * 0.71, dotDetachT);
    ctx.beginPath();
    ctx.arc(W / 2, dotY, Math.max(4, dotR), 0, Math.PI * 2);
    ctx.fillStyle = '#FF6A00';
    ctx.fill();
    ctx.restore();
  }
}

function drawHighEnergyTriplet(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  unit: number,
  localT: number,
): void {
  // 3 rapid beat-locked words inside one scene
  const beatIndex = localT < 0.33 ? 0 : localT < 0.66 ? 1 : 2;
  const subT =
    beatIndex === 0
      ? localT / 0.33
      : beatIndex === 1
        ? (localT - 0.33) / 0.33
        : (localT - 0.66) / 0.34;
  const punch = easeOutBack(clamp01(subT / 0.42));

  if (beatIndex === 0) {
    // Beat 1: High-contrast obsidian with giant orange word + outline echo
    ctx.fillStyle = '#090D16';
    ctx.fillRect(0, 0, W, H);

    ctx.save();
    ctx.strokeStyle = 'rgba(255, 106, 0, 0.18)';
    ctx.lineWidth = 2;
    ctx.font = `900 ${Math.round(unit * 0.14)}px ${SANS}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (let row = -2; row <= 2; row += 1) {
      if (row === 0) continue;
      ctx.strokeText('42m WITH DAWIT', W / 2, H / 2 + row * unit * 0.155);
    }
    ctx.translate(W / 2, H / 2);
    ctx.scale(lerp(1.18, 1, punch), lerp(1.18, 1, punch));
    ctx.fillStyle = '#FF6A00';
    drawFittedText(ctx, '42m WITH DAWIT', 0, -unit * 0.02, W * 0.88, 900, Math.round(unit * 0.12), SANS);
    ctx.fillStyle = '#E2E8F0';
    drawFittedText(ctx, '14 Daily Calls · 1h / 3h+ Milestones', 0, unit * 0.095, W * 0.84, 700, Math.round(unit * 0.032), SANS);
    ctx.restore();
  } else if (beatIndex === 1) {
    // Beat 2: Electric Navy with camera viewfinder corner brackets
    ctx.fillStyle = '#08246B';
    ctx.fillRect(0, 0, W, H);

    const pad = Math.round(unit * 0.08);
    const arm = Math.round(unit * 0.06);
    ctx.save();
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = Math.max(3, unit * 0.006);
    // 4 viewfinder brackets
    const corners: Array<[number, number, number, number]> = [
      [pad, pad, 1, 1],
      [W - pad, pad, -1, 1],
      [pad, H - pad, 1, -1],
      [W - pad, H - pad, -1, -1],
    ];
    for (const [cx, cy, sx, sy] of corners) {
      ctx.beginPath();
      ctx.moveTo(cx + sx * arm, cy);
      ctx.lineTo(cx, cy);
      ctx.lineTo(cx, cy + sy * arm);
      ctx.stroke();
    }
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#FFB37A';
    drawFittedText(ctx, `${W} × ${H} · USAGE & SHORT CALLS`, W / 2, pad + arm * 0.45, W * 0.65, 700, Math.round(unit * 0.021), MONO);

    ctx.translate(W / 2, H / 2);
    ctx.scale(lerp(0.86, 1, punch), lerp(0.86, 1, punch));
    ctx.fillStyle = '#FFFFFF';
    drawFittedText(ctx, 'USAGE + RIDE', 0, -unit * 0.02, W * 0.84, 900, Math.round(unit * 0.135), SANS);
    ctx.fillStyle = '#4FA3F7';
    drawFittedText(ctx, 'Ride 8294 · Yango 8610 · Delivery · ETC/SFC', 0, unit * 0.095, W * 0.84, 700, Math.round(unit * 0.032), SANS);
    ctx.restore();
  } else {
    // Beat 3: Clean crisp light cream with deep navy & green check bar
    ctx.fillStyle = '#FFF7F0';
    ctx.fillRect(0, 0, W, H);
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.translate(W / 2, H / 2);
    ctx.scale(lerp(0.88, 1, punch), lerp(0.88, 1, punch));
    ctx.fillStyle = '#08246B';
    drawFittedText(ctx, '8 AM RECAP', 0, -unit * 0.02, W * 0.86, 900, Math.round(unit * 0.135), SANS);
    ctx.fillStyle = '#059669';
    drawFittedText(ctx, 'Quiet Ties · +15m Schedule · 7 AM Wishes · Local', 0, unit * 0.095, W * 0.86, 700, Math.round(unit * 0.029), SANS);
    ctx.restore();
  }
}

function drawHighEnergySignature(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  unit: number,
  localT: number,
): void {
  // Signature 3D rippling dot/cube matrix behind a tilted floating interactive UI card
  drawGridStage(ctx, W, H, true, 0.06);

  ctx.save();
  const cols = 9;
  const rows = 7;
  const spacing = unit * 0.088;
  const startX = W / 2 - ((cols - 1) * spacing) / 2;
  const startY = H / 2 - ((rows - 1) * spacing) / 2;
  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      const dx = c - (cols - 1) / 2;
      const dy = r - (rows - 1) / 2;
      const dist = Math.hypot(dx, dy);
      const wave = Math.sin(localT * 8 - dist * 0.9) * 0.5 + 0.5;
      const s = unit * (0.016 + wave * 0.022);
      const px = startX + c * spacing;
      const py = startY + r * spacing - wave * unit * 0.018;
      ctx.fillStyle = wave > 0.65 ? 'rgba(255,106,0,0.28)' : 'rgba(79,163,247,0.18)';
      roundRectPath(ctx, px - s / 2, py - s / 2, s, s, s * 0.25);
      ctx.fill();
    }
  }
  ctx.restore();

  // Stacked ghost cards + foreground tilted UI micro-moment card
  const cardW = Math.min(W * 0.84, unit * 0.78);
  const cardH = Math.round(unit * 0.44);
  const cardX = W / 2 - cardW / 2;
  const cardY = H / 2 - cardH / 2;
  const tilt = lerp(-0.04, 0.015, easeOutCubic(localT));
  const toggleOn = localT > 0.34;
  const fillP = easeOutExpo(clamp01((localT - 0.38) / 0.36));
  const doneToast = localT > 0.74;

  ctx.save();
  ctx.translate(W / 2, H / 2);
  ctx.rotate(tilt);
  ctx.translate(-W / 2, -H / 2);

  // Two stacked ghost cards
  for (let g = 2; g >= 1; g -= 1) {
    roundRectPath(ctx, cardX + g * 8, cardY + g * 12, cardW, cardH, unit * 0.036);
    ctx.fillStyle = g === 2 ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.09)';
    ctx.fill();
  }

  // Foreground UI card
  roundRectPath(ctx, cardX, cardY, cardW, cardH, unit * 0.038);
  ctx.fillStyle = '#111827';
  ctx.fill();
  ctx.strokeStyle = toggleOn ? '#FF6A00' : 'rgba(255,255,255,0.18)';
  ctx.lineWidth = 2;
  ctx.stroke();

  const pad = Math.round(cardW * 0.08);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#94A3B8';
  drawFittedText(ctx, 'CALL USAGE + SMART ALERTS', cardX + pad, cardY + pad * 0.9, cardW * 0.65, 700, Math.round(unit * 0.02), MONO);

  // Interactive toggle switch on top right
  const swW = Math.round(unit * 0.095);
  const swH = Math.round(unit * 0.05);
  const swX = cardX + cardW - pad - swW;
  const swY = cardY + pad * 0.9 - swH / 2;
  roundRectPath(ctx, swX, swY, swW, swH, swH / 2);
  ctx.fillStyle = toggleOn ? '#FF6A00' : '#334155';
  ctx.fill();
  const knobX = toggleOn ? swX + swW - swH / 2 : swX + swH / 2;
  ctx.beginPath();
  ctx.arc(knobX, swY + swH / 2, swH * 0.36, 0, Math.PI * 2);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();

  // Spend headline + bar
  const etbVal = (fillP * 142.8).toFixed(2);
  ctx.fillStyle = '#FFFFFF';
  drawFittedText(ctx, `14 calls · ${etbVal} ETB`, cardX + pad, cardY + cardH * 0.45, cardW - pad * 2, 900, Math.round(unit * 0.056), SANS);

  const barW = cardW - pad * 2;
  const barH = Math.round(unit * 0.026);
  const barY = cardY + cardH * 0.64;
  roundRectPath(ctx, cardX + pad, barY, barW, barH, barH / 2);
  ctx.fillStyle = 'rgba(255,255,255,0.12)';
  ctx.fill();
  roundRectPath(ctx, cardX + pad, barY, Math.max(barH, barW * fillP), barH, barH / 2);
  ctx.fillStyle = '#FF6A00';
  ctx.fill();

  // Status badge / Done toast
  ctx.fillStyle = doneToast ? '#10B981' : '#94A3B8';
  drawFittedText(
    ctx,
    doneToast ? 'Done ✓  42m w/ Dawit, Ride 8294 & 8 AM Recap' : 'Syncing 10m Check-In & Quiet Contacts...',
    cardX + pad,
    cardY + cardH * 0.83,
    cardW - pad * 2,
    700,
    Math.round(unit * 0.024),
    SANS,
  );
  ctx.restore();
}

function drawExplainerOutro(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  unit: number,
  localT: number,
  isBright: boolean,
  ctaText: string,
  socialHandle: string,
  logoImage: HTMLImageElement | null,
  showEndCardQr: boolean,
  qrMatrix: PromoQrMatrix | null,
  qrLabel: string,
): void {
  drawGridStage(ctx, W, H, !isBright, 0.06);
  const pop = easeOutBack(clamp01(localT / 0.35));
  const reveal = easeOutCubic(clamp01((localT - 0.18) / 0.3));
  const hasQr = Boolean(showEndCardQr && qrMatrix && qrMatrix.size > 0);

  const logoSize = Math.round(lerp(unit * 0.24, unit * 0.16, pop));
  const logoY = Math.round(H * (hasQr ? 0.24 : 0.34));

  // Expanding pulse ring
  if (localT < 0.55) {
    ctx.save();
    ctx.strokeStyle = `rgba(255,106,0,${(1 - localT / 0.55) * 0.65})`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(W / 2, logoY, logoSize * (0.55 + localT * 1.4), 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  ctx.save();
  roundRectPath(
    ctx,
    W / 2 - logoSize / 2,
    logoY - logoSize / 2,
    logoSize,
    logoSize,
    Math.round(logoSize * 0.26),
  );
  ctx.fillStyle = '#08246B';
  ctx.fill();
  if (logoImage) {
    ctx.save();
    roundRectPath(
      ctx,
      W / 2 - logoSize / 2,
      logoY - logoSize / 2,
      logoSize,
      logoSize,
      Math.round(logoSize * 0.26),
    );
    ctx.clip();
    ctx.drawImage(logoImage, W / 2 - logoSize / 2, logoY - logoSize / 2, logoSize, logoSize);
    ctx.restore();
  } else {
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#FFFFFF';
    drawFittedText(ctx, 'CA', W / 2, logoY, logoSize * 0.68, 800, Math.round(logoSize * 0.42), SANS);
  }
  ctx.restore();

  ctx.save();
  ctx.globalAlpha = reveal;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = isBright ? '#08246B' : '#FFFFFF';
  drawFittedText(ctx, APP_NAME, W / 2, logoY + logoSize * 0.82, W * 0.86, 800, Math.round(unit * 0.056), SANS);
  ctx.fillStyle = '#FF6A00';
  drawFittedText(
    ctx,
    `v${APP_VERSION} · 100% PRIVATE ON-DEVICE`,
    W / 2,
    logoY + logoSize * 0.82 + unit * 0.055,
    W * 0.84,
    700,
    Math.round(unit * 0.022),
    MONO,
  );

  let ctaY = logoY + logoSize * 0.82 + unit * 0.145;
  if (hasQr && qrMatrix) {
    const qrBox = Math.round(Math.min(unit * 0.28, H * 0.2));
    const qx = Math.round(W / 2 - qrBox / 2);
    const qy = Math.round(logoY + logoSize * 0.82 + unit * 0.095);
    drawQrBox(ctx, qrMatrix, qx, qy, qrBox);
    ctaY = qy + qrBox + unit * 0.065;
  }

  const pillW = Math.min(W * 0.78, unit * 0.66);
  const pillH = Math.round(unit * 0.084);
  roundRectPath(ctx, W / 2 - pillW / 2, ctaY - pillH / 2, pillW, pillH, pillH / 2);
  ctx.fillStyle = '#FF6A00';
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  drawFittedText(
    ctx,
    ctaText.trim() || `Download v${APP_VERSION} on Telegram`,
    W / 2,
    ctaY,
    pillW * 0.86,
    800,
    Math.round(unit * 0.028),
    SANS,
  );

  ctx.fillStyle = isBright ? '#4B5563' : '#94A3B8';
  drawFittedText(
    ctx,
    qrLabel || socialHandle || APP_TELEGRAM_HANDLE,
    W / 2,
    ctaY + pillH * 0.85,
    W * 0.84,
    700,
    Math.round(unit * 0.022),
    MONO,
  );
  ctx.restore();
}

// ===========================================================================
// CAMPAIGN 2: ONE-TAKE ENGAGING EXPLAINER (continuous hero orb journey)
// ===========================================================================
function drawOneTakeJourney(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  unit: number,
  sceneId: PromoExplainerSceneId,
  localT: number,
  isBright: boolean,
  headline: string,
  ctaText: string,
  socialHandle: string,
  logoImage: HTMLImageElement | null,
  showEndCardQr: boolean,
  qrMatrix: PromoQrMatrix | null,
  qrLabel: string,
): void {
  drawGridStage(ctx, W, H, !isBright, 0.07);

  if (sceneId === 'exp_eng_pullback') {
    const zoomOutT = easeInOutCubic(clamp01(localT / 0.45));
    const endReveal = easeOutCubic(clamp01((localT - 0.35) / 0.35));

    if (zoomOutT < 0.92) {
      ctx.save();
      ctx.globalAlpha = 1 - zoomOutT;
      ctx.translate(W / 2, H / 2);
      const sc = lerp(1.0, 0.36, zoomOutT);
      ctx.scale(sc, sc);
      ctx.translate(-W / 2, -H / 2);

      // Connected 3-station map mini overview
      ctx.strokeStyle = '#FF6A00';
      ctx.lineWidth = 6;
      ctx.setLineDash([12, 10]);
      ctx.beginPath();
      ctx.moveTo(W * 0.16, H * 0.32);
      ctx.bezierCurveTo(W * 0.45, H * 0.25, W * 0.55, H * 0.65, W * 0.84, H * 0.48);
      ctx.stroke();
      ctx.setLineDash([]);

      [
        { x: W * 0.22, y: H * 0.32, label: '1. Talk & Recap' },
        { x: W * 0.5, y: H * 0.5, label: '2. Usage & Ride' },
        { x: W * 0.78, y: H * 0.48, label: '3. Wishes & +15m' },
      ].forEach((st) => {
        roundRectPath(ctx, st.x - unit * 0.16, st.y - unit * 0.09, unit * 0.32, unit * 0.18, 22);
        ctx.fillStyle = isBright ? '#FFFFFF' : '#161D2F';
        ctx.fill();
        ctx.strokeStyle = '#FF6A00';
        ctx.lineWidth = 3;
        ctx.stroke();
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = isBright ? '#08246B' : '#FFFFFF';
        drawFittedText(ctx, st.label, st.x, st.y, unit * 0.28, 800, Math.round(unit * 0.036), SANS);
      });
      ctx.restore();
    }

    if (endReveal > 0.01) {
      ctx.save();
      ctx.globalAlpha = endReveal;
      drawExplainerOutro(
        ctx,
        W,
        H,
        unit,
        clamp01((localT - 0.25) / 0.75),
        isBright,
        ctaText,
        socialHandle,
        logoImage,
        showEndCardQr,
        qrMatrix,
        qrLabel,
      );
      ctx.restore();
    }
    return;
  }

  // Stations 1..3: Hero orange orb moves smoothly across active UI station
  const cardW = Math.min(W * 0.86, unit * 0.82);
  const cardH = Math.round(unit * 0.46);
  const cardX = Math.round((W - cardW) / 2);
  const cardY = Math.round(H * 0.34);

  // Connecting trajectory rail entering & leaving the station
  ctx.save();
  ctx.strokeStyle = isBright ? 'rgba(8,36,107,0.18)' : 'rgba(255,255,255,0.16)';
  ctx.lineWidth = 4;
  ctx.setLineDash([10, 8]);
  ctx.beginPath();
  ctx.moveTo(0, cardY + cardH * 0.5);
  ctx.lineTo(W, cardY + cardH * 0.5);
  ctx.stroke();
  ctx.restore();

  // Headline kicker above station
  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#FF6A00';
  drawFittedText(
    ctx,
    headline.trim() || 'FROM RING TO CLEAR INSIGHT',
    W / 2,
    cardY - unit * 0.11,
    W * 0.86,
    700,
    Math.round(unit * 0.025),
    MONO,
  );
  ctx.restore();

  // Station Card Surface
  roundRectPath(ctx, cardX, cardY, cardW, cardH, unit * 0.042);
  ctx.fillStyle = isBright ? '#FFFFFF' : '#131B2E';
  ctx.fill();
  ctx.strokeStyle = isBright ? '#DDE4EA' : 'rgba(255,255,255,0.14)';
  ctx.lineWidth = 2;
  ctx.stroke();

  const orbP = easeInOutCubic(localT);
  const orbX = lerp(cardX + cardW * 0.14, cardX + cardW * 0.86, orbP);
  const bounce = Math.abs(Math.sin(localT * Math.PI * 2)) * unit * 0.032;
  const orbY = cardY + cardH * 0.72 - bounce;

  const pad = Math.round(cardW * 0.08);
  ctx.save();
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';

  if (sceneId === 'exp_eng_station_log') {
    ctx.fillStyle = '#FF6A00';
    drawFittedText(ctx, 'STATION 01 · TALK TIME & 8 AM RECAP', cardX + pad, cardY + pad * 0.85, cardW - pad * 2, 700, Math.round(unit * 0.021), MONO);
    ctx.fillStyle = isBright ? '#08246B' : '#FFFFFF';
    drawFittedText(ctx, 'Dawit Bekele · 42m 10s (14 Calls)', cardX + pad, cardY + cardH * 0.36, cardW - pad * 2, 800, Math.round(unit * 0.038), SANS);
    ctx.fillStyle = isBright ? '#4B5563' : '#94A3B8';
    drawFittedText(ctx, 'Yesterday 8 AM: 25 calls · 5 missed · 10m Check-In', cardX + pad, cardY + cardH * 0.51, cardW - pad * 2, 600, Math.round(unit * 0.025), SANS);
  } else if (sceneId === 'exp_eng_station_birr') {
    ctx.fillStyle = '#FF6A00';
    drawFittedText(ctx, 'STATION 02 · USAGE + RIDE & DELIVERY', cardX + pad, cardY + pad * 0.85, cardW - pad * 2, 700, Math.round(unit * 0.021), MONO);
    const liveBirr = (orbP * 42.5).toFixed(2);
    ctx.fillStyle = isBright ? '#08246B' : '#FFFFFF';
    drawFittedText(ctx, `${liveBirr} ETB · Ride 8294 · Yango 8610`, cardX + pad, cardY + cardH * 0.36, cardW - pad * 2, 900, Math.round(unit * 0.041), SANS);
    ctx.fillStyle = '#10B981';
    drawFittedText(ctx, 'ETC 28.00 ETB | SFC 14.50 ETB | BeU Delivery', cardX + pad, cardY + cardH * 0.52, cardW - pad * 2, 700, Math.round(unit * 0.023), MONO);
  } else {
    ctx.fillStyle = '#FF6A00';
    drawFittedText(ctx, 'STATION 03 · WISHES, QUIET & SCHEDULE', cardX + pad, cardY + pad * 0.85, cardW - pad * 2, 700, Math.round(unit * 0.021), MONO);
    ctx.fillStyle = isBright ? '#08246B' : '#FFFFFF';
    drawFittedText(ctx, '7 AM Holiday · Selamawit (28d Quiet)', cardX + pad, cardY + cardH * 0.36, cardW - pad * 2, 800, Math.round(unit * 0.039), SANS);
    ctx.fillStyle = orbP > 0.65 ? '#10B981' : isBright ? '#4B5563' : '#94A3B8';
    drawFittedText(
      ctx,
      orbP > 0.65 ? 'Pre-filled SMS/WA/TG/IG + Schedule +15m ✓' : 'Preparing Option A inline wish & callback...',
      cardX + pad,
      cardY + cardH * 0.52,
      cardW - pad * 2,
      700,
      Math.round(unit * 0.024),
      SANS,
    );
  }

  // Interactive track pushed by hero orb
  const trackX = cardX + pad;
  const trackW = cardW - pad * 2;
  const trackY = cardY + cardH * 0.72;
  roundRectPath(ctx, trackX, trackY - 6, trackW, 12, 6);
  ctx.fillStyle = isBright ? '#EEF2F6' : 'rgba(255,255,255,0.12)';
  ctx.fill();
  roundRectPath(ctx, trackX, trackY - 6, Math.max(12, orbX - trackX), 12, 6);
  ctx.fillStyle = '#FF6A00';
  ctx.fill();

  // Glowing Hero Call Orb
  const orbR = Math.round(unit * 0.032);
  ctx.shadowColor = 'rgba(255,106,0,0.55)';
  ctx.shadowBlur = Math.round(unit * 0.035);
  ctx.beginPath();
  ctx.arc(orbX, orbY, orbR, 0, Math.PI * 2);
  ctx.fillStyle = '#FF6A00';
  ctx.fill();
  ctx.shadowColor = 'transparent';
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.restore();
}

// ===========================================================================
// CAMPAIGN 3: DEFAULT PRODUCT DEMO (up-close macro UI walkthrough)
// ===========================================================================
function drawDefaultDemo(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  unit: number,
  sceneId: PromoExplainerSceneId,
  localT: number,
  isBright: boolean,
  headline: string,
  ctaText: string,
  socialHandle: string,
  logoImage: HTMLImageElement | null,
  showEndCardQr: boolean,
  qrMatrix: PromoQrMatrix | null,
  qrLabel: string,
): void {
  if (sceneId === 'exp_def_close') {
    drawExplainerOutro(
      ctx,
      W,
      H,
      unit,
      localT,
      isBright,
      ctaText,
      socialHandle,
      logoImage,
      showEndCardQr,
      qrMatrix,
      qrLabel,
    );
    return;
  }

  drawGridStage(ctx, W, H, !isBright, 0.05);

  if (sceneId === 'exp_def_hook') {
    const pushScale = lerp(0.94, 1.04, easeInOutCubic(localT));
    ctx.save();
    ctx.translate(W / 2, H / 2);
    ctx.scale(pushScale, pushScale);
    ctx.translate(-W / 2, -H / 2);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#FF6A00';
    drawFittedText(
      ctx,
      `${APP_NAME.toUpperCase()} · v${APP_VERSION}`,
      W / 2,
      H * 0.36,
      W * 0.84,
      700,
      Math.round(unit * 0.024),
      MONO,
    );
    ctx.fillStyle = isBright ? '#08246B' : '#FFFFFF';
    drawFittedText(
      ctx,
      headline.trim() || 'Every Ethiopian call, decoded.',
      W / 2,
      H * 0.47,
      W * 0.86,
      800,
      Math.round(unit * 0.068),
      SANS,
    );
    ctx.fillStyle = isBright ? '#4B5563' : '#94A3B8';
    drawFittedText(
      ctx,
      'Talk time, daily calls, Ride 8294, usage, recap & quiet alerts.',
      W / 2,
      H * 0.57,
      W * 0.84,
      600,
      Math.round(unit * 0.026),
      SANS,
    );
    ctx.restore();
    return;
  }

  // Macro UI card close-ups
  const cardW = Math.min(W * 0.88, unit * 0.86);
  const cardH = Math.round(unit * 0.52);
  const cardX = Math.round((W - cardW) / 2);
  const cardY = Math.round(H * 0.28);
  const pad = Math.round(cardW * 0.07);

  ctx.save();
  const glideScale = lerp(0.97, 1.02, easeOutCubic(localT));
  ctx.translate(W / 2, H / 2);
  ctx.scale(glideScale, glideScale);
  ctx.translate(-W / 2, -H / 2);

  roundRectPath(ctx, cardX, cardY, cardW, cardH, unit * 0.042);
  ctx.fillStyle = isBright ? '#FFFFFF' : '#131B2E';
  ctx.fill();
  ctx.strokeStyle = isBright ? '#DDE4EA' : 'rgba(255,255,255,0.16)';
  ctx.lineWidth = 2;
  ctx.stroke();

  if (sceneId === 'exp_def_typing_search') {
    const queryTarget = 'Dawit';
    const typedCount = Math.min(
      queryTarget.length,
      Math.floor(clamp01((localT - 0.14) / 0.42) * (queryTarget.length + 1)),
    );
    const typedText = queryTarget.slice(0, typedCount);

    // Search field
    const sH = Math.round(unit * 0.088);
    roundRectPath(ctx, cardX + pad, cardY + pad, cardW - pad * 2, sH, unit * 0.022);
    ctx.fillStyle = isBright ? '#EEF2F6' : '#0B101B';
    ctx.fill();
    ctx.strokeStyle = '#FF6A00';
    ctx.lineWidth = 1.8;
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = isBright ? '#08246B' : '#FFFFFF';
    const showCaret = Math.floor(localT * 10) % 2 === 0;
    drawFittedText(
      ctx,
      `🔍  ${typedText}${showCaret ? '|' : ''}`,
      cardX + pad + unit * 0.025,
      cardY + pad + sH / 2,
      cardW - pad * 2.5,
      700,
      Math.round(unit * 0.032),
      SANS,
    );

    const resultsReveal = easeOutCubic(clamp01((localT - 0.45) / 0.35));
    const rows = [
      { name: 'Dawit Bekele', sub: '42m 10s talked · 14 calls · 10m Check-In' },
      { name: 'Selamawit Tadesse', sub: '28d Quiet · Usage: ETC + Safaricom · +15m' },
    ];
    rows.forEach((row, idx) => {
      const ry = cardY + pad + sH + unit * 0.04 + idx * unit * 0.125;
      ctx.save();
      ctx.globalAlpha = resultsReveal;
      roundRectPath(ctx, cardX + pad, ry, cardW - pad * 2, unit * 0.105, unit * 0.022);
      ctx.fillStyle = isBright ? '#F8FAFC' : 'rgba(255,255,255,0.06)';
      ctx.fill();
      ctx.fillStyle = isBright ? '#08246B' : '#FFFFFF';
      drawFittedText(ctx, row.name, cardX + pad * 1.4, ry + unit * 0.036, cardW - pad * 3, 800, Math.round(unit * 0.031), SANS);
      ctx.fillStyle = '#FF6A00';
      drawFittedText(ctx, row.sub, cardX + pad * 1.4, ry + unit * 0.072, cardW - pad * 3, 600, Math.round(unit * 0.021), MONO);
      ctx.restore();
    });
  } else {
    // Macro Yesterday Recap, Callback Scheduling & Wish Alert Drawer
    const locked = localT > 0.48;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#FF6A00';
    drawFittedText(ctx, '8 AM RECAP · 7 AM WISHES · +15M SCHEDULE', cardX + pad, cardY + pad * 0.9, cardW - pad * 2, 700, Math.round(unit * 0.02), MONO);

    ctx.fillStyle = isBright ? '#08246B' : '#FFFFFF';
    drawFittedText(ctx, 'Yesterday: 25 calls · 5 missed', cardX + pad, cardY + cardH * 0.34, cardW - pad * 2, 800, Math.round(unit * 0.041), SANS);
    ctx.fillStyle = isBright ? '#4B5563' : '#94A3B8';
    drawFittedText(ctx, 'Ride 8294 · SMS / WhatsApp / TG / IG Wishes', cardX + pad, cardY + cardH * 0.48, cardW - pad * 2, 600, Math.round(unit * 0.024), SANS);

    const btnW = cardW - pad * 2;
    const btnH = Math.round(unit * 0.095);
    const btnY = cardY + cardH * 0.66;
    roundRectPath(ctx, cardX + pad, btnY, btnW, btnH, unit * 0.024);
    ctx.fillStyle = locked ? '#10B981' : '#FF6A00';
    ctx.fill();
    ctx.textAlign = 'center';
    ctx.fillStyle = '#FFFFFF';
    drawFittedText(
      ctx,
      locked ? 'Scheduled +15m & Wish Ready ✓' : 'Schedule +15m & Send Pre-Filled Wish',
      W / 2,
      btnY + btnH / 2,
      btnW * 0.88,
      800,
      Math.round(unit * 0.028),
      SANS,
    );
  }
  ctx.restore();
}

export function renderExplainerFrame(params: RenderExplainerFrameParams): void {
  const {
    ctx,
    width: W,
    height: H,
    tSec,
    totalDurationSec,
    sceneId,
    sceneIndex,
    sceneCount,
    localT,
    isBrightPalette,
    headline,
    ctaText,
    socialHandle,
    logoImage,
    captionMode = 'off',
    captionText = '',
    showEndCardQr = false,
    qrMatrix = null,
    qrLabel = '',
    realScreenMedia = null,
    realScreenMaskPrivacy = true,
  } = params;

  const unit = Math.min(W, H);
  const enter = sceneIndex === 0 && localT < 0.005 ? 1 : easeOutCubic(clamp01(localT / 0.1));
  const exit = 1 - easeOutCubic(clamp01((localT - 0.94) / 0.06));
  const alpha = sceneIndex === sceneCount - 1 ? enter : enter * exit;
  const isOutroScene =
    sceneId === 'exp_he_outro' || sceneId === 'exp_eng_pullback' || sceneId === 'exp_def_close';

  ctx.save();
  if (realScreenMedia && !isOutroScene) {
    drawGridStage(ctx, W, H, !isBrightPalette, 0.06);
    drawFramedRealScreenOverlay({
      ctx,
      width: W,
      height: H,
      media: realScreenMedia,
      maskPrivacy: realScreenMaskPrivacy,
      isBright: isBrightPalette,
      localT,
    });
  } else {
    switch (sceneId) {
      case 'exp_he_spark':
        drawHighEnergySpark(ctx, W, H, unit, localT, headline);
        break;
      case 'exp_he_triplet':
        drawHighEnergyTriplet(ctx, W, H, unit, localT);
        break;
      case 'exp_he_signature':
        drawHighEnergySignature(ctx, W, H, unit, localT);
        break;
      case 'exp_he_outro':
        drawExplainerOutro(
          ctx,
          W,
          H,
          unit,
          localT,
          isBrightPalette,
          ctaText,
          socialHandle,
          logoImage,
          showEndCardQr,
          qrMatrix,
          qrLabel,
        );
        break;
      case 'exp_eng_station_log':
      case 'exp_eng_station_birr':
      case 'exp_eng_station_wish':
      case 'exp_eng_pullback':
        drawOneTakeJourney(
          ctx,
          W,
          H,
          unit,
          sceneId,
          localT,
          isBrightPalette,
          headline,
          ctaText,
          socialHandle,
          logoImage,
          showEndCardQr,
          qrMatrix,
          qrLabel,
        );
        break;
      case 'exp_def_hook':
      case 'exp_def_typing_search':
      case 'exp_def_schedule_wish':
      case 'exp_def_close':
        drawDefaultDemo(
          ctx,
          W,
          H,
          unit,
          sceneId,
          localT,
          isBrightPalette,
          headline,
          ctaText,
          socialHandle,
          logoImage,
          showEndCardQr,
          qrMatrix,
          qrLabel,
        );
        break;
    }
  }

  if (alpha < 0.995) {
    ctx.fillStyle = isBrightPalette
      ? `rgba(238,242,248,${(1 - alpha).toFixed(3)})`
      : `rgba(7,11,20,${(1 - alpha).toFixed(3)})`;
    ctx.fillRect(0, 0, W, H);
  }
  ctx.restore();

  // Top progress bar & clean recipe/style label
  const padX = Math.round(W * 0.055);
  const topY = Math.round(H * 0.036);
  const meta = PROMO_EXPLAINER_SCENE_CATALOG[sceneId];
  ctx.save();
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#FF6A00';
  drawFittedText(
    ctx,
    `${String(sceneIndex + 1).padStart(2, '0')} · ${meta.styleTag}`,
    padX,
    topY + unit * 0.022,
    W * 0.56,
    700,
    Math.round(unit * 0.02),
    MONO,
  );

  const barW = Math.round(W * 0.24);
  const barH = Math.max(5, Math.round(unit * 0.007));
  const barX = W - padX - barW;
  const barY = topY + Math.round(unit * 0.022);
  roundRectPath(ctx, barX, barY - barH / 2, barW, barH, barH / 2);
  ctx.fillStyle = isBrightPalette ? 'rgba(8,36,107,0.14)' : 'rgba(255,255,255,0.18)';
  ctx.fill();
  const prog = clamp01((tSec % Math.max(0.1, totalDurationSec)) / Math.max(0.1, totalDurationSec));
  roundRectPath(ctx, barX, barY - barH / 2, Math.max(barH, barW * prog), barH, barH / 2);
  ctx.fillStyle = '#FF6A00';
  ctx.fill();
  ctx.restore();

  if (captionMode !== 'off' && captionText.trim()) {
    drawExplainerCaption(ctx, W, H, unit, localT, captionText);
  }
}
