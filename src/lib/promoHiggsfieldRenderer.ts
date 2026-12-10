import { APP_NAME, APP_TELEGRAM_HANDLE, APP_VERSION, APP_VERSION_CODE } from '@/src/lib/appInfo';
import {
  drawFramedRealScreenOverlay,
  getActiveCaptionCue,
  type PromoCaptionMode,
  type PromoQrMatrix,
} from '@/src/lib/promoKit';

export type PromoHiggsfieldPackId =
  | 'editorialCollage'
  | 'paperDiorama'
  | 'channelMotion'
  | 'studioCover';

export type PromoHiggsfieldSceneId =
  | 'hf_col_hook'
  | 'hf_col_dualsim'
  | 'hf_col_calendar'
  | 'hf_col_outro'
  | 'hf_dio_morning'
  | 'hf_dio_spend'
  | 'hf_dio_vault'
  | 'hf_dio_outro'
  | 'hf_ch_hook'
  | 'hf_ch_build'
  | 'hf_ch_turn'
  | 'hf_ch_payoff'
  | 'hf_st_cover'
  | 'hf_st_float'
  | 'hf_st_carousel'
  | 'hf_st_outro';

export interface PromoHiggsfieldSceneDef {
  id: PromoHiggsfieldSceneId;
  shortTitle: string;
  styleTag: string;
  skillSource: string;
  durationSec: number;
  summary: string;
}

export interface PromoHiggsfieldPackDef {
  id: PromoHiggsfieldPackId;
  title: string;
  shortLabel: string;
  skillName:
    | 'higgsfield-faceless-video'
    | 'higgsfield-product-photoshoot'
    | 'higgsfield-youtube-thumbnail';
  stylePreset: string;
  tagline: string;
  defaultHeadline: string;
  scenes: PromoHiggsfieldSceneDef[];
}

export const PROMO_HIGGSFIELD_SCENE_CATALOG: Record<
  PromoHiggsfieldSceneId,
  PromoHiggsfieldSceneDef
> = {
  // Pack 1: Editorial Collage Explainer (higgsfield-faceless-video · editorial-collage)
  hf_col_hook: {
    id: 'hf_col_hook',
    shortTitle: 'Talk Time & Daily Calls',
    styleTag: 'Editorial Collage · Hook',
    skillSource: 'higgsfield-faceless-video',
    durationSec: 4.0,
    summary: 'Exact talk time with Dawit Bekele (42m 10s), 14 daily calls & 1h/3h+ milestones',
  },
  hf_col_dualsim: {
    id: 'hf_col_dualsim',
    shortTitle: 'Dual-SIM & Delivery Hub',
    styleTag: 'Editorial Collage · Diagram',
    skillSource: 'higgsfield-faceless-video',
    durationSec: 4.0,
    summary: 'Ethio Telecom & Safaricom call usage alongside Ride 8294, Yango 8610 & BeU/Zmall delivery',
  },
  hf_col_calendar: {
    id: 'hf_col_calendar',
    shortTitle: '13-Month & 7 AM Wishes',
    styleTag: 'Editorial Collage · Cutout',
    skillSource: 'higgsfield-faceless-video',
    durationSec: 4.0,
    summary: '7 AM pre-filled Ethiopian holiday wishes across SMS, WhatsApp, Telegram & Instagram',
  },
  hf_col_outro: {
    id: 'hf_col_outro',
    shortTitle: 'Brand Stamp Lockup',
    styleTag: 'Editorial Collage · Lockup',
    skillSource: 'higgsfield-brandkit',
    durationSec: 4.0,
    summary: 'Editorial brand lockup card, Telegram CTA stamp & scannable QR block',
  },

  // Pack 2: Paper Diorama Story (higgsfield-faceless-video · paper-diorama)
  hf_dio_morning: {
    id: 'hf_dio_morning',
    shortTitle: '8 AM Yesterday Recap',
    styleTag: 'Paper Diorama · Layer 1',
    skillSource: 'higgsfield-faceless-video',
    durationSec: 4.0,
    summary: '8:00 AM digest: 25 calls, 11m talk time, ~2.00 ETB & 5 missed callbacks',
  },
  hf_dio_spend: {
    id: 'hf_dio_spend',
    shortTitle: 'Usage, Ride & Delivery',
    styleTag: 'Paper Diorama · Layer 2',
    skillSource: 'higgsfield-faceless-video',
    durationSec: 4.0,
    summary: 'Dual-SIM call usage clarity plus Ride 8294, Yango 8610 & BeU/Zmall 1-tap dial',
  },
  hf_dio_vault: {
    id: 'hf_dio_vault',
    shortTitle: 'Schedule & 10m Check-In',
    styleTag: 'Paper Diorama · Layer 3',
    skillSource: 'higgsfield-faceless-video',
    durationSec: 4.0,
    summary: '+15m scheduled calls, 10m unanswered check-in banner & 100% on-device Fingerprint/PIN lock',
  },
  hf_dio_outro: {
    id: 'hf_dio_outro',
    shortTitle: 'Stage Curtain Outro',
    styleTag: 'Paper Diorama · Finale',
    skillSource: 'higgsfield-brandkit',
    durationSec: 4.0,
    summary: 'Handcrafted paper theater curtain reveal with CTA pill & QR lockup',
  },

  // Pack 3: Channel-Motion Fast Cut (higgsfield-faceless-video · channel-motion)
  hf_ch_hook: {
    id: 'hf_ch_hook',
    shortTitle: 'WIDE · Talk Time Curiosity',
    styleTag: 'Channel-Motion · WIDE',
    skillSource: 'higgsfield-faceless-video',
    durationSec: 3.6,
    summary: 'Fast-cut WIDE 24mm hook showing Dawit Bekele 42m 10s, 14 daily calls & 1h/3h+ badges',
  },
  hf_ch_build: {
    id: 'hf_ch_build',
    shortTitle: 'MEDIUM · Usage, Ride & BeU',
    styleTag: 'Channel-Motion · MEDIUM',
    skillSource: 'higgsfield-faceless-video',
    durationSec: 3.6,
    summary: 'MEDIUM 50mm split cycling ETC/SFC call usage, Ride 8294, Yango 8610 & BeU/Zmall Delivery',
  },
  hf_ch_turn: {
    id: 'hf_ch_turn',
    shortTitle: 'CU · Quiet Contacts & Alerts',
    styleTag: 'Channel-Motion · CU',
    skillSource: 'higgsfield-faceless-video',
    durationSec: 3.8,
    summary: 'CU 85mm spotlight on Selamawit Tadesse (28d quiet), 7 AM SMS/WA/TG/IG wishes & +15m check-in',
  },
  hf_ch_payoff: {
    id: 'hf_ch_payoff',
    shortTitle: 'DETAIL · QR Payoff',
    styleTag: 'Channel-Motion · DETAIL',
    skillSource: 'higgsfield-faceless-video',
    durationSec: 3.8,
    summary: 'Macro DETAIL 100mm payoff lockup with scannable Telegram QR & v1.0.10 badge',
  },

  // Pack 4: Product Photoshoot & High-CTR Cover (higgsfield-product-photoshoot + higgsfield-youtube-thumbnail)
  hf_st_cover: {
    id: 'hf_st_cover',
    shortTitle: 'High-CTR Call Curiosity Cover',
    styleTag: 'Thumbnail · Before/After',
    skillSource: 'higgsfield-youtube-thumbnail',
    durationSec: 3.8,
    summary: 'Before/After info-gap cover turning hidden airtime & missed calls into clear talk-time insights',
  },
  hf_st_float: {
    id: 'hf_st_float',
    shortTitle: 'Levitating Studio Phone',
    styleTag: 'Photoshoot · Conceptual',
    skillSource: 'higgsfield-product-photoshoot',
    durationSec: 3.8,
    summary: 'Rim-lit phone hero showing Dawit Bekele 42m 10s, 14 daily calls & Dual-SIM ETB usage',
  },
  hf_st_carousel: {
    id: 'hf_st_carousel',
    shortTitle: 'Paid-Social 3-Card Strip',
    styleTag: 'Photoshoot · Carousel',
    skillSource: 'higgsfield-product-photoshoot',
    durationSec: 3.8,
    summary: '3-slide strip covering 8 AM Recap (25 calls), Ride/Delivery shortcuts & Quiet Ties + 10m Check-In',
  },
  hf_st_outro: {
    id: 'hf_st_outro',
    shortTitle: 'Brandbook Lockup',
    styleTag: 'Brandkit · Final Frame',
    skillSource: 'higgsfield-brandkit',
    durationSec: 3.8,
    summary: 'Studio Brand Lock closing frame with app badge, CTA button & scannable QR code',
  },
};

export const PROMO_HIGGSFIELD_PACKS: ReadonlyArray<PromoHiggsfieldPackDef> = [
  {
    id: 'editorialCollage',
    title: 'Editorial Collage Explainer',
    shortLabel: 'Editorial Collage',
    skillName: 'higgsfield-faceless-video',
    stylePreset: 'editorial-collage',
    tagline: 'Warm paper grain, halftone cutouts & staggered diagram storytelling',
    defaultHeadline: 'Where Did Every Birr Go?',
    scenes: [
      PROMO_HIGGSFIELD_SCENE_CATALOG.hf_col_hook,
      PROMO_HIGGSFIELD_SCENE_CATALOG.hf_col_dualsim,
      PROMO_HIGGSFIELD_SCENE_CATALOG.hf_col_calendar,
      PROMO_HIGGSFIELD_SCENE_CATALOG.hf_col_outro,
    ],
  },
  {
    id: 'paperDiorama',
    title: 'Paper Diorama Story',
    shortLabel: 'Paper Diorama',
    skillName: 'higgsfield-faceless-video',
    stylePreset: 'paper-diorama',
    tagline: 'Layered paper stages, warm rim light & tactile stop-motion cadence',
    defaultHeadline: 'Your Calls, Crafted Clearly',
    scenes: [
      PROMO_HIGGSFIELD_SCENE_CATALOG.hf_dio_morning,
      PROMO_HIGGSFIELD_SCENE_CATALOG.hf_dio_spend,
      PROMO_HIGGSFIELD_SCENE_CATALOG.hf_dio_vault,
      PROMO_HIGGSFIELD_SCENE_CATALOG.hf_dio_outro,
    ],
  },
  {
    id: 'channelMotion',
    title: 'Channel-Motion Fast Cut',
    shortLabel: 'Channel-Motion',
    skillName: 'higgsfield-faceless-video',
    stylePreset: 'channel-motion',
    tagline: 'WIDE → MEDIUM → CU → DETAIL fast-cut arc built for Reels, TikTok & Telegram',
    defaultHeadline: 'Stop Losing 1,400 ETB/Month',
    scenes: [
      PROMO_HIGGSFIELD_SCENE_CATALOG.hf_ch_hook,
      PROMO_HIGGSFIELD_SCENE_CATALOG.hf_ch_build,
      PROMO_HIGGSFIELD_SCENE_CATALOG.hf_ch_turn,
      PROMO_HIGGSFIELD_SCENE_CATALOG.hf_ch_payoff,
    ],
  },
  {
    id: 'studioCover',
    title: 'Product Photoshoot & High-CTR Cover',
    shortLabel: 'Studio & Cover',
    skillName: 'higgsfield-youtube-thumbnail',
    stylePreset: 'product-photoshoot + thumbnail',
    tagline: 'Rim-lit studio phone hero + Before/After info-gap cover ready for PNG export',
    defaultHeadline: 'Before vs After: 1,420 ETB Saved',
    scenes: [
      PROMO_HIGGSFIELD_SCENE_CATALOG.hf_st_cover,
      PROMO_HIGGSFIELD_SCENE_CATALOG.hf_st_float,
      PROMO_HIGGSFIELD_SCENE_CATALOG.hf_st_carousel,
      PROMO_HIGGSFIELD_SCENE_CATALOG.hf_st_outro,
    ],
  },
];

export function getPromoHiggsfieldPackById(id: PromoHiggsfieldPackId): PromoHiggsfieldPackDef {
  return PROMO_HIGGSFIELD_PACKS.find((p) => p.id === id) ?? PROMO_HIGGSFIELD_PACKS[0];
}

export function isPromoHiggsfieldSceneId(id: string): id is PromoHiggsfieldSceneId {
  return Object.prototype.hasOwnProperty.call(PROMO_HIGGSFIELD_SCENE_CATALOG, id);
}

export const AMHARIC_HIGGSFIELD_SCENE_LINES: Record<PromoHiggsfieldSceneId, string> = {
  hf_col_hook: 'ከአንድ ሰው ጋር በትክክል ስንት ደቂቃ እንዳወሩ ወይም በቀን ስንት ጥሪ እንዳደረጉ ያውቃሉ? የ1 ሰዓት እና 3+ ሰዓት ባጆችን ይከታተሉ።',
  hf_col_dualsim: 'የኢትዮ ቴሌኮም እና ሳፋሪኮም የጥሪ ወጪዎን፣ ራይድ 8294፣ ያንጎ 8610 እና የBeU እና Zmall ዴሊቨሪ ቁጥሮችን በአንድ ንክኪ ይደውሉ።',
  hf_col_calendar: 'ጠዋት 1 ሰዓት ላይ የተዘጋጁ የበዓል ምኞቶችን በSMS፣ በዋትስአፕ፣ በቴሌግራም እና በኢንስታግራም በሰከንዶች ይላኩ!',
  hf_col_outro: 'ኮል አናላይዘር ኢትዮጵያ — ዛሬውኑ በቴሌግራም ያውርዱ!',
  hf_dio_morning: 'ጠዋት 2 ሰዓት የትናንት ማጠቃለያ — 25 ጥሪዎች፣ 11 ደቂቃ፣ ~2.00 ብር እና 5 ያመለጡ ጥሪዎችን በአንዴ ይመልከቱ።',
  hf_dio_spend: 'የሁለቱንም ሲም የጥሪ አጠቃቀም በብር ይለዩ፤ ራይድ 8294፣ ያንጎ 8610 እና BeU/Zmall ዴሊቨሪን በአንድ ንክኪ ይደውሉ።',
  hf_dio_vault: 'ጥሪዎን ከ15 ደቂቃ በኋላ ያስይዙ፤ የ10 ደቂቃ ያልተመለሰ ጥሪ ማስታወሻ በሙሉ በስልክዎ ላይ በፒን እና በጣት አሻራ ተጠብቆ ይሰራል።',
  hf_dio_outro: 'ንጹህ ቁጥጥር፣ ሙሉ ግላዊነት — ኮል አናላይዘር ኢትዮጵያን አሁን ይጫኑ!',
  hf_ch_hook: 'ከዳዊት በቀለ ጋር 42 ደቂቃ ከ10 ሰከንድ፣ በቀን 14 ጥሪዎች — እያንዳንዱ ደቂቃ እና ባጅ በግልጽ ይታያል!',
  hf_ch_build: 'የኢትዮ ቴሌኮም እና ሳፋሪኮም ጥሪ አጠቃቀም፣ ራይድ 8294፣ ያንጎ 8610 እና BeU/Zmall ዴሊቨሪ በቅጽበት!',
  hf_ch_turn: '28 ቀን ያልተገናኙትን ሰላማዊትን ያስታውሱ፤ ከ15 ደቂቃ በኋላ ጥሪ ያስይዙ ወይም የ7 AM መልካም ምኞት በSMS እና ኢንስታግራም ይላኩ።',
  hf_ch_payoff: 'ኮል አናላይዘር ኢትዮጵያ — ኪው አር ኮዱን ስካን አድርገው ዛሬውኑ ይጀምሩ!',
  hf_st_cover: 'ከግምት ወደ ግልጽነት — የቀን ጥሪዎን፣ ከሰዎች ጋር ያወሩትን ደቂቃ እና ወጪዎን በትክክል ይወቁ!',
  hf_st_float: 'ለኢትዮጵያ የተሰራ — ከዳዊት በቀለ ጋር ያወሩት ደቂቃ፣ 14 የቀን ጥሪዎች እና የሁለት ሲም አጠቃቀም በአንድ ላይ።',
  hf_st_carousel: 'የ2 ሰዓት የትናንት ማጠቃለያ (25 ጥሪዎች)፣ ራይድ እና ዴሊቨሪ ቁጥሮች፣ እና የ10 ደቂቃ ያልተመለሰ ጥሪ ማስታወሻ!',
  hf_st_outro: 'ኮል አናላይዘር ኢትዮጵያ — በነጻ በቴሌግራም ያውርዱ!',
};

export const ENGLISH_HIGGSFIELD_SCENE_LINES: Record<PromoHiggsfieldSceneId, string> = {
  hf_col_hook: 'Curious how long you talked with Dawit Bekele (42m 10s) or today’s 14 calls? Track every minute and 1h/3h+ milestone.',
  hf_col_dualsim: 'See Ethio Telecom & Safaricom call usage alongside 1-tap Ride 8294, Yango 8610, and BeU or Zmall delivery numbers.',
  hf_col_calendar: 'Wake up to 7 AM pre-filled holiday wishes and send via SMS, WhatsApp, Telegram, or Instagram in seconds.',
  hf_col_outro: 'Call Analyzer Ethiopia — download free on Telegram today.',
  hf_dio_morning: 'Your 8 AM Yesterday Call Summary: 25 calls, 11m talk time, ~2.00 ETB spend, and 5 missed callbacks in one calm card.',
  hf_dio_spend: 'Track Dual-SIM call usage live and dial Ride 8294, Yango 8610, or BeU and Zmall delivery with a single tap.',
  hf_dio_vault: 'Schedule calls +15m ahead and catch 10m unanswered check-ins inside a 100% on-device Fingerprint & PIN vault.',
  hf_dio_outro: 'Clear numbers, total privacy — get Call Analyzer Ethiopia now.',
  hf_ch_hook: '42m 10s with Dawit Bekele and 14 daily calls decoded — unlock 1h and 3h+ milestones automatically.',
  hf_ch_build: 'Compare Ethio Telecom vs Safaricom call usage plus 1-tap Ride 8294, Yango 8610, and BeU/Zmall delivery calls.',
  hf_ch_turn: 'Spot quiet contacts like Selamawit Tadesse (28d), schedule +15m callbacks, get 10m alerts, and send 7 AM wishes.',
  hf_ch_payoff: 'Scan the QR or tap Telegram to install Call Analyzer Ethiopia.',
  hf_st_cover: 'Turn missed calls and airtime guesswork into exact talk-time totals, daily call counts, and Birr clarity.',
  hf_st_float: 'Dawit Bekele · 42m 10s, 14 daily calls, and Ethio Telecom & Safaricom call usage on one calm screen.',
  hf_st_carousel: '8 AM yesterday summary (25 calls), Ride & BeU delivery shortcuts, plus quiet contact nudges & 10m check-in alerts.',
  hf_st_outro: 'Call Analyzer Ethiopia — scan or visit Telegram to download free.',
};

export interface HiggsfieldCliPack {
  thumbnailPrompt: string;
  photoshootCmd: string;
  facelessScriptJson: string;
}

/**
 * Builds ready-to-run Higgsfield CLI prompts & validated `script.json` following
 * `.agents/skills/higgsfield-youtube-thumbnail`, `higgsfield-product-photoshoot`,
 * and `higgsfield-faceless-video` contracts.
 */
export function buildHiggsfieldCliPack(opts: {
  packId: PromoHiggsfieldPackId;
  aspectRatio: '9:16' | '1:1' | '16:9';
  headline: string;
  ctaText: string;
  socialHandle: string;
}): HiggsfieldCliPack {
  const pack = getPromoHiggsfieldPackById(opts.packId);
  const ratio = opts.aspectRatio === '1:1' ? '4:5' : opts.aspectRatio;
  const cleanHeadline = (opts.headline.trim() || pack.defaultHeadline).replace(/"/g, "'");
  const cleanCta = (opts.ctaText.trim() || `Download ${APP_NAME}`).replace(/"/g, "'");
  const handle = opts.socialHandle.trim() || APP_TELEGRAM_HANDLE;

  const thumbnailPrompt = [
    `# Higgsfield YouTube / Shorts High-CTR Cover (${ratio})`,
    `higgsfield generate create nano_banana_pro --aspect-ratio ${ratio} --prompt "Bold, punchy YouTube-thumbnail composite — poster-grade, photoreal and high-impact, ${ratio}, single unified frame.${ratio === '9:16' ? ' Keep key subject in the upper two-thirds.' : ''} Before/After Transformation showing a modern Android smartphone displaying Call Analyzer - ETH Dual-SIM Ethio Telecom & Safaricom ETB spend dropping from chaotic airtime drain to 1,420 ETB saved. TEXT: bold thumbnail headline text baked into the image, reading exactly '${cleanHeadline}' — massive, ultra-legible sans-serif with clean warm-orange glow, zero clutter, no watermark. Studio rim lighting with deep navy background (#08246B), vivid Ethiopian orange rim accent (#FF6A00), crisp highlights and deep blacks." --wait --json`,
  ].join('\n');

  const photoMode =
    opts.packId === 'studioCover'
      ? 'conceptual_product'
      : opts.packId === 'channelMotion'
        ? 'social_carousel'
        : 'hero_banner';
  const photoshootCmd = [
    `# Higgsfield Product Photoshoot (${photoMode})`,
    `higgsfield product-photoshoot create --mode ${photoMode} --count 3 --prompt "Sleek dark-navy Android smartphone displaying ${APP_NAME} v${APP_VERSION} Dual-SIM Ethio Telecom & Safaricom call analytics and 13-month Ethiopian Calendar, floating cleanly with warm Ethiopian orange (#FF6A00) rim light and subtle glass reflection, editorial minimalist studio look, CTA focus: ${cleanCta} (${handle})"`,
  ].join('\n');

  const scriptObj = {
    genre: 'education',
    style: pack.stylePreset,
    aspect_ratio: opts.aspectRatio,
    cast: [],
    through_line: {
      name: `${APP_NAME} smartphone dashboard`,
      asset: 'app_phone_hero.png',
      progression: 'Reveals exact talk time (Dawit Bekele 42m 10s), 14 daily calls, Dual-SIM usage, Ride 8294/delivery shortcuts, 8 AM Yesterday Summary, quiet ties & smart alerts',
      resolution: `Clean brand lockup with ${handle} download QR`,
    },
    arc: {
      hook: 1,
      build: [2],
      turn: 3,
      payoff: 4,
    },
    blocks: pack.scenes.map((scene, idx) => {
      const roles = ['hook', 'build', 'turn', 'payoff'] as const;
      const shotPrefixes = ['WIDE:', 'MEDIUM:', 'CU:', 'DETAIL:'] as const;
      return {
        block: idx + 1,
        arc_role: roles[idx] ?? 'build',
        vo_line: ENGLISH_HIGGSFIELD_SCENE_LINES[scene.id],
        amharic_vo_line: AMHARIC_HIGGSFIELD_SCENE_LINES[scene.id],
        duration_sec: scene.durationSec,
        shots: [
          `${shotPrefixes[idx % 4]} ${scene.summary}. Visual style: ${pack.stylePreset}.`,
          `${shotPrefixes[(idx + 1) % 4]} Smooth camera accent highlighting ${APP_NAME} (${cleanHeadline}).`,
        ],
      };
    }),
  };

  return {
    thumbnailPrompt,
    photoshootCmd,
    facelessScriptJson: JSON.stringify(scriptObj, null, 2),
  };
}

export interface RenderHiggsfieldFrameParams {
  ctx: CanvasRenderingContext2D;
  width: number;
  height: number;
  tSec: number;
  totalDurationSec: number;
  sceneId: PromoHiggsfieldSceneId;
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

const SANS = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
const MONO = 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace';

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const easeOutCubic = (t: number) => 1 - Math.pow(1 - clamp01(t), 3);
const easeOutBack = (t: number) => {
  const x = clamp01(t) - 1;
  return 1 + 2.35 * x * x * x + 1.35 * x * x;
};
const easeInOutCubic = (t: number) => {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};
/** Quantized stop-motion step cadence (12fps handcrafted paper diorama feel) */
const stopMotion = (t: number, steps = 14) => Math.floor(clamp01(t) * steps) / steps;

function roundRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  const rad = Math.min(Math.max(0, r), w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  ctx.lineTo(x + rad, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y, x + rad, y);
  ctx.closePath();
}

function drawFittedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  weight: number,
  sizePx: number,
  family: string,
): void {
  let size = sizePx;
  ctx.font = `${weight} ${size}px ${family}`;
  const measured = ctx.measureText(text).width;
  if (measured > maxWidth && maxWidth > 0) {
    size = Math.max(11, Math.floor((size * maxWidth) / measured));
    ctx.font = `${weight} ${size}px ${family}`;
  }
  ctx.fillText(text, x, y);
}

function drawQrBlock(
  ctx: CanvasRenderingContext2D,
  qr: PromoQrMatrix,
  x: number,
  y: number,
  size: number,
): void {
  const quiet = 2;
  const totalModules = qr.size + quiet * 2;
  const cell = size / totalModules;
  ctx.save();
  roundRectPath(ctx, x, y, size, size, Math.max(8, size * 0.08));
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.fillStyle = '#08246B';
  for (let r = 0; r < qr.size; r += 1) {
    for (let c = 0; c < qr.size; c += 1) {
      if (qr.data[r * qr.size + c]) {
        ctx.fillRect(
          x + (c + quiet) * cell,
          y + (r + quiet) * cell,
          Math.ceil(cell),
          Math.ceil(cell),
        );
      }
    }
  }
  ctx.restore();
}

function drawPaperTexture(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  isDark: boolean,
): void {
  ctx.save();
  ctx.fillStyle = isDark ? '#141311' : '#F4EEE2';
  ctx.fillRect(0, 0, W, H);

  // Halftone newsprint grid dots
  const step = Math.max(22, Math.round(Math.min(W, H) * 0.028));
  ctx.fillStyle = isDark ? 'rgba(255,244,225,0.045)' : 'rgba(24,20,16,0.055)';
  for (let y = step / 2; y < H; y += step) {
    for (let x = step / 2; x < W; x += step) {
      ctx.beginPath();
      ctx.arc(x, y, 1.35, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Subtle paper vignette
  const vig = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.25, W / 2, H / 2, Math.max(W, H) * 0.78);
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(1, isDark ? 'rgba(0,0,0,0.45)' : 'rgba(130,104,68,0.16)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();
}

function drawTornCutoutCard(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  tiltRad: number,
  fill: string,
  border: string,
): void {
  ctx.save();
  ctx.translate(x + w / 2, y + h / 2);
  ctx.rotate(tiltRad);
  // Crisp paper shadow
  ctx.fillStyle = 'rgba(0,0,0,0.22)';
  roundRectPath(ctx, -w / 2 + 8, -h / 2 + 12, w, h, 18);
  ctx.fill();
  // Cutout card
  roundRectPath(ctx, -w / 2, -h / 2, w, h, 18);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.strokeStyle = border;
  ctx.lineWidth = 2.2;
  ctx.stroke();
  // Top tape strip
  ctx.fillStyle = 'rgba(255,106,0,0.22)';
  ctx.fillRect(-w * 0.14, -h / 2 - 8, w * 0.28, 16);
  ctx.restore();
}

function drawSharedLockupOutro(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  unit: number,
  localT: number,
  theme: 'editorial' | 'diorama' | 'channel' | 'studio',
  isBrightPalette: boolean,
  ctaText: string,
  socialHandle: string,
  logoImage: HTMLImageElement | null,
  showEndCardQr: boolean,
  qrMatrix: PromoQrMatrix | null,
  qrLabel: string,
): void {
  const isDark = theme === 'channel' || theme === 'studio' || !isBrightPalette;
  if (theme === 'editorial') {
    drawPaperTexture(ctx, W, H, !isBrightPalette);
  } else if (theme === 'diorama') {
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, isBrightPalette ? '#F5ECE0' : '#181412');
    bg.addColorStop(1, isBrightPalette ? '#E8D8C3' : '#0E0B0A');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);
  } else {
    const bg = ctx.createRadialGradient(W * 0.5, H * 0.34, unit * 0.04, W * 0.5, H * 0.5, Math.max(W, H) * 0.8);
    bg.addColorStop(0, '#102F7E');
    bg.addColorStop(0.55, '#071433');
    bg.addColorStop(1, '#040914');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);
  }

  const p = easeOutBack(clamp01(localT / 0.32));
  const cx = W / 2;
  const cardW = Math.min(W * 0.84, unit * 0.84);
  const cardH = Math.min(H * 0.66, unit * (showEndCardQr && qrMatrix ? 0.76 : 0.54));
  const cardX = cx - cardW / 2;
  const cardY = H * 0.5 - cardH / 2 + (1 - p) * 40;

  ctx.save();
  ctx.globalAlpha = clamp01(localT / 0.22);

  if (theme === 'editorial') {
    drawTornCutoutCard(
      ctx,
      cardX,
      cardY,
      cardW,
      cardH,
      -0.012,
      isBrightPalette ? '#FFFDF8' : '#1D1B18',
      isBrightPalette ? '#1E1A16' : 'rgba(255,244,225,0.22)',
    );
  } else {
    roundRectPath(ctx, cardX, cardY, cardW, cardH, 28);
    ctx.fillStyle = isDark ? 'rgba(13,22,44,0.88)' : '#FFFFFF';
    ctx.fill();
    ctx.strokeStyle = theme === 'studio' ? '#FF6A00' : 'rgba(255,106,0,0.45)';
    ctx.lineWidth = 2.4;
    ctx.stroke();
  }

  // Logo emblem
  const logoSize = Math.round(unit * 0.115);
  const logoY = cardY + cardH * 0.13;
  ctx.save();
  roundRectPath(ctx, cx - logoSize / 2, logoY, logoSize, logoSize, logoSize * 0.24);
  ctx.fillStyle = '#08246B';
  ctx.fill();
  ctx.strokeStyle = '#FF6A00';
  ctx.lineWidth = 3;
  ctx.stroke();
  if (logoImage) {
    ctx.clip();
    ctx.drawImage(logoImage, cx - logoSize / 2, logoY, logoSize, logoSize);
  } else {
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    drawFittedText(ctx, 'CA', cx, logoY + logoSize / 2, logoSize * 0.7, 900, Math.round(logoSize * 0.45), SANS);
  }
  ctx.restore();

  // Brand title
  const textInk = isDark ? '#FFFFFF' : '#161310';
  const mutedInk = isDark ? 'rgba(226,232,240,0.78)' : '#5B5247';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = textInk;
  drawFittedText(ctx, APP_NAME, cx, logoY + logoSize + unit * 0.055, cardW * 0.86, 900, Math.round(unit * 0.052), SANS);

  ctx.fillStyle = mutedInk;
  drawFittedText(
    ctx,
    `v${APP_VERSION} · Build ${APP_VERSION_CODE} · 100% On-Device Privacy`,
    cx,
    logoY + logoSize + unit * 0.105,
    cardW * 0.86,
    600,
    Math.round(unit * 0.023),
    MONO,
  );

  // QR block (if enabled)
  let nextY = logoY + logoSize + unit * 0.155;
  if (showEndCardQr && qrMatrix) {
    const qrSize = Math.round(Math.min(cardW * 0.34, cardH * 0.34, unit * 0.24));
    drawQrBlock(ctx, qrMatrix, cx - qrSize / 2, nextY, qrSize);
    nextY += qrSize + unit * 0.036;
  }

  // CTA button
  const btnW = Math.min(cardW * 0.82, unit * 0.58);
  const btnH = Math.round(unit * 0.072);
  const btnY = Math.min(cardY + cardH - btnH - unit * 0.065, nextY + unit * 0.01);
  roundRectPath(ctx, cx - btnW / 2, btnY, btnW, btnH, 16);
  ctx.fillStyle = '#FF6A00';
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  drawFittedText(
    ctx,
    ctaText.trim() || `Download ${APP_NAME}`,
    cx,
    btnY + btnH / 2,
    btnW * 0.88,
    800,
    Math.round(unit * 0.03),
    SANS,
  );

  // Handle line
  ctx.fillStyle = mutedInk;
  drawFittedText(
    ctx,
    qrLabel || socialHandle.trim() || APP_TELEGRAM_HANDLE,
    cx,
    btnY + btnH + unit * 0.032,
    cardW * 0.86,
    700,
    Math.round(unit * 0.022),
    MONO,
  );
  ctx.restore();
}

// =========================================================================
// PACK 1: EDITORIAL COLLAGE EXPLAINER (higgsfield-faceless-video)
// =========================================================================
function drawEditorialCollageScene(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  unit: number,
  sceneId: 'hf_col_hook' | 'hf_col_dualsim' | 'hf_col_calendar',
  localT: number,
  isBrightPalette: boolean,
  headline: string,
): void {
  const isDark = !isBrightPalette;
  drawPaperTexture(ctx, W, H, isDark);

  const ink = isDark ? '#FAF5EC' : '#181410';
  const muted = isDark ? 'rgba(250,245,236,0.72)' : '#5C5347';
  const paperCard = isDark ? '#201D19' : '#FFFDF8';
  const paperBorder = isDark ? 'rgba(255,244,225,0.22)' : '#1C1814';
  const cx = W / 2;
  const p1 = easeOutBack(clamp01(localT / 0.28));
  const p2 = easeOutCubic(clamp01((localT - 0.16) / 0.34));
  const p3 = easeOutCubic(clamp01((localT - 0.38) / 0.32));

  if (sceneId === 'hf_col_hook') {
    const cardW = Math.min(W * 0.86, unit * 0.82);
    const cardH = Math.min(H * 0.56, unit * 0.62);
    const cardX = cx - cardW / 2;
    const cardY = H * 0.5 - cardH / 2 + (1 - p1) * 55;

    drawTornCutoutCard(ctx, cardX, cardY, cardW, cardH, -0.02 * p1, paperCard, paperBorder);

    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // Editorial stamp tag
    ctx.fillStyle = '#FF6A00';
    drawFittedText(
      ctx,
      'EXACT TALK TIME · DAILY CALLS',
      cx,
      cardY + cardH * 0.16,
      cardW * 0.84,
      800,
      Math.round(unit * 0.022),
      MONO,
    );

    // Big bold headline
    ctx.fillStyle = ink;
    drawFittedText(
      ctx,
      headline.trim() || '14 Calls · 42m 10s Today',
      cx,
      cardY + cardH * 0.34,
      cardW * 0.86,
      900,
      Math.round(unit * 0.056),
      SANS,
    );

    // Hand-drawn orange marker underline
    const lineW = cardW * 0.62 * p2;
    ctx.fillStyle = '#FF6A00';
    ctx.fillRect(cx - lineW / 2, cardY + cardH * 0.425, lineW, Math.max(5, unit * 0.008));

    // Cutout synthetic Ethiopian sample contact talk-time receipt
    const chipW = cardW * 0.78;
    const chipH = cardH * 0.3;
    const chipY = cardY + cardH * 0.53;
    roundRectPath(ctx, cx - chipW / 2, chipY, chipW, chipH, 16);
    ctx.fillStyle = isDark ? '#2B2620' : '#F3EBDC';
    ctx.fill();
    ctx.strokeStyle = '#FF6A00';
    ctx.lineWidth = 2;
    ctx.stroke();

    const mins = Math.round(42 * p3);
    const secs = Math.round(10 * p3);
    ctx.fillStyle = '#FF6A00';
    drawFittedText(
      ctx,
      `Dawit Bekele · ${mins}m ${String(secs).padStart(2, '0')}s`,
      cx,
      chipY + chipH * 0.36,
      chipW * 0.88,
      900,
      Math.round(unit * 0.044),
      MONO,
    );
    ctx.fillStyle = muted;
    drawFittedText(
      ctx,
      '1h & 3h+ milestones · Selamawit 28d Quiet',
      cx,
      chipY + chipH * 0.74,
      chipW * 0.88,
      600,
      Math.round(unit * 0.022),
      SANS,
    );
    ctx.restore();
    return;
  }

  if (sceneId === 'hf_col_dualsim') {
    const cardW = Math.min(W * 0.86, unit * 0.84);
    const cardH = Math.min(H * 0.6, unit * 0.64);
    const cardX = cx - cardW / 2;
    const cardY = H * 0.5 - cardH / 2 + (1 - p1) * 45;
    drawTornCutoutCard(ctx, cardX, cardY, cardW, cardH, 0.015 * p1, paperCard, paperBorder);

    ctx.save();
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    const pad = cardW * 0.08;
    ctx.fillStyle = '#FF6A00';
    drawFittedText(ctx, 'CALL USAGE · RIDE & DELIVERY', cardX + pad, cardY + cardH * 0.13, cardW * 0.84, 800, Math.round(unit * 0.022), MONO);
    ctx.fillStyle = ink;
    drawFittedText(ctx, 'Dual-SIM + Short Codes', cardX + pad, cardY + cardH * 0.23, cardW * 0.84, 900, Math.round(unit * 0.044), SANS);

    const rows = [
      { label: 'SIM 1 · Ethio Telecom', meta: '248 min · ~612 ETB', fill: 0.74, color: '#08246B' },
      { label: 'SIM 2 · Safaricom ET', meta: '134 min · ~348 ETB', fill: 0.48, color: '#10B981' },
      { label: 'Ride 8294 · Yango 8610 · BeU', meta: '1-Tap Ride & Delivery', fill: 0.68, color: '#FF6A00' },
    ];
    rows.forEach((row, idx) => {
      const rowP = easeOutCubic(clamp01((localT - (0.14 + idx * 0.14)) / 0.3));
      const ry = cardY + cardH * (0.38 + idx * 0.19);
      const barW = cardW - pad * 2;
      ctx.fillStyle = ink;
      drawFittedText(ctx, row.label, cardX + pad, ry, barW * 0.56, 800, Math.round(unit * 0.025), SANS);
      ctx.textAlign = 'right';
      ctx.fillStyle = muted;
      drawFittedText(ctx, row.meta, cardX + cardW - pad, ry, barW * 0.44, 700, Math.round(unit * 0.021), MONO);
      ctx.textAlign = 'left';

      const trackY = ry + unit * 0.026;
      const trackH = Math.max(12, Math.round(unit * 0.02));
      roundRectPath(ctx, cardX + pad, trackY, barW, trackH, trackH / 2);
      ctx.fillStyle = isDark ? 'rgba(255,255,255,0.1)' : 'rgba(24,20,16,0.09)';
      ctx.fill();
      roundRectPath(ctx, cardX + pad, trackY, Math.max(trackH, barW * row.fill * rowP), trackH, trackH / 2);
      ctx.fillStyle = row.color;
      ctx.fill();
    });
    ctx.restore();
    return;
  }

  // hf_col_calendar
  const cardW = Math.min(W * 0.86, unit * 0.84);
  const cardH = Math.min(H * 0.58, unit * 0.62);
  const cardX = cx - cardW / 2;
  const cardY = H * 0.5 - cardH / 2 + (1 - p1) * 45;
  drawTornCutoutCard(ctx, cardX, cardY, cardW, cardH, -0.016 * p1, paperCard, paperBorder);

  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#FF6A00';
  drawFittedText(ctx, '7 AM PRE-FILLED WISHES · SCHEDULE', cx, cardY + cardH * 0.15, cardW * 0.86, 800, Math.round(unit * 0.022), MONO);
  ctx.fillStyle = ink;
  drawFittedText(ctx, 'Holidays & Easy Wishes', cx, cardY + cardH * 0.27, cardW * 0.84, 900, Math.round(unit * 0.048), SANS);

  // Holiday & reminder stamps
  const holidays = [
    { name: 'Enkutatash', date: '7 AM Ready' },
    { name: 'Abebe Kebede', date: '+15m Call' },
    { name: 'Hanna Girma', date: '10m Check-In' },
  ];
  const tileW = (cardW * 0.84) / 3 - 8;
  const tileH = cardH * 0.24;
  holidays.forEach((h, idx) => {
    const tp = easeOutBack(clamp01((localT - (0.14 + idx * 0.12)) / 0.26));
    const tx = cardX + cardW * 0.08 + idx * (tileW + 12);
    const ty = cardY + cardH * 0.4 + (1 - tp) * 26;
    roundRectPath(ctx, tx, ty, tileW, tileH, 14);
    ctx.fillStyle = idx === 1 ? '#FF6A00' : isDark ? '#2B2620' : '#F2E9DA';
    ctx.fill();
    ctx.fillStyle = idx === 1 ? '#FFFFFF' : ink;
    drawFittedText(ctx, h.name, tx + tileW / 2, ty + tileH * 0.38, tileW * 0.86, 800, Math.round(unit * 0.022), SANS);
    ctx.fillStyle = idx === 1 ? 'rgba(255,255,255,0.88)' : muted;
    drawFittedText(ctx, h.date, tx + tileW / 2, ty + tileH * 0.72, tileW * 0.86, 600, Math.round(unit * 0.018), MONO);
  });

  // Wish pill stamp
  const pillW = cardW * 0.86 * p3;
  const pillH = Math.round(unit * 0.064);
  if (pillW > 20) {
    roundRectPath(ctx, cx - pillW / 2, cardY + cardH * 0.74, pillW, pillH, 14);
    ctx.fillStyle = '#08246B';
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    drawFittedText(
      ctx,
      'SMS · WhatsApp · Telegram · Instagram',
      cx,
      cardY + cardH * 0.74 + pillH / 2,
      pillW * 0.9,
      700,
      Math.round(unit * 0.021),
      SANS,
    );
  }
  ctx.restore();
}

// =========================================================================
// PACK 2: PAPER DIORAMA STORY (higgsfield-faceless-video · paper-diorama)
// =========================================================================
function drawPaperDioramaScene(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  unit: number,
  sceneId: 'hf_dio_morning' | 'hf_dio_spend' | 'hf_dio_vault',
  localT: number,
  isBrightPalette: boolean,
  headline: string,
): void {
  const stepT = stopMotion(localT, 16);
  const isDark = !isBrightPalette;

  // Warm directional theater backdrop
  const bg = ctx.createLinearGradient(0, 0, W * 0.6, H);
  bg.addColorStop(0, isDark ? '#1F1814' : '#FAF1E4');
  bg.addColorStop(1, isDark ? '#0D0A09' : '#E7D5BC');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Directional warm spotlight cone from top-left
  const spot = ctx.createRadialGradient(W * 0.22, H * 0.14, unit * 0.04, W * 0.45, H * 0.48, Math.max(W, H) * 0.72);
  spot.addColorStop(0, isDark ? 'rgba(255,146,66,0.28)' : 'rgba(255,146,66,0.24)');
  spot.addColorStop(1, 'rgba(255,146,66,0)');
  ctx.fillStyle = spot;
  ctx.fillRect(0, 0, W, H);

  // Layered paper hillside silhouettes at bottom (3 cardboard depth planes)
  const layers = isDark
    ? ['#28201B', '#1C1613', '#130F0D']
    : ['#E3CEB2', '#D4B996', '#C3A27C'];
  layers.forEach((color, idx) => {
    const baseH = H * (0.76 + idx * 0.065);
    const shift = Math.sin(stepT * Math.PI * 2 + idx) * (8 + idx * 4);
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(0, H);
    ctx.lineTo(0, baseH);
    ctx.quadraticCurveTo(W * (0.28 + idx * 0.14), baseH - unit * (0.08 - idx * 0.016) + shift, W * 0.6, baseH - unit * 0.02);
    ctx.quadraticCurveTo(W * 0.82, baseH + unit * 0.04 - shift, W, baseH - unit * 0.03);
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.shadowColor = 'rgba(0,0,0,0.28)';
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = -6;
    ctx.fill();
    ctx.restore();
  });

  const cx = W / 2;
  const p = easeOutBack(clamp01(stepT / 0.34));
  const cardW = Math.min(W * 0.84, unit * 0.82);
  const cardH = Math.min(H * 0.5, unit * 0.54);
  const cardX = cx - cardW / 2;
  const cardY = H * 0.44 - cardH / 2 + (1 - p) * 48;

  // Cardboard depth stack behind hero card
  ctx.save();
  for (let depth = 2; depth >= 1; depth -= 1) {
    roundRectPath(ctx, cardX + depth * 10, cardY + depth * 12, cardW, cardH, 24);
    ctx.fillStyle = isDark ? `rgba(42,33,28,${0.85 - depth * 0.2})` : `rgba(214,191,161,${0.9 - depth * 0.2})`;
    ctx.fill();
  }
  roundRectPath(ctx, cardX, cardY, cardW, cardH, 24);
  ctx.fillStyle = isDark ? '#231C18' : '#FFFBF3';
  ctx.fill();
  ctx.strokeStyle = '#FF6A00';
  ctx.lineWidth = 2.6;
  ctx.stroke();

  const ink = isDark ? '#FFF8EE' : '#1E1712';
  const muted = isDark ? 'rgba(255,245,232,0.74)' : '#635344';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  if (sceneId === 'hf_dio_morning') {
    ctx.fillStyle = '#FF6A00';
    drawFittedText(ctx, '8:00 AM · YESTERDAY CALL SUMMARY', cx, cardY + cardH * 0.18, cardW * 0.86, 800, Math.round(unit * 0.023), MONO);
    ctx.fillStyle = ink;
    drawFittedText(ctx, headline.trim() || '25 Calls · 11m · ~2.00 ETB', cx, cardY + cardH * 0.34, cardW * 0.86, 900, Math.round(unit * 0.044), SANS);

    const stats = [
      { val: '25', lbl: 'Yesterday' },
      { val: '5', lbl: 'Missed' },
      { val: '11m · 2 ETB', lbl: 'Talk & Spend' },
    ];
    const bw = (cardW * 0.82) / 3 - 8;
    const bh = cardH * 0.32;
    stats.forEach((st, i) => {
      const sp = easeOutCubic(clamp01((stepT - (0.18 + i * 0.1)) / 0.24));
      const bx = cardX + cardW * 0.09 + i * (bw + 12);
      const by = cardY + cardH * 0.52 + (1 - sp) * 20;
      roundRectPath(ctx, bx, by, bw, bh, 16);
      ctx.fillStyle = i === 1 ? '#FF6A00' : isDark ? '#322822' : '#F3E6D4';
      ctx.fill();
      ctx.fillStyle = i === 1 ? '#FFFFFF' : ink;
      drawFittedText(ctx, st.val, bx + bw / 2, by + bh * 0.4, bw * 0.86, 900, Math.round(unit * 0.03), MONO);
      ctx.fillStyle = i === 1 ? 'rgba(255,255,255,0.9)' : muted;
      drawFittedText(ctx, st.lbl, bx + bw / 2, by + bh * 0.74, bw * 0.86, 700, Math.round(unit * 0.02), SANS);
    });
  } else if (sceneId === 'hf_dio_spend') {
    ctx.fillStyle = '#FF6A00';
    drawFittedText(ctx, 'CALL USAGE · RIDE & DELIVERY', cx, cardY + cardH * 0.16, cardW * 0.86, 800, Math.round(unit * 0.023), MONO);
    ctx.fillStyle = ink;
    drawFittedText(ctx, 'Dual-SIM + 1-Tap Essential Numbers', cx, cardY + cardH * 0.31, cardW * 0.86, 900, Math.round(unit * 0.042), SANS);

    const pills = [
      { title: 'Ride · 8294', sub: '1-Tap Taxi', accent: '#08246B' },
      { title: 'Yango · 8610', sub: '1-Tap Taxi', accent: '#FF6A00' },
      { title: 'BeU / Zmall', sub: 'Food & Delivery', accent: '#10B981' },
      { title: 'ETC & SFC', sub: 'Call Usage ETB', accent: '#0EA5E9' },
    ];
    const pw = (cardW * 0.84) / 2 - 6;
    const ph = cardH * 0.2;
    pills.forEach((pill, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const px = cardX + cardW * 0.08 + col * (pw + 12);
      const py = cardY + cardH * (0.45 + row * 0.24);
      roundRectPath(ctx, px, py, pw, ph, 14);
      ctx.fillStyle = pill.accent;
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      drawFittedText(ctx, pill.title, px + pw / 2, py + ph * 0.4, pw * 0.86, 800, Math.round(unit * 0.025), SANS);
      ctx.fillStyle = 'rgba(255,255,255,0.82)';
      drawFittedText(ctx, pill.sub, px + pw / 2, py + ph * 0.74, pw * 0.86, 600, Math.round(unit * 0.018), MONO);
    });
  } else {
    // hf_dio_vault
    const doorOpen = easeInOutCubic(clamp01((stepT - 0.14) / 0.45));
    ctx.fillStyle = '#10B981';
    drawFittedText(ctx, '+15m SCHEDULE · 10m CHECK-IN · PIN VAULT', cx, cardY + cardH * 0.18, cardW * 0.88, 800, Math.round(unit * 0.022), MONO);
    ctx.fillStyle = ink;
    drawFittedText(ctx, 'Smart Alerts On Your Device', cx, cardY + cardH * 0.34, cardW * 0.86, 900, Math.round(unit * 0.044), SANS);

    // Animated compact Option-A alert + vault shield ring
    const r = unit * 0.095 * (0.75 + 0.25 * doorOpen);
    const shieldY = cardY + cardH * 0.66;
    ctx.beginPath();
    ctx.arc(cx, shieldY, r, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(16,185,129,0.16)';
    ctx.fill();
    ctx.strokeStyle = '#10B981';
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.fillStyle = '#10B981';
    drawFittedText(ctx, '10m · +15m', cx, shieldY - unit * 0.01, r * 1.6, 900, Math.round(unit * 0.026), MONO);
    ctx.fillStyle = muted;
    drawFittedText(ctx, 'Zero Cloud · PIN + Bio', cx, shieldY + unit * 0.028, r * 1.8, 700, Math.round(unit * 0.018), SANS);
  }
  ctx.restore();
}

// =========================================================================
// PACK 3: CHANNEL-MOTION FAST CUT (higgsfield-faceless-video · channel-motion)
// =========================================================================
function drawChannelMotionScene(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  unit: number,
  sceneId: 'hf_ch_hook' | 'hf_ch_build' | 'hf_ch_turn',
  localT: number,
  headline: string,
): void {
  // High-velocity cinematic navy-black background
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, '#050B18');
  bg.addColorStop(1, '#0D1E46');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Subtle camera viewfinder corner brackets
  const pad = Math.round(unit * 0.06);
  const brk = Math.round(unit * 0.04);
  ctx.save();
  ctx.strokeStyle = 'rgba(255,106,0,0.55)';
  ctx.lineWidth = 3;
  const corners = [
    [pad, pad + brk, pad, pad, pad + brk, pad],
    [W - pad - brk, pad, W - pad, pad, W - pad, pad + brk],
    [pad, H - pad - brk, pad, H - pad, pad + brk, H - pad],
    [W - pad - brk, H - pad, W - pad, H - pad, W - pad, H - pad - brk],
  ];
  for (const [x1, y1, x2, y2, x3, y3] of corners) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.lineTo(x3, y3);
    ctx.stroke();
  }
  ctx.restore();

  const cx = W / 2;
  const slam = easeOutBack(clamp01(localT / 0.22));
  const p2 = easeOutCubic(clamp01((localT - 0.22) / 0.28));

  const lensLabel =
    sceneId === 'hf_ch_hook'
      ? 'WIDE · 24mm · ARC: HOOK'
      : sceneId === 'hf_ch_build'
        ? 'MEDIUM · 50mm · ARC: BUILD'
        : 'CU · 85mm · ARC: TURN';

  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  // Camera lens chip
  const chipW = Math.min(W * 0.72, unit * 0.56);
  const chipH = Math.round(unit * 0.048);
  const chipY = H * 0.16;
  roundRectPath(ctx, cx - chipW / 2, chipY, chipW, chipH, chipH / 2);
  ctx.fillStyle = 'rgba(255,106,0,0.16)';
  ctx.fill();
  ctx.strokeStyle = '#FF6A00';
  ctx.lineWidth = 1.6;
  ctx.stroke();
  ctx.fillStyle = '#FF9447';
  drawFittedText(ctx, lensLabel, cx, chipY + chipH / 2, chipW * 0.88, 800, Math.round(unit * 0.021), MONO);

  if (sceneId === 'hf_ch_hook') {
    ctx.save();
    ctx.translate(cx, H * 0.45);
    const sc = 0.82 + 0.18 * slam;
    ctx.scale(sc, sc);
    ctx.fillStyle = '#FFFFFF';
    drawFittedText(
      ctx,
      headline.trim() || 'Dawit Bekele · 42m 10s',
      0,
      -unit * 0.04,
      W * 0.84,
      900,
      Math.round(unit * 0.068),
      SANS,
    );
    ctx.fillStyle = '#FF6A00';
    drawFittedText(
      ctx,
      '14 DAILY CALLS · 1H & 3H+ MILESTONES',
      0,
      unit * 0.06,
      W * 0.82,
      800,
      Math.round(unit * 0.03),
      MONO,
    );
    ctx.restore();

    // Fast-cut ticker bar
    const barW = W * 0.82 * p2;
    if (barW > 20) {
      roundRectPath(ctx, cx - barW / 2, H * 0.64, barW, unit * 0.074, 16);
      ctx.fillStyle = 'rgba(255,255,255,0.08)';
      ctx.fill();
      ctx.fillStyle = '#E2E8F0';
      drawFittedText(ctx, 'Exact Talk Time · 8 AM Recap · Quiet Contacts', cx, H * 0.64 + unit * 0.037, barW * 0.9, 700, Math.round(unit * 0.023), SANS);
    }
  } else if (sceneId === 'hf_ch_build') {
    const cards = [
      { k: 'SIM 1 · ETC USAGE', v: '0.72 ETB/min · 248m', c: '#3B82F6' },
      { k: 'SIM 2 · SFC USAGE', v: '0.65 ETB/min · 134m', c: '#10B981' },
      { k: 'RIDE & DELIVERY', v: '8294 · 8610 · BeU/Zmall', c: '#FF6A00' },
    ];
    const cardW = Math.min(W * 0.84, unit * 0.8);
    const cardH = Math.round(unit * 0.125);
    cards.forEach((item, idx) => {
      const cp = easeOutBack(clamp01((localT - idx * 0.14) / 0.24));
      const dir = idx % 2 === 0 ? -1 : 1;
      const x = cx - cardW / 2 + dir * (1 - cp) * 90;
      const y = H * (0.31 + idx * 0.165);
      roundRectPath(ctx, x, y, cardW, cardH, 20);
      ctx.fillStyle = 'rgba(255,255,255,0.08)';
      ctx.fill();
      ctx.strokeStyle = item.c;
      ctx.lineWidth = 2.4;
      ctx.stroke();

      ctx.textAlign = 'left';
      ctx.fillStyle = item.c;
      drawFittedText(ctx, item.k, x + cardW * 0.07, y + cardH * 0.36, cardW * 0.56, 800, Math.round(unit * 0.023), MONO);
      ctx.fillStyle = '#FFFFFF';
      drawFittedText(ctx, item.v, x + cardW * 0.07, y + cardH * 0.7, cardW * 0.68, 900, Math.round(unit * 0.035), SANS);

      ctx.textAlign = 'right';
      ctx.fillStyle = 'rgba(255,255,255,0.5)';
      drawFittedText(ctx, `0${idx + 1}`, x + cardW * 0.93, y + cardH * 0.52, cardW * 0.2, 900, Math.round(unit * 0.044), MONO);
    });
  } else {
    // hf_ch_turn
    const cardW = Math.min(W * 0.86, unit * 0.82);
    const cardH = Math.min(H * 0.44, unit * 0.46);
    const cardX = cx - cardW / 2;
    const cardY = H * 0.5 - cardH / 2 + (1 - slam) * 35;

    roundRectPath(ctx, cardX, cardY, cardW, cardH, 26);
    ctx.fillStyle = 'rgba(15,28,60,0.92)';
    ctx.fill();
    ctx.strokeStyle = '#FF6A00';
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.fillStyle = '#FF6A00';
    drawFittedText(ctx, 'QUIET 28D: SELAMAWIT TADESSE', cx, cardY + cardH * 0.2, cardW * 0.86, 800, Math.round(unit * 0.022), MONO);
    ctx.fillStyle = '#FFFFFF';
    drawFittedText(ctx, 'Schedule +15m · 10m Check-In', cx, cardY + cardH * 0.42, cardW * 0.86, 900, Math.round(unit * 0.046), SANS);
    ctx.fillStyle = '#CBD5E1';
    drawFittedText(ctx, '7 AM pre-filled holiday wishes in 1 tap', cx, cardY + cardH * 0.6, cardW * 0.86, 600, Math.round(unit * 0.024), SANS);

    const bw = cardW * 0.78 * p2;
    if (bw > 20) {
      roundRectPath(ctx, cx - bw / 2, cardY + cardH * 0.74, bw, unit * 0.064, 14);
      ctx.fillStyle = '#10B981';
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      drawFittedText(ctx, 'SMS · WhatsApp · Telegram · Instagram', cx, cardY + cardH * 0.74 + unit * 0.032, bw * 0.92, 800, Math.round(unit * 0.021), SANS);
    }
  }
  ctx.restore();
}

// =========================================================================
// PACK 4: PRODUCT PHOTOSHOOT & HIGH-CTR COVER
// =========================================================================
function drawStudioCoverScene(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  unit: number,
  sceneId: 'hf_st_cover' | 'hf_st_float' | 'hf_st_carousel',
  localT: number,
  headline: string,
): void {
  const cx = W / 2;
  const p = easeOutBack(clamp01(localT / 0.28));
  const p2 = easeOutCubic(clamp01((localT - 0.16) / 0.3));

  if (sceneId === 'hf_st_cover') {
    // High-CTR YouTube / Shorts / Telegram Info-Gap Split Cover
    // Left half: deep crimson-dark "BEFORE", Right half: electric navy-orange "AFTER"
    const leftGrad = ctx.createLinearGradient(0, 0, W * 0.5, H);
    leftGrad.addColorStop(0, '#2B0910');
    leftGrad.addColorStop(1, '#120509');
    ctx.fillStyle = leftGrad;
    ctx.fillRect(0, 0, W / 2, H);

    const rightGrad = ctx.createLinearGradient(W / 2, 0, W, H);
    rightGrad.addColorStop(0, '#0A2C7D');
    rightGrad.addColorStop(1, '#04102B');
    ctx.fillStyle = rightGrad;
    ctx.fillRect(W / 2, 0, W / 2, H);

    // High-contrast vertical orange lightning seam
    ctx.save();
    ctx.strokeStyle = '#FF6A00';
    ctx.lineWidth = Math.max(5, unit * 0.009);
    ctx.shadowColor = '#FF6A00';
    ctx.shadowBlur = 24;
    ctx.beginPath();
    ctx.moveTo(cx, 0);
    ctx.lineTo(cx, H);
    ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // BEFORE badge (left)
    const badgeW = Math.min(W * 0.36, unit * 0.34);
    const badgeH = Math.round(unit * 0.056);
    roundRectPath(ctx, W * 0.25 - badgeW / 2, H * 0.24, badgeW, badgeH, 12);
    ctx.fillStyle = '#EF4444';
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    drawFittedText(ctx, 'BEFORE', W * 0.25, H * 0.24 + badgeH / 2, badgeW * 0.82, 900, Math.round(unit * 0.03), SANS);

    ctx.fillStyle = '#FCA5A5';
    drawFittedText(ctx, '??? MIN', W * 0.25, H * 0.41, W * 0.4, 900, Math.round(unit * 0.064), MONO);
    ctx.fillStyle = 'rgba(255,255,255,0.78)';
    drawFittedText(ctx, 'Guessing Talk & Spend', W * 0.25, H * 0.5, W * 0.4, 700, Math.round(unit * 0.025), SANS);

    // AFTER badge (right)
    roundRectPath(ctx, W * 0.75 - badgeW / 2, H * 0.24, badgeW, badgeH, 12);
    ctx.fillStyle = '#10B981';
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    drawFittedText(ctx, 'AFTER', W * 0.75, H * 0.24 + badgeH / 2, badgeW * 0.82, 900, Math.round(unit * 0.03), SANS);

    ctx.fillStyle = '#34D399';
    drawFittedText(ctx, '42m 10s', W * 0.75, H * 0.41, W * 0.42, 900, Math.round(unit * 0.064), MONO);
    ctx.fillStyle = '#FFFFFF';
    drawFittedText(ctx, '14 Calls · 8 AM Recap', W * 0.75, H * 0.5, W * 0.42, 700, Math.round(unit * 0.025), SANS);

    // Massive ultra-legible poster headline banner (reads even at 120px)
    const bannerW = W * 0.9 * (0.9 + 0.1 * p);
    const bannerH = Math.round(unit * 0.13);
    const bannerY = H * 0.64;
    roundRectPath(ctx, cx - bannerW / 2, bannerY, bannerW, bannerH, 20);
    ctx.fillStyle = '#FF6A00';
    ctx.shadowColor = 'rgba(0,0,0,0.45)';
    ctx.shadowBlur = 24;
    ctx.fill();
    ctx.shadowBlur = 0;

    ctx.fillStyle = '#FFFFFF';
    drawFittedText(
      ctx,
      (headline.trim() || 'EXACT TALK TIME & DAILY CALLS').toUpperCase(),
      cx,
      bannerY + bannerH * 0.46,
      bannerW * 0.9,
      900,
      Math.round(unit * 0.046),
      SANS,
    );
    ctx.fillStyle = 'rgba(255,255,255,0.92)';
    drawFittedText(
      ctx,
      `${APP_NAME} · RIDE 8294 · QUIET CONTACTS · 10M CHECK-IN`,
      cx,
      bannerY + bannerH * 0.8,
      bannerW * 0.88,
      800,
      Math.round(unit * 0.019),
      MONO,
    );
    ctx.restore();
    return;
  }

  // Deep studio photoshoot cyclorama backdrop
  const studioBg = ctx.createRadialGradient(cx, H * 0.42, unit * 0.06, cx, H * 0.5, Math.max(W, H) * 0.82);
  studioBg.addColorStop(0, '#13317B');
  studioBg.addColorStop(0.5, '#07122E');
  studioBg.addColorStop(1, '#030712');
  ctx.fillStyle = studioBg;
  ctx.fillRect(0, 0, W, H);

  if (sceneId === 'hf_st_float') {
    const floatY = Math.sin(localT * Math.PI * 2) * 10;
    // Studio rim light glow behind floating device
    const rim = ctx.createRadialGradient(cx, H * 0.48 + floatY, unit * 0.05, cx, H * 0.48 + floatY, unit * 0.38);
    rim.addColorStop(0, 'rgba(255,106,0,0.48)');
    rim.addColorStop(0.6, 'rgba(14,165,233,0.18)');
    rim.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = rim;
    ctx.fillRect(0, 0, W, H);

    // Floating phone chassis
    const phoneW = Math.round(unit * 0.44);
    const phoneH = Math.round(unit * 0.62);
    const px = cx - phoneW / 2;
    const py = H * 0.5 - phoneH / 2 + floatY + (1 - p) * 40;

    ctx.save();
    roundRectPath(ctx, px, py, phoneW, phoneH, 34);
    ctx.fillStyle = '#0B1634';
    ctx.fill();
    ctx.strokeStyle = '#FF6A00';
    ctx.lineWidth = 3.2;
    ctx.stroke();

    // Inner phone UI highlights
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#FF9447';
    drawFittedText(ctx, 'DAWIT BEKELE · SAMPLE ETHIOPIA', cx, py + phoneH * 0.14, phoneW * 0.86, 800, Math.round(unit * 0.019), MONO);
    ctx.fillStyle = '#FFFFFF';
    drawFittedText(ctx, '42m 10s', cx, py + phoneH * 0.29, phoneW * 0.84, 900, Math.round(unit * 0.06), MONO);
    ctx.fillStyle = '#94A3B8';
    drawFittedText(ctx, '14 Daily Calls · 1h & 3h+ Badges', cx, py + phoneH * 0.39, phoneW * 0.86, 600, Math.round(unit * 0.02), SANS);

    // Dual-SIM bars inside phone
    const innerPad = phoneW * 0.1;
    const bw = phoneW - innerPad * 2;
    roundRectPath(ctx, px + innerPad, py + phoneH * 0.5, bw, phoneH * 0.14, 14);
    ctx.fillStyle = 'rgba(59,130,246,0.22)';
    ctx.fill();
    ctx.fillStyle = '#93C5FD';
    drawFittedText(ctx, 'ETC SIM 1 · 612 ETB Usage', cx, py + phoneH * 0.57, bw * 0.9, 800, Math.round(unit * 0.021), MONO);

    roundRectPath(ctx, px + innerPad, py + phoneH * 0.68, bw, phoneH * 0.14, 14);
    ctx.fillStyle = 'rgba(16,185,129,0.22)';
    ctx.fill();
    ctx.fillStyle = '#6EE7B7';
    drawFittedText(ctx, 'SFC SIM 2 · 348 ETB Usage', cx, py + phoneH * 0.75, bw * 0.9, 800, Math.round(unit * 0.021), MONO);

    // Floating side callout tags
    const chips = [
      { label: '8 AM Recap · 25 Calls', x: cx - phoneW * 0.62, y: py + phoneH * 0.25 },
      { label: 'Ride 8294 · 10m Check-In', x: cx + phoneW * 0.62, y: py + phoneH * 0.72 },
    ];
    chips.forEach((chip) => {
      const cw = Math.min(W * 0.38, unit * 0.32);
      const ch = Math.round(unit * 0.056);
      const clampedX = Math.max(cw / 2 + 12, Math.min(W - cw / 2 - 12, chip.x));
      ctx.globalAlpha = p2;
      roundRectPath(ctx, clampedX - cw / 2, chip.y, cw, ch, 14);
      ctx.fillStyle = 'rgba(255,106,0,0.92)';
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      drawFittedText(ctx, chip.label, clampedX, chip.y + ch / 2, cw * 0.88, 800, Math.round(unit * 0.019), SANS);
    });
    ctx.restore();
    return;
  }

  // hf_st_carousel (Paid-Social 3-Card Strip)
  const slides = [
    { badge: '01 · 8 AM SUMMARY', title: '25 Calls · 11m · ~2 ETB', body: 'Plus 5 missed callbacks queued calmly', accent: '#3B82F6' },
    { badge: '02 · RIDE & DELIVERY', title: 'Ride 8294 · Yango 8610', body: 'Plus BeU, Zmall & Dual-SIM call usage', accent: '#FF6A00' },
    { badge: '03 · WISHES & ALERTS', title: 'Quiet Ties & 10m Check-In', body: '7 AM SMS/WA/TG/IG wishes + +15m schedule', accent: '#10B981' },
  ];
  const cardW = Math.min(W * 0.82, unit * 0.78);
  const cardH = Math.round(unit * 0.16);
  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#FF9447';
  drawFittedText(ctx, 'NEW UPDATE HIGHLIGHTS', cx, H * 0.16, W * 0.84, 800, Math.round(unit * 0.023), MONO);
  ctx.fillStyle = '#FFFFFF';
  drawFittedText(ctx, 'Everything Daily Callers Want', cx, H * 0.23, W * 0.86, 900, Math.round(unit * 0.046), SANS);

  slides.forEach((s, idx) => {
    const sp = easeOutBack(clamp01((localT - idx * 0.15) / 0.25));
    const y = H * (0.33 + idx * 0.185) + (1 - sp) * 32;
    roundRectPath(ctx, cx - cardW / 2, y, cardW, cardH, 22);
    ctx.fillStyle = 'rgba(255,255,255,0.07)';
    ctx.fill();
    ctx.strokeStyle = s.accent;
    ctx.lineWidth = 2.4;
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.fillStyle = s.accent;
    drawFittedText(ctx, s.badge, cx - cardW / 2 + 24, y + cardH * 0.27, cardW * 0.7, 800, Math.round(unit * 0.02), MONO);
    ctx.fillStyle = '#FFFFFF';
    drawFittedText(ctx, s.title, cx - cardW / 2 + 24, y + cardH * 0.56, cardW * 0.82, 900, Math.round(unit * 0.036), SANS);
    ctx.fillStyle = '#CBD5E1';
    drawFittedText(ctx, s.body, cx - cardW / 2 + 24, y + cardH * 0.82, cardW * 0.86, 600, Math.round(unit * 0.022), SANS);
  });
  ctx.restore();
}

function drawHiggsfieldCaption(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  unit: number,
  localT: number,
  rawScript: string,
): void {
  const cue = getActiveCaptionCue(rawScript, localT);
  if (!cue || !cue.text) return;

  const boxW = Math.min(W * 0.88, unit * 0.9);
  const boxH = Math.round(unit * 0.088);
  const x = (W - boxW) / 2;
  const y = H - boxH - Math.round(H * 0.052);

  ctx.save();
  roundRectPath(ctx, x, y, boxW, boxH, 16);
  ctx.fillStyle = 'rgba(6,11,22,0.84)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,106,0,0.48)';
  ctx.lineWidth = 1.6;
  ctx.stroke();

  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  drawFittedText(ctx, cue.text, W / 2, y + boxH / 2, boxW * 0.9, 700, Math.round(unit * 0.028), SANS);
  ctx.restore();
}

export function renderHiggsfieldFrame(params: RenderHiggsfieldFrameParams): void {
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
    realScreenMaskPrivacy = false,
  } = params;

  const unit = Math.min(W, H);
  const enter = sceneIndex === 0 && localT < 0.005 ? 1 : easeOutCubic(clamp01(localT / 0.1));
  const exit = 1 - easeOutCubic(clamp01((localT - 0.94) / 0.06));
  const alpha = sceneIndex === sceneCount - 1 ? enter : enter * exit;
  const isOutroScene =
    sceneId === 'hf_col_outro' ||
    sceneId === 'hf_dio_outro' ||
    sceneId === 'hf_ch_payoff' ||
    sceneId === 'hf_st_outro';

  ctx.save();
  if (realScreenMedia && !isOutroScene) {
    const isEditorial = sceneId.startsWith('hf_col_');
    const isDiorama = sceneId.startsWith('hf_dio_');
    if (isEditorial) {
      drawPaperTexture(ctx, W, H, !isBrightPalette);
    } else if (isDiorama) {
      const bg = ctx.createLinearGradient(0, 0, W * 0.6, H);
      bg.addColorStop(0, isBrightPalette ? '#FAF1E4' : '#1F1814');
      bg.addColorStop(1, isBrightPalette ? '#E7D5BC' : '#0D0A09');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);
    } else {
      const bg = ctx.createRadialGradient(W * 0.5, H * 0.42, unit * 0.06, W * 0.5, H * 0.5, Math.max(W, H) * 0.82);
      bg.addColorStop(0, '#13317B');
      bg.addColorStop(0.55, '#07122E');
      bg.addColorStop(1, '#030712');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);
    }
    drawFramedRealScreenOverlay({
      ctx,
      width: W,
      height: H,
      media: realScreenMedia,
      maskPrivacy: realScreenMaskPrivacy,
      isBright: (isEditorial || isDiorama) && isBrightPalette,
      localT,
    });
  } else {
    switch (sceneId) {
      case 'hf_col_hook':
      case 'hf_col_dualsim':
      case 'hf_col_calendar':
        drawEditorialCollageScene(ctx, W, H, unit, sceneId, localT, isBrightPalette, headline);
        break;
      case 'hf_col_outro':
        drawSharedLockupOutro(
          ctx,
          W,
          H,
          unit,
          localT,
          'editorial',
          isBrightPalette,
          ctaText,
          socialHandle,
          logoImage,
          showEndCardQr,
          qrMatrix,
          qrLabel,
        );
        break;
      case 'hf_dio_morning':
      case 'hf_dio_spend':
      case 'hf_dio_vault':
        drawPaperDioramaScene(ctx, W, H, unit, sceneId, localT, isBrightPalette, headline);
        break;
      case 'hf_dio_outro':
        drawSharedLockupOutro(
          ctx,
          W,
          H,
          unit,
          localT,
          'diorama',
          isBrightPalette,
          ctaText,
          socialHandle,
          logoImage,
          showEndCardQr,
          qrMatrix,
          qrLabel,
        );
        break;
      case 'hf_ch_hook':
      case 'hf_ch_build':
      case 'hf_ch_turn':
        drawChannelMotionScene(ctx, W, H, unit, sceneId, localT, headline);
        break;
      case 'hf_ch_payoff':
        drawSharedLockupOutro(
          ctx,
          W,
          H,
          unit,
          localT,
          'channel',
          false,
          ctaText,
          socialHandle,
          logoImage,
          showEndCardQr,
          qrMatrix,
          qrLabel,
        );
        break;
      case 'hf_st_cover':
      case 'hf_st_float':
      case 'hf_st_carousel':
        drawStudioCoverScene(ctx, W, H, unit, sceneId, localT, headline);
        break;
      case 'hf_st_outro':
        drawSharedLockupOutro(
          ctx,
          W,
          H,
          unit,
          localT,
          'studio',
          false,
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
      ? `rgba(244,238,226,${(1 - alpha).toFixed(3)})`
      : `rgba(5,10,22,${(1 - alpha).toFixed(3)})`;
    ctx.fillRect(0, 0, W, H);
  }
  ctx.restore();

  // Top progress bar & clean Higgsfield style tag
  const padX = Math.round(W * 0.055);
  const topY = Math.round(H * 0.036);
  const meta = PROMO_HIGGSFIELD_SCENE_CATALOG[sceneId];
  ctx.save();
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#FF6A00';
  drawFittedText(
    ctx,
    `${String(sceneIndex + 1).padStart(2, '0')} · ${meta.styleTag}`,
    padX,
    topY + unit * 0.022,
    W * 0.58,
    700,
    Math.round(unit * 0.02),
    MONO,
  );

  const barW = Math.round(W * 0.24);
  const barH = Math.max(5, Math.round(unit * 0.007));
  const barX = W - padX - barW;
  const barY = topY + Math.round(unit * 0.022);
  roundRectPath(ctx, barX, barY - barH / 2, barW, barH, barH / 2);
  ctx.fillStyle = isBrightPalette ? 'rgba(8,36,107,0.16)' : 'rgba(255,255,255,0.2)';
  ctx.fill();
  const prog = clamp01((tSec % Math.max(0.1, totalDurationSec)) / Math.max(0.1, totalDurationSec));
  roundRectPath(ctx, barX, barY - barH / 2, Math.max(barH, barW * prog), barH, barH / 2);
  ctx.fillStyle = '#FF6A00';
  ctx.fill();
  ctx.restore();

  if (captionMode !== 'off' && captionText.trim()) {
    drawHiggsfieldCaption(ctx, W, H, unit, localT, captionText);
  }
}
