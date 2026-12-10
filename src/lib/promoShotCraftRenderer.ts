import { APP_NAME, APP_TELEGRAM_HANDLE, APP_VERSION, APP_VERSION_CODE } from '@/src/lib/appInfo';
import {
  drawFramedRealScreenOverlay,
  getActiveCaptionCue,
  type PromoCaptionMode,
  type PromoQrMatrix,
} from '@/src/lib/promoKit';

export type PromoShotCraftPackId =
  | 'launchHero'
  | 'moneySaver'
  | 'holidaysSafety'
  | 'relationshipsPrivacy'
  | 'newVersionUpdate';

export type PromoShotCraftSceneId =
  | 'shotcraft_spotlight'
  | 'shotcraft_deck_deal'
  | 'shotcraft_gauge_etb'
  | 'shotcraft_crash_holiday'
  | 'shotcraft_wordmark_outro'
  | 'shotcraft_bill_slider'
  | 'shotcraft_dual_sim_orbit'
  | 'shotcraft_calendar_crane'
  | 'shotcraft_emergency_radar'
  | 'shotcraft_quiet_stack'
  | 'shotcraft_top_callers'
  | 'shotcraft_privacy_vault'
  | 'shotcraft_update_hero'
  | 'shotcraft_update_speed'
  | 'shotcraft_update_ui';

export interface PromoShotCraftSceneDef {
  id: PromoShotCraftSceneId;
  shortTitle: string;
  recipeName: string;
  durationSec: number;
  summary: string;
}

export interface PromoShotCraftPackDef {
  id: PromoShotCraftPackId;
  title: string;
  shortLabel: string;
  tagline: string;
  defaultHeadline: string;
  scenes: PromoShotCraftSceneDef[];
}

export const PROMO_SHOTCRAFT_SCENE_CATALOG: Record<PromoShotCraftSceneId, PromoShotCraftSceneDef> = {
  shotcraft_spotlight: {
    id: 'shotcraft_spotlight',
    shortTitle: 'Spotlight Open',
    recipeName: 'spotlight-hero-card',
    durationSec: 4.0,
    summary: 'Theater spotlight reveal on the 8:00 AM Morning Call Recap card + 1.1s breathing hold',
  },
  shotcraft_deck_deal: {
    id: 'shotcraft_deck_deal',
    shortTitle: 'Deck Deal Fly-In',
    recipeName: 'deck-deal-flyin',
    durationSec: 4.5,
    summary: 'Anticipation pull-back + hard-accelerating 6-card deal with parabolic arc & overshoot settle',
  },
  shotcraft_gauge_etb: {
    id: 'shotcraft_gauge_etb',
    shortTitle: 'ETB Telemetry Gauge',
    recipeName: 'gauge-readout-moves',
    durationSec: 3.8,
    summary: 'Precision Dual-SIM ETC & Safaricom ETB spend arc sweep with live tabular readout',
  },
  shotcraft_crash_holiday: {
    id: 'shotcraft_crash_holiday',
    shortTitle: 'Holiday Crash Zoom',
    recipeName: 'crash-zoom-punch',
    durationSec: 3.7,
    summary: 'Single-slam camera punch into Ethiopian Holiday Pop Wishes & 1-tap Amharic share',
  },
  shotcraft_wordmark_outro: {
    id: 'shotcraft_wordmark_outro',
    shortTitle: 'Wordmark Lockup',
    recipeName: 'logo-shrink-wordmark-lockup',
    durationSec: 4.0,
    summary: 'Logo shrink lockup with horizon glow, Telegram QR & 1.4s final breathing hold',
  },
  shotcraft_bill_slider: {
    id: 'shotcraft_bill_slider',
    shortTitle: 'Before/After ETB Wipe',
    recipeName: 'before-after-slider-scrub',
    durationSec: 4.0,
    summary: 'Horizontal divider scrub comparing airtime guesswork vs clear per-second Birr control',
  },
  shotcraft_dual_sim_orbit: {
    id: 'shotcraft_dual_sim_orbit',
    shortTitle: 'Dual-SIM 3D Split',
    recipeName: 'carousel-3d',
    durationSec: 4.0,
    summary: 'Depth-layered Ethio Telecom & Safaricom carrier cards + 1-tap USSD shortcuts (*804#/*704#)',
  },
  shotcraft_calendar_crane: {
    id: 'shotcraft_calendar_crane',
    shortTitle: '13-Month Crane Rise',
    recipeName: 'crane-rise-reveal',
    durationSec: 4.0,
    summary: 'Smooth vertical crane reveal across the 13-month Ethiopian Calendar & holiday markers',
  },
  shotcraft_emergency_radar: {
    id: 'shotcraft_emergency_radar',
    shortTitle: '991/907 Neon Trace',
    recipeName: 'neon-frame-forerun',
    durationSec: 4.0,
    summary: 'High-contrast frame trace unveiling offline Ethiopian emergency hotlines (991, 907, 939, 997)',
  },
  shotcraft_quiet_stack: {
    id: 'shotcraft_quiet_stack',
    shortTitle: 'Quiet Contacts Stack',
    recipeName: 'card-stack',
    durationSec: 4.0,
    summary: 'Priority card stack peeling missed callbacks & 45-day quiet-contact reconnect reminders',
  },
  shotcraft_top_callers: {
    id: 'shotcraft_top_callers',
    shortTitle: 'Top Callers Cascade',
    recipeName: 'list-reveal',
    durationSec: 4.0,
    summary: 'Staggered talk-time bar reveal showing top contacts & active 14-day calling streak',
  },
  shotcraft_privacy_vault: {
    id: 'shotcraft_privacy_vault',
    shortTitle: '100% Local Vault Mask',
    recipeName: 'text-as-mask',
    durationSec: 4.0,
    summary: 'Architectural typographic mask opening into biometric PIN lock & zero-cloud local storage',
  },
  shotcraft_update_hero: {
    id: 'shotcraft_update_hero',
    shortTitle: `Talk Time, Daily & Ride`,
    recipeName: 'kinetic-badge-burst',
    durationSec: 4.0,
    summary: `Exact talk time per contact (42m w/ Dawit), 14 daily calls, Dual-SIM usage & Ride 8294 / Delivery`,
  },
  shotcraft_update_speed: {
    id: 'shotcraft_update_speed',
    shortTitle: 'Yesterday Recap & Alerts',
    recipeName: 'split-speed-wipe',
    durationSec: 4.0,
    summary: '8 AM Yesterday Call Summary (25 calls · 11m · ~2 ETB), 10m Unanswered Check-In & Scheduled Calls',
  },
  shotcraft_update_ui: {
    id: 'shotcraft_update_ui',
    shortTitle: 'Quiet, Wishes & Missed',
    recipeName: 'staggered-feature-cards',
    durationSec: 4.0,
    summary: 'Quiet Contacts (Selamawit · 28d), 7 AM Pre-Filled Social Wishes (SMS/WA/TG/IG) & Missed Alerts',
  },
};

export const PROMO_SHOTCRAFT_PACKS: ReadonlyArray<PromoShotCraftPackDef> = [
  {
    id: 'launchHero',
    title: '01. Launch Hero Reel',
    shortLabel: 'Launch Hero',
    tagline: 'Flagship 20s cinema promo: 8 AM Morning Recap, 6-Card Deck Deal, ETB Gauge, Holiday Pop & QR.',
    defaultHeadline: 'Every Ethiopian call. Mastered.',
    scenes: [
      PROMO_SHOTCRAFT_SCENE_CATALOG.shotcraft_spotlight,
      PROMO_SHOTCRAFT_SCENE_CATALOG.shotcraft_deck_deal,
      PROMO_SHOTCRAFT_SCENE_CATALOG.shotcraft_gauge_etb,
      PROMO_SHOTCRAFT_SCENE_CATALOG.shotcraft_crash_holiday,
      PROMO_SHOTCRAFT_SCENE_CATALOG.shotcraft_wordmark_outro,
    ],
  },
  {
    id: 'moneySaver',
    title: '02. Dual-SIM & ETB Money Saver',
    shortLabel: 'ETB Money Saver',
    tagline: 'Stop airtime guesswork: Before/After wipe, ETC vs Safaricom 3D split, live ETB gauge & USSD.',
    defaultHeadline: 'Know where every Birr goes.',
    scenes: [
      PROMO_SHOTCRAFT_SCENE_CATALOG.shotcraft_bill_slider,
      PROMO_SHOTCRAFT_SCENE_CATALOG.shotcraft_dual_sim_orbit,
      PROMO_SHOTCRAFT_SCENE_CATALOG.shotcraft_gauge_etb,
      PROMO_SHOTCRAFT_SCENE_CATALOG.shotcraft_wordmark_outro,
    ],
  },
  {
    id: 'holidaysSafety',
    title: '03. Calendar, Holidays & 991 Safety',
    shortLabel: 'Holidays & 991',
    tagline: '13-Month Ethiopian Calendar crane reveal, Melkam Beal pop wishes & offline 991/907 hotlines.',
    defaultHeadline: 'Built for Ethiopian days & safety.',
    scenes: [
      PROMO_SHOTCRAFT_SCENE_CATALOG.shotcraft_calendar_crane,
      PROMO_SHOTCRAFT_SCENE_CATALOG.shotcraft_crash_holiday,
      PROMO_SHOTCRAFT_SCENE_CATALOG.shotcraft_emergency_radar,
      PROMO_SHOTCRAFT_SCENE_CATALOG.shotcraft_wordmark_outro,
    ],
  },
  {
    id: 'relationshipsPrivacy',
    title: '04. Call Ties & 100% Local Privacy',
    shortLabel: 'Ties & Privacy',
    tagline: 'Reconnect with quiet contacts, inspect top callers & lock your history 100% on-device.',
    defaultHeadline: 'Closer ties. Total privacy.',
    scenes: [
      PROMO_SHOTCRAFT_SCENE_CATALOG.shotcraft_quiet_stack,
      PROMO_SHOTCRAFT_SCENE_CATALOG.shotcraft_top_callers,
      PROMO_SHOTCRAFT_SCENE_CATALOG.shotcraft_privacy_vault,
      PROMO_SHOTCRAFT_SCENE_CATALOG.shotcraft_wordmark_outro,
    ],
  },
  {
    id: 'newVersionUpdate',
    title: `05. New Update v${APP_VERSION} B${APP_VERSION_CODE} Drop`,
    shortLabel: `v${APP_VERSION} B${APP_VERSION_CODE}`,
    tagline: `Present v${APP_VERSION} Build ${APP_VERSION_CODE}: Ride 8294/Yango 8610 & Delivery, Usage Packages & SIM Budgets, Pre-Filled Social Wishes & Talent Hub.`,
    defaultHeadline: `v${APP_VERSION} B${APP_VERSION_CODE} is here. Faster. Smarter.`,
    scenes: [
      PROMO_SHOTCRAFT_SCENE_CATALOG.shotcraft_update_hero,
      PROMO_SHOTCRAFT_SCENE_CATALOG.shotcraft_update_speed,
      PROMO_SHOTCRAFT_SCENE_CATALOG.shotcraft_update_ui,
      PROMO_SHOTCRAFT_SCENE_CATALOG.shotcraft_privacy_vault,
      PROMO_SHOTCRAFT_SCENE_CATALOG.shotcraft_wordmark_outro,
    ],
  },
];

export const PROMO_SHOTCRAFT_SCENES: ReadonlyArray<PromoShotCraftSceneDef> =
  PROMO_SHOTCRAFT_PACKS[0].scenes;

export const SHOTCRAFT_DEFAULT_HEADLINE = PROMO_SHOTCRAFT_PACKS[0].defaultHeadline;

export function getPromoShotCraftPackById(id: PromoShotCraftPackId): PromoShotCraftPackDef {
  return PROMO_SHOTCRAFT_PACKS.find((p) => p.id === id) ?? PROMO_SHOTCRAFT_PACKS[0];
}

export const AMHARIC_SHOTCRAFT_SCENE_LINES: Record<PromoShotCraftSceneId, string> = {
  shotcraft_spotlight: 'በየጠዋቱ 8:00 AM፣ የትናንት የ25 ጥሪዎች ማጠቃለያ (11m · ~2.00 ETB · 5 ያመለጡ) በሰከንዶች ይመልከቱ።',
  shotcraft_deck_deal: '42m ከዳዊት ጋር፣ 14 የዕለት ጥሪ፣ ራይድ 8294 እና ዴሊቨሪ፣ 8 AM ማጠቃለያ፣ 28d ዝምታ እና 1-ንክኪ ምኞት በአንድ አፕ!',
  shotcraft_gauge_etb: 'የሁለቱንም ሲም የUsage ብር ወጪ እና ወርሃዊ በጀትዎን በግልጽ ይቆጣጠሩ።',
  shotcraft_crash_holiday: 'በ7 AM የበዓል ማስታወሻ በSMS፣ WhatsApp፣ Telegram እና Instagram የተዘጋጀ ምኞት በ1 ንክኪ ይላኩ!',
  shotcraft_wordmark_outro: 'ኮል አናላይዘር ኢትዮጵያ — መቶ በመቶ በስልክዎ ላይ። ዛሬውኑ ይጫኑት!',
  shotcraft_bill_slider: 'የካርድ ወጪዎ የት እንደገባ አይገምቱ — በሰከንድ እና በደቂቃ ትክክለኛውን ብር ይወቁ!',
  shotcraft_dual_sim_orbit: 'ሲም 1 ኢትዮ ቴሌኮም እና ሲም 2 ሳፋሪኮምን ከUSSD፣ ራይድ 8294 እና ዴሊቨሪ ጋር በአንድ ቦታ ያስተዳድሩ።',
  shotcraft_calendar_crane: 'ባለ አስራ ሶስት ወር የኢትዮጵያ ካላንደር ከነበዓላቱ ከጥሪ ታሪክዎ ጎን ይመልከቱ።',
  shotcraft_emergency_radar: 'ያለ ኢንተርኔት ዘጠኝ መቶ ዘጠና አንድ ፖሊስ እና ዘጠኝ መቶ ሰባት አምቡላንስ በአንድ ንክኪ ይደውሉ!',
  shotcraft_quiet_stack: 'የ10 ደቂቃ Check-In፣ የSelamawit 28 ቀን ዝምታ እና +15 ደቂቃ የጥሪ ቀጠሮ እንዳይረሱ ወዲያው ያስታውስዎታል።',
  shotcraft_top_callers: 'ከዳዊት በቀለ ጋር 42m 10s እና የ14-ቀን ልምድ — ከእያንዳንዱ ሰው ጋር ያወሩትን ደቂቃ በግልጽ ይዩ።',
  shotcraft_privacy_vault: 'የጥሪ ታሪክዎ መቶ በመቶ በስልክዎ ላይ ብቻ በፒን እና በጣት አሻራ ተጠብቆ ይቀመጣል።',
  shotcraft_update_hero: `አዲሱ v${APP_VERSION} Build ${APP_VERSION_CODE} — ከዳዊት ጋር ያወሩትን ደቂቃ፣ የዕለት ጥሪ፣ የUsage ወጪ እና ራይድ 8294/ዴሊቨሪ በአንድ ቦታ ይመልከቱ!`,
  shotcraft_update_speed: 'ጠዋት 8:00 AM የትናንት ማጠቃለያ (25 ጥሪ · 5 ያመለጡ)፣ የ10 ደቂቃ Check-In እና የጥሪ ቀጠሮን በቅጽበት ያግኙ።',
  shotcraft_update_ui: 'ዝም ያሉ ወዳጆችን (Selamawit · 28 ቀን) ያስታውሱ፣ በ7 AM የበዓል ምኞት በWhatsApp/TG ይላኩ እና ያመለጡ ጥሪዎችን ይከታተሉ።',
};

export const ENGLISH_SHOTCRAFT_SCENE_LINES: Record<PromoShotCraftSceneId, string> = {
  shotcraft_spotlight: 'Wake up at 8 AM to yesterday’s private call recap: 25 calls, 11m talked, ~2.00 ETB & 5 missed.',
  shotcraft_deck_deal: '42m with Dawit, 14 daily calls, Ride 8294 & Delivery, 8 AM recap, 28d quiet ties, +15m scheduling & 1-tap wishes.',
  shotcraft_gauge_etb: 'Watch every Birr across both SIMs with live tariff tracking and monthly budget clarity.',
  shotcraft_crash_holiday: 'Get 7 AM holiday alerts and send pre-filled greetings on SMS, WhatsApp, Telegram, or Instagram in 1 tap.',
  shotcraft_wordmark_outro: 'Call Analyzer Ethiopia — 100% private on your phone. Download now on Telegram.',
  shotcraft_bill_slider: 'Stop guessing where your airtime went — see exact per-second Birr spend across every call.',
  shotcraft_dual_sim_orbit: 'Compare Ethio Telecom SIM 1 and Safaricom SIM 2 side by side plus USSD, Ride 8294, Yango 8610 & Delivery.',
  shotcraft_calendar_crane: 'Navigate all 13 Ethiopian months and national holidays right beside your daily call log.',
  shotcraft_emergency_radar: 'Dial 991 Police, 907 Ambulance, or 939 Fire in one tap — even completely offline.',
  shotcraft_quiet_stack: 'Clear 10m unanswered check-ins, reconnect with 28-day quiet contacts like Selamawit, and lock +15m callbacks.',
  shotcraft_top_callers: 'See exact time talked per contact like 42m 10s with Dawit Bekele plus your 14-day calling streak.',
  shotcraft_privacy_vault: 'Zero cloud call uploads — protected strictly on your phone with 4-digit PIN and biometrics.',
  shotcraft_update_hero: `Version ${APP_VERSION} Build ${APP_VERSION_CODE} — track exact talk time per person, daily phone calls, Dual-SIM usage, and 1-tap Ride 8294 or Delivery.`,
  shotcraft_update_speed: 'Get 8 AM Yesterday Call Summaries, 10-minute unanswered check-ins, and scheduled callback alerts instantly.',
  shotcraft_update_ui: 'Reconnect with 28-day quiet contacts like Selamawit, send 7 AM pre-filled social wishes, and never miss a callback.',
};

const SHOTCRAFT_SET = new Set<string>(Object.keys(PROMO_SHOTCRAFT_SCENE_CATALOG));

export function isPromoShotCraftSceneId(id: string): id is PromoShotCraftSceneId {
  return SHOTCRAFT_SET.has(id);
}

/**
 * Computes ShotCraft's hard-accelerating card deal cue progress (0..1)
 * derived from references/shots/ui-entrance/deck-deal-flyin.md:
 * cue(k) = start + 4k - 0.0792 * k * (k - 1) normalized cleanly across N cards.
 */
export function computeDeckDealCueNormalized(index: number, count: number): number {
  if (count <= 1) return 0;
  const raw = (k: number) => 4 * k - 0.0792 * k * (k - 1);
  const maxVal = Math.max(0.001, raw(count - 1));
  return Math.max(0, Math.min(1, raw(index) / maxVal));
}

export interface RenderShotCraftFrameParams {
  ctx: CanvasRenderingContext2D;
  width: number;
  height: number;
  tSec: number;
  totalDurationSec: number;
  sceneId: PromoShotCraftSceneId;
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

const SANS = '"Plus Jakarta Sans", "Noto Sans Ethiopic", system-ui, -apple-system, sans-serif';
const MONO = '"JetBrains Mono", ui-monospace, monospace';

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function easeOutCubic(t: number): number {
  const x = clamp01(t);
  return 1 - Math.pow(1 - x, 3);
}

function easeOutExpo(t: number): number {
  const x = clamp01(t);
  return x >= 1 ? 1 : 1 - Math.pow(2, -10 * x);
}

function easeOutBack(t: number, overshoot = 1.45): number {
  const x = clamp01(t);
  const c3 = overshoot + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + overshoot * Math.pow(x - 1, 2);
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
): void {
  const radius = Math.max(0, Math.min(r, Math.min(w, h) / 2));
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function drawFittedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxW: number,
  weight: number,
  maxSize: number,
  family = SANS,
): void {
  let size = maxSize;
  const minSize = Math.max(11, Math.round(maxSize * 0.56));
  ctx.font = `${weight} ${size}px ${family}`;
  while (size > minSize && ctx.measureText(text).width > maxW) {
    size -= 1;
    ctx.font = `${weight} ${size}px ${family}`;
  }
  ctx.fillText(text, x, y);
}

function drawBrushedGraphiteStage(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  isBright: boolean,
  spotX: number,
  spotY: number,
  spotRadius: number,
  spotIntensity: number,
  tintHex?: 'orange' | 'emerald' | 'red',
): void {
  const bg = ctx.createLinearGradient(0, 0, W * 0.35, H);
  if (isBright) {
    bg.addColorStop(0, '#EEF2F8');
    bg.addColorStop(1, '#DFE7F2');
  } else {
    bg.addColorStop(0, '#070B14');
    bg.addColorStop(0.55, '#0B1224');
    bg.addColorStop(1, '#060911');
  }
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  ctx.save();
  ctx.strokeStyle = isBright ? 'rgba(8,36,107,0.03)' : 'rgba(255,255,255,0.025)';
  ctx.lineWidth = 1;
  const step = Math.max(18, Math.round(Math.min(W, H) * 0.045));
  for (let y = step; y < H; y += step) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }
  ctx.restore();

  const cone = ctx.createRadialGradient(spotX, spotY, 8, spotX, spotY, Math.max(40, spotRadius));
  const rgb =
    tintHex === 'emerald'
      ? '16, 185, 129'
      : tintHex === 'red'
        ? '239, 68, 68'
        : '255, 134, 52';
  if (isBright) {
    cone.addColorStop(0, `rgba(${rgb}, ${(0.16 * spotIntensity).toFixed(3)})`);
    cone.addColorStop(0.45, `rgba(8, 36, 107, ${(0.08 * spotIntensity).toFixed(3)})`);
    cone.addColorStop(1, 'rgba(8, 36, 107, 0)');
  } else {
    cone.addColorStop(0, `rgba(${rgb}, ${(0.28 * spotIntensity).toFixed(3)})`);
    cone.addColorStop(0.38, `rgba(24, 68, 178, ${(0.22 * spotIntensity).toFixed(3)})`);
    cone.addColorStop(1, 'rgba(7, 11, 20, 0)');
  }
  ctx.fillStyle = cone;
  ctx.fillRect(0, 0, W, H);
}

function drawRecipeTag(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  unit: number,
  recipeLabel: string,
  indexLabel: string,
  isBright: boolean,
): void {
  const pillH = Math.round(unit * 0.044);
  const label = `${indexLabel} · ${recipeLabel.toUpperCase()}`;
  ctx.save();
  ctx.font = `700 ${Math.round(unit * 0.019)}px ${MONO}`;
  const textW = ctx.measureText(label).width;
  const pillW = textW + Math.round(unit * 0.048);

  roundRectPath(ctx, x, y, pillW, pillH, pillH / 2);
  ctx.fillStyle = isBright ? 'rgba(8,36,107,0.08)' : 'rgba(255,255,255,0.08)';
  ctx.fill();
  ctx.strokeStyle = isBright ? 'rgba(8,36,107,0.16)' : 'rgba(255,255,255,0.16)';
  ctx.lineWidth = 1.25;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(x + Math.round(unit * 0.022), y + pillH / 2, Math.max(3, unit * 0.0055), 0, Math.PI * 2);
  ctx.fillStyle = '#FF6A00';
  ctx.fill();

  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = isBright ? '#08246B' : '#E2E8F0';
  ctx.fillText(label, x + Math.round(unit * 0.036), y + pillH / 2 + 0.5);
  ctx.restore();
}

function drawCaptionOverlay(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  unit: number,
  localT: number,
  captionText: string,
  isBright: boolean,
): void {
  const cue = getActiveCaptionCue(captionText, localT);
  if (!cue || !cue.text) return;

  const padX = Math.round(W * 0.07);
  const boxW = Math.min(W - padX * 2, Math.round(unit * 0.92));
  const boxH = Math.round(unit * 0.086);
  const boxX = Math.round((W - boxW) / 2);
  const boxY = Math.round(H - Math.max(unit * 0.135, H * 0.078));

  ctx.save();
  roundRectPath(ctx, boxX, boxY, boxW, boxH, Math.round(unit * 0.02));
  ctx.fillStyle = isBright ? 'rgba(8, 22, 61, 0.88)' : 'rgba(10, 14, 24, 0.86)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#FFFFFF';
  drawFittedText(
    ctx,
    cue.text,
    W / 2,
    boxY + boxH / 2,
    boxW - Math.round(unit * 0.06),
    700,
    Math.round(unit * 0.028),
    SANS,
  );
  ctx.restore();
}

function drawShotSpotlight(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  unit: number,
  localT: number,
  isBright: boolean,
  headline: string,
): void {
  // Keep paused frame at t=0 crisp and readable while preserving full motion when playing
  const animT = localT < 0.005 ? 0.52 : localT;
  const spotOpen = easeOutCubic(animT / 0.34);
  const cardEnter = easeOutBack(clamp01((animT - 0.06) / 0.42), 0.72);
  const camScale = lerp(1.09, 1.0, easeOutExpo(animT / 0.56)) + Math.sin(animT * Math.PI) * 0.008;
  const floatY = Math.sin(clamp01((animT - 0.45) / 0.55) * Math.PI) * -unit * 0.009;

  drawBrushedGraphiteStage(
    ctx,
    W,
    H,
    isBright,
    W * 0.5,
    H * 0.46,
    lerp(unit * 0.16, unit * 0.78, spotOpen),
    lerp(0.25, 1.0, spotOpen),
  );

  const titleY = Math.round(H * 0.145);
  ctx.save();
  ctx.globalAlpha = easeOutCubic(animT / 0.25);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#FF6A00';
  drawFittedText(
    ctx,
    '8:00 AM MORNING RECAP · PRIVACY FIRST',
    W / 2,
    titleY,
    W * 0.86,
    800,
    Math.round(unit * 0.021),
    MONO,
  );
  ctx.fillStyle = isBright ? '#08246B' : '#FFFFFF';
  drawFittedText(
    ctx,
    headline.trim() || SHOTCRAFT_DEFAULT_HEADLINE,
    W / 2,
    titleY + Math.round(unit * 0.062),
    W * 0.86,
    800,
    Math.round(unit * 0.056),
    SANS,
  );
  ctx.restore();

  const cardW = Math.min(W * 0.86, unit * 0.84);
  const cardH = Math.min(H * 0.43, unit * 0.54);
  const cx = W / 2;
  const cy = H * 0.535 + floatY;
  const tiltRad = lerp(-0.045, 0, easeOutCubic(animT / 0.46));

  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(camScale * lerp(0.86, 1, cardEnter), camScale * lerp(0.86, 1, cardEnter));
  ctx.rotate(tiltRad);
  ctx.globalAlpha = clamp01(animT / 0.18);

  ctx.shadowColor = isBright ? 'rgba(8,36,107,0.22)' : 'rgba(0,0,0,0.62)';
  ctx.shadowBlur = Math.round(unit * 0.065);
  ctx.shadowOffsetY = Math.round(unit * 0.032);

  roundRectPath(ctx, -cardW / 2, -cardH / 2, cardW, cardH, Math.round(unit * 0.042));
  const cardGrad = ctx.createLinearGradient(-cardW / 2, -cardH / 2, cardW / 2, cardH / 2);
  cardGrad.addColorStop(0, '#0C2D82');
  cardGrad.addColorStop(0.6, '#08205F');
  cardGrad.addColorStop(1, '#05143D');
  ctx.fillStyle = cardGrad;
  ctx.fill();

  ctx.shadowColor = 'transparent';
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
  ctx.lineWidth = 1.8;
  ctx.stroke();

  const gleamT = clamp01((animT - 0.36) / 0.28);
  if (gleamT > 0 && gleamT < 1) {
    ctx.save();
    roundRectPath(ctx, -cardW / 2, -cardH / 2, cardW, cardH, Math.round(unit * 0.042));
    ctx.clip();
    const gx = lerp(-cardW * 0.8, cardW * 0.9, gleamT);
    const sheen = ctx.createLinearGradient(gx - cardW * 0.2, -cardH / 2, gx + cardW * 0.2, cardH / 2);
    sheen.addColorStop(0, 'rgba(255,255,255,0)');
    sheen.addColorStop(0.5, 'rgba(255,255,255,0.16)');
    sheen.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = sheen;
    ctx.fillRect(-cardW / 2, -cardH / 2, cardW, cardH);
    ctx.restore();
  }

  const pad = Math.round(cardW * 0.07);
  const leftX = -cardW / 2 + pad;
  const topCardY = -cardH / 2 + pad;

  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#FF9C4D';
  drawFittedText(ctx, '☀️ GOOD MORNING · 08:00 AM', leftX, topCardY + unit * 0.018, cardW - pad * 2, 800, Math.round(unit * 0.021), MONO);

  ctx.fillStyle = '#FFFFFF';
  drawFittedText(ctx, 'Yesterday’s Call Recap', leftX, topCardY + unit * 0.064, cardW - pad * 2, 800, Math.round(unit * 0.041), SANS);

  const metrics = [
    { label: 'YESTERDAY', value: '25 Calls', accent: '#4FA3F7' },
    { label: 'TALK TIME', value: '11m · 42m Max', accent: '#10B981' },
    { label: 'SPEND / MISSED', value: '~2 ETB · 5 Miss', accent: '#FF6A00' },
  ];
  const gap = Math.round(cardW * 0.032);
  const tileW = (cardW - pad * 2 - gap * 2) / 3;
  const tileH = Math.round(cardH * 0.34);
  const tileY = -cardH / 2 + Math.round(cardH * 0.42);

  metrics.forEach((m, idx) => {
    const mT = easeOutCubic(clamp01((animT - 0.18 - idx * 0.07) / 0.24));
    const tx = leftX + idx * (tileW + gap);
    const ty = tileY + lerp(18, 0, mT);

    ctx.save();
    ctx.globalAlpha = mT;
    roundRectPath(ctx, tx, ty, tileW, tileH, Math.round(unit * 0.022));
    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.14)';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    ctx.fillStyle = m.accent;
    ctx.textAlign = 'left';
    drawFittedText(ctx, m.label, tx + tileW * 0.1, ty + tileH * 0.31, tileW * 0.8, 700, Math.round(unit * 0.017), MONO);
    ctx.fillStyle = '#FFFFFF';
    drawFittedText(ctx, m.value, tx + tileW * 0.1, ty + tileH * 0.67, tileW * 0.82, 800, Math.round(unit * 0.032), MONO);
    ctx.restore();
  });

  const footY = cardH / 2 - pad * 0.85;
  ctx.fillStyle = 'rgba(16, 185, 129, 0.95)';
  drawFittedText(
    ctx,
    '🔒 Totals only · Zero phone numbers on lock screen',
    leftX,
    footY,
    cardW - pad * 2,
    600,
    Math.round(unit * 0.021),
    SANS,
  );
  ctx.restore();
}

function drawShotDeckDeal(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  unit: number,
  localT: number,
  isBright: boolean,
): void {
  const spotlightExpand = easeOutCubic(clamp01((localT - 0.12) / 0.45));
  drawBrushedGraphiteStage(
    ctx,
    W,
    H,
    isBright,
    W * 0.5,
    H * 0.52,
    lerp(unit * 0.25, unit * 0.88, spotlightExpand),
    lerp(0.65, 1.0, spotlightExpand),
  );

  const cards = [
    { tag: 'TALK TIME', title: '42m 10s · Dawit', stat: '14 Daily Calls', color: '#FF6A00' },
    { tag: 'USAGE SIMs', title: 'ETC & Safaricom', stat: 'Voice Bundles', color: '#10B981' },
    { tag: 'DISPATCH', title: 'Ride & Delivery', stat: '8294 · 8610 · BeU', color: '#4FA3F7' },
    { tag: '08:00 AM', title: 'Yesterday Recap', stat: '25 Calls · 5 Miss', color: '#F59E0B' },
    { tag: 'QUIET 28D', title: 'Selamawit +15m', stat: 'Schedule & Retry', color: '#EF4444' },
    { tag: '7 AM WISH', title: '1-Tap Social', stat: 'SMS · WA · TG · IG', color: '#8B5CF6' },
  ];

  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = isBright ? '#08246B' : '#FFFFFF';
  drawFittedText(ctx, 'Built for Ethiopian Mobile Life', W / 2, Math.round(H * 0.15), W * 0.86, 800, Math.round(unit * 0.05), SANS);
  ctx.restore();

  const isWide = W > H;
  const cols = isWide ? 3 : 2;
  const rows = isWide ? 2 : 3;
  const gridW = Math.min(W * 0.88, unit * (isWide ? 1.38 : 0.88));
  const gridH = Math.min(H * 0.54, unit * (isWide ? 0.52 : 0.72));
  const gap = Math.round(unit * 0.026);
  const cardW = (gridW - gap * (cols - 1)) / cols;
  const cardH = (gridH - gap * (rows - 1)) / rows;
  const startX = (W - gridW) / 2;
  const startY = H * 0.24;

  const deckX = W / 2 - cardW / 2;
  const deckY = startY + gridH - cardH * 0.55;
  const anticPhase = clamp01((localT - 0.12) / 0.12);
  const anticCompress = localT < 0.25 ? Math.sin(anticPhase * Math.PI) * unit * 0.028 : 0;

  let landedCount = 0;

  cards.forEach((card, idx) => {
    const col = idx % cols;
    const row = Math.floor(idx / cols);
    const targetX = startX + col * (cardW + gap);
    const targetY = startY + row * (cardH + gap);

    const cueStart = 0.24 + computeDeckDealCueNormalized(idx, cards.length) * 0.34;
    const flightT = clamp01((localT - cueStart) / 0.15);
    const settleT = clamp01((localT - (cueStart + 0.15)) / 0.07);
    const shadowSettleT = clamp01((localT - (cueStart + 0.17)) / 0.08);

    if (flightT >= 1) landedCount += 1;

    const stackOffset = (cards.length - 1 - idx) * Math.max(3, unit * 0.005);
    const detJitterX = (((idx * 7) % 9) - 4) * 1.5;
    const isTopCard = idx === 0;
    const topPullBack = isTopCard && localT < 0.25 ? -anticCompress * 0.9 : 0;

    const originX = deckX + detJitterX + topPullBack;
    const originY = deckY - stackOffset + anticCompress;

    const easedFlight = easeOutCubic(flightT);
    const arcLift = Math.sin(flightT * Math.PI) * unit * 0.068;
    const curX = lerp(originX, targetX, easedFlight);
    const curY = lerp(originY, targetY, easedFlight) - arcLift;

    let scale = 1;
    if (flightT > 0 && flightT < 1) {
      scale = 1 + Math.sin(flightT * Math.PI) * 0.055;
    } else if (flightT >= 1 && settleT < 1) {
      scale = 1 + Math.sin(settleT * Math.PI) * -0.016;
    }

    const rot = flightT < 1 ? lerp(((idx % 3) - 1) * 0.045, 0, easedFlight) : 0;

    if (flightT > 0.06 && flightT < 0.94) {
      const ghostT = clamp01(flightT - 0.08);
      const gx = lerp(originX, targetX, easeOutCubic(ghostT));
      const gy = lerp(originY, targetY, easeOutCubic(ghostT)) - Math.sin(ghostT * Math.PI) * unit * 0.068;
      ctx.save();
      ctx.globalAlpha = 0.2 * (1 - flightT);
      roundRectPath(ctx, gx, gy, cardW, cardH, Math.round(unit * 0.026));
      ctx.fillStyle = card.color;
      ctx.fill();
      ctx.restore();
    }

    ctx.save();
    ctx.translate(curX + cardW / 2, curY + cardH / 2);
    ctx.scale(scale, scale);
    ctx.rotate(rot);

    ctx.shadowColor = isBright ? 'rgba(8,36,107,0.16)' : 'rgba(0,0,0,0.52)';
    ctx.shadowBlur = lerp(unit * 0.045, unit * 0.014, shadowSettleT);
    ctx.shadowOffsetY = lerp(unit * 0.024, unit * 0.006, shadowSettleT);

    roundRectPath(ctx, -cardW / 2, -cardH / 2, cardW, cardH, Math.round(unit * 0.026));
    ctx.fillStyle = isBright ? '#FFFFFF' : '#121B33';
    ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.strokeStyle = isBright ? '#D5DFEC' : 'rgba(255,255,255,0.14)';
    ctx.lineWidth = 1.4;
    ctx.stroke();

    roundRectPath(ctx, -cardW / 2 + cardW * 0.09, -cardH / 2 + cardH * 0.16, cardW * 0.16, Math.max(4, unit * 0.006), 3);
    ctx.fillStyle = card.color;
    ctx.fill();

    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = card.color;
    drawFittedText(ctx, card.tag, -cardW / 2 + cardW * 0.09, -cardH / 2 + cardH * 0.36, cardW * 0.82, 800, Math.round(unit * 0.019), MONO);
    ctx.fillStyle = isBright ? '#08246B' : '#FFFFFF';
    drawFittedText(ctx, card.title, -cardW / 2 + cardW * 0.09, -cardH / 2 + cardH * 0.59, cardW * 0.82, 800, Math.round(unit * 0.029), SANS);
    ctx.fillStyle = isBright ? '#4B5563' : '#94A3B8';
    drawFittedText(ctx, card.stat, -cardW / 2 + cardW * 0.09, -cardH / 2 + cardH * 0.81, cardW * 0.82, 700, Math.round(unit * 0.02), MONO);
    ctx.restore();
  });

  const counterY = Math.round(startY + gridH + unit * 0.055);
  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = isBright ? '#08246B' : '#94A3B8';
  drawFittedText(ctx, `0${landedCount} / 0${cards.length} CORE MODULES ACTIVE`, W / 2, counterY, W * 0.84, 700, Math.round(unit * 0.021), MONO);
  ctx.restore();
}

function drawShotGaugeEtb(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  unit: number,
  localT: number,
  isBright: boolean,
): void {
  const sweep = easeOutExpo(clamp01((localT - 0.06) / 0.58));
  drawBrushedGraphiteStage(ctx, W, H, isBright, W * 0.5, H * 0.5, unit * 0.72, 0.92, 'emerald');

  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#10B981';
  drawFittedText(ctx, 'DUAL-SIM ETB TELEMETRY', W / 2, H * 0.145, W * 0.84, 800, Math.round(unit * 0.021), MONO);
  ctx.fillStyle = isBright ? '#08246B' : '#FFFFFF';
  drawFittedText(ctx, 'Track Every Birr Spent', W / 2, H * 0.145 + unit * 0.058, W * 0.86, 800, Math.round(unit * 0.052), SANS);
  ctx.restore();

  const cx = W / 2;
  const cy = H * 0.52;
  const radius = Math.min(W * 0.34, H * 0.24, unit * 0.3);
  const lineW = Math.max(14, Math.round(radius * 0.15));
  const startAngle = Math.PI * 0.78;
  const totalSpan = Math.PI * 1.44;

  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineWidth = lineW;
  ctx.beginPath();
  ctx.arc(cx, cy, radius, startAngle, startAngle + totalSpan);
  ctx.strokeStyle = isBright ? 'rgba(8,36,107,0.12)' : 'rgba(255,255,255,0.11)';
  ctx.stroke();

  const etcSpan = totalSpan * 0.47 * sweep;
  if (etcSpan > 0.01) {
    ctx.beginPath();
    ctx.arc(cx, cy, radius, startAngle, startAngle + etcSpan);
    ctx.strokeStyle = '#FF6A00';
    ctx.stroke();
  }

  const sfcSpan = totalSpan * 0.21 * sweep;
  if (sfcSpan > 0.01) {
    ctx.beginPath();
    ctx.arc(cx, cy, radius, startAngle + etcSpan + 0.07, startAngle + etcSpan + 0.07 + sfcSpan);
    ctx.strokeStyle = '#10B981';
    ctx.stroke();
  }
  ctx.restore();

  const currentEtb = (284.5 * sweep).toFixed(2);
  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = isBright ? '#08246B' : '#FFFFFF';
  drawFittedText(ctx, `${currentEtb}`, cx, cy - radius * 0.08, radius * 1.5, 800, Math.round(radius * 0.42), MONO);
  ctx.fillStyle = '#FF6A00';
  drawFittedText(ctx, 'ETB THIS MONTH', cx, cy + radius * 0.24, radius * 1.35, 700, Math.round(radius * 0.12), MONO);
  ctx.fillStyle = isBright ? '#4B5563' : '#94A3B8';
  drawFittedText(ctx, `${Math.round(68 * sweep)}% OF 420 ETB BUDGET`, cx, cy + radius * 0.45, radius * 1.45, 700, Math.round(radius * 0.1), MONO);
  ctx.restore();

  const pillW = Math.min(W * 0.4, unit * 0.39);
  const pillH = Math.round(unit * 0.092);
  const pillY = Math.round(cy + radius + unit * 0.055);
  const pillGap = Math.round(unit * 0.028);
  const items = [
    { label: 'SIM 1 · ETC', value: `${(198.2 * sweep).toFixed(1)} ETB`, dot: '#FF6A00' },
    { label: 'SIM 2 · SAFARICOM', value: `${(86.3 * sweep).toFixed(1)} ETB`, dot: '#10B981' },
  ];
  items.forEach((it, idx) => {
    const px = cx - pillW - pillGap / 2 + idx * (pillW + pillGap);
    ctx.save();
    roundRectPath(ctx, px, pillY, pillW, pillH, Math.round(unit * 0.022));
    ctx.fillStyle = isBright ? '#FFFFFF' : 'rgba(255,255,255,0.07)';
    ctx.fill();
    ctx.strokeStyle = isBright ? '#D5DFEC' : 'rgba(255,255,255,0.14)';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    ctx.fillStyle = it.dot;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    drawFittedText(ctx, it.label, px + pillW * 0.09, pillY + pillH * 0.34, pillW * 0.82, 800, Math.round(unit * 0.017), MONO);
    ctx.fillStyle = isBright ? '#08246B' : '#FFFFFF';
    drawFittedText(ctx, it.value, px + pillW * 0.09, pillY + pillH * 0.7, pillW * 0.82, 800, Math.round(unit * 0.027), MONO);
    ctx.restore();
  });
}

function drawShotCrashHoliday(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  unit: number,
  localT: number,
  isBright: boolean,
): void {
  const punchT = clamp01(localT / 0.28);
  const punchScale = lerp(1.38, 1.0, easeOutBack(punchT, 0.42));

  drawBrushedGraphiteStage(ctx, W, H, isBright, W * 0.5, H * 0.48, unit * 0.78, 1.0);

  ctx.save();
  ctx.translate(W / 2, H * 0.48);
  ctx.scale(punchScale, punchScale);

  const cardW = Math.min(W * 0.86, unit * 0.84);
  const cardH = Math.min(H * 0.48, unit * 0.56);

  ctx.shadowColor = isBright ? 'rgba(255,106,0,0.22)' : 'rgba(0,0,0,0.65)';
  ctx.shadowBlur = Math.round(unit * 0.06);
  ctx.shadowOffsetY = Math.round(unit * 0.025);

  roundRectPath(ctx, -cardW / 2, -cardH / 2, cardW, cardH, Math.round(unit * 0.042));
  const bg = ctx.createLinearGradient(-cardW / 2, -cardH / 2, cardW / 2, cardH / 2);
  bg.addColorStop(0, '#0C2B7A');
  bg.addColorStop(0.55, '#102454');
  bg.addColorStop(1, '#2B180E');
  ctx.fillStyle = bg;
  ctx.fill();
  ctx.shadowColor = 'transparent';
  ctx.strokeStyle = 'rgba(255, 166, 77, 0.45)';
  ctx.lineWidth = 2;
  ctx.stroke();

  const barW = cardW * 0.34;
  const barY = -cardH / 2 + cardH * 0.11;
  const seg = barW / 3;
  ['#10B981', '#F59E0B', '#EF4444'].forEach((c, i) => {
    roundRectPath(ctx, -barW / 2 + i * seg, barY, seg - 3, Math.max(5, unit * 0.008), 3);
    ctx.fillStyle = c;
    ctx.fill();
  });

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#FFB366';
  drawFittedText(ctx, '7 AM PRE-FILLED WISH · OPTION A ALERT', 0, -cardH * 0.22, cardW * 0.86, 800, Math.round(unit * 0.021), MONO);
  ctx.fillStyle = '#FFFFFF';
  drawFittedText(ctx, 'መልካም በዓል! 🎉', 0, -cardH * 0.04, cardW * 0.86, 800, Math.round(unit * 0.062), SANS);
  ctx.fillStyle = 'rgba(226, 232, 240, 0.9)';
  drawFittedText(ctx, 'Pre-filled wishes in 1 tap · SMS, WhatsApp, Telegram & IG', 0, cardH * 0.13, cardW * 0.86, 600, Math.round(unit * 0.022), SANS);

  const chips = ['Telegram', 'SMS', 'WhatsApp', 'Instagram'];
  const chipW = cardW * 0.205;
  const chipH = Math.round(unit * 0.058);
  const chipGap = cardW * 0.022;
  const totalChipsW = chips.length * chipW + (chips.length - 1) * chipGap;
  chips.forEach((label, idx) => {
    const cT = easeOutBack(clamp01((localT - 0.24 - idx * 0.06) / 0.22), 0.9);
    const cx = -totalChipsW / 2 + idx * (chipW + chipGap);
    const cy = cardH * 0.28 + lerp(16, 0, cT);

    ctx.save();
    ctx.globalAlpha = clamp01(cT);
    roundRectPath(ctx, cx, cy, chipW, chipH, chipH / 2);
    ctx.fillStyle = idx === 0 ? '#FF6A00' : 'rgba(255,255,255,0.12)';
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    drawFittedText(ctx, label, cx + chipW / 2, cy + chipH / 2, chipW * 0.84, 700, Math.round(unit * 0.021), SANS);
    ctx.restore();
  });

  ctx.restore();
}

function drawShotBillSlider(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  unit: number,
  localT: number,
  isBright: boolean,
  headline: string,
): void {
  const animT = localT < 0.005 ? 0.56 : localT;
  const wipe = easeOutExpo(clamp01((animT - 0.08) / 0.56));
  drawBrushedGraphiteStage(ctx, W, H, isBright, W * 0.5, H * 0.5, unit * 0.82, 0.95);

  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#FF6A00';
  drawFittedText(ctx, 'BEFORE vs AFTER · AIRTIME CONTROL', W / 2, H * 0.145, W * 0.86, 800, Math.round(unit * 0.021), MONO);
  ctx.fillStyle = isBright ? '#08246B' : '#FFFFFF';
  drawFittedText(ctx, headline.trim() || 'Know where every Birr goes.', W / 2, H * 0.145 + unit * 0.058, W * 0.86, 800, Math.round(unit * 0.05), SANS);
  ctx.restore();

  const cardW = Math.min(W * 0.86, unit * 0.86);
  const cardH = Math.min(H * 0.48, unit * 0.58);
  const x0 = (W - cardW) / 2;
  const y0 = H * 0.28;
  const r = Math.round(unit * 0.036);
  const splitX = x0 + cardW * lerp(0.18, 0.84, wipe);

  // Right side: BEFORE (Guessing Airtime - dark muted red tint)
  ctx.save();
  roundRectPath(ctx, x0, y0, cardW, cardH, r);
  ctx.clip();

  ctx.fillStyle = '#2A1219';
  ctx.fillRect(x0, y0, cardW, cardH);
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#FCA5A5';
  drawFittedText(ctx, 'BEFORE', x0 + cardW - cardW * 0.08, y0 + cardH * 0.22, cardW * 0.4, 800, Math.round(unit * 0.022), MONO);
  ctx.fillStyle = '#FFFFFF';
  drawFittedText(ctx, '??? ETB', x0 + cardW - cardW * 0.08, y0 + cardH * 0.46, cardW * 0.42, 800, Math.round(unit * 0.056), MONO);
  ctx.fillStyle = 'rgba(254, 202, 202, 0.85)';
  drawFittedText(ctx, 'Airtime gone — no idea why', x0 + cardW - cardW * 0.08, y0 + cardH * 0.7, cardW * 0.46, 600, Math.round(unit * 0.023), SANS);

  // Left clipped side: AFTER (Call Analyzer - ETH crisp control)
  ctx.save();
  ctx.beginPath();
  ctx.rect(x0, y0, Math.max(0, splitX - x0), cardH);
  ctx.clip();

  const afterGrad = ctx.createLinearGradient(x0, y0, x0 + cardW, y0 + cardH);
  afterGrad.addColorStop(0, '#0B2D82');
  afterGrad.addColorStop(1, '#07224A');
  ctx.fillStyle = afterGrad;
  ctx.fillRect(x0, y0, cardW, cardH);

  ctx.textAlign = 'left';
  ctx.fillStyle = '#10B981';
  drawFittedText(ctx, 'WITH CALL ANALYZER - ETH', x0 + cardW * 0.08, y0 + cardH * 0.22, cardW * 0.72, 800, Math.round(unit * 0.022), MONO);
  ctx.fillStyle = '#FFFFFF';
  drawFittedText(ctx, '284.50 ETB', x0 + cardW * 0.08, y0 + cardH * 0.45, cardW * 0.72, 800, Math.round(unit * 0.062), MONO);
  ctx.fillStyle = '#93C5FD';
  drawFittedText(ctx, 'ETC: 198.2 ETB  ·  Safaricom: 86.3 ETB', x0 + cardW * 0.08, y0 + cardH * 0.65, cardW * 0.78, 700, Math.round(unit * 0.024), SANS);
  ctx.fillStyle = '#10B981';
  drawFittedText(ctx, '✓ Saved 135 ETB vs monthly budget', x0 + cardW * 0.08, y0 + cardH * 0.81, cardW * 0.78, 700, Math.round(unit * 0.023), SANS);
  ctx.restore();

  // Scrub divider line & glowing handle
  ctx.strokeStyle = '#FF6A00';
  ctx.lineWidth = Math.max(3, unit * 0.006);
  ctx.beginPath();
  ctx.moveTo(splitX, y0);
  ctx.lineTo(splitX, y0 + cardH);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(splitX, y0 + cardH / 2, Math.round(unit * 0.032), 0, Math.PI * 2);
  ctx.fillStyle = '#FF6A00';
  ctx.fill();
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  drawFittedText(ctx, '⇄', splitX, y0 + cardH / 2 + 1, unit * 0.05, 800, Math.round(unit * 0.028), SANS);

  ctx.restore();

  // Outer border
  ctx.save();
  roundRectPath(ctx, x0, y0, cardW, cardH, r);
  ctx.strokeStyle = 'rgba(255,255,255,0.22)';
  ctx.lineWidth = 1.6;
  ctx.stroke();
  ctx.restore();
}

function drawShotDualSimOrbit(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  unit: number,
  localT: number,
  isBright: boolean,
): void {
  const enter = easeOutBack(clamp01(localT / 0.42), 0.75);
  drawBrushedGraphiteStage(ctx, W, H, isBright, W * 0.5, H * 0.5, unit * 0.82, 0.96);

  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#4FA3F7';
  drawFittedText(ctx, 'DUAL-SIM + 1-TAP USSD', W / 2, H * 0.14, W * 0.86, 800, Math.round(unit * 0.021), MONO);
  ctx.fillStyle = isBright ? '#08246B' : '#FFFFFF';
  drawFittedText(ctx, 'Ethio Telecom & Safaricom', W / 2, H * 0.14 + unit * 0.056, W * 0.86, 800, Math.round(unit * 0.05), SANS);
  ctx.restore();

  const sims = [
    {
      badge: 'SIM 1 · ETHIO TELECOM',
      etb: '198.20 ETB',
      mins: '312 min · 84 calls',
      ussd: '*804# Balance  ·  *999# Bundles',
      accent: '#FF6A00',
      grad0: '#0E2F82',
      grad1: '#1E1B3A',
      offset: -1,
    },
    {
      badge: 'SIM 2 · SAFARICOM ETH',
      etb: '86.30 ETB',
      mins: '148 min · 41 calls',
      ussd: '*704# Balance  ·  *777# Voice',
      accent: '#10B981',
      grad0: '#093B32',
      grad1: '#0A1F2E',
      offset: 1,
    },
  ];

  const isWide = W > H;
  const cardW = isWide ? Math.min(W * 0.41, unit * 0.62) : Math.min(W * 0.84, unit * 0.82);
  const cardH = isWide ? Math.min(H * 0.48, unit * 0.46) : Math.min(H * 0.25, unit * 0.28);

  sims.forEach((sim, idx) => {
    const delayT = easeOutBack(clamp01((localT - idx * 0.12) / 0.36), 0.72);
    const cx = isWide
      ? W / 2 + sim.offset * (cardW * 0.54)
      : W / 2 + lerp(sim.offset * unit * 0.18, 0, delayT);
    const cy = isWide
      ? H * 0.54 + lerp(40, 0, delayT)
      : H * (idx === 0 ? 0.39 : 0.66) + lerp(32, 0, delayT);

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(lerp(sim.offset * 0.06, 0, enter));
    ctx.globalAlpha = clamp01(delayT);

    ctx.shadowColor = isBright ? 'rgba(8,36,107,0.18)' : 'rgba(0,0,0,0.55)';
    ctx.shadowBlur = Math.round(unit * 0.045);
    ctx.shadowOffsetY = Math.round(unit * 0.018);

    roundRectPath(ctx, -cardW / 2, -cardH / 2, cardW, cardH, Math.round(unit * 0.032));
    const g = ctx.createLinearGradient(-cardW / 2, -cardH / 2, cardW / 2, cardH / 2);
    g.addColorStop(0, sim.grad0);
    g.addColorStop(1, sim.grad1);
    ctx.fillStyle = g;
    ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.strokeStyle = sim.accent;
    ctx.lineWidth = 1.8;
    ctx.stroke();

    const lx = -cardW / 2 + cardW * 0.08;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = sim.accent;
    drawFittedText(ctx, sim.badge, lx, -cardH * 0.28, cardW * 0.84, 800, Math.round(unit * 0.02), MONO);
    ctx.fillStyle = '#FFFFFF';
    drawFittedText(ctx, sim.etb, lx, 0, cardW * 0.84, 800, Math.round(unit * 0.048), MONO);
    ctx.fillStyle = '#CBD5E1';
    drawFittedText(ctx, sim.mins, lx, cardH * 0.22, cardW * 0.84, 600, Math.round(unit * 0.022), SANS);
    ctx.fillStyle = sim.accent;
    drawFittedText(ctx, sim.ussd, lx, cardH * 0.37, cardW * 0.84, 700, Math.round(unit * 0.019), MONO);
    ctx.restore();
  });

  // Quick-Dial Ride 8294, Yango 8610 & Delivery banner at bottom
  const footW = isWide ? Math.min(W * 0.84, unit * 1.24) : Math.min(W * 0.84, unit * 0.82);
  const footH = Math.round(unit * 0.072);
  const footY = isWide ? H * 0.84 : H * 0.83;
  ctx.save();
  roundRectPath(ctx, W / 2 - footW / 2, footY, footW, footH, Math.round(unit * 0.02));
  ctx.fillStyle = isBright ? '#FFFFFF' : 'rgba(255,255,255,0.08)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 106, 0, 0.55)';
  ctx.lineWidth = 1.4;
  ctx.stroke();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = isBright ? '#08246B' : '#FFFFFF';
  drawFittedText(
    ctx,
    '1-Tap Dispatch: Ride 8294 · Yango 8610 · BeU / Zmall Delivery',
    W / 2,
    footY + footH / 2,
    footW * 0.9,
    700,
    Math.round(unit * 0.021),
    SANS,
  );
  ctx.restore();
}

function drawShotCalendarCrane(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  unit: number,
  localT: number,
  isBright: boolean,
  headline: string,
): void {
  const animT = localT < 0.005 ? 0.55 : localT;
  const crane = easeOutExpo(clamp01(animT / 0.52));
  drawBrushedGraphiteStage(ctx, W, H, isBright, W * 0.5, H * 0.5, unit * 0.82, 0.96, 'emerald');

  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#10B981';
  drawFittedText(ctx, '13 MONTHS OF SUNSHINE · DUAL CALENDAR', W / 2, H * 0.14, W * 0.86, 800, Math.round(unit * 0.02), MONO);
  ctx.fillStyle = isBright ? '#08246B' : '#FFFFFF';
  drawFittedText(ctx, headline.trim() || 'Built for Ethiopian days & safety.', W / 2, H * 0.14 + unit * 0.056, W * 0.86, 800, Math.round(unit * 0.048), SANS);
  ctx.restore();

  const cardW = Math.min(W * 0.86, unit * 0.84);
  const cardH = Math.min(H * 0.5, unit * 0.56);
  const cx = W / 2;
  const cy = H * 0.54 + lerp(unit * 0.16, 0, crane);

  ctx.save();
  ctx.translate(cx, cy);
  ctx.globalAlpha = clamp01(animT / 0.22);
  ctx.shadowColor = isBright ? 'rgba(8,36,107,0.2)' : 'rgba(0,0,0,0.6)';
  ctx.shadowBlur = Math.round(unit * 0.05);
  ctx.shadowOffsetY = Math.round(unit * 0.024);

  roundRectPath(ctx, -cardW / 2, -cardH / 2, cardW, cardH, Math.round(unit * 0.036));
  ctx.fillStyle = isBright ? '#FFFFFF' : '#101B34';
  ctx.fill();
  ctx.shadowColor = 'transparent';
  ctx.strokeStyle = isBright ? '#D5DFEC' : 'rgba(255,255,255,0.16)';
  ctx.lineWidth = 1.6;
  ctx.stroke();

  const pad = cardW * 0.07;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#FF6A00';
  drawFittedText(ctx, 'ታኅሣሥ · TAHSAS 2019 ዓ.ም', -cardW / 2 + pad, -cardH / 2 + pad * 0.85, cardW - pad * 2, 800, Math.round(unit * 0.026), SANS);

  const holidays = [
    { ec: 'መስከረም 1', name: 'Enkutatash · New Year', color: '#10B981' },
    { ec: 'መስከረም 17', name: 'Meskel · Finding of True Cross', color: '#F59E0B' },
    { ec: 'ታኅሣሥ 29', name: 'Genna · Ethiopian Christmas', color: '#FF6A00' },
    { ec: 'ጥር 11', name: 'Timket · Epiphany', color: '#4FA3F7' },
  ];
  const rowH = (cardH - pad * 2.2) / holidays.length;
  holidays.forEach((h, i) => {
    const rT = easeOutCubic(clamp01((animT - 0.14 - i * 0.08) / 0.24));
    const ry = -cardH / 2 + pad * 1.45 + i * rowH + lerp(16, 0, rT);

    ctx.save();
    ctx.globalAlpha = rT;
    roundRectPath(ctx, -cardW / 2 + pad, ry, cardW - pad * 2, rowH * 0.82, Math.round(unit * 0.018));
    ctx.fillStyle = isBright ? '#F5F7FA' : 'rgba(255,255,255,0.06)';
    ctx.fill();

    ctx.fillStyle = h.color;
    roundRectPath(ctx, -cardW / 2 + pad + 10, ry + rowH * 0.18, 6, rowH * 0.46, 3);
    ctx.fill();

    ctx.fillStyle = isBright ? '#08246B' : '#FFFFFF';
    drawFittedText(ctx, h.name, -cardW / 2 + pad + 26, ry + rowH * 0.41, cardW * 0.56, 700, Math.round(unit * 0.024), SANS);
    ctx.textAlign = 'right';
    ctx.fillStyle = h.color;
    drawFittedText(ctx, h.ec, cardW / 2 - pad - 12, ry + rowH * 0.41, cardW * 0.28, 700, Math.round(unit * 0.021), SANS);
    ctx.restore();
  });

  ctx.restore();
}

function drawShotEmergencyRadar(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  unit: number,
  localT: number,
  isBright: boolean,
): void {
  const trace = easeOutExpo(clamp01(localT / 0.45));
  drawBrushedGraphiteStage(ctx, W, H, isBright, W * 0.5, H * 0.5, unit * 0.82, 1.0, 'red');

  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#F87171';
  drawFittedText(ctx, 'OFFLINE EMERGENCY DIRECTORY · ZERO INTERNET', W / 2, H * 0.14, W * 0.88, 800, Math.round(unit * 0.02), MONO);
  ctx.fillStyle = isBright ? '#08246B' : '#FFFFFF';
  drawFittedText(ctx, '1-Tap Ethiopian Hotlines', W / 2, H * 0.14 + unit * 0.056, W * 0.86, 800, Math.round(unit * 0.052), SANS);
  ctx.restore();

  const lines = [
    { num: '907', label: 'Red Cross Ambulance', color: '#EF4444' },
    { num: '991', label: 'Federal Police', color: '#3B82F6' },
    { num: '939', label: 'Fire & Rescue', color: '#FF6A00' },
    { num: '997', label: 'Traffic Police', color: '#10B981' },
  ];

  const isWide = W > H;
  const cols = 2;
  const gridW = Math.min(W * 0.86, unit * (isWide ? 1.15 : 0.86));
  const gridH = Math.min(H * 0.48, unit * 0.52);
  const gap = Math.round(unit * 0.028);
  const cw = (gridW - gap) / cols;
  const ch = (gridH - gap) / 2;
  const sx = (W - gridW) / 2;
  const sy = H * 0.28;

  lines.forEach((item, idx) => {
    const itemT = easeOutBack(clamp01((localT - 0.1 - idx * 0.08) / 0.28), 0.8);
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = sx + col * (cw + gap);
    const y = sy + row * (ch + gap) + lerp(22, 0, itemT);

    ctx.save();
    ctx.globalAlpha = clamp01(itemT);
    roundRectPath(ctx, x, y, cw, ch, Math.round(unit * 0.028));
    ctx.fillStyle = isBright ? '#FFFFFF' : '#141928';
    ctx.fill();
    ctx.strokeStyle = item.color;
    ctx.lineWidth = lerp(0.5, 2.4, trace);
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = item.color;
    drawFittedText(ctx, item.num, x + cw / 2, y + ch * 0.4, cw * 0.8, 800, Math.round(unit * 0.064), MONO);
    ctx.fillStyle = isBright ? '#08246B' : '#FFFFFF';
    drawFittedText(ctx, item.label, x + cw / 2, y + ch * 0.74, cw * 0.86, 700, Math.round(unit * 0.024), SANS);
    ctx.restore();
  });
}

function drawShotQuietStack(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  unit: number,
  localT: number,
  isBright: boolean,
  headline: string,
): void {
  const animT = localT < 0.005 ? 0.55 : localT;
  drawBrushedGraphiteStage(ctx, W, H, isBright, W * 0.5, H * 0.52, unit * 0.82, 0.96);

  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#FF6A00';
  drawFittedText(ctx, 'SMART CALLBACKS & QUIET CONTACTS', W / 2, H * 0.14, W * 0.86, 800, Math.round(unit * 0.02), MONO);
  ctx.fillStyle = isBright ? '#08246B' : '#FFFFFF';
  drawFittedText(ctx, headline.trim() || 'Closer ties. Total privacy.', W / 2, H * 0.14 + unit * 0.056, W * 0.86, 800, Math.round(unit * 0.05), SANS);
  ctx.restore();

  const stack = [
    { badge: '10M CHECK-IN · NO REPLY', name: 'Dawit Bekele', sub: 'Unanswered outgoing alert · Call or +15m Schedule', color: '#EF4444' },
    { badge: '28 DAYS QUIET', name: 'Selamawit Tadesse', sub: 'You usually call every 14 days — reconnect in 1 tap', color: '#F59E0B' },
    { badge: 'SCHEDULED +15M', name: 'Abebe Kebede', sub: 'Callback reminder armed · Option A inline alert', color: '#10B981' },
  ];

  const cardW = Math.min(W * 0.86, unit * 0.84);
  const cardH = Math.min(H * 0.155, unit * 0.17);
  const gap = Math.round(unit * 0.024);
  const startY = H * 0.28;

  stack.forEach((item, idx) => {
    const t = easeOutBack(clamp01((animT - idx * 0.12) / 0.34), 0.72);
    const x = (W - cardW) / 2;
    const y = startY + idx * (cardH + gap) + lerp(36, 0, t);

    ctx.save();
    ctx.globalAlpha = clamp01(t);
    ctx.shadowColor = isBright ? 'rgba(8,36,107,0.14)' : 'rgba(0,0,0,0.5)';
    ctx.shadowBlur = Math.round(unit * 0.036);
    ctx.shadowOffsetY = Math.round(unit * 0.014);

    roundRectPath(ctx, x, y, cardW, cardH, Math.round(unit * 0.028));
    ctx.fillStyle = isBright ? '#FFFFFF' : '#121C36';
    ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.strokeStyle = idx === 0 ? item.color : isBright ? '#D5DFEC' : 'rgba(255,255,255,0.14)';
    ctx.lineWidth = idx === 0 ? 1.8 : 1.2;
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = item.color;
    drawFittedText(ctx, item.badge, x + cardW * 0.06, y + cardH * 0.26, cardW * 0.65, 800, Math.round(unit * 0.018), MONO);
    ctx.fillStyle = isBright ? '#08246B' : '#FFFFFF';
    drawFittedText(ctx, item.name, x + cardW * 0.06, y + cardH * 0.53, cardW * 0.65, 800, Math.round(unit * 0.033), SANS);
    ctx.fillStyle = isBright ? '#4B5563' : '#94A3B8';
    drawFittedText(ctx, item.sub, x + cardW * 0.06, y + cardH * 0.79, cardW * 0.86, 600, Math.round(unit * 0.02), SANS);

    // Call pill on right
    const pillW = cardW * 0.2;
    const pillH = cardH * 0.36;
    roundRectPath(ctx, x + cardW - pillW - cardW * 0.05, y + cardH * 0.24, pillW, pillH, pillH / 2);
    ctx.fillStyle = item.color;
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    drawFittedText(ctx, 'Call', x + cardW - pillW / 2 - cardW * 0.05, y + cardH * 0.24 + pillH / 2, pillW * 0.8, 800, Math.round(unit * 0.022), SANS);
    ctx.restore();
  });
}

function drawShotTopCallers(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  unit: number,
  localT: number,
  isBright: boolean,
): void {
  drawBrushedGraphiteStage(ctx, W, H, isBright, W * 0.5, H * 0.5, unit * 0.82, 0.95);

  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#4FA3F7';
  drawFittedText(ctx, 'TOP CALLERS & 14-DAY STREAK 🔥', W / 2, H * 0.14, W * 0.86, 800, Math.round(unit * 0.021), MONO);
  ctx.fillStyle = isBright ? '#08246B' : '#FFFFFF';
  drawFittedText(ctx, 'Your Real Calling Circle', W / 2, H * 0.14 + unit * 0.056, W * 0.86, 800, Math.round(unit * 0.052), SANS);
  ctx.restore();

  const leaders = [
    { name: 'Dawit Bekele · 1h Tier', mins: 42, label: '42m 10s', pct: 0.94, color: '#FF6A00' },
    { name: 'Selamawit Tadesse', mins: 31, label: '31m 40s', pct: 0.72, color: '#4FA3F7' },
    { name: 'Abebe Kebede', mins: 26, label: '26m 05s', pct: 0.58, color: '#10B981' },
    { name: 'Hanna Girma · Sample', mins: 18, label: '18m 50s', pct: 0.42, color: '#F59E0B' },
  ];

  const panelW = Math.min(W * 0.86, unit * 0.84);
  const panelH = Math.min(H * 0.5, unit * 0.56);
  const px = (W - panelW) / 2;
  const py = H * 0.27;

  ctx.save();
  roundRectPath(ctx, px, py, panelW, panelH, Math.round(unit * 0.034));
  ctx.fillStyle = isBright ? '#FFFFFF' : '#111B33';
  ctx.fill();
  ctx.strokeStyle = isBright ? '#D5DFEC' : 'rgba(255,255,255,0.14)';
  ctx.lineWidth = 1.4;
  ctx.stroke();

  const pad = panelW * 0.07;
  const rowH = (panelH - pad * 2) / leaders.length;
  leaders.forEach((row, idx) => {
    const barT = easeOutExpo(clamp01((localT - 0.1 - idx * 0.09) / 0.36));
    const ry = py + pad + idx * rowH;

    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = isBright ? '#08246B' : '#FFFFFF';
    drawFittedText(ctx, `${idx + 1}. ${row.name}`, px + pad, ry + rowH * 0.28, panelW * 0.58, 700, Math.round(unit * 0.027), SANS);

    ctx.textAlign = 'right';
    ctx.fillStyle = row.color;
    drawFittedText(ctx, barT >= 0.96 ? row.label : `${Math.round(row.mins * barT)} min`, px + panelW - pad, ry + rowH * 0.28, panelW * 0.28, 800, Math.round(unit * 0.024), MONO);

    const trackW = panelW - pad * 2;
    const trackH = Math.max(10, Math.round(unit * 0.018));
    const trackY = ry + rowH * 0.62;
    roundRectPath(ctx, px + pad, trackY, trackW, trackH, trackH / 2);
    ctx.fillStyle = isBright ? '#EEF2F6' : 'rgba(255,255,255,0.08)';
    ctx.fill();

    roundRectPath(ctx, px + pad, trackY, Math.max(trackH, trackW * row.pct * barT), trackH, trackH / 2);
    ctx.fillStyle = row.color;
    ctx.fill();
  });
  ctx.restore();
}

function drawShotPrivacyVault(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  unit: number,
  localT: number,
  isBright: boolean,
): void {
  const reveal = easeOutExpo(clamp01(localT / 0.48));
  drawBrushedGraphiteStage(ctx, W, H, isBright, W * 0.5, H * 0.48, unit * 0.82, 0.96, 'emerald');

  // Bold architectural background mask wordmark
  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.globalAlpha = lerp(0.03, 0.11, reveal);
  ctx.fillStyle = '#10B981';
  drawFittedText(ctx, '100% LOCAL', W / 2, H * 0.34, W * 0.94, 900, Math.round(unit * 0.18), SANS);
  ctx.restore();

  const cardW = Math.min(W * 0.86, unit * 0.82);
  const cardH = Math.min(H * 0.44, unit * 0.5);
  ctx.save();
  ctx.translate(W / 2, H * 0.51);
  ctx.scale(lerp(0.9, 1, reveal), lerp(0.9, 1, reveal));

  roundRectPath(ctx, -cardW / 2, -cardH / 2, cardW, cardH, Math.round(unit * 0.038));
  const vg = ctx.createLinearGradient(-cardW / 2, -cardH / 2, cardW / 2, cardH / 2);
  vg.addColorStop(0, '#072C26');
  vg.addColorStop(1, '#081C3E');
  ctx.fillStyle = vg;
  ctx.fill();
  ctx.strokeStyle = 'rgba(16, 185, 129, 0.48)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#10B981';
  drawFittedText(ctx, '🔒 ZERO CLOUD CALL UPLOADS', 0, -cardH * 0.28, cardW * 0.86, 800, Math.round(unit * 0.022), MONO);
  ctx.fillStyle = '#FFFFFF';
  drawFittedText(ctx, 'Your Phone. Your Data.', 0, -cardH * 0.08, cardW * 0.86, 800, Math.round(unit * 0.05), SANS);

  const pills = ['4-Digit PIN', 'Fingerprint Lock', 'JSON / CSV / PDF'];
  const pw = cardW * 0.28;
  const ph = Math.round(unit * 0.06);
  const gap = cardW * 0.028;
  const totalW = pills.length * pw + (pills.length - 1) * gap;
  pills.forEach((p, idx) => {
    const pT = easeOutBack(clamp01((localT - 0.2 - idx * 0.08) / 0.24), 0.85);
    const x = -totalW / 2 + idx * (pw + gap);
    const y = cardH * 0.16 + lerp(16, 0, pT);
    ctx.save();
    ctx.globalAlpha = clamp01(pT);
    roundRectPath(ctx, x, y, pw, ph, ph / 2);
    ctx.fillStyle = 'rgba(16, 185, 129, 0.18)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(16, 185, 129, 0.45)';
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.fillStyle = '#ECFDF5';
    drawFittedText(ctx, p, x + pw / 2, y + ph / 2, pw * 0.86, 700, Math.round(unit * 0.019), SANS);
    ctx.restore();
  });
  ctx.restore();
}

function drawShotUpdateHero(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  unit: number,
  localT: number,
  isBright: boolean,
  headline: string,
): void {
  const animT = localT < 0.005 ? 0.54 : localT;
  const burstT = easeOutBack(clamp01(animT / 0.38), 0.9);
  const subT = easeOutCubic(clamp01((animT - 0.14) / 0.34));

  drawBrushedGraphiteStage(
    ctx,
    W,
    H,
    isBright,
    W * 0.5,
    H * 0.44,
    lerp(unit * 0.22, unit * 0.86, easeOutCubic(animT / 0.42)),
    1.0,
    'orange',
  );

  // Version burst pill
  const pillW = Math.min(W * 0.62, unit * 0.46);
  const pillH = Math.round(unit * 0.068);
  const pillY = Math.round(H * 0.19);
  ctx.save();
  ctx.translate(W / 2, pillY);
  ctx.scale(lerp(0.75, 1, burstT), lerp(0.75, 1, burstT));
  ctx.globalAlpha = clamp01(animT / 0.16);
  roundRectPath(ctx, -pillW / 2, -pillH / 2, pillW, pillH, pillH / 2);
  ctx.fillStyle = '#FF6A00';
  ctx.fill();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#FFFFFF';
  drawFittedText(ctx, `NEW UPDATE · v${APP_VERSION} B${APP_VERSION_CODE}`, 0, 0, pillW * 0.86, 800, Math.round(unit * 0.025), MONO);
  ctx.restore();

  // Headline
  ctx.save();
  ctx.globalAlpha = subT;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = isBright ? '#08246B' : '#FFFFFF';
  drawFittedText(
    ctx,
    headline.trim() || `v${APP_VERSION} B${APP_VERSION_CODE} is here. Faster. Smarter.`,
    W / 2,
    Math.round(H * 0.305),
    W * 0.88,
    800,
    Math.round(unit * 0.056),
    SANS,
  );
  ctx.restore();

  // Central What's New Showcase Card
  const cardW = Math.min(W * 0.88, unit * 0.84);
  const cardH = Math.min(H * 0.44, unit * 0.54);
  const cx = W / 2;
  const cy = H * 0.585;

  ctx.save();
  ctx.translate(cx, cy + lerp(28, 0, subT));
  ctx.globalAlpha = subT;
  ctx.shadowColor = isBright ? 'rgba(8,36,107,0.18)' : 'rgba(0,0,0,0.58)';
  ctx.shadowBlur = Math.round(unit * 0.055);
  ctx.shadowOffsetY = Math.round(unit * 0.024);

  roundRectPath(ctx, -cardW / 2, -cardH / 2, cardW, cardH, Math.round(unit * 0.038));
  const cg = ctx.createLinearGradient(-cardW / 2, -cardH / 2, cardW / 2, cardH / 2);
  cg.addColorStop(0, '#0C2D82');
  cg.addColorStop(1, '#06153C');
  ctx.fillStyle = cg;
  ctx.fill();
  ctx.shadowColor = 'transparent';
  ctx.strokeStyle = 'rgba(255, 106, 0, 0.45)';
  ctx.lineWidth = 1.8;
  ctx.stroke();

  const items = [
    { tag: 'TALK', label: 'Dawit Bekele · 42m 10s · 14 Daily Calls', accent: '#FF6A00' },
    { tag: 'RIDE', label: '1-Tap Ride 8294, Yango 8610 & Delivery', accent: '#4FA3F7' },
    { tag: 'USAGE', label: 'SIM 1 & SIM 2 Packages & Birr Clarity', accent: '#10B981' },
  ];
  const pad = Math.round(cardW * 0.068);
  const rowGap = Math.round(cardH * 0.06);
  const rowH = Math.round((cardH - pad * 2 - rowGap * 2) / 3);
  items.forEach((row, idx) => {
    const rT = easeOutCubic(clamp01((animT - 0.22 - idx * 0.09) / 0.24));
    const rx = -cardW / 2 + pad;
    const ry = -cardH / 2 + pad + idx * (rowH + rowGap) + lerp(14, 0, rT);
    ctx.save();
    ctx.globalAlpha = rT;
    roundRectPath(ctx, rx, ry, cardW - pad * 2, rowH, Math.round(unit * 0.02));
    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.12)';
    ctx.lineWidth = 1;
    ctx.stroke();

    const tagW = Math.round(cardW * 0.18);
    roundRectPath(ctx, rx + cardW * 0.03, ry + rowH * 0.22, tagW, rowH * 0.56, Math.round(unit * 0.012));
    ctx.fillStyle = row.accent;
    ctx.fill();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#FFFFFF';
    drawFittedText(ctx, row.tag, rx + cardW * 0.03 + tagW / 2, ry + rowH / 2, tagW * 0.84, 800, Math.round(unit * 0.018), MONO);

    ctx.textAlign = 'left';
    ctx.fillStyle = '#FFFFFF';
    drawFittedText(ctx, row.label, rx + tagW + cardW * 0.06, ry + rowH / 2, cardW - pad * 2 - tagW - cardW * 0.09, 700, Math.round(unit * 0.028), SANS);
    ctx.restore();
  });
  ctx.restore();
}

function drawShotUpdateSpeed(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  unit: number,
  localT: number,
  isBright: boolean,
): void {
  const animT = localT < 0.005 ? 0.58 : localT;
  const wipeT = easeOutExpo(clamp01((animT - 0.08) / 0.5));
  drawBrushedGraphiteStage(ctx, W, H, isBright, W * 0.5, H * 0.5, unit * 0.85, 0.95, 'emerald');

  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#10B981';
  drawFittedText(ctx, '8 AM RECAP · UNANSWERED CHECK-IN', W / 2, Math.round(H * 0.145), W * 0.84, 800, Math.round(unit * 0.021), MONO);
  ctx.fillStyle = isBright ? '#08246B' : '#FFFFFF';
  drawFittedText(ctx, 'Yesterday Recap & Alerts.', W / 2, Math.round(H * 0.21), W * 0.86, 800, Math.round(unit * 0.052), SANS);
  ctx.restore();

  const cardW = Math.min(W * 0.86, unit * 0.82);
  const cardH = Math.min(H * 0.48, unit * 0.56);
  const cardX = W / 2 - cardW / 2;
  const cardY = H * 0.305;

  ctx.save();
  roundRectPath(ctx, cardX, cardY, cardW, cardH, Math.round(unit * 0.04));
  ctx.fillStyle = isBright ? '#FFFFFF' : '#0B152C';
  ctx.fill();
  ctx.strokeStyle = 'rgba(16, 185, 129, 0.45)';
  ctx.lineWidth = 2;
  ctx.stroke();

  const meterY = cardY + cardH * 0.3;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#10B981';
  drawFittedText(ctx, '25 calls', W / 2, meterY, cardW * 0.78, 900, Math.round(unit * 0.108), MONO);
  ctx.fillStyle = isBright ? '#4B5563' : '#94A3B8';
  drawFittedText(ctx, '11m talked · ~2.00 ETB · 5 missed yesterday', W / 2, meterY + unit * 0.095, cardW * 0.84, 700, Math.round(unit * 0.024), SANS);

  // Sync progress track
  const barW = cardW * 0.78;
  const barH = Math.round(unit * 0.022);
  const barX = W / 2 - barW / 2;
  const barY = cardY + cardH * 0.66;
  roundRectPath(ctx, barX, barY, barW, barH, barH / 2);
  ctx.fillStyle = isBright ? 'rgba(8,36,107,0.1)' : 'rgba(255,255,255,0.12)';
  ctx.fill();
  roundRectPath(ctx, barX, barY, Math.max(barH, barW * wipeT), barH, barH / 2);
  ctx.fillStyle = '#10B981';
  ctx.fill();

  ctx.fillStyle = isBright ? '#08246B' : '#ECFDF5';
  drawFittedText(
    ctx,
    wipeT > 0.78 ? '✓ 10m Unanswered Check-In & Schedule +15m' : 'Option A Compact Inline Pop Banner',
    W / 2,
    barY + unit * 0.068,
    cardW * 0.84,
    700,
    Math.round(unit * 0.023),
    SANS,
  );
  ctx.restore();
}

function drawShotUpdateUi(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  unit: number,
  localT: number,
  isBright: boolean,
): void {
  const animT = localT < 0.005 ? 0.6 : localT;
  drawBrushedGraphiteStage(ctx, W, H, isBright, W * 0.5, H * 0.48, unit * 0.85, 0.95);

  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#FF6A00';
  drawFittedText(ctx, `CRAFTED FOR v${APP_VERSION} B${APP_VERSION_CODE}`, W / 2, Math.round(H * 0.145), W * 0.84, 800, Math.round(unit * 0.021), MONO);
  ctx.fillStyle = isBright ? '#08246B' : '#FFFFFF';
  drawFittedText(ctx, 'Quiet Ties. Easy Wishes.', W / 2, Math.round(H * 0.21), W * 0.86, 800, Math.round(unit * 0.052), SANS);
  ctx.restore();

  const cards = [
    { icon: '🤝', title: 'Quiet Contacts · 28d', detail: 'Selamawit Tadesse · Reconnect in 1 tap', color: '#FF6A00' },
    { icon: '🎉', title: '7 AM Pre-Filled Wishes', detail: '1-tap SMS, WhatsApp, Telegram & Instagram', color: '#4FA3F7' },
    { icon: '📅', title: 'Schedule & Missed Alerts', detail: '+15m callback reminders & 10m check-in toast', color: '#10B981' },
  ];
  const cardW = Math.min(W * 0.88, unit * 0.84);
  const cardH = Math.round(unit * 0.142);
  const gap = Math.round(unit * 0.028);
  const startY = H * 0.31;

  cards.forEach((c, idx) => {
    const enterT = easeOutBack(clamp01((animT - 0.1 - idx * 0.12) / 0.28), 0.85);
    const x = W / 2 - cardW / 2;
    const y = startY + idx * (cardH + gap) + lerp(28, 0, enterT);

    ctx.save();
    ctx.globalAlpha = clamp01(enterT);
    roundRectPath(ctx, x, y, cardW, cardH, Math.round(unit * 0.03));
    ctx.fillStyle = isBright ? '#FFFFFF' : '#0D1733';
    ctx.fill();
    ctx.strokeStyle = isBright ? 'rgba(8,36,107,0.12)' : 'rgba(255,255,255,0.14)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    const badgeS = Math.round(cardH * 0.56);
    const bx = x + Math.round(cardH * 0.24);
    const by = y + (cardH - badgeS) / 2;
    roundRectPath(ctx, bx, by, badgeS, badgeS, Math.round(badgeS * 0.28));
    ctx.fillStyle = c.color;
    ctx.fill();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#FFFFFF';
    drawFittedText(ctx, c.icon, bx + badgeS / 2, by + badgeS / 2, badgeS * 0.7, 800, Math.round(badgeS * 0.52), SANS);

    ctx.textAlign = 'left';
    const tx = bx + badgeS + Math.round(unit * 0.03);
    const tw = x + cardW - tx - Math.round(unit * 0.03);
    ctx.fillStyle = isBright ? '#08246B' : '#FFFFFF';
    drawFittedText(ctx, c.title, tx, y + cardH * 0.37, tw, 800, Math.round(unit * 0.031), SANS);
    ctx.fillStyle = isBright ? '#4B5563' : '#94A3B8';
    drawFittedText(ctx, c.detail, tx, y + cardH * 0.68, tw, 600, Math.round(unit * 0.022), SANS);
    ctx.restore();
  });
}

function drawShotWordmarkOutro(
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
  const shrinkT = easeOutExpo(clamp01(localT / 0.42));
  const revealT = easeOutCubic(clamp01((localT - 0.2) / 0.34));

  drawBrushedGraphiteStage(ctx, W, H, isBright, W * 0.5, H * 0.44, unit * 0.82, 1.0);

  const hasQr = Boolean(showEndCardQr && qrMatrix && qrMatrix.size > 0);
  const logoSize = Math.round(lerp(unit * 0.28, unit * 0.16, shrinkT));
  const logoY = Math.round(H * (hasQr ? 0.24 : 0.34));

  ctx.save();
  ctx.shadowColor = 'rgba(255, 106, 0, 0.34)';
  ctx.shadowBlur = Math.round(unit * 0.05);
  roundRectPath(ctx, W / 2 - logoSize / 2, logoY - logoSize / 2, logoSize, logoSize, Math.round(logoSize * 0.26));
  ctx.fillStyle = '#08246B';
  ctx.fill();
  ctx.shadowColor = 'transparent';
  ctx.strokeStyle = 'rgba(255,255,255,0.28)';
  ctx.lineWidth = 2;
  ctx.stroke();

  if (logoImage) {
    ctx.save();
    roundRectPath(ctx, W / 2 - logoSize / 2, logoY - logoSize / 2, logoSize, logoSize, Math.round(logoSize * 0.26));
    ctx.clip();
    ctx.drawImage(logoImage, W / 2 - logoSize / 2, logoY - logoSize / 2, logoSize, logoSize);
    ctx.restore();
  } else {
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#FFFFFF';
    drawFittedText(ctx, 'CA', W / 2, logoY, logoSize * 0.7, 800, Math.round(logoSize * 0.44), SANS);
  }
  ctx.restore();

  ctx.save();
  ctx.globalAlpha = revealT;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = isBright ? '#08246B' : '#FFFFFF';
  drawFittedText(ctx, APP_NAME, W / 2, logoY + logoSize * 0.82, W * 0.86, 800, Math.round(unit * 0.058), SANS);

  ctx.fillStyle = '#FF6A00';
  drawFittedText(ctx, `v${APP_VERSION} B${APP_VERSION_CODE} · 100% PRIVATE ON-DEVICE`, W / 2, logoY + logoSize * 0.82 + unit * 0.056, W * 0.84, 700, Math.round(unit * 0.022), MONO);

  let ctaY = logoY + logoSize * 0.82 + unit * 0.145;
  if (hasQr && qrMatrix) {
    const qrBox = Math.round(Math.min(unit * 0.28, H * 0.2));
    const qx = Math.round(W / 2 - qrBox / 2);
    const qy = Math.round(logoY + logoSize * 0.82 + unit * 0.095);
    const pad = Math.round(qrBox * 0.08);
    roundRectPath(ctx, qx, qy, qrBox, qrBox, Math.round(unit * 0.024));
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();

    const cell = (qrBox - pad * 2) / qrMatrix.size;
    ctx.fillStyle = '#08246B';
    for (let r = 0; r < qrMatrix.size; r++) {
      for (let c = 0; c < qrMatrix.size; c++) {
        if (qrMatrix.data[r * qrMatrix.size + c]) {
          ctx.fillRect(qx + pad + c * cell, qy + pad + r * cell, Math.ceil(cell), Math.ceil(cell));
        }
      }
    }
    ctaY = qy + qrBox + unit * 0.065;
  }

  const pillW = Math.min(W * 0.78, unit * 0.64);
  const pillH = Math.round(unit * 0.084);
  roundRectPath(ctx, W / 2 - pillW / 2, ctaY - pillH / 2, pillW, pillH, pillH / 2);
  ctx.fillStyle = '#FF6A00';
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  drawFittedText(ctx, ctaText.trim() || 'Download Free on Telegram', W / 2, ctaY, pillW * 0.86, 800, Math.round(unit * 0.028), SANS);

  ctx.fillStyle = isBright ? '#4B5563' : '#94A3B8';
  drawFittedText(ctx, qrLabel || socialHandle || APP_TELEGRAM_HANDLE, W / 2, ctaY + pillH * 0.85, W * 0.84, 700, Math.round(unit * 0.022), MONO);
  ctx.restore();
}

export function renderShotCraftFrame(params: RenderShotCraftFrameParams): void {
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
  // Keep frame 0 of scene 0 immediately bright when paused before Play is clicked
  const enter = sceneIndex === 0 && localT < 0.005 ? 1 : easeOutCubic(clamp01(localT / 0.12));
  const exit = 1 - easeOutCubic(clamp01((localT - 0.93) / 0.07));
  const alpha = sceneIndex === sceneCount - 1 ? enter : enter * exit;
  const isOutroScene = sceneId === 'shotcraft_wordmark_outro';

  ctx.save();
  if (realScreenMedia && !isOutroScene) {
    drawBrushedGraphiteStage(ctx, W, H, isBrightPalette, W * 0.5, H * 0.48, unit * 0.85, 0.95);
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
      case 'shotcraft_spotlight':
        drawShotSpotlight(ctx, W, H, unit, localT, isBrightPalette, headline);
        break;
      case 'shotcraft_deck_deal':
        drawShotDeckDeal(ctx, W, H, unit, localT, isBrightPalette);
        break;
      case 'shotcraft_gauge_etb':
        drawShotGaugeEtb(ctx, W, H, unit, localT, isBrightPalette);
        break;
      case 'shotcraft_crash_holiday':
        drawShotCrashHoliday(ctx, W, H, unit, localT, isBrightPalette);
        break;
      case 'shotcraft_bill_slider':
        drawShotBillSlider(ctx, W, H, unit, localT, isBrightPalette, headline);
        break;
      case 'shotcraft_dual_sim_orbit':
        drawShotDualSimOrbit(ctx, W, H, unit, localT, isBrightPalette);
        break;
      case 'shotcraft_calendar_crane':
        drawShotCalendarCrane(ctx, W, H, unit, localT, isBrightPalette, headline);
        break;
      case 'shotcraft_emergency_radar':
        drawShotEmergencyRadar(ctx, W, H, unit, localT, isBrightPalette);
        break;
      case 'shotcraft_quiet_stack':
        drawShotQuietStack(ctx, W, H, unit, localT, isBrightPalette, headline);
        break;
      case 'shotcraft_top_callers':
        drawShotTopCallers(ctx, W, H, unit, localT, isBrightPalette);
        break;
      case 'shotcraft_privacy_vault':
        drawShotPrivacyVault(ctx, W, H, unit, localT, isBrightPalette);
        break;
      case 'shotcraft_update_hero':
        drawShotUpdateHero(ctx, W, H, unit, localT, isBrightPalette, headline);
        break;
      case 'shotcraft_update_speed':
        drawShotUpdateSpeed(ctx, W, H, unit, localT, isBrightPalette);
        break;
      case 'shotcraft_update_ui':
        drawShotUpdateUi(ctx, W, H, unit, localT, isBrightPalette);
        break;
      case 'shotcraft_wordmark_outro':
        drawShotWordmarkOutro(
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
    }
  }

  if (alpha < 0.995) {
    ctx.fillStyle = isBrightPalette
      ? `rgba(238,242,248,${(1 - alpha).toFixed(3)})`
      : `rgba(7,11,20,${(1 - alpha).toFixed(3)})`;
    ctx.fillRect(0, 0, W, H);
  }
  ctx.restore();

  const padX = Math.round(W * 0.055);
  const topY = Math.round(H * 0.036);
  const meta = PROMO_SHOTCRAFT_SCENE_CATALOG[sceneId];
  drawRecipeTag(
    ctx,
    padX,
    topY,
    unit,
    meta.recipeName,
    String(sceneIndex + 1).padStart(2, '0'),
    isBrightPalette,
  );

  const barW = Math.round(W * 0.24);
  const barH = Math.max(5, Math.round(unit * 0.007));
  const barX = W - padX - barW;
  const barY = topY + Math.round(unit * 0.022);
  roundRectPath(ctx, barX, barY - barH / 2, barW, barH, barH / 2);
  ctx.fillStyle = isBrightPalette ? 'rgba(8,36,107,0.12)' : 'rgba(255,255,255,0.18)';
  ctx.fill();
  const prog = clamp01((tSec % Math.max(0.1, totalDurationSec)) / Math.max(0.1, totalDurationSec));
  roundRectPath(ctx, barX, barY - barH / 2, Math.max(barH, barW * prog), barH, barH / 2);
  ctx.fillStyle = '#FF6A00';
  ctx.fill();

  if (captionMode !== 'off' && captionText.trim()) {
    drawCaptionOverlay(ctx, W, H, unit, localT, captionText, isBrightPalette);
  }
}
