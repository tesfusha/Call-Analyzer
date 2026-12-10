import QRCode from 'qrcode';
import {
  APP_NAME,
  APP_TELEGRAM_HANDLE,
  APP_TELEGRAM_URL,
  APP_VERSION,
  APP_VERSION_CODE,
} from '@/src/lib/appInfo';
import type { PromoStoryId } from '@/src/lib/promoStories';

export type PromoCaptionMode = 'off' | 'en' | 'am';
export type SocialCaptionLang = 'both' | 'am' | 'en';
export type PromoSfxKind =
  | 'tap'
  | 'tick'
  | 'chime'
  | 'ring'
  | 'alert'
  | 'success'
  | 'vibrate'
  | 'dtmf'
  | 'callConnect'
  | 'smsPop'
  | 'cameraShutter'
  | 'whoosh'
  | 'impact'
  | 'riser'
  | 'typing';

export interface PromoSfxEvent {
  timeSec: number;
  kind: PromoSfxKind;
  gain?: number;
}

export interface PromoQrMatrix {
  size: number;
  data: Uint8Array;
}

export interface ActiveCaptionCue {
  speaker?: 'Host' | 'CoHost';
  text: string;
  /** 0..1 progress within this subtitle chunk (drives subtle word-highlight). */
  chunkProgress: number;
}

/**
 * Strips expressive TTS delivery tags (<laugh>, <gasp>, |yeah|, Host:, etc.)
 * so burned-in video captions stay clean and easy to read on social feeds.
 */
export function stripNarrationCueTags(raw: string): string {
  return raw
    .replace(/<(?:laugh|gasp|sigh|breath|chuckle|pause|whisper|excited|warm|calm)>/gi, ' ')
    .replace(/<\/?(?:speak|prosody|break|emphasis|p|s)\b[^>]*>/gi, ' ')
    .replace(/\|[^|]{1,24}\|/g, ' ')
    .replace(/^(?:host|co[\s-]?host|narrator|speaker\s*[12]|[ab])\s*[:·-]\s*/i, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function splitIntoSubtitleChunks(text: string, maxChars = 62): string[] {
  const clean = text.trim();
  if (!clean) return [];
  if (clean.length <= maxChars) return [clean];

  const words = clean.split(/\s+/).filter(Boolean);
  if (words.length <= 2) return [clean];

  const chunks: string[] = [];
  let current = words[0];

  for (let i = 1; i < words.length; i += 1) {
    const candidate = `${current} ${words[i]}`;
    const endsSentence = /[.!?።፤!]$/.test(current);
    if (candidate.length <= maxChars && !(endsSentence && current.length >= 24)) {
      current = candidate;
    } else {
      chunks.push(current);
      current = words[i];
    }
  }
  if (current) chunks.push(current);

  // Merge a very tiny trailing orphan chunk back if it fits reasonably
  if (chunks.length >= 2 && chunks[chunks.length - 1].length < 16) {
    const last = chunks.pop()!;
    const prev = chunks[chunks.length - 1];
    if (prev.length + 1 + last.length <= maxChars + 14) {
      chunks[chunks.length - 1] = `${prev} ${last}`;
    } else {
      chunks.push(last);
    }
  }

  return chunks;
}

/**
 * Resolves the active burned-in caption chunk for the current scene progress (0..1).
 * Automatically supports 2-speaker Host/CoHost duo turns ("||") and single-narrator lines.
 */
export function getActiveCaptionCue(
  rawSceneScript: string,
  sceneProgress: number,
): ActiveCaptionCue | null {
  const trimmed = rawSceneScript.trim();
  if (!trimmed) return null;

  const isDuo = /\|\|/.test(trimmed) || /(?:^|\n)\s*(?:host|co-?host)\s*:/i.test(trimmed);
  const segments = trimmed
    .split(/\s*\|\|\s*|\r?\n+/)
    .map((s) => s.trim())
    .filter(Boolean);

  if (segments.length === 0) return null;

  const entries: Array<{ speaker?: 'Host' | 'CoHost'; text: string; weight: number }> = [];
  segments.forEach((seg, idx) => {
    let speaker: 'Host' | 'CoHost' | undefined;
    if (isDuo) {
      if (/^(?:co-?host|speaker\s*2|b)\s*:/i.test(seg)) {
        speaker = 'CoHost';
      } else if (/^(?:host|narrator|speaker\s*1|a)\s*:/i.test(seg)) {
        speaker = 'Host';
      } else {
        speaker = idx % 2 === 0 ? 'Host' : 'CoHost';
      }
    }
    const clean = stripNarrationCueTags(seg);
    if (!clean) return;

    const chunks = splitIntoSubtitleChunks(clean, 62);
    for (const chunk of chunks) {
      entries.push({
        speaker,
        text: chunk,
        weight: Math.max(12, chunk.length),
      });
    }
  });

  if (entries.length === 0) return null;

  // Map active window to 0.04..0.96 so captions feel synced with voice lead-in & breathing tail
  const p = Math.max(0, Math.min(1, (sceneProgress - 0.04) / 0.92));
  const totalWeight = entries.reduce((sum, item) => sum + item.weight, 0);
  const target = p * totalWeight;

  let cursor = 0;
  for (let i = 0; i < entries.length; i += 1) {
    const item = entries[i];
    const nextCursor = cursor + item.weight;
    if (target <= nextCursor || i === entries.length - 1) {
      const localP = item.weight > 0 ? Math.max(0, Math.min(1, (target - cursor) / item.weight)) : 1;
      return {
        speaker: item.speaker,
        text: item.text,
        chunkProgress: localP,
      };
    }
    cursor = nextCursor;
  }

  const last = entries[entries.length - 1];
  return { speaker: last.speaker, text: last.text, chunkProgress: 1 };
}

/**
 * Generates deterministic subtle phone UI sound effect cues aligned to each scene's
 * animated taps, notifications, incoming rings, and completion moments.
 */
export function buildPromoSfxTimeline(
  scenes: ReadonlyArray<{ id: string; startSec: number; durationSec: number }>,
): PromoSfxEvent[] {
  const events: PromoSfxEvent[] = [];

  for (const scene of scenes) {
    const s = scene.startSec;
    const d = Math.max(0.5, scene.durationSec);
    const at = (frac: number, kind: PromoSfxKind, gain?: number) => {
      const timeSec = Number((s + d * Math.max(0.02, Math.min(0.95, frac))).toFixed(3));
      events.push({ timeSec, kind, gain });
    };

    switch (scene.id) {
      // Story 1: Job Interview Saved
      case 'story_interview_call':
        at(0.10, 'vibrate', 0.72);
        at(0.18, 'ring', 0.76);
        at(0.54, 'callConnect', 0.8);
        break;
      case 'story_interview_schedule':
        at(0.32, 'tap', 0.78);
        at(0.46, 'dtmf', 0.65);
        at(0.66, 'chime', 0.74);
        break;
      case 'story_interview_saved':
        at(0.14, 'vibrate', 0.65);
        at(0.20, 'chime', 0.85);
        at(0.48, 'tap', 0.8);
        at(0.76, 'callConnect', 0.8);
        break;

      // Story 2: Birthday Reminder
      case 'story_birthday_alert':
        at(0.14, 'vibrate', 0.62);
        at(0.20, 'smsPop', 0.86);
        at(0.52, 'tap', 0.76);
        break;
      case 'story_birthday_compose':
        at(0.28, 'tap', 0.72);
        at(0.44, 'tap', 0.8);
        break;
      case 'story_birthday_sent':
        at(0.22, 'smsPop', 0.85);
        at(0.36, 'success', 0.82);
        break;

      // Story 3: Urgent Emergency
      case 'story_emergency_panic':
        at(0.12, 'vibrate', 0.82);
        at(0.18, 'alert', 0.8);
        at(0.50, 'tap', 0.82);
        break;
      case 'story_emergency_dial':
        at(0.28, 'dtmf', 0.75);
        at(0.40, 'dtmf', 0.78);
        at(0.52, 'dtmf', 0.82);
        break;
      case 'story_emergency_connected':
        at(0.20, 'ring', 0.68);
        at(0.56, 'callConnect', 0.86);
        break;

      // Story 4: Quiet Contact — Selam
      case 'story_selam_quiet':
        at(0.16, 'vibrate', 0.6);
        at(0.22, 'smsPop', 0.8);
        break;
      case 'story_selam_insight':
        at(0.46, 'tap', 0.8);
        break;
      case 'story_selam_reconnect':
        at(0.20, 'callConnect', 0.82);
        at(0.42, 'success', 0.78);
        break;

      // Story 5: Holiday Calendar & Wishes
      case 'story_holiday_calendar':
        at(0.36, 'whoosh', 0.58);
        at(0.50, 'tap', 0.78);
        break;
      case 'story_holiday_detail':
        at(0.42, 'tap', 0.78);
        at(0.68, 'chime', 0.74);
        break;
      case 'story_holiday_wishes':
        at(0.36, 'tap', 0.76);
        at(0.62, 'smsPop', 0.84);
        at(0.76, 'success', 0.82);
        break;

      // Story 6: v1.0.9 Build 21
      case 'story_v109_widget':
        at(0.24, 'whoosh', 0.6);
        at(0.52, 'tap', 0.8);
        break;
      case 'story_v109_bilingual':
        at(0.32, 'tap', 0.75);
        at(0.65, 'chime', 0.75);
        break;
      case 'story_v109_bundles':
        at(0.28, 'alert', 0.7);
        at(0.60, 'success', 0.8);
        break;

      // Story 7: Daily Calls, Summaries & Smart Alerts
      case 'story_curiosity_daily':
        at(0.18, 'whoosh', 0.65);
        at(0.50, 'chime', 0.78);
        break;
      case 'story_curiosity_recap':
        at(0.16, 'smsPop', 0.82);
        at(0.58, 'dtmf', 0.76);
        break;
      case 'story_curiosity_alerts':
        at(0.16, 'vibrate', 0.66);
        at(0.42, 'tap', 0.8);
        at(0.72, 'success', 0.8);
        break;

      // Closing story CTA end-cards
      case 'story_interview_cta':
      case 'story_birthday_cta':
      case 'story_emergency_cta':
      case 'story_selam_cta':
      case 'story_holiday_cta':
      case 'story_v109_cta':
      case 'story_curiosity_cta':
        at(0.22, 'success', 0.84);
        break;

      // Feature Tour scenes
      case 'hook':
        at(0.14, 'vibrate', 0.58);
        at(0.22, 'chime', 0.76);
        break;
      case 'ussd':
        at(0.22, 'dtmf', 0.72);
        at(0.34, 'dtmf', 0.74);
        at(0.46, 'dtmf', 0.78);
        at(0.64, 'smsPop', 0.75);
        break;
      case 'hotlines':
        at(0.14, 'vibrate', 0.76);
        at(0.20, 'alert', 0.78);
        at(0.48, 'dtmf', 0.8);
        at(0.66, 'callConnect', 0.78);
        break;
      case 'birthdayWish':
        at(0.16, 'smsPop', 0.82);
        at(0.48, 'tap', 0.78);
        at(0.70, 'chime', 0.74);
        break;
      case 'missedReminders':
        at(0.14, 'vibrate', 0.74);
        at(0.22, 'ring', 0.7);
        at(0.52, 'tap', 0.78);
        break;
      case 'reports':
        at(0.38, 'cameraShutter', 0.8);
        at(0.76, 'success', 0.8);
        break;
      case 'profileSetup':
        at(0.36, 'tap', 0.78);
        at(0.49, 'success', 0.84);
        at(0.68, 'chime', 0.72);
        break;
      case 'savedContacts':
        at(0.20, 'smsPop', 0.72);
        at(0.52, 'tap', 0.8);
        at(0.66, 'chime', 0.74);
        break;
      case 'privacy':
        at(0.14, 'tap', 0.65);
        at(0.26, 'tap', 0.68);
        at(0.38, 'tap', 0.7);
        at(0.50, 'tap', 0.74);
        at(0.62, 'success', 0.86);
        break;

      // Video ShotCraft Cinema scenes (Riser -> Impact -> Phone Tactile Sparkle)
      case 'shotcraft_spotlight':
        at(0.08, 'whoosh', 0.68);
        at(0.22, 'vibrate', 0.62);
        at(0.30, 'smsPop', 0.84);
        break;
      case 'shotcraft_deck_deal':
        at(0.18, 'whoosh', 0.72);
        at(0.28, 'tap', 0.72);
        at(0.37, 'tap', 0.74);
        at(0.45, 'tap', 0.76);
        at(0.52, 'tap', 0.78);
        at(0.60, 'chime', 0.76);
        break;
      case 'shotcraft_gauge_etb':
        at(0.10, 'whoosh', 0.64);
        at(0.36, 'dtmf', 0.62);
        at(0.62, 'chime', 0.8);
        break;
      case 'shotcraft_crash_holiday':
        at(0.06, 'impact', 0.86);
        at(0.20, 'vibrate', 0.64);
        at(0.34, 'smsPop', 0.84);
        at(0.52, 'chime', 0.76);
        break;
      case 'shotcraft_bill_slider':
        at(0.12, 'whoosh', 0.74);
        at(0.56, 'smsPop', 0.82);
        break;
      case 'shotcraft_dual_sim_orbit':
        at(0.12, 'whoosh', 0.68);
        at(0.34, 'dtmf', 0.7);
        at(0.46, 'dtmf', 0.72);
        at(0.64, 'callConnect', 0.78);
        break;
      case 'shotcraft_calendar_crane':
        at(0.10, 'whoosh', 0.66);
        at(0.34, 'tap', 0.74);
        at(0.58, 'chime', 0.78);
        break;
      case 'shotcraft_emergency_radar':
        at(0.08, 'vibrate', 0.82);
        at(0.16, 'alert', 0.84);
        at(0.42, 'dtmf', 0.78);
        at(0.64, 'callConnect', 0.84);
        break;
      case 'shotcraft_quiet_stack':
        at(0.12, 'vibrate', 0.72);
        at(0.24, 'ring', 0.72);
        at(0.52, 'tap', 0.8);
        at(0.68, 'callConnect', 0.8);
        break;
      case 'shotcraft_top_callers':
        at(0.12, 'whoosh', 0.62);
        at(0.30, 'tap', 0.72);
        at(0.46, 'tap', 0.74);
        at(0.62, 'chime', 0.8);
        break;
      case 'shotcraft_privacy_vault':
        at(0.08, 'impact', 0.78);
        at(0.24, 'dtmf', 0.66);
        at(0.36, 'dtmf', 0.7);
        at(0.52, 'cameraShutter', 0.72);
        at(0.66, 'success', 0.82);
        break;
      case 'shotcraft_update_hero':
        at(0.08, 'whoosh', 0.72);
        at(0.18, 'impact', 0.8);
        at(0.36, 'tap', 0.72);
        at(0.52, 'tap', 0.74);
        at(0.68, 'chime', 0.8);
        break;
      case 'shotcraft_update_speed':
        at(0.10, 'whoosh', 0.7);
        at(0.42, 'smsPop', 0.82);
        at(0.72, 'success', 0.84);
        break;
      case 'shotcraft_update_ui':
        at(0.14, 'tap', 0.7);
        at(0.30, 'tap', 0.74);
        at(0.46, 'tap', 0.78);
        at(0.66, 'chime', 0.82);
        break;
      case 'shotcraft_wordmark_outro':
        at(0.10, 'whoosh', 0.64);
        at(0.28, 'success', 0.86);
        break;

      // Motion-Graphics Explainer Campaigns (CC0 Studio + Phone SFX)
      case 'exp_he_spark':
        at(0.06, 'riser', 0.72);
        at(0.32, 'impact', 0.86);
        at(0.48, 'tick', 0.74);
        at(0.76, 'smsPop', 0.8);
        break;
      case 'exp_he_triplet':
        at(0.06, 'impact', 0.82);
        at(0.35, 'whoosh', 0.76);
        at(0.39, 'impact', 0.8);
        at(0.68, 'whoosh', 0.76);
        at(0.72, 'chime', 0.82);
        break;
      case 'exp_he_signature':
        at(0.10, 'whoosh', 0.72);
        at(0.34, 'tap', 0.82);
        at(0.54, 'tick', 0.7);
        at(0.74, 'success', 0.84);
        break;
      case 'exp_he_outro':
        at(0.08, 'whoosh', 0.68);
        at(0.26, 'success', 0.88);
        break;
      case 'exp_eng_station_log':
        at(0.12, 'smsPop', 0.8);
        at(0.26, 'ring', 0.7);
        at(0.68, 'whoosh', 0.68);
        break;
      case 'exp_eng_station_birr':
        at(0.14, 'tick', 0.72);
        at(0.36, 'tick', 0.74);
        at(0.58, 'tick', 0.76);
        at(0.78, 'chime', 0.78);
        break;
      case 'exp_eng_station_wish':
        at(0.16, 'tap', 0.78);
        at(0.46, 'smsPop', 0.82);
        at(0.68, 'success', 0.84);
        break;
      case 'exp_eng_pullback':
        at(0.10, 'riser', 0.66);
        at(0.44, 'whoosh', 0.72);
        at(0.60, 'success', 0.86);
        break;
      case 'exp_def_hook':
        at(0.12, 'whoosh', 0.68);
        at(0.48, 'chime', 0.76);
        break;
      case 'exp_def_typing_search':
        at(0.14, 'typing', 0.74);
        at(0.52, 'smsPop', 0.8);
        at(0.74, 'tap', 0.74);
        break;
      case 'exp_def_schedule_wish':
        at(0.20, 'tap', 0.78);
        at(0.48, 'chime', 0.82);
        at(0.74, 'success', 0.8);
        break;
      case 'exp_def_close':
        at(0.12, 'whoosh', 0.65);
        at(0.34, 'success', 0.86);
        break;

      // Higgsfield Creative Campaigns (Editorial Collage, Paper Diorama, Channel-Motion & Studio Cover)
      case 'hf_col_hook':
      case 'hf_dio_morning':
        at(0.10, 'whoosh', 0.7);
        at(0.32, 'tick', 0.74);
        at(0.62, 'chime', 0.78);
        break;
      case 'hf_col_dualsim':
      case 'hf_dio_spend':
        at(0.14, 'tick', 0.72);
        at(0.34, 'tick', 0.74);
        at(0.56, 'tap', 0.78);
        at(0.76, 'chime', 0.8);
        break;
      case 'hf_col_calendar':
      case 'hf_dio_vault':
        at(0.14, 'whoosh', 0.72);
        at(0.42, 'smsPop', 0.82);
        at(0.70, 'success', 0.82);
        break;
      case 'hf_ch_hook':
        at(0.06, 'riser', 0.72);
        at(0.24, 'impact', 0.88);
        at(0.58, 'tick', 0.74);
        break;
      case 'hf_ch_build':
        at(0.08, 'whoosh', 0.76);
        at(0.28, 'impact', 0.78);
        at(0.50, 'tap', 0.8);
        at(0.72, 'tick', 0.74);
        break;
      case 'hf_ch_turn':
        at(0.10, 'impact', 0.8);
        at(0.44, 'smsPop', 0.82);
        at(0.74, 'chime', 0.82);
        break;
      case 'hf_st_cover':
        at(0.08, 'impact', 0.86);
        at(0.34, 'cameraShutter', 0.86);
        at(0.68, 'chime', 0.78);
        break;
      case 'hf_st_float':
        at(0.12, 'whoosh', 0.74);
        at(0.38, 'cameraShutter', 0.78);
        at(0.68, 'tap', 0.76);
        break;
      case 'hf_st_carousel':
        at(0.12, 'whoosh', 0.72);
        at(0.36, 'tap', 0.78);
        at(0.62, 'tap', 0.78);
        at(0.80, 'chime', 0.8);
        break;
      case 'hf_col_outro':
      case 'hf_dio_outro':
      case 'hf_ch_payoff':
      case 'hf_st_outro':
        at(0.10, 'whoosh', 0.68);
        at(0.30, 'success', 0.88);
        break;
      default:
        at(0.40, 'tap', 0.76);
        break;
    }
  }

  return events.sort((a, b) => a.timeSec - b.timeSec);
}

/**
 * Strictly validates an https:// URL for the end-card QR code (prevents unsafe schemes).
 */
export function sanitizePromoQrUrl(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > 240) return null;

  const candidate =
    /^https?:\/\//i.test(trimmed) || /^[a-z][a-z0-9+.-]*:/i.test(trimmed)
      ? trimmed
      : `https://${trimmed}`;

  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== 'https:') return null;
    if (!parsed.hostname || !parsed.hostname.includes('.')) return null;
    return parsed.toString();
  } catch {
    return null;
  }
}

export function formatPromoQrDisplayLabel(safeUrl: string): string {
  return safeUrl
    .replace(/^https?:\/\//i, '')
    .replace(/\/+$/, '');
}

/**
 * Synchronously computes a crisp QR code module grid suitable for Canvas rendering
 * during both live preview and high-speed WebCodecs MP4 export.
 */
export function buildPromoQrMatrix(rawUrl: string): PromoQrMatrix | null {
  const safeUrl = sanitizePromoQrUrl(rawUrl);
  if (!safeUrl) return null;
  try {
    const qr = QRCode.create(safeUrl, { errorCorrectionLevel: 'M' });
    const size = qr.modules.size;
    const rawData = qr.modules.data;
    const data = new Uint8Array(size * size);
    for (let i = 0; i < data.length; i += 1) {
      data[i] = rawData[i] ? 1 : 0;
    }
    return { size, data };
  } catch {
    return null;
  }
}

const STORY_SOCIAL_COPY: Record<
  PromoStoryId,
  { am: string; en: string; extraTags: string[] }
> = {
  interview: {
    am: '💼 የሥራ ቃለ መጠይቅ ጥሪዎን እንዳይረሱ! ሰኞ ቀን የመጣውን የHR ጥሪ በ1 ንክኪ ቀጠሮ ያስይዙ፤ 15 ደቂቃ ቀድሞ አስታውሶዎት ዕድልዎን ያድናል።',
    en: '💼 Never miss a career-changing callback. Turn any HR call into a scheduled reminder in one tap — with a 15-minute early alert right on your phone.',
    extraTags: ['#JobInterview', '#AddisJobs', '#ProductivityET'],
  },
  birthday: {
    am: '🎂 የቅርብ ጓደኛዎን ልደት መቼም እንዳይረሱ! ጠዋት 2:00 ሰዓት አስታውሶዎት ውብ የአማርኛ መልካም ምኞት በ1 ንክኪ በቴሌግራም ይላኩ።',
    en: '🎂 Be the very first friend to remember! Get an 8:00 AM alert and send a warm Amharic or English birthday wish over Telegram or SMS in two seconds.',
    extraTags: ['#MelkamLidet', '#EthiopianBirthdays', '#Friendship'],
  },
  emergency: {
    am: '🚨 በድንገተኛ ጊዜ ሰከንዶች ወሳኝ ናቸው! ያለ ኢንተርኔትም 907 አምቡላንስ፣ 991 ፖሊስ እና 939 እሳት አደጋን በ1 ንክኪ ይደውሉ።',
    en: '🚨 When seconds matter, don’t search online. Reach 907 Ambulance, 991 Police, and 939 Fire in one tap — works 100% offline across Ethiopia.',
    extraTags: ['#EthiopiaSafety', '#EmergencyHotlines', '#AddisAbaba'],
  },
  quietSelam: {
    am: '📞 በሥራ ብዛት የቀድሞ ጓደኛዎን ሳይደውሉ 45 ቀን አለፈ? የኮል አናላይዘር Quiet Contacts ቀስ ብሎ አስታውሶዎት ወዳጅነትዎን ያድሳል።',
    en: '📞 Busy weeks make it easy to lose touch. Quiet Contacts gently spots overdue close friends so one tap brings back the laughter.',
    extraTags: ['#StayConnected', '#EthiopianCommunity', '#CallAnalyzer'],
  },
  holiday: {
    am: '📅 ባለ 13 ወር የኢትዮጵያ ካላንደር እና የበዓል መልካም ምኞቶች በአንድ አፕ! ከእንቁጣጣሽ እስከ ገና እና ፋሲካ በ1 ንክኪ ለቤተሰብ ይላኩ።',
    en: '📅 Dual 13-month Ethiopian & Gregorian calendar + ready-made Amharic holiday wishes in one app. Greet family for Enkutatash, Meskel, Genna & Fasika in seconds.',
    extraTags: ['#EthiopianCalendar', '#MelkamBeal', '#Ethiopia'],
  },
  v109: {
    am: `🚀 ኮል አናላይዘር v${APP_VERSION} (Build ${APP_VERSION_CODE}) ተለቀቀ! የራይድ (8294)፣ ያንጎ (8610) እና ዴሊቨሪ 1-ንክኪ ጥሪዎች፣ የተሻሻለ Usage ፓኬጆች እና SIM በጀት፣ እና ፈጣን የበዓል ምኞት መላኪያ።`,
    en: `🚀 Call Analyzer v${APP_VERSION} (Build ${APP_VERSION_CODE}) is live! 1-tap Ride (8294), Yango (8610) & Delivery calls, redesigned Usage Packages & SIM budgets, and pre-filled SMS/WhatsApp/Telegram/Instagram wishes.`,
    extraTags: ['#CallAnalyzer', `#v${APP_VERSION.replace(/\./g, '')}`, `#Build${APP_VERSION_CODE}`, '#EthiopiaTech'],
  },
  curiosityReel: {
    am: '📊 ከዳዊት ጋር ስንት ደቂቃ እንዳወሩ፣ የዛሬ ጥሪዎች፣ የUsage ወጪ፣ ራይድ 8294 እና ዴሊቨሪ፣ የ8 AM የትናንት ማጠቃለያ፣ ዝም ያሉ ወዳጆች፣ 7 AM ምኞት፣ ቀጠሮ (+15m) እና ያመለጡ ጥሪዎች በ1 አፕ!',
    en: '📊 Exact minutes talked with loved ones, daily calls & usage, 1-tap Ride 8294 & delivery, 8 AM yesterday call summary, quiet contacts, 7 AM pre-filled wishes, call scheduling (+15m) & missed/unanswered check-ins!',
    extraTags: ['#TalkTime', '#YesterdayRecap', '#RideEthiopia', '#SmartAlerts'],
  },
};

const SHOTCRAFT_PACK_SOCIAL_COPY: Record<
  'launchHero' | 'moneySaver' | 'holidaysSafety' | 'relationshipsPrivacy' | 'newVersionUpdate',
  { am: string; en: string; extraTags: string[] }
> = {
  launchHero: {
    am: '🎬 ኮል አናላይዘር ኢትዮጵያ — በየጠዋቱ 2:00 ሰዓት የትናንት ጥሪ ማጠቃለያ፣ የኢትዮጵያ በዓላት ምኞት፣ Dual-SIM (ETC & Safaricom) የETB ወጪ ክትትል እና 100% በስልክዎ ብቻ የሚቀመጥ ግላዊነት!',
    en: '🎬 Call Analyzer - ETH — 8:00 AM Morning Call Recaps, Ethiopian Holiday Pop Wishes, Dual-SIM (ETC & Safaricom) ETB tracking, and 100% on-device privacy!',
    extraTags: ['#MorningRecap', '#MelkamBeal', '#DualSIM'],
  },
  moneySaver: {
    am: '💸 ወርሃዊ የስልክ ሂሳብዎ የት እንደሚሄድ ይወቁ! ኢትዮ ቴሌኮም እና ሳፋሪኮምን ጎን ለጎን በማነጻጸር በየወሩ ከ1,400 ብር በላይ ይቆጥቡ።',
    en: '💸 Stop guessing your monthly airtime bill! Compare Ethio Telecom vs Safaricom Dual-SIM costs side-by-side and save 1,400+ ETB every month.',
    extraTags: ['#SaveETB', '#DualSIM', '#AirtimeTracker'],
  },
  holidaysSafety: {
    am: '🇪🇹 ባለ 13 ወር የኢትዮጵያ ካላንደር + የበዓል ምኞት ካርዶች + 991/907 የአደጋ ጊዜ ቁጥሮች ያለ ኢንተርኔት በአንድ አፕ!',
    en: '🇪🇹 13-month Ethiopian Calendar, 1-tap holiday wishes, and offline 991/907 emergency speed dials — built for everyday life in Ethiopia.',
    extraTags: ['#EthiopianCalendar', '#MelkamBeal', '#OfflineSafety'],
  },
  relationshipsPrivacy: {
    am: '🔐 ለረጅም ጊዜ ያልተደወለላቸውን ቤተሰብ ያስታውሱ፣ ዋና ደዋዮችዎን ይወቁ — ሁሉም መረጃ 100% በስልክዎ ብቻ በPIN ተቆልፎ ይቀመጣል።',
    en: '🔐 Reconnect with quiet family ties and spot your top callers — with 100% local, PIN-locked privacy and zero cloud uploads.',
    extraTags: ['#PrivacyFirst', '#ZeroCloud', '#StayConnected'],
  },
  newVersionUpdate: {
    am: `🚀 አዲሱ Call Analyzer - ETH v${APP_VERSION} (Build ${APP_VERSION_CODE}) ወጥቷል! የራይድ (8294)፣ ያንጎ (8610) እና የዴሊቨሪ 1-ንክኪ ጥሪዎች፣ የተሻሻለ የUsage ፓኬጆች እና SIM በጀት፣ ፈጣን የበዓል ምኞት መላኪያ (SMS/WhatsApp/Telegram/Instagram) እና የኢትዮጵያ የሥራ ባለሙያዎች መድረክ — ዛሬውኑ ያዘምኑ!`,
    en: `🚀 Call Analyzer - ETH v${APP_VERSION} (Build ${APP_VERSION_CODE}) is live! 1-tap Ride (8294), Yango (8610) & Delivery short calls, redesigned Usage Packages & collapsible SIM budgets, instant Bell with horizontal holidays & pre-filled SMS/WhatsApp/Telegram/Instagram wishes, plus Ethiopian Talent Hub — update today!`,
    extraTags: [`#v${APP_VERSION.replace(/\./g, '')}`, `#Build${APP_VERSION_CODE}`, '#NewUpdate', '#RideEthiopia'],
  },
};

const EXPLAINER_PACK_SOCIAL_COPY: Record<
  'highEnergy' | 'engaging' | 'defaultDemo',
  { am: string; en: string; extraTags: string[] }
> = {
  highEnergy: {
    am: '⚡ ኮል አናላይዘር ኢትዮጵያ — በ15 ሰከንድ! የኢትዮ ቴሌኮም እና ሳፋሪኮም ጥሪዎችዎን ይከታተሉ፣ ብር ይቆጥቡ፣ መረጃዎ 100% በስልክዎ ላይ ይቆይ!',
    en: '⚡ Call Analyzer - ETH in 15 seconds: track every call, save more ETB across Dual-SIM, and keep 100% of your history strictly local on your phone!',
    extraTags: ['#MotionGraphics', '#DualSIM', '#CallAnalyzerETH'],
  },
  engaging: {
    am: '🔄 ከገቢ ጥሪ እስከ የብር ወጪ ስሌት እና የኢትዮጵያ በዓል ምኞት — ሁሉም በአንድ የተሳሰረ ፈጣን ገጽታ!',
    en: '🔄 Watch one call glide straight from SIM detection into live ETB spend and 1-tap Ethiopian holiday wishes — one seamless workflow!',
    extraTags: ['#WorkflowDemo', '#EthiopianCalendar', '#DualSIM'],
  },
  defaultDemo: {
    am: '📱 እያንዳንዱን የኢትዮጵያ ጥሪ በንጹህ እና በቅርብ ገጽታ ይመልከቱ — ፈጣን ፍለጋ፣ የመልሶ መደወያ ቀጠሮ እና የግል ፒን ጥበቃ!',
    en: '📱 Up-close walkthrough of Call Analyzer - ETH: instant search, Dual-SIM ETB cost clarity, callback scheduling & 13-month Ethiopian Calendar.',
    extraTags: ['#ProductDemo', '#PrivacyFirst', '#AndroidEthiopia'],
  },
};

const HIGGSFIELD_PACK_SOCIAL_COPY: Record<
  'editorialCollage' | 'paperDiorama' | 'channelMotion' | 'studioCover',
  { am: string; en: string; extraTags: string[] }
> = {
  editorialCollage: {
    am: '📰 በየወሩ ከ1,400 ብር በላይ የስልክ ሂሳብዎ የት እንደሚሄድ ይወቁ! ኢትዮ ቴሌኮም እና ሳፋሪኮም Dual-SIM ክትትል + ባለ 13 ወር የኢትዮጵያ ካላንደር በአንድ አፕ!',
    en: '📰 Ever wonder where 1,400+ ETB in monthly airtime goes? Compare Ethio Telecom & Safaricom Dual-SIM spend + 13-month Ethiopian Calendar in one private app!',
    extraTags: ['#EditorialExplainer', '#SaveETB', '#DualSIM'],
  },
  paperDiorama: {
    am: '🎞️ ጠዋት 2:00 ሰዓት የትናንት ጥሪ ማጠቃለያ፣ ራይድ (8294) / ያንጎ (8610) 1-ንክኪ ጥሪ እና 100% በስልክዎ ላይ ብቻ የሚቀመጥ ሚስጥራዊነት!',
    en: '🎞️ Calm 8:00 AM Morning Call Recaps, 1-tap Ride (8294) & Yango (8610) short calls, and a 100% on-device PIN/Fingerprint local vault.',
    extraTags: ['#PaperDiorama', '#PrivacyFirst', '#MorningRecap'],
  },
  channelMotion: {
    am: '⚡ የስልክ ሂሳብዎን መገመት ያቁሙ! ኢትዮ ቴሌኮም እና ሳፋሪኮም፣ USSD፣ ራይድ እና የአማርኛ የበዓል ምኞት በአንድ ፈጣን አፕ!',
    en: '⚡ Stop guessing your monthly airtime bill! Decode Ethio Telecom vs Safaricom spend, dial Ride/Yango in 1 tap, and reconnect with quiet friends.',
    extraTags: ['#ChannelMotion', '#EthiopiaReels', '#CallAnalyzerETH'],
  },
  studioCover: {
    am: '📸 ከግምት ወደ ግልጽነት — በየወሩ ከ1,420 ብር በላይ ይቆጥቡ! የድምጽ ፓኬጆች፣ ራይድ እና 100% በስልክዎ ብቻ የሚቆይ ግላዊነት።',
    en: '📸 Before vs After: turn airtime guesswork into 1,420 ETB saved every month — with Dual-SIM Voice Packages, 1-tap Ride/Yango & zero-cloud privacy.',
    extraTags: ['#BeforeAfter', '#SaveETB', '#AndroidEthiopia'],
  },
};

export function buildSocialPostCaption(opts: {
  contentType: 'story' | 'features' | 'shotcraft' | 'explainer' | 'higgsfield';
  storyId: PromoStoryId;
  shotCraftPackId?: 'launchHero' | 'moneySaver' | 'holidaysSafety' | 'relationshipsPrivacy' | 'newVersionUpdate';
  explainerPackId?: 'highEnergy' | 'engaging' | 'defaultDemo';
  higgsfieldPackId?: 'editorialCollage' | 'paperDiorama' | 'channelMotion' | 'studioCover';
  ctaText: string;
  downloadUrl: string;
  socialHandle: string;
  lang: SocialCaptionLang;
}): string {
  const safeUrl = sanitizePromoQrUrl(opts.downloadUrl) ?? APP_TELEGRAM_URL;
  const handle = opts.socialHandle.trim() || APP_TELEGRAM_HANDLE;
  const cta = opts.ctaText.trim() || `Download ${APP_NAME}`;

  const featureAm =
    '📱 እያንዳንዱን ጥሪ እና የብር ወጪ በግልጽ ይቆጣጠሩ! የኢትዮ ቴሌኮም እና ሳፋሪኮም Dual-SIM ፓኬጆች፣ ራይድ (8294) / ያንጎ (8610) እና ዴሊቨሪ ፈጣን ጥሪዎች፣ USSD፣ 991/907፣ የኢትዮጵያ ካላንደር እና 100% በስልክዎ ብቻ የሚቀመጥ ሚስጥራዊነት።';
  const featureEn =
    '📱 Know every call. Track every Birr. Dual-SIM Ethio Telecom & Safaricom Voice Packages, 1-tap Ride (8294) / Yango (8610) & Delivery short calls, USSD, offline 991/907 hotlines, 13-month Ethiopian Calendar & 100% private on-device storage.';
  const shotcraftCopy = SHOTCRAFT_PACK_SOCIAL_COPY[opts.shotCraftPackId ?? 'launchHero'];
  const explainerCopy = EXPLAINER_PACK_SOCIAL_COPY[opts.explainerPackId ?? 'highEnergy'];
  const higgsfieldCopy = HIGGSFIELD_PACK_SOCIAL_COPY[opts.higgsfieldPackId ?? 'editorialCollage'];

  const bodyAm =
    opts.contentType === 'story'
      ? STORY_SOCIAL_COPY[opts.storyId].am
      : opts.contentType === 'shotcraft'
        ? shotcraftCopy.am
        : opts.contentType === 'explainer'
          ? explainerCopy.am
          : opts.contentType === 'higgsfield'
            ? higgsfieldCopy.am
            : featureAm;
  const bodyEn =
    opts.contentType === 'story'
      ? STORY_SOCIAL_COPY[opts.storyId].en
      : opts.contentType === 'shotcraft'
        ? shotcraftCopy.en
        : opts.contentType === 'explainer'
          ? explainerCopy.en
          : opts.contentType === 'higgsfield'
            ? higgsfieldCopy.en
            : featureEn;

  const baseTags = [
    '#CallAnalyzerETH',
    '#EthiopiaTech',
    '#EthioTelecom',
    '#SafaricomEthiopia',
    '#AndroidEthiopia',
    '#AddisAbaba',
  ];
  const extraTags =
    opts.contentType === 'story'
      ? STORY_SOCIAL_COPY[opts.storyId].extraTags
      : opts.contentType === 'shotcraft'
        ? shotcraftCopy.extraTags
        : opts.contentType === 'explainer'
          ? explainerCopy.extraTags
          : opts.contentType === 'higgsfield'
            ? higgsfieldCopy.extraTags
            : ['#DualSIM', '#EthiopianApps', '#PrivacyFirst'];
  const hashtags = [...baseTags, ...extraTags].join(' ');

  const parts: string[] = [];
  if (opts.lang === 'both') {
    parts.push(bodyAm, '', bodyEn);
  } else if (opts.lang === 'am') {
    parts.push(bodyAm);
  } else {
    parts.push(bodyEn);
  }

  parts.push('', `📲 ${cta}`, `👉 ${safeUrl} (${handle})`, '', hashtags);
  return parts.join('\n');
}

/**
 * Composites an optional uploaded Android screenshot or screen recording cleanly inside a framed
 * titanium/orange-rimmed device card across ShotCraft, Explainers, and Higgsfield modes.
 */
export function drawFramedRealScreenOverlay(opts: {
  ctx: CanvasRenderingContext2D;
  width: number;
  height: number;
  media: CanvasImageSource;
  maskPrivacy?: boolean;
  isBright?: boolean;
  localT?: number;
}): void {
  const { ctx, width: W, height: H, media, maskPrivacy = true, isBright = false, localT = 0.5 } = opts;
  const unit = Math.min(W, H);

  const mediaW =
    typeof HTMLVideoElement !== 'undefined' && media instanceof HTMLVideoElement
      ? media.videoWidth
      : typeof HTMLImageElement !== 'undefined' && media instanceof HTMLImageElement
        ? media.naturalWidth || media.width
        : (media as { width?: number }).width ?? 0;
  const mediaH =
    typeof HTMLVideoElement !== 'undefined' && media instanceof HTMLVideoElement
      ? media.videoHeight
      : typeof HTMLImageElement !== 'undefined' && media instanceof HTMLImageElement
        ? media.naturalHeight || media.height
        : (media as { height?: number }).height ?? 0;
  if (mediaW <= 0 || mediaH <= 0) return;

  // Preserve 19.5:9 portrait showcase inside top header & bottom caption zone
  const topSafe = Math.round(H * 0.11);
  const botSafe = Math.round(H * 0.16);
  const availH = Math.max(160, H - topSafe - botSafe);
  const availW = Math.max(120, W * 0.86);
  const targetAspect = 1080 / 2340;
  const sw = Math.min(availW, Math.round(availH * targetAspect));
  const sh = Math.round(sw / targetAspect);
  const floatOffset = Math.sin(localT * Math.PI * 2) * Math.round(unit * 0.005);
  const sx = Math.round((W - sw) / 2);
  const sy = Math.round(topSafe + (availH - sh) / 2 + floatOffset);
  const bezel = Math.max(5, Math.round(sw * 0.032));
  const radius = Math.max(14, Math.round(sw * 0.092));

  const traceRoundRect = (x: number, y: number, w: number, h: number, r: number) => {
    const rad = Math.max(0, Math.min(r, w / 2, h / 2));
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.lineTo(x + w - rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.lineTo(x + w, y + h - rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.lineTo(x + rad, y + h);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.lineTo(x, y + rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  };

  ctx.save();
  ctx.shadowColor = isBright ? 'rgba(8, 36, 107, 0.24)' : 'rgba(0, 0, 0, 0.62)';
  ctx.shadowBlur = Math.round(unit * 0.06);
  ctx.shadowOffsetY = Math.round(unit * 0.02);
  traceRoundRect(sx - bezel, sy - bezel, sw + bezel * 2, sh + bezel * 2, radius + bezel);
  ctx.fillStyle = '#0D1422';
  ctx.fill();
  ctx.shadowColor = 'transparent';
  ctx.strokeStyle = 'rgba(255, 106, 0, 0.72)';
  ctx.lineWidth = Math.max(2, unit * 0.004);
  ctx.stroke();

  traceRoundRect(sx, sy, sw, sh, radius);
  ctx.clip();

  const srcRatio = mediaW / mediaH;
  const dstRatio = sw / sh;
  let drawW = sw;
  let drawH = sh;
  let drawX = sx;
  let drawY = sy;
  if (srcRatio > dstRatio) {
    drawH = sh;
    drawW = sh * srcRatio;
    drawX = sx - (drawW - sw) / 2;
  } else {
    drawW = sw;
    drawH = sw / srcRatio;
    drawY = sy - (drawH - sh) / 2;
  }
  ctx.drawImage(media, drawX, drawY, drawW, drawH);

  if (maskPrivacy) {
    const maskH = Math.round(sh * 0.105);
    const maskY = sy + Math.round(sh * 0.055);
    traceRoundRect(sx + sw * 0.04, maskY, sw * 0.92, maskH, Math.round(sw * 0.032));
    ctx.fillStyle = 'rgba(8, 36, 107, 0.92)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 106, 0, 0.68)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `700 ${Math.max(10, Math.round(sw * 0.031))}px "Plus Jakarta Sans", system-ui, sans-serif`;
    ctx.fillText('Dawit Bekele · +251 911 000 101', sx + sw * 0.08, maskY + maskH * 0.36, sw * 0.84);
    ctx.fillStyle = '#93C5FD';
    ctx.font = `600 ${Math.max(9, Math.round(sw * 0.022))}px "JetBrains Mono", monospace`;
    ctx.fillText('Sample Ethiopian Demo · 100% On-Device Privacy', sx + sw * 0.08, maskY + maskH * 0.72, sw * 0.84);
  }
  ctx.restore();
}

