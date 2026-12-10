import type { PromoSfxKind } from '@/src/lib/promoKit';
import { decodeSoundCnToOfflineBuffer, type UiSoundKind } from '@/src/lib/uiSounds';
import {
  AMHARIC_EXPLAINER_SCENE_LINES,
  ENGLISH_EXPLAINER_SCENE_LINES,
} from '@/src/lib/promoExplainerRenderer';
import {
  AMHARIC_HIGGSFIELD_SCENE_LINES,
  ENGLISH_HIGGSFIELD_SCENE_LINES,
} from '@/src/lib/promoHiggsfieldRenderer';
import { APP_VERSION, APP_VERSION_CODE } from '@/src/lib/appInfo';
import {
  AMHARIC_SHOTCRAFT_SCENE_LINES,
  ENGLISH_SHOTCRAFT_SCENE_LINES,
} from '@/src/lib/promoShotCraftRenderer';
import {
  AMHARIC_STORY_SCENE_LINES,
  ENGLISH_STORY_SCENE_LINES,
} from '@/src/lib/promoStories';

export type PromoMusicPresetId = 'none' | 'ethio-groove' | 'upbeat-tech' | 'calm-lofi' | 'custom';

export type AddisLanguageCode = 'am' | 'om' | 'ti' | 'sw' | 'ha' | 'sid' | 'wal';

export interface AddisVoiceOption {
  id: string;
  name: string;
  language: string;
  gender?: string;
}

export const ADDIS_LANGUAGES: ReadonlyArray<{ code: AddisLanguageCode; label: string; nativeLabel: string }> = [
  { code: 'am', label: 'Amharic', nativeLabel: 'አማርኛ' },
  { code: 'om', label: 'Afaan Oromo', nativeLabel: 'Afaan Oromoo' },
  { code: 'ti', label: 'Tigrinya', nativeLabel: 'ትግርኛ' },
  { code: 'sw', label: 'Swahili', nativeLabel: 'Kiswahili' },
  { code: 'ha', label: 'Hausa', nativeLabel: 'Hausa' },
  { code: 'sid', label: 'Sidama', nativeLabel: 'Sidaamu Afoo' },
  { code: 'wal', label: 'Wolaytta', nativeLabel: 'Wolayttatto' },
];

export const PROMO_MUSIC_PRESETS: ReadonlyArray<{
  id: Exclude<PromoMusicPresetId, 'custom'>;
  label: string;
  hint: string;
}> = [
  { id: 'none', label: 'No Music', hint: 'Silent or narration only' },
  { id: 'ethio-groove', label: 'Ethio Groove', hint: 'Warm pentatonic keys · 104 BPM' },
  { id: 'upbeat-tech', label: 'Upbeat Tech', hint: 'Crisp startup pulse · 118 BPM' },
  { id: 'calm-lofi', label: 'Calm Lo-Fi', hint: 'Soft warm chords · 86 BPM' },
];

export const AMHARIC_SCENE_LINES: Record<string, string> = {
  hook: 'እያንዳንዱን የዕለት ጥሪ እና የብር ወጪ፣ በግልጽ ይቆጣጠሩ! ኮል አናላይዘር ኢትዮጵያ።',
  tariffs: 'የኢትዮ ቴሌኮም እና የሳፋሪኮም ሲሞችዎን፣ የጥሪ ጊዜና የብር ወጪ በአንድ ቦታ ይከታተሉ።',
  topCallers: 'ከእያንዳንዱ ሰው ጋር ስንት ደቂቃ እንዳወሩ እና በብዛት የሚደውሉልዎትን በቀላሉ ይለዩ።',
  trends: 'የሳምንቱን እና የወሩን የጥሪ ጊዜ አዝማሚያ፣ በግልጽ ግራፍ ይመልከቱ።',
  ussd: 'የኢትዮ ቴሌኮም እና ሳፋሪኮም USSD፣ ራይድ 8294፣ ያንጎ 8610 እና ዴሊቨሪ በአንድ ንክኪ ይደውሉ!',
  hotlines: 'የአደጋ ጊዜ ቁጥሮችን፣ ዘጠኝ መቶ ዘጠና አንድ እና ዘጠኝ መቶ ሰባትን በፍጥነት ያግኙ!',
  streaks: 'የዕለት ተዕለት የጥሪ ልምድዎን እና የሰዓት ማይልስቶኖችን በደስታ ይከታተሉ።',
  calendar: 'የኢትዮጵያ ካላንደር እና ዋና ዋና በዓላትን፣ ሁልጊዜ ያስታውሱ።',
  birthdayWish: 'በ7 ሰዓት የበዓል ማስታወሻ ለቤተሰብ እና ለጓደኞች፣ በSMS፣ WhatsApp እና Telegram ምኞት ይላኩ!',
  missedReminders: 'የትናንት ማጠቃለያን፣ ያመለጡ ጥሪዎችን፣ ቀጠሮ እና ረጅም ጊዜ ያላገኟቸውን ወዳጆች እንዳይረሱ ያስታውስዎታል።',
  reports: 'የጥሪ ሪፖርትዎን፣ በፒ ዲ ኤፍ እና በሲ ኤስ ቪ በቀላሉ ያውርዱ።',
  profileSetup: 'ስምዎን፣ ስልክዎን፣ አጭር ባዮ እና አቫታር በቅጽበት ያስቀምጡ — ከአምስት ደቂቃ በኋላ በራሱ በጣት አሻራ ወይም ፒን ይቆለፋል።',
  savedContacts: 'በSaved Contacts ላይ Wish፣ Schedule እና Details ከፊት ይገኛሉ — Compact ወይም Labeled መልክ በራስዎ ይምረጡ።',
  privacy: 'መረጃዎ ሙሉ በሙሉ በስልክዎ ላይ በሚስጥር ይቀመጣል። አሁኑኑ ይጫኑት!',
  ...AMHARIC_STORY_SCENE_LINES,
  ...AMHARIC_SHOTCRAFT_SCENE_LINES,
  ...AMHARIC_EXPLAINER_SCENE_LINES,
  ...AMHARIC_HIGGSFIELD_SCENE_LINES,
};

export const ENGLISH_SCENE_LINES: Record<string, string> = {
  hook: 'See today’s daily calls, talk time, and every Birr spent with Call Analyzer Ethiopia.',
  tariffs: 'Track Ethio Telecom and Safaricom talk time, airtime spend, and voice packages in one view.',
  topCallers: 'See exact time talked with every contact plus day streaks and talk-time milestones.',
  trends: 'Explore daily and weekly talk-time trends with clear interactive charts.',
  ussd: 'Launch Ethio Telecom and Safaricom USSD codes plus Ride 8294, Yango 8610, and delivery calls in one tap.',
  hotlines: 'Access Ethiopian emergency hotlines like 991 and 907 instantly when it matters.',
  streaks: 'Stay consistent with calling streaks and 1-hour plus talk-time milestones.',
  calendar: 'Keep Ethiopian calendar dates and upcoming holidays right beside your calls.',
  birthdayWish: 'Get 7 AM holiday alerts and send pre-filled Amharic or English wishes over SMS, WhatsApp, Telegram, or Instagram.',
  missedReminders: 'Check your 8 AM yesterday summary, 10-minute unanswered check-ins, scheduled callbacks, and quiet contacts.',
  reports: 'Export clean PDF statements, CSV files, and private backups anytime.',
  profileSetup: 'Set up your username, phone, short bio, and avatar with instant saving and automatic 5-minute Fingerprint or PIN app lock.',
  savedContacts: 'Access Wish, Schedule, and Details right up front on Saved Contacts — switch between Compact icons or Labeled buttons anytime.',
  privacy: 'Your call logs and contacts stay strictly on your device. Download today.',
  ...ENGLISH_STORY_SCENE_LINES,
  ...ENGLISH_SHOTCRAFT_SCENE_LINES,
  ...ENGLISH_EXPLAINER_SCENE_LINES,
  ...ENGLISH_HIGGSFIELD_SCENE_LINES,
};

export type EnglishTtsProvider = 'elevenlabs' | 'easyvoice' | 'gemini';
export type EnglishVoiceName = 'Kore' | 'Puck' | 'Zephyr' | 'Fenrir' | 'Charon';
export type ElevenLabsModelId = 'eleven_flash_v2_5' | 'eleven_multilingual_v2';

export interface ElevenLabsVoiceOption {
  id: string;
  name: string;
  tone: string;
}

export const ELEVENLABS_MODELS: ReadonlyArray<{
  id: ElevenLabsModelId;
  label: string;
  hint: string;
}> = [
  { id: 'eleven_flash_v2_5', label: 'Flash v2.5 (2× Quota)', hint: 'Fast, natural & stretches free credits 2×' },
  { id: 'eleven_multilingual_v2', label: 'Multilingual v2 (Rich)', hint: 'Cinema-grade emotional narration' },
];

export const ELEVENLABS_FALLBACK_VOICES: ReadonlyArray<ElevenLabsVoiceOption> = [
  { id: 'EXAVITQu4vr4xnSDxMaL', name: 'Sarah', tone: 'Warm & reassuring female' },
  { id: 'JBFqnCBsd6RMkjVDRZzb', name: 'George', tone: 'Warm storyteller British male' },
  { id: 'FGY2WhTYpPnrIDTdsKH5', name: 'Laura', tone: 'Upbeat & friendly female' },
  { id: 'IKne3meq5aSn9XLyUdCD', name: 'Charlie', tone: 'Natural conversational male' },
  { id: 'cgSgspJ2msm6clMCkdW9', name: 'Jessica', tone: 'Expressive & bright female' },
  { id: 'iP95p4xoKVk53GoZ742B', name: 'Chris', tone: 'Casual & relatable male' },
  { id: '9BWtsMINqrJLrRacOk9x', name: 'Aria', tone: 'Expressive social-media female' },
  { id: 'nPczCjzI2devNBz1zQrb', name: 'Brian', tone: 'Deep & calm narrator male' },
];

export type EasyVoiceId =
  | 'af_aoede'
  | 'af_bella'
  | 'af_heart'
  | 'af_nova'
  | 'af_sarah'
  | 'am_adam'
  | 'am_michael'
  | 'am_echo'
  | 'bf_emma'
  | 'bm_george';
export type EnglishNarrationMode = 'duo' | 'solo';
export type EnglishNarrationStyleId = 'conversational' | 'energetic' | 'dramatic' | 'warm' | 'clear';

export const EASYVOICE_VOICES: ReadonlyArray<{
  id: EasyVoiceId;
  name: string;
  tone: string;
}> = [
  { id: 'af_aoede', name: 'Aoede', tone: 'Warm US female · Free default' },
  { id: 'am_adam', name: 'Adam', tone: 'Confident US male' },
  { id: 'af_bella', name: 'Bella', tone: 'Expressive US female' },
  { id: 'am_michael', name: 'Michael', tone: 'Warm US male' },
  { id: 'af_heart', name: 'Heart', tone: 'Friendly US female' },
  { id: 'am_echo', name: 'Echo', tone: 'Lively US male' },
  { id: 'af_nova', name: 'Nova', tone: 'Bright US female' },
  { id: 'af_sarah', name: 'Sarah', tone: 'Clear US female' },
  { id: 'bf_emma', name: 'Emma', tone: 'Crisp UK female' },
  { id: 'bm_george', name: 'George', tone: 'Storyteller UK male' },
];

export const EASYVOICE_SPEEDS: ReadonlyArray<{
  id: string;
  value: number;
  label: string;
  hint: string;
}> = [
  { id: '0.9', value: 0.9, label: 'Calm (0.9×)', hint: 'Relaxed storytelling pace' },
  { id: '1.0', value: 1.0, label: 'Natural (1.0×)', hint: 'Balanced conversational rhythm' },
  { id: '1.1', value: 1.1, label: 'Upbeat (1.1×)', hint: 'Punchy promo tempo' },
  { id: '1.2', value: 1.2, label: 'Fast Promo (1.2×)', hint: 'High-energy Reels & Shorts' },
];

export const ENGLISH_VOICES: ReadonlyArray<{
  id: EnglishVoiceName;
  name: string;
  tone: string;
}> = [
  { id: 'Kore', name: 'Kore', tone: 'Warm & expressive female' },
  { id: 'Puck', name: 'Puck', tone: 'Lively & friendly male' },
  { id: 'Zephyr', name: 'Zephyr', tone: 'Bright & crisp female' },
  { id: 'Fenrir', name: 'Fenrir', tone: 'Deep & bold male' },
  { id: 'Charon', name: 'Charon', tone: 'Calm storyteller male' },
];

export const ENGLISH_NARRATION_STYLES: ReadonlyArray<{
  id: EnglishNarrationStyleId;
  label: string;
  hint: string;
}> = [
  { id: 'conversational', label: 'Interactive Story', hint: 'Natural dialogue & reactions' },
  { id: 'energetic', label: 'Energetic Promo', hint: 'Upbeat & punchy launch vibe' },
  { id: 'dramatic', label: 'Dramatic & Urgent', hint: 'Cinematic tension & relief' },
  { id: 'warm', label: 'Warm & Friendly', hint: 'Heartfelt personal moments' },
  { id: 'clear', label: 'Studio Narrator', hint: 'Crisp product walkthrough' },
];

export const ENGLISH_INTERACTIVE_DUO_LINES: Record<string, string> = {
  // Feature Tour (12 scenes)
  hook: 'Host: Ever wonder where all your talk time and airtime go every month? || CoHost: |yeah| Call Analyzer Ethiopia shows every call and every Birr in one clean view.',
  tariffs: 'Host: Running both Ethio Telecom and Safaricom SIMs? || CoHost: |mhm| Track SIM 1 and SIM 2 minutes, voice packages, and exact Birr spend side by side.',
  topCallers: 'Host: Want to know who actually fills up your phone day? || CoHost: Instant rankings reveal your top callers and longest conversations at a glance.',
  trends: 'Host: Instead of guessing, look at your real calling rhythm. || CoHost: |yeah| Interactive daily and weekly charts spot every peak automatically.',
  ussd: 'Host: No more memorizing *804#, Ride 8294, or Yango 8610! || CoHost: <laugh> Seriously, one tap launches Ethio Telecom, Safaricom USSD, ride, and delivery calls.',
  hotlines: 'Host: What if there is an emergency and zero mobile data? || CoHost: Police 991, Ambulance 907, and Fire 939 are ready completely offline in one tap.',
  streaks: 'Host: Staying close with family actually feels rewarding here. || CoHost: |yeah| Build daily calling streaks and unlock relationship milestones naturally.',
  calendar: 'Host: Ethiopian calendar dates sit right beside your call history. || CoHost: From Enkutatash to Genna and Pagume — zero manual date math needed.',
  birthdayWish: 'Host: Never miss a friend’s birthday again! || CoHost: Get an 8 AM alert and send a heartfelt Amharic or English wish in seconds.',
  missedReminders: 'Host: Missed an important call or let a close friend go quiet? || CoHost: Smart callback reminders and Quiet Contacts gently nudge you at the right time.',
  reports: 'Host: Need a clean call statement for work or personal backup? || CoHost: Export polished PDF reports, CSV spreadsheets, and private JSON backups anytime.',
  profileSetup: 'Host: Setting up your profile and security is now effortless! || CoHost: |yeah| Add your name, phone, bio, and avatar with instant saving — plus automatic 5-minute Fingerprint or PIN lock.',
  savedContacts: 'Host: Saved Contacts just got cleaner and faster too. || CoHost: |mhm| Wish, Schedule, and Details sit right up front, and you can switch between Compact icons or Labeled buttons in Appearance.',
  privacy: 'Host: Best part? Every single call log stays strictly private on your phone. || CoHost: Zero cloud tracking — download Call Analyzer Ethiopia today!',

  // Story 1: Job Interview Saved
  story_interview_call:
    'Host: Monday at 2:15 PM — Ethio Tech HR just called to invite you for next Tuesday’s job interview! || CoHost: <gasp> Huge moment! With a crazy week ahead, how do you make sure you don’t forget?',
  story_interview_schedule:
    'Host: Right after hanging up, tap Schedule once inside Call Analyzer. || CoHost: |mhm| Pick next Tuesday at 10 AM, add a quick note, and lock a 15-minute early reminder.',
  story_interview_saved:
    'Host: Next Tuesday at 9:45 AM — your reminder pops right up! || CoHost: |yeah| One tap to dial in calm and prepared. That reminder literally saved the interview!',
  story_interview_cta:
    'Host: Never let a busy week cost you a career-changing callback. || CoHost: Download Call Analyzer Ethiopia and stay ready for every big moment.',

  // Story 2: Friend's Birthday Reminder
  story_birthday_alert:
    'Host: Imagine waking up at 8 AM and your phone gently reminds you — it’s Dawit’s birthday today! || CoHost: <laugh> What a lifesaver! Usually I remember at midnight when it’s way too late.',
  story_birthday_compose:
    'Host: Tap Send Wish and a warm Amharic Melkam Lidet message is ready to personalize. || CoHost: |yeah| Straight to Telegram or SMS in literally two seconds.',
  story_birthday_sent:
    'Host: Delivered — and Dawit replies right away with a huge smile! || CoHost: Plus your Birthday Greeter streak climbs up. Real friendships stay strong like that.',
  story_birthday_cta:
    'Host: Be the friend who always remembers the days that matter. || CoHost: Try Call Analyzer Ethiopia — birthdays and one-tap wishes built right in.',

  // Story 3: Urgent Emergency Call
  story_emergency_panic:
    'Host: 11:18 PM, someone urgently needs an ambulance, and there’s zero internet. || CoHost: <gasp> In that moment, searching contacts or guessing numbers wastes precious seconds.',
  story_emergency_dial:
    'Host: Open Call Analyzer — Ethiopia’s emergency directory works completely offline. || CoHost: |yeah| Police 991, Ambulance 907, Fire 939 — right under your thumb.',
  story_emergency_connected:
    'Host: One tap on 907 dials immediately, and help is dispatched in seconds. || CoHost: Having that speed ready when every second counts is truly priceless.',
  story_emergency_cta:
    'Host: Keep offline Ethiopian emergency hotlines one tap away on your phone. || CoHost: Call Analyzer Ethiopia — ready whenever you need it most.',

  // Story 4: Quiet Contact — Selam & Meron
  story_selam_quiet:
    'Host: Selam and her university friend Meron used to talk every couple of weeks. || CoHost: |mhm| Then life got busy, and 45 quiet days slipped right past.',
  story_selam_insight:
    'Host: Call Analyzer’s Quiet Contacts spots it — Meron is way past their usual 14-day rhythm! || CoHost: |yeah| Just one tap on Call Meron Now brings them right back together.',
  story_selam_reconnect:
    'Host: Before they know it, they’re laughing through a 28-minute catch-up! || CoHost: <laugh> And Selam hits her weekly reconnect goal too. You love to see it!',
  story_selam_cta:
    'Host: Don’t let busy weeks quietly fade your favorite friendships. || CoHost: Let Call Analyzer Ethiopia remind you who’s gone quiet.',

  // Story 5: Holiday Calendar Check & Wishes
  story_holiday_calendar:
    'Host: Wondering when Genna lands this year? Open the 13-month Ethiopian calendar right inside the app. || CoHost: |yeah| Tahsas 29 right beside January 7 — zero date conversion guesswork!',
  story_holiday_detail:
    'Host: Tap the holiday and see your family and close friends ready to greet. || CoHost: No endless scrolling through contacts one by one.',
  story_holiday_wishes:
    'Host: Pick a warm Amharic Genna greeting and send it out in one tap. || CoHost: <laugh> Five loved ones greeted before morning buna is even ready!',
  story_holiday_cta:
    'Host: Celebrate Enkutatash, Meskel, Genna, and Fasika right on time. || CoHost: Call Analyzer Ethiopia — crafted for every Ethiopian holiday.',

  // Story 6: Latest Release (v1.0.10 Build 24)
  story_v109_widget:
    'Host: Need Ride 8294, Yango 8610, or food delivery in Addis without searching? || CoHost: |yeah| Call Analyzer now puts Ride, Yango, and delivery short calls one tap away right beside USSD.',
  story_v109_bilingual:
    'Host: And the Usage tab just got a super clean Packages upgrade too. || CoHost: |mhm| Expand SIM 1 and SIM 2 budgets only when editing, in full English or Amharic.',
  story_v109_bundles:
    'Host: Plus the Wishes Bell opens instantly with horizontal Ethiopian holidays and pre-filled WhatsApp, Telegram, or SMS greetings! || CoHost: <gasp> Everything you need in one fast release.',
  story_v109_cta: `Host: Experience Call Analyzer Ethiopia v${APP_VERSION} Build ${APP_VERSION_CODE} today. || CoHost: Ride short calls, Usage Packages, pre-filled wishes, and 100% local privacy!`,

  // Story 7: Daily Calls, Summaries & Smart Alerts
  story_curiosity_daily:
    'Host: Ever wonder the exact minutes you talked with your closest contacts? || CoHost: |yeah| Call Analyzer shows 42 minutes with Dawit Bekele, 14 daily calls today, and Dual-SIM usage packages.',
  story_curiosity_recap:
    'Host: Every morning at 8 AM you get a crisp recap of yesterday’s 25 calls and 5 missed! || CoHost: |mhm| Plus 1-tap Ride 8294, Yango 8610, and food delivery calls.',
  story_curiosity_alerts:
    'Host: Unanswered 10-minute check-in, scheduled callbacks, quiet contacts, and 7 AM holiday wishes! || CoHost: <gasp> Clean Option A banners right on your screen without clutter.',
  story_curiosity_cta: `Host: Daily calls, exact talk time, Ride 8294, yesterday’s recap, and smart alerts all offline! || CoHost: Download Call Analyzer Ethiopia v${APP_VERSION} today.`,
};

export function buildInteractiveEnglishSceneScripts(
  sceneIds: string[],
  mode: EnglishNarrationMode,
): Record<string, string> {
  const result: Record<string, string> = {};
  for (const id of sceneIds) {
    if (mode === 'duo') {
      result[id] =
        ENGLISH_INTERACTIVE_DUO_LINES[id] ??
        `Host: ${ENGLISH_SCENE_LINES[id] ?? 'Discover Call Analyzer Ethiopia.'} || CoHost: |yeah| Simple, fast, and built for everyday Ethiopian mobile life.`;
    } else {
      result[id] = ENGLISH_SCENE_LINES[id] ?? 'Discover Call Analyzer Ethiopia.';
    }
  }
  return result;
}

export function parseEnglishDuoTurns(
  sceneScript: string,
): Array<{ speaker: 'Host' | 'CoHost'; text: string }> {
  const segments = sceneScript
    .split(/\s*\|\|\s*|\r?\n+/)
    .map((s) => s.trim())
    .filter(Boolean);
  const turns: Array<{ speaker: 'Host' | 'CoHost'; text: string }> = [];
  let idx = 0;
  for (const seg of segments) {
    const hostMatch = /^(?:host|narrator|speaker\s*1|a)\s*:\s*(.+)$/i.exec(seg);
    const coHostMatch = /^(?:co[\s-]?host|friend|partner|speaker\s*2|b)\s*:\s*(.+)$/i.exec(seg);
    if (hostMatch) {
      turns.push({ speaker: 'Host', text: hostMatch[1].trim() });
    } else if (coHostMatch) {
      turns.push({ speaker: 'CoHost', text: coHostMatch[1].trim() });
    } else {
      turns.push({ speaker: idx % 2 === 0 ? 'Host' : 'CoHost', text: seg });
      idx += 1;
    }
  }
  return turns;
}

export const PROMO_SCENE_VOICE_LEAD_IN_SEC = 0.2;
export const PROMO_SCENE_VOICE_TAIL_PAD_SEC = 0.32;
export const PROMO_MIN_SYNCED_SCENE_SEC = 2.6;
export const PROMO_CONTINUOUS_VOICE_LEAD_IN_SEC = 0.25;
export const PROMO_CONTINUOUS_VOICE_TAIL_PAD_SEC = 0.4;

export interface ScheduledNarrationClip {
  startSec: number;
  buffer: AudioBuffer;
}

export function buildAutoPromoScript(sceneIds: string[], lang: 'am' | 'en'): string {
  const dict = lang === 'am' ? AMHARIC_SCENE_LINES : ENGLISH_SCENE_LINES;
  const lines = sceneIds
    .map((id) => dict[id])
    .filter((line): line is string => Boolean(line));
  return lines.join('\n');
}

export function parseSceneScriptLines(rawText: string, sceneIds: string[]): string[] | null {
  if (sceneIds.length === 0) return null;
  const lines = rawText
    .split(/\r?\n/)
    .map((line) => line.replace(/^\s*(?:\d{1,2}[.)]\s*|[-•]\s*)/, '').trim())
    .filter(Boolean);
  if (lines.length !== sceneIds.length) return null;
  return lines;
}

export function computeSyncedSceneDuration(clipDurationSec: number): number {
  const raw = clipDurationSec + PROMO_SCENE_VOICE_LEAD_IN_SEC + PROMO_SCENE_VOICE_TAIL_PAD_SEC;
  return Math.max(PROMO_MIN_SYNCED_SCENE_SEC, Number(raw.toFixed(2)));
}

/**
 * Removes dead leading and trailing silence from generated TTS clips while keeping a
 * soft margin so word attacks and endings never clip.
 */
export function trimAudioBufferSilence(
  buffer: AudioBuffer,
  threshold = 0.008,
  marginSec = 0.04,
): AudioBuffer {
  const numChannels = buffer.numberOfChannels;
  const totalSamples = buffer.length;
  const sampleRate = buffer.sampleRate;
  if (numChannels === 0 || totalSamples === 0 || sampleRate <= 0) return buffer;

  const channelArrays: Float32Array[] = [];
  for (let ch = 0; ch < numChannels; ch += 1) {
    channelArrays.push(buffer.getChannelData(ch));
  }

  let firstActive = -1;
  let lastActive = -1;
  for (let i = 0; i < totalSamples; i += 1) {
    let peak = 0;
    for (let ch = 0; ch < numChannels; ch += 1) {
      const v = Math.abs(channelArrays[ch][i]);
      if (v > peak) peak = v;
    }
    if (peak >= threshold) {
      if (firstActive === -1) firstActive = i;
      lastActive = i;
    }
  }

  if (firstActive === -1 || lastActive <= firstActive) return buffer;

  const marginSamples = Math.floor(sampleRate * marginSec);
  const start = Math.max(0, firstActive - marginSamples);
  const end = Math.min(totalSamples, lastActive + marginSamples + 1);
  const trimmedLen = end - start;

  // Skip copy if trimming saves less than 60ms total
  if (trimmedLen >= totalSamples - Math.floor(sampleRate * 0.06) || trimmedLen < Math.floor(sampleRate * 0.15)) {
    return buffer;
  }

  const AudioBufCtor = typeof AudioBuffer !== 'undefined' ? AudioBuffer : null;
  if (!AudioBufCtor) return buffer;

  try {
    const out = new AudioBufCtor({
      length: trimmedLen,
      numberOfChannels: numChannels,
      sampleRate,
    });
    for (let ch = 0; ch < numChannels; ch += 1) {
      out.getChannelData(ch).set(channelArrays[ch].subarray(start, end));
    }
    return out;
  } catch {
    return buffer;
  }
}

export async function renderScheduledNarrationTrack(
  clips: ScheduledNarrationClip[],
  totalDurationSec: number,
  sampleRate = 44100,
): Promise<AudioBuffer> {
  if (clips.length === 0) {
    throw new Error('No narration clips to render.');
  }
  const numChannels = Math.min(2, Math.max(1, ...clips.map((c) => c.buffer.numberOfChannels)));
  const maxClipEnd = clips.reduce((acc, c) => Math.max(acc, c.startSec + c.buffer.duration), 0);
  const safeDuration = Math.max(0.5, totalDurationSec, maxClipEnd + 0.05);
  const totalFrames = Math.max(1, Math.ceil(safeDuration * sampleRate));

  const offline = new OfflineAudioContext(numChannels, totalFrames, sampleRate);
  for (const clip of clips) {
    const src = offline.createBufferSource();
    src.buffer = clip.buffer;
    src.connect(offline.destination);
    src.start(Math.max(0, clip.startSec));
  }
  return offline.startRendering();
}

export async function decodeAudioBlobToBuffer(blob: Blob): Promise<AudioBuffer> {
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) {
    throw new Error('Web Audio API is not supported in this browser.');
  }
  const arrayBuffer = await blob.arrayBuffer();
  const ctx = new AudioCtx();
  try {
    return await ctx.decodeAudioData(arrayBuffer.slice(0));
  } finally {
    await ctx.close().catch(() => undefined);
  }
}

export function splitScriptIntoTtsChunks(rawText: string, maxChars = 200): string[] {
  const cleaned = rawText.replace(/\s+/g, ' ').trim();
  if (!cleaned) return [];
  if (cleaned.length <= maxChars) return [cleaned];

  // Split on Ethiopic full stop (።), ASCII sentence punctuation, or line breaks while keeping punctuation attached
  const sentences = cleaned
    .split(/(?<=[።.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);

  const pieces: string[] = [];
  for (const sentence of sentences) {
    if (sentence.length <= maxChars) {
      pieces.push(sentence);
      continue;
    }
    // Further split very long sentences on commas/clauses, then spaces as last resort
    const clauses = sentence.split(/(?<=[፣,;:])\s+/).filter(Boolean);
    for (const clause of clauses) {
      if (clause.length <= maxChars) {
        pieces.push(clause);
        continue;
      }
      let current = '';
      for (const word of clause.split(/\s+/)) {
        if (!word) continue;
        if (current && current.length + 1 + word.length > maxChars) {
          pieces.push(current);
          current = word;
        } else {
          current = current ? `${current} ${word}` : word;
        }
      }
      if (current) pieces.push(current);
    }
  }

  const chunks: string[] = [];
  let buffer = '';
  for (const piece of pieces) {
    if (!buffer) {
      buffer = piece;
    } else if (buffer.length + 1 + piece.length <= maxChars) {
      buffer = `${buffer} ${piece}`;
    } else {
      chunks.push(buffer);
      buffer = piece;
    }
  }
  if (buffer) chunks.push(buffer);
  return chunks;
}

export async function concatAudioBuffers(
  buffers: AudioBuffer[],
  pauseSec = 0.16,
): Promise<AudioBuffer> {
  if (buffers.length === 0) {
    throw new Error('No audio buffers to combine.');
  }
  if (buffers.length === 1) return buffers[0];

  const sampleRate = buffers[0].sampleRate || 44100;
  const numChannels = Math.min(2, Math.max(1, ...buffers.map((b) => b.numberOfChannels)));
  const totalDuration =
    buffers.reduce((acc, b) => acc + b.duration, 0) + pauseSec * (buffers.length - 1);
  const totalFrames = Math.max(1, Math.ceil(totalDuration * sampleRate));

  const offline = new OfflineAudioContext(numChannels, totalFrames, sampleRate);
  let cursor = 0;
  for (const buf of buffers) {
    const src = offline.createBufferSource();
    src.buffer = buf;
    src.connect(offline.destination);
    src.start(cursor);
    cursor += buf.duration + pauseSec;
  }
  return offline.startRendering();
}

export function audioBufferToWavBlob(buffer: AudioBuffer): Blob {
  const numChannels = Math.min(2, Math.max(1, buffer.numberOfChannels));
  const sampleRate = buffer.sampleRate;
  const numFrames = buffer.length;
  const bytesPerSample = 2;
  const blockAlign = numChannels * bytesPerSample;
  const dataSize = numFrames * blockAlign;
  const arrayBuffer = new ArrayBuffer(44 + dataSize);
  const view = new DataView(arrayBuffer);

  const writeStr = (offset: number, value: string) => {
    for (let i = 0; i < value.length; i += 1) {
      view.setUint8(offset + i, value.charCodeAt(i));
    }
  };

  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + dataSize, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true); // PCM chunk size
  view.setUint16(20, 1, true); // PCM format
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * blockAlign, true);
  view.setUint16(32, blockAlign, true);
  view.setUint16(34, 16, true); // 16-bit
  writeStr(36, 'data');
  view.setUint32(40, dataSize, true);

  const channels: Float32Array[] = [];
  for (let ch = 0; ch < numChannels; ch += 1) {
    channels.push(buffer.getChannelData(ch));
  }

  let offset = 44;
  for (let i = 0; i < numFrames; i += 1) {
    for (let ch = 0; ch < numChannels; ch += 1) {
      const sample = Math.max(-1, Math.min(1, channels[ch][i] ?? 0));
      view.setInt16(offset, sample < 0 ? sample * 0x8000 : sample * 0x7fff, true);
      offset += 2;
    }
  }

  return new Blob([arrayBuffer], { type: 'audio/wav' });
}

function schedulePluck(
  ctx: OfflineAudioContext,
  dest: AudioNode,
  freq: number,
  time: number,
  duration: number,
  gainAmount: number,
  type: OscillatorType = 'triangle',
): void {
  const osc = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const env = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, time);

  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(Math.min(4800, freq * 5.2), time);
  filter.frequency.exponentialRampToValueAtTime(Math.max(320, freq * 1.4), time + duration);

  env.gain.setValueAtTime(0.0001, time);
  env.gain.linearRampToValueAtTime(gainAmount, time + 0.012);
  env.gain.exponentialRampToValueAtTime(0.0001, time + duration);

  osc.connect(filter);
  filter.connect(env);
  env.connect(dest);

  osc.start(time);
  osc.stop(time + duration + 0.02);
}

function scheduleSoftKick(ctx: OfflineAudioContext, dest: AudioNode, time: number, level: number): void {
  const osc = ctx.createOscillator();
  const env = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(128, time);
  osc.frequency.exponentialRampToValueAtTime(44, time + 0.13);
  env.gain.setValueAtTime(0.0001, time);
  env.gain.linearRampToValueAtTime(level, time + 0.006);
  env.gain.exponentialRampToValueAtTime(0.0001, time + 0.17);
  osc.connect(env);
  env.connect(dest);
  osc.start(time);
  osc.stop(time + 0.19);
}

function scheduleShaker(
  ctx: OfflineAudioContext,
  dest: AudioNode,
  noiseBuffer: AudioBuffer,
  time: number,
  level: number,
): void {
  const src = ctx.createBufferSource();
  src.buffer = noiseBuffer;
  const hp = ctx.createBiquadFilter();
  hp.type = 'highpass';
  hp.frequency.setValueAtTime(5500, time);
  const env = ctx.createGain();
  env.gain.setValueAtTime(0.0001, time);
  env.gain.linearRampToValueAtTime(level, time + 0.004);
  env.gain.exponentialRampToValueAtTime(0.0001, time + 0.055);
  src.connect(hp);
  hp.connect(env);
  env.connect(dest);
  src.start(time);
  src.stop(time + 0.065);
}

function createNoiseBuffer(ctx: OfflineAudioContext, sampleRate: number): AudioBuffer {
  const len = Math.floor(sampleRate * 0.08);
  const buf = ctx.createBuffer(1, len, sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i += 1) {
    data[i] = Math.random() * 2 - 1;
  }
  return buf;
}

export async function synthesizeMusicBed(
  preset: Exclude<PromoMusicPresetId, 'none' | 'custom'>,
  durationSec: number,
  sampleRate = 48000,
): Promise<AudioBuffer> {
  const safeDuration = Math.max(1, durationSec);
  const totalSamples = Math.ceil(safeDuration * sampleRate);
  const ctx = new OfflineAudioContext(2, totalSamples, sampleRate);

  const master = ctx.createGain();
  master.gain.setValueAtTime(0.85, 0);
  master.connect(ctx.destination);

  const noiseBuf = createNoiseBuffer(ctx, sampleRate);

  if (preset === 'ethio-groove') {
    // Tizita major pentatonic (C D E G A) inspired warm Ethiopian groove at 104 BPM
    const bpm = 104;
    const step = 60 / bpm / 2; // eighth note
    const melody = [
      261.63, 329.63, 392.0, 440.0, 392.0, 329.63, 293.66, 329.63,
      523.25, 440.0, 392.0, 329.63, 293.66, 392.0, 329.63, 261.63,
    ];
    const bass = [130.81, 130.81, 98.0, 98.0, 110.0, 110.0, 146.83, 98.0];

    const totalSteps = Math.ceil(safeDuration / step);
    for (let i = 0; i < totalSteps; i += 1) {
      const t = i * step;
      if (t >= safeDuration) break;

      const melFreq = melody[i % melody.length];
      if (i % 2 === 0 || i % 8 === 3 || i % 8 === 7) {
        schedulePluck(ctx, master, melFreq, t, step * 1.9, 0.14, 'triangle');
      }
      if (i % 4 === 0) {
        const bFreq = bass[Math.floor(i / 4) % bass.length];
        schedulePluck(ctx, master, bFreq, t, step * 3.6, 0.18, 'sine');
      }
      if (i % 4 === 0 || i % 8 === 6) {
        scheduleSoftKick(ctx, master, t, 0.2);
      }
      if (i % 2 === 1) {
        scheduleShaker(ctx, master, noiseBuf, t, 0.045);
      }
    }
  } else if (preset === 'upbeat-tech') {
    // Crisp modern startup pulse at 118 BPM
    const bpm = 118;
    const step = 60 / bpm / 2;
    const chords = [
      [261.63, 329.63, 392.0],
      [220.0, 261.63, 329.63],
      [174.61, 220.0, 261.63],
      [196.0, 246.94, 293.66],
    ];
    const arpOrder = [0, 1, 2, 1, 2, 0, 1, 2];
    const totalSteps = Math.ceil(safeDuration / step);

    for (let i = 0; i < totalSteps; i += 1) {
      const t = i * step;
      if (t >= safeDuration) break;
      const chord = chords[Math.floor(i / 8) % chords.length];
      const noteFreq = chord[arpOrder[i % arpOrder.length]] * (i % 8 === 6 ? 2 : 1);
      schedulePluck(ctx, master, noteFreq, t, step * 1.4, 0.11, 'triangle');

      if (i % 8 === 0) {
        for (const f of chord) {
          schedulePluck(ctx, master, f * 0.5, t, step * 7.5, 0.06, 'sine');
        }
      }
      if (i % 4 === 0) {
        scheduleSoftKick(ctx, master, t, 0.22);
      }
      if (i % 2 === 1) {
        scheduleShaker(ctx, master, noiseBuf, t, 0.05);
      }
    }
  } else {
    // Calm Lo-Fi warm chords at 86 BPM
    const bpm = 86;
    const beat = 60 / bpm;
    const chords = [
      [220.0, 261.63, 329.63, 392.0],
      [174.61, 220.0, 261.63, 329.63],
      [196.0, 246.94, 293.66, 392.0],
      [164.81, 196.0, 246.94, 293.66],
    ];
    const totalBeats = Math.ceil(safeDuration / beat);
    for (let b = 0; b < totalBeats; b += 1) {
      const t = b * beat;
      if (t >= safeDuration) break;
      if (b % 4 === 0) {
        const chord = chords[Math.floor(b / 4) % chords.length];
        chord.forEach((f, idx) => {
          schedulePluck(ctx, master, f, t + idx * 0.025, beat * 3.8, 0.075, 'sine');
        });
      }
      if (b % 2 === 0) {
        scheduleSoftKick(ctx, master, t, 0.14);
      } else {
        scheduleShaker(ctx, master, noiseBuf, t, 0.03);
      }
    }
  }

  return ctx.startRendering();
}

const CC0_SFX_URLS: Partial<Record<PromoSfxKind, string>> = {
  tap: '/sfx/promo/click.ogg',
  tick: '/sfx/promo/tick.ogg',
  smsPop: '/sfx/promo/pop.ogg',
  whoosh: '/sfx/promo/whoosh.ogg',
  impact: '/sfx/promo/impact.ogg',
  riser: '/sfx/promo/riser.ogg',
  chime: '/sfx/promo/ding.ogg',
  success: '/sfx/promo/success.ogg',
  alert: '/sfx/promo/alert.ogg',
  typing: '/sfx/promo/typing.ogg',
};

const CC0_SFX_DEFAULT_GAIN: Partial<Record<PromoSfxKind, number>> = {
  tap: 0.24,
  tick: 0.2,
  smsPop: 0.26,
  whoosh: 0.24,
  impact: 0.34,
  riser: 0.22,
  chime: 0.26,
  success: 0.28,
  alert: 0.22,
  typing: 0.2,
};

const SOUND_CN_PROMO_FALLBACK: Partial<Record<PromoSfxKind, UiSoundKind>> = {
  tap: 'tap',
  tick: 'tick',
  smsPop: 'pop',
  chime: 'chime',
  success: 'success',
  alert: 'warning',
};

let cc0SfxCachePromise: Promise<Partial<Record<PromoSfxKind, AudioBuffer>>> | null = null;
let cc0SfxCacheRate = 0;

export async function preloadPromoSfxSamples(
  sampleRate = 48000,
): Promise<Partial<Record<PromoSfxKind, AudioBuffer>>> {
  if (typeof window === 'undefined' || typeof OfflineAudioContext === 'undefined') {
    return {};
  }
  if (cc0SfxCachePromise && cc0SfxCacheRate === sampleRate) {
    return cc0SfxCachePromise;
  }

  cc0SfxCacheRate = sampleRate;
  cc0SfxCachePromise = (async () => {
    const decodeCtx = new OfflineAudioContext(1, Math.max(1, Math.floor(sampleRate * 0.1)), sampleRate);
    const out: Partial<Record<PromoSfxKind, AudioBuffer>> = {};
    const entries = Object.entries(CC0_SFX_URLS) as Array<[PromoSfxKind, string]>;

    await Promise.all(
      entries.map(async ([kind, url]) => {
        if (typeof fetch === 'function') {
          try {
            const resp = await fetch(url);
            if (resp.ok) {
              const arr = await resp.arrayBuffer();
              const decoded = await decodeCtx.decodeAudioData(arr.slice(0));
              if (decoded && decoded.length > 0) {
                out[kind] = decoded;
                return;
              }
            }
          } catch {
            // Fall through to inline soundcn CC0 MP3 fallback
          }
        }
        const soundCnKind = SOUND_CN_PROMO_FALLBACK[kind];
        if (soundCnKind) {
          const mp3Buf = await decodeSoundCnToOfflineBuffer(decodeCtx, soundCnKind);
          if (mp3Buf) {
            out[kind] = mp3Buf;
          }
        }
      }),
    );

    return out;
  })();

  return cc0SfxCachePromise;
}

function scheduleUiSfxCue(
  ctx: OfflineAudioContext,
  dest: AudioNode,
  timeSec: number,
  kind: PromoSfxKind,
  gainScale = 1,
  cc0Samples?: Partial<Record<PromoSfxKind, AudioBuffer>>,
) {
  const safeScale = Math.max(0.05, Math.min(1.2, gainScale));
  const sampleBuf = cc0Samples?.[kind];
  if (sampleBuf) {
    // Normalize buffer peak so CC0 studio samples never clip or overpower voice narration
    let peak = 0;
    const ch0 = sampleBuf.getChannelData(0);
    for (let i = 0; i < ch0.length; i += 4) {
      const v = Math.abs(ch0[i]);
      if (v > peak) peak = v;
    }
    const normFactor = peak > 0.01 ? 1 / peak : 1;
    const baseTarget = CC0_SFX_DEFAULT_GAIN[kind] ?? 0.24;

    const src = ctx.createBufferSource();
    src.buffer = sampleBuf;
    const g = ctx.createGain();
    g.gain.setValueAtTime(Math.min(0.9, baseTarget * safeScale * normFactor), timeSec);
    src.connect(g);
    g.connect(dest);
    src.start(timeSec);
    return;
  }

  if (kind === 'tick') {
    // Crisp high-frequency counter/scroll tick fallback
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(2400, timeSec);
    osc.frequency.exponentialRampToValueAtTime(920, timeSec + 0.018);
    gain.gain.setValueAtTime(0.0001, timeSec);
    gain.gain.linearRampToValueAtTime(0.13 * safeScale, timeSec + 0.002);
    gain.gain.exponentialRampToValueAtTime(0.0001, timeSec + 0.025);
    osc.connect(gain);
    gain.connect(dest);
    osc.start(timeSec);
    osc.stop(timeSec + 0.03);
    return;
  }

  if (kind === 'riser') {
    // Filtered upward noise/tone swell fallback before scene impacts
    const dur = 0.6;
    const bufLen = Math.max(1, Math.floor(ctx.sampleRate * dur));
    const noiseBuf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
    const ch = noiseBuf.getChannelData(0);
    let seed = 4242;
    for (let i = 0; i < bufLen; i++) {
      seed = (seed * 16807) % 2147483647;
      ch[i] = (seed / 1073741823.5) - 1;
    }
    const src = ctx.createBufferSource();
    src.buffer = noiseBuf;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(240, timeSec);
    filter.frequency.exponentialRampToValueAtTime(2200, timeSec + dur);
    filter.Q.setValueAtTime(2.2, timeSec);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, timeSec);
    gain.gain.exponentialRampToValueAtTime(0.16 * safeScale, timeSec + dur * 0.9);
    gain.gain.linearRampToValueAtTime(0.0001, timeSec + dur);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(dest);
    src.start(timeSec);
    return;
  }

  if (kind === 'typing') {
    // Rapid 5-key mechanical keyboard burst fallback
    for (let k = 0; k < 5; k++) {
      const t = timeSec + k * 0.095;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(1600 + (k % 3) * 260, t);
      osc.frequency.exponentialRampToValueAtTime(480, t + 0.022);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.11 * safeScale, t + 0.002);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.028);
      osc.connect(gain);
      gain.connect(dest);
      osc.start(t);
      osc.stop(t + 0.032);
    }
    return;
  }

  if (kind === 'tap') {
    // Crisp tactile glass touch click (~1850Hz -> 620Hz transient)
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(1850, timeSec);
    osc.frequency.exponentialRampToValueAtTime(520, timeSec + 0.032);
    gain.gain.setValueAtTime(0.0001, timeSec);
    gain.gain.linearRampToValueAtTime(0.16 * safeScale, timeSec + 0.003);
    gain.gain.exponentialRampToValueAtTime(0.0001, timeSec + 0.042);
    osc.connect(gain);
    gain.connect(dest);
    osc.start(timeSec);
    osc.stop(timeSec + 0.05);
    return;
  }

  if (kind === 'vibrate') {
    // Realistic smartphone double haptic buzz (142Hz + 284Hz modulated motor hum)
    const bursts = [0, 0.16];
    for (const offset of bursts) {
      const start = timeSec + offset;
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      osc1.type = 'sawtooth';
      osc2.type = 'triangle';
      osc1.frequency.setValueAtTime(142, start);
      osc2.frequency.setValueAtTime(284, start);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(360, start);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(0.11 * safeScale, start + 0.012);
      gain.gain.setValueAtTime(0.10 * safeScale, start + 0.095);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.125);
      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(gain);
      gain.connect(dest);
      osc1.start(start);
      osc2.start(start);
      osc1.stop(start + 0.135);
      osc2.stop(start + 0.135);
    }
    return;
  }

  if (kind === 'dtmf') {
    // Authentic dual-tone smartphone keypad dial tone (deterministic tone variety by timestamp)
    const pairs: ReadonlyArray<[number, number]> = [
      [697, 1209],
      [770, 1336],
      [852, 1477],
      [941, 1336],
    ];
    const [lowF, highF] = pairs[Math.floor(timeSec * 10) % pairs.length];
    for (const freq of [lowF, highF]) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, timeSec);
      gain.gain.setValueAtTime(0.0001, timeSec);
      gain.gain.linearRampToValueAtTime(0.085 * safeScale, timeSec + 0.006);
      gain.gain.setValueAtTime(0.08 * safeScale, timeSec + 0.062);
      gain.gain.exponentialRampToValueAtTime(0.0001, timeSec + 0.085);
      osc.connect(gain);
      gain.connect(dest);
      osc.start(timeSec);
      osc.stop(timeSec + 0.095);
    }
    return;
  }

  if (kind === 'callConnect') {
    // Crisp phone pickup / call connected confirmation chirp (523Hz -> 784Hz)
    const notes = [
      { freq: 523.25, offset: 0, dur: 0.09 },
      { freq: 783.99, offset: 0.075, dur: 0.19 },
    ];
    for (const n of notes) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(n.freq, timeSec + n.offset);
      gain.gain.setValueAtTime(0.0001, timeSec + n.offset);
      gain.gain.linearRampToValueAtTime(0.13 * safeScale, timeSec + n.offset + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, timeSec + n.offset + n.dur);
      osc.connect(gain);
      gain.connect(dest);
      osc.start(timeSec + n.offset);
      osc.stop(timeSec + n.offset + n.dur + 0.02);
    }
    return;
  }

  if (kind === 'smsPop') {
    // Modern smartphone notification bubble pop (fast upward pitch bend + soft sparkle)
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(360, timeSec);
    osc.frequency.exponentialRampToValueAtTime(980, timeSec + 0.065);
    gain.gain.setValueAtTime(0.0001, timeSec);
    gain.gain.linearRampToValueAtTime(0.17 * safeScale, timeSec + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, timeSec + 0.14);
    osc.connect(gain);
    gain.connect(dest);
    osc.start(timeSec);
    osc.stop(timeSec + 0.16);
    return;
  }

  if (kind === 'cameraShutter') {
    // Crisp smartphone screenshot / camera shutter snap (bandpass noise burst + mechanical click)
    const bufLen = Math.max(1, Math.floor(ctx.sampleRate * 0.07));
    const noiseBuf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
    const ch = noiseBuf.getChannelData(0);
    for (let i = 0; i < bufLen; i++) {
      ch[i] = (Math.sin(i * 12.9898) * 43758.5453) % 1;
    }
    const src = ctx.createBufferSource();
    src.buffer = noiseBuf;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(2400, timeSec);
    filter.Q.setValueAtTime(1.4, timeSec);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, timeSec);
    gain.gain.linearRampToValueAtTime(0.18 * safeScale, timeSec + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.0001, timeSec + 0.065);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(dest);
    src.start(timeSec);
    return;
  }

  if (kind === 'whoosh') {
    // Smooth cinema air whoosh for ShotCraft camera glides & card deals
    const dur = 0.28;
    const bufLen = Math.max(1, Math.floor(ctx.sampleRate * dur));
    const noiseBuf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
    const ch = noiseBuf.getChannelData(0);
    let seed = 1337;
    for (let i = 0; i < bufLen; i++) {
      seed = (seed * 16807) % 2147483647;
      ch[i] = (seed / 1073741823.5) - 1;
    }
    const src = ctx.createBufferSource();
    src.buffer = noiseBuf;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(280, timeSec);
    filter.frequency.exponentialRampToValueAtTime(1650, timeSec + dur * 0.65);
    filter.frequency.exponentialRampToValueAtTime(420, timeSec + dur);
    filter.Q.setValueAtTime(1.8, timeSec);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, timeSec);
    gain.gain.linearRampToValueAtTime(0.14 * safeScale, timeSec + dur * 0.45);
    gain.gain.exponentialRampToValueAtTime(0.0001, timeSec + dur);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(dest);
    src.start(timeSec);
    return;
  }

  if (kind === 'impact') {
    // Tight cinema sub-bass thump for ShotCraft crash-zoom punches
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(135, timeSec);
    osc.frequency.exponentialRampToValueAtTime(38, timeSec + 0.22);
    gain.gain.setValueAtTime(0.0001, timeSec);
    gain.gain.linearRampToValueAtTime(0.24 * safeScale, timeSec + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, timeSec + 0.28);
    osc.connect(gain);
    gain.connect(dest);
    osc.start(timeSec);
    osc.stop(timeSec + 0.3);
    return;
  }

  if (kind === 'chime') {
    // Warm modern notification chime (G5 -> C6)
    const notes = [
      { freq: 783.99, offset: 0, dur: 0.22 },
      { freq: 1046.5, offset: 0.09, dur: 0.34 },
    ];
    for (const n of notes) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(n.freq, timeSec + n.offset);
      gain.gain.setValueAtTime(0.0001, timeSec + n.offset);
      gain.gain.linearRampToValueAtTime(0.14 * safeScale, timeSec + n.offset + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, timeSec + n.offset + n.dur);
      osc.connect(gain);
      gain.connect(dest);
      osc.start(timeSec + n.offset);
      osc.stop(timeSec + n.offset + n.dur + 0.02);
    }
    return;
  }

  if (kind === 'ring') {
    // Subtle dual-pulse incoming phone ringtone (gentle harmonic double burst)
    const pulses = [0, 0.24];
    for (const pOffset of pulses) {
      for (const freq of [659.25, 880.0]) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, timeSec + pOffset);
        gain.gain.setValueAtTime(0.0001, timeSec + pOffset);
        gain.gain.linearRampToValueAtTime(0.08 * safeScale, timeSec + pOffset + 0.015);
        gain.gain.setValueAtTime(0.075 * safeScale, timeSec + pOffset + 0.12);
        gain.gain.exponentialRampToValueAtTime(0.0001, timeSec + pOffset + 0.18);
        osc.connect(gain);
        gain.connect(dest);
        osc.start(timeSec + pOffset);
        osc.stop(timeSec + pOffset + 0.2);
      }
    }
    return;
  }

  if (kind === 'alert') {
    // Crisp subtle attention double-ping for emergency shortcut scene
    const pings = [
      { freq: 987.77, offset: 0 },
      { freq: 1174.66, offset: 0.13 },
    ];
    for (const p of pings) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(p.freq, timeSec + p.offset);
      gain.gain.setValueAtTime(0.0001, timeSec + p.offset);
      gain.gain.linearRampToValueAtTime(0.11 * safeScale, timeSec + p.offset + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, timeSec + p.offset + 0.14);
      osc.connect(gain);
      gain.connect(dest);
      osc.start(timeSec + p.offset);
      osc.stop(timeSec + p.offset + 0.16);
    }
    return;
  }

  // 'success': uplifting 3-note brand finish chime (C5 -> E5 -> G5 -> C6)
  const arpeggio = [
    { freq: 523.25, offset: 0, dur: 0.24 },
    { freq: 659.25, offset: 0.065, dur: 0.26 },
    { freq: 783.99, offset: 0.13, dur: 0.3 },
    { freq: 1046.5, offset: 0.195, dur: 0.42 },
  ];
  for (const note of arpeggio) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(note.freq, timeSec + note.offset);
    gain.gain.setValueAtTime(0.0001, timeSec + note.offset);
    gain.gain.linearRampToValueAtTime(0.095 * safeScale, timeSec + note.offset + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, timeSec + note.offset + note.dur);
    osc.connect(gain);
    gain.connect(dest);
    osc.start(timeSec + note.offset);
    osc.stop(timeSec + note.offset + note.dur + 0.03);
  }
}

export interface MixPromoAudioOptions {
  durationSec: number;
  musicPreset: PromoMusicPresetId;
  customMusicBuffer: AudioBuffer | null;
  musicVolume: number; // 0..1
  narrationBuffer: AudioBuffer | null;
  scheduledNarrationClips?: ScheduledNarrationClip[] | null;
  narrationVolume: number; // 0..1
  autoDuck: boolean;
  sfxEvents?: ReadonlyArray<{
    timeSec: number;
    kind: PromoSfxKind;
    gain?: number;
  }>;
  sfxVolume?: number; // 0..1
  sampleRate?: number;
}

export async function mixPromoAudioToBuffer(options: MixPromoAudioOptions): Promise<AudioBuffer | null> {
  const {
    durationSec,
    musicPreset,
    customMusicBuffer,
    musicVolume,
    narrationBuffer,
    scheduledNarrationClips,
    narrationVolume,
    autoDuck,
    sfxEvents,
    sfxVolume = 0.52,
    sampleRate = 48000,
  } = options;

  const activeClips =
    scheduledNarrationClips && scheduledNarrationClips.length > 0 ? scheduledNarrationClips : null;
  const hasMusic =
    musicVolume > 0.005 &&
    (musicPreset === 'custom' ? Boolean(customMusicBuffer) : musicPreset !== 'none');
  const hasNarration = narrationVolume > 0.005 && (Boolean(activeClips) || Boolean(narrationBuffer));
  const hasSfx = Boolean(sfxEvents && sfxEvents.length > 0 && sfxVolume > 0.005);

  if (!hasMusic && !hasNarration && !hasSfx) return null;

  const safeDuration = Math.max(0.5, durationSec);
  const totalSamples = Math.ceil(safeDuration * sampleRate);

  let musicBuffer: AudioBuffer | null = null;
  if (hasMusic) {
    if (musicPreset === 'custom') {
      musicBuffer = customMusicBuffer;
    } else if (musicPreset !== 'none') {
      musicBuffer = await synthesizeMusicBed(musicPreset, safeDuration, sampleRate);
    }
  }

  const offline = new OfflineAudioContext(2, totalSamples, sampleRate);

  // Build normalized clip list for both narration playback and exact RMS auto-ducking
  const narrationPlacements: ScheduledNarrationClip[] = activeClips
    ? activeClips
    : narrationBuffer
      ? [{ startSec: PROMO_CONTINUOUS_VOICE_LEAD_IN_SEC, buffer: narrationBuffer }]
      : [];

  // Schedule music with loop, fade-in/out, and automatic ducking aligned to exact narration timestamps
  if (musicBuffer && musicVolume > 0.005) {
    const musicGain = offline.createGain();
    const fadeIn = Math.min(0.6, safeDuration * 0.15);
    const fadeOut = Math.min(1.2, safeDuration * 0.25);
    const baseGain = Math.max(0.0001, Math.min(1, musicVolume));

    musicGain.gain.setValueAtTime(0.0001, 0);
    musicGain.gain.linearRampToValueAtTime(baseGain, fadeIn);

    if (autoDuck && hasNarration && narrationPlacements.length > 0) {
      const winSec = 0.08;
      const duckedGain = Math.max(0.0001, baseGain * 0.28);
      const fadeOutStart = Math.max(fadeIn, safeDuration - fadeOut);

      for (let t = fadeIn; t < fadeOutStart; t += winSec) {
        let rms = 0;
        for (const item of narrationPlacements) {
          const localSec = t - item.startSec;
          if (localSec < 0 || localSec >= item.buffer.duration) continue;
          const ch0 = item.buffer.getChannelData(0);
          const winSamples = Math.max(1, Math.floor(item.buffer.sampleRate * winSec));
          const startIdx = Math.floor(localSec * item.buffer.sampleRate);
          const endIdx = Math.min(ch0.length, startIdx + winSamples);
          if (endIdx <= startIdx) continue;
          let sumSq = 0;
          for (let s = startIdx; s < endIdx; s += 1) {
            sumSq += ch0[s] * ch0[s];
          }
          const clipRms = Math.sqrt(sumSq / (endIdx - startIdx));
          if (clipRms > rms) rms = clipRms;
        }
        const target = rms > 0.018 ? duckedGain : baseGain;
        musicGain.gain.setTargetAtTime(target, t, 0.08);
      }
    }

    const fadeOutStart = Math.max(fadeIn, safeDuration - fadeOut);
    musicGain.gain.setValueAtTime(baseGain, fadeOutStart);
    musicGain.gain.linearRampToValueAtTime(0.0001, safeDuration);
    musicGain.connect(offline.destination);

    let offset = 0;
    const clipLen = Math.max(0.25, musicBuffer.duration);
    while (offset < safeDuration) {
      const src = offline.createBufferSource();
      src.buffer = musicBuffer;
      src.connect(musicGain);
      src.start(offset);
      offset += clipLen;
    }
  }

  // Schedule narration clips at their exact synced timestamps
  if (hasNarration && narrationPlacements.length > 0) {
    const narGain = offline.createGain();
    narGain.gain.setValueAtTime(Math.max(0.0001, Math.min(1.25, narrationVolume)), 0);
    narGain.connect(offline.destination);

    for (const item of narrationPlacements) {
      if (item.startSec >= safeDuration) continue;
      const src = offline.createBufferSource();
      src.buffer = item.buffer;
      src.connect(narGain);
      src.start(Math.max(0, item.startSec));
    }
  }

  let cc0Samples: Partial<Record<PromoSfxKind, AudioBuffer>> = {};
  if (hasSfx) {
    cc0Samples = await preloadPromoSfxSamples(sampleRate);
  }

  // Schedule CC0 studio + phone UI SFX cues (impacts, whooshes, ticks, rings, alerts & finish chimes)
  if (hasSfx && sfxEvents) {
    const sfxMaster = offline.createGain();
    // Gently keep SFX below narration so voice remains crystal clear
    const sfxLevel = Math.max(0.0001, Math.min(0.85, sfxVolume * (hasNarration ? 0.68 : 0.92)));
    sfxMaster.gain.setValueAtTime(sfxLevel, 0);
    sfxMaster.connect(offline.destination);

    for (const ev of sfxEvents) {
      if (ev.timeSec < 0 || ev.timeSec >= safeDuration - 0.05) continue;
      scheduleUiSfxCue(offline, sfxMaster, ev.timeSec, ev.kind, ev.gain ?? 1, cc0Samples);
    }
  }

  return offline.startRendering();
}

export interface SupportedWebCodecsAudio {
  muxerCodec: 'aac' | 'opus';
  encoderConfig: AudioEncoderConfig;
}

export async function findSupportedWebCodecsAudio(
  sampleRate = 48000,
  numberOfChannels = 2,
): Promise<SupportedWebCodecsAudio | null> {
  if (typeof AudioEncoder === 'undefined' || typeof AudioData === 'undefined') {
    return null;
  }

  const candidates: Array<{ muxerCodec: 'aac' | 'opus'; codec: string; bitrate: number }> = [
    { muxerCodec: 'aac', codec: 'mp4a.40.2', bitrate: 128_000 },
    { muxerCodec: 'opus', codec: 'opus', bitrate: 128_000 },
  ];

  for (const cand of candidates) {
    try {
      const cfg: AudioEncoderConfig = {
        codec: cand.codec,
        sampleRate,
        numberOfChannels,
        bitrate: cand.bitrate,
      };
      const support = await AudioEncoder.isConfigSupported(cfg);
      if (support.supported) {
        return { muxerCodec: cand.muxerCodec, encoderConfig: cfg };
      }
    } catch {
      // try next codec
    }
  }
  return null;
}

export async function encodeAudioBufferToMuxer(
  audioBuffer: AudioBuffer,
  audioConfig: SupportedWebCodecsAudio,
  onChunk: (chunk: EncodedAudioChunk, meta?: EncodedAudioChunkMetadata) => void,
): Promise<void> {
  let encoderError: Error | null = null;
  const encoder = new AudioEncoder({
    output: (chunk, meta) => {
      onChunk(chunk, meta);
    },
    error: (err) => {
      encoderError = err instanceof Error ? err : new Error(String(err));
    },
  });

  encoder.configure(audioConfig.encoderConfig);

  const sampleRate = audioBuffer.sampleRate;
  const numChannels = Math.min(2, Math.max(1, audioBuffer.numberOfChannels));
  const totalFrames = audioBuffer.length;
  const chunkFrames = 4096;

  const left = audioBuffer.getChannelData(0);
  const right = numChannels > 1 ? audioBuffer.getChannelData(1) : left;

  try {
    for (let offset = 0; offset < totalFrames; offset += chunkFrames) {
      if (encoderError) throw encoderError;
      const frameCount = Math.min(chunkFrames, totalFrames - offset);
      const planar = new Float32Array(frameCount * numChannels);
      planar.set(left.subarray(offset, offset + frameCount), 0);
      if (numChannels > 1) {
        planar.set(right.subarray(offset, offset + frameCount), frameCount);
      }

      const audioData = new AudioData({
        format: 'f32-planar',
        sampleRate,
        numberOfFrames: frameCount,
        numberOfChannels: numChannels,
        timestamp: Math.round((offset / sampleRate) * 1_000_000),
        data: planar,
      });
      try {
        encoder.encode(audioData);
      } finally {
        audioData.close();
      }

      if (encoder.encodeQueueSize > 16) {
        await new Promise((r) => window.setTimeout(r, 4));
      }
    }

    await encoder.flush();
    if (encoderError) throw encoderError;
  } finally {
    try {
      if (encoder.state !== 'closed') encoder.close();
    } catch {
      // ignore close error
    }
  }
}
