export type AmharicDeliveryStyle = 'natural' | 'expressive' | 'dramatic' | 'energetic';

export const AMHARIC_DELIVERY_STYLES: ReadonlyArray<{
  id: AmharicDeliveryStyle;
  label: string;
  hint: string;
  recommendedStability: number;
  ssmlRate: string;
  ssmlPitch: string;
  breakMs: number;
}> = [
  {
    id: 'natural',
    label: 'Natural Pacing',
    hint: 'Pure Fidel, clean micro-breaths & pitch drops',
    recommendedStability: 0.44,
    ssmlRate: '0%',
    ssmlPitch: '0st',
    breakMs: 450,
  },
  {
    id: 'expressive',
    label: 'Expressive Story',
    hint: 'Warm breaths, vocal stress & rising intonation',
    recommendedStability: 0.36,
    ssmlRate: '-4%',
    ssmlPitch: '+1st',
    breakMs: 550,
  },
  {
    id: 'dramatic',
    label: 'Dramatic Pause',
    hint: 'Deliberate hesitations (...) & deeper pitch',
    recommendedStability: 0.32,
    ssmlRate: '-8%',
    ssmlPitch: '-2st',
    breakMs: 650,
  },
  {
    id: 'energetic',
    label: 'Energetic Promo',
    hint: 'Crisp punchy hooks with exclamation lifts',
    recommendedStability: 0.34,
    ssmlRate: '+6%',
    ssmlPitch: '+2st',
    breakMs: 400,
  },
];

const AMHARIC_ONES = [
  'ዜሮ',
  'አንድ',
  'ሁለት',
  'ሦስት',
  'አራት',
  'አምስት',
  'ስድስት',
  'ሰባት',
  'ስምንት',
  'ዘጠኝ',
];

const AMHARIC_TENS = [
  '',
  'አሥር',
  'ሃያ',
  'ሰላሳ',
  'አርባ',
  'ሃምሳ',
  'ስድሳ',
  'ሰባ',
  'ሰማንያ',
  'ዘጠና',
];

const AMHARIC_TEENS = [
  'አሥር',
  'አሥራ አንድ',
  'አሥራ ሁለት',
  'አሥራ ሦስት',
  'አሥራ አራት',
  'አሥራ አምስት',
  'አሥራ ስድስት',
  'አሥራ ሰባት',
  'አሥራ ስምንት',
  'አሥራ ዘጠኝ',
];

/**
 * Converts non-negative integers (0..9999) into natural spoken Amharic Fidel words
 * so TTS engines apply genuine Ethiopian word stress instead of robotic digit reading.
 */
export function numberToAmharicWords(value: number): string {
  const n = Math.floor(Math.abs(value));
  if (!Number.isFinite(n) || n > 9999) {
    return String(value)
      .split('')
      .map((ch) => {
        const d = Number(ch);
        return Number.isInteger(d) && d >= 0 && d <= 9 ? AMHARIC_ONES[d] : ch;
      })
      .join(' ');
  }
  if (n < 10) return AMHARIC_ONES[n];
  if (n < 20) return AMHARIC_TEENS[n - 10];
  if (n < 100) {
    const t = Math.floor(n / 10);
    const o = n % 10;
    return o === 0 ? AMHARIC_TENS[t] : `${AMHARIC_TENS[t]} ${AMHARIC_ONES[o]}`;
  }
  if (n < 1000) {
    const h = Math.floor(n / 100);
    const rem = n % 100;
    const hPart = h === 1 ? 'መቶ' : `${AMHARIC_ONES[h]} መቶ`;
    return rem === 0 ? hPart : `${hPart} ${numberToAmharicWords(rem)}`;
  }
  const th = Math.floor(n / 1000);
  const rem = n % 1000;
  const thPart = th === 1 ? 'አንድ ሺህ' : `${AMHARIC_ONES[th]} ሺህ`;
  return rem === 0 ? thPart : `${thPart} ${numberToAmharicWords(rem)}`;
}

const LATIN_TO_AMHARIC_PHONETIC: ReadonlyArray<[RegExp, string]> = [
  [/\bDual[\s-]?SIM\b/gi, 'ባለ ሁለት ሲም'],
  [/\bCall\s+Analyzer\s*[-–]?\s*ETH\b/gi, 'ኮል አናላይዘር ኢትዮጵያ'],
  [/\bEthio\s+Telecom\b/gi, 'ኢትዮ ቴሌኮም'],
  [/\bSafaricom\b/gi, 'ሳፋሪኮም'],
  [/\bTelegram\b/gi, 'ቴሌግራም'],
  [/\bWhatsApp\b/gi, 'ዋትስአፕ'],
  [/\bAndroid\b/gi, 'አንድሮይድ'],
  [/\bUSSD\b/gi, 'ዩ ኤስ ኤስ ዲ'],
  [/\bPDF\b/gi, 'ፒ ዲ ኤፍ'],
  [/\bCSV\b/gi, 'ሲ ኤስ ቪ'],
  [/\bJSON\b/gi, 'ጄሰን'],
  [/\bSMS\b/gi, 'ኤስ ኤም ኤስ'],
  [/\bPIN\b/gi, 'ፒን'],
  [/\bSIM\b/gi, 'ሲም'],
  [/\bHR\b/gi, 'ኤች አር'],
  [/\bETB\b/gi, 'ብር'],
  [/\bVIP\b/gi, 'ቪ አይ ፒ'],
  [/\b24\s*\/\s*7\b/g, 'በቀን ሃያ አራት ሰዓት'],
];

/**
 * Replaces digits, percentages, time expressions, and common Latin tech acronyms
 * with pure Amharic Fidel phonetics so multilingual TTS models never break accent.
 */
export function convertAmharicNumbersAndAcronymsToFidel(input: string): string {
  let out = input;

  for (const [pattern, replacement] of LATIN_TO_AMHARIC_PHONETIC) {
    out = out.replace(pattern, replacement);
  }

  // Percentages like 50% -> ሃምሳ በመቶ
  out = out.replace(/(\d{1,4})\s*%/g, (_m, digits: string) => `${numberToAmharicWords(Number(digits))} በመቶ`);

  // Clock times like 9:45 or 8:00 -> ዘጠኝ ሰዓት ከአርባ አምስት / ስምንት ሰዓት
  out = out.replace(/\b(\d{1,2}):(\d{2})\b/g, (_m, hh: string, mm: string) => {
    const hNum = Number(hh);
    const mNum = Number(mm);
    if (mNum === 0) return `${numberToAmharicWords(hNum)} ሰዓት`;
    return `${numberToAmharicWords(hNum)} ሰዓት ከ${numberToAmharicWords(mNum)}`;
  });

  // Standalone numbers (e.g., 991, 907, 45, 2019) -> pure Fidel words
  out = out.replace(/\b(\d{1,4})\b/g, (_m, digits: string) => numberToAmharicWords(Number(digits)));

  return out;
}

/**
 * Applies Amharic TTS pacing, punctuation, breath marks, and optional expressive emphasis:
 * - Pure Fidel numbers & acronyms (no flat robotic digits or accent switching)
 * - Netela Serez (፣) micro-breaths before pivot conjunctions
 * - Arat Neteb (።) pitch drops + Western ? / ! triggers for neural intonation
 * - Optional dramatic ellipses (...) and tasteful vowel stretching for vocal emotion
 */
export function polishAmharicForExpressiveTts(
  script: string,
  style: AmharicDeliveryStyle = 'expressive',
): string {
  const lines = script.split(/\r?\n/);

  const polished = lines.map((rawLine) => {
    const trimmed = rawLine.trim();
    if (!trimmed) return '';

    let line = convertAmharicNumbersAndAcronymsToFidel(trimmed);

    // Replace traditional Ethiopic question mark ፧ with standard ? so neural models raise pitch
    line = line.replace(/፧/g, '?');
    // Normalize Ethiopic word-separator ፡ to clean space while keeping clauses distinct
    line = line.replace(/፡/g, ' ');
    // Normalize Western comma inside Amharic to Netela Serez (፣)
    line = line.replace(/,\s*/g, '፣ ');

    // Insert Netela Serez (፣) micro-breath before common clause pivots if not already punctuated
    line = line.replace(
      /(?<!^)(?<![፣፤።!?…—])\s+(ነገር ግን|ግን|ስለዚህ|ወዲያውኑ|በተጨማሪም|ከዚያም)/g,
      '፣ $1',
    );

    // Expressive / Dramatic pacing: add subtle hesitation ellipses on dramatic pivots
    if (style === 'dramatic' || style === 'expressive') {
      line = line.replace(/(ነገር ግን|ግን)(?!\.\.\.)(?=\s)/g, '$1...');
      if (style === 'dramatic') {
        line = line.replace(/፤\s*/g, '... ');
      }
    }

    // Tasteful vowel stretching for emotional emphasis words (only when not already stretched)
    if (style === 'expressive' || style === 'dramatic') {
      line = line.replace(/በጣም(?!ኣ)/g, 'በጣኣም');
      line = line.replace(/አስገራሚ(?!ኣ)/g, 'አስገራኣሚ');
    }

    // Detect Amharic question words without trailing ? and trigger rising pitch
    const looksLikeQuestion = /(?:እንዴት|ለምን|መቼ|ማን|ምን|ይሆን|ነው ወይ|አለፈ|ያውቃሉ)/.test(line);
    const hasEndPunct = /[።!?]$/.test(line);

    if (!hasEndPunct) {
      if (looksLikeQuestion) {
        line = `${line}?`;
      } else if (style === 'energetic') {
        line = `${line}!`;
      } else {
        line = `${line}።`;
      }
    } else if (style === 'energetic' && line.endsWith('።') && !looksLikeQuestion) {
      // Lift closing energy on energetic promo hooks & CTAs
      if (/(?:ይጫኑ|ይጀምሩ|ይሞክሩ|ያግኙ|ይላኩ|አዳነ|ተደሰተ|አሁኑኑ|ዛሬውኑ)/.test(line)) {
        line = `${line.slice(0, -1)}!`;
      }
    }

    return line.replace(/\s{2,}/g, ' ').trim();
  });

  return polished.join('\n').trim();
}

function escapeXml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * Builds valid SSML markup (<speak>, <prosody>, <break/>) for platforms that support
 * Amharic SSML (Azure Neural TTS, Google Cloud TTS, Amazon Polly).
 */
export function buildAmharicSsml(
  script: string,
  style: AmharicDeliveryStyle = 'expressive',
): string {
  const cfg =
    AMHARIC_DELIVERY_STYLES.find((s) => s.id === style) ?? AMHARIC_DELIVERY_STYLES[1];
  const polished = polishAmharicForExpressiveTts(script, style);
  const lines = polished
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  if (lines.length === 0) {
    return '<speak></speak>';
  }

  const body = lines
    .map((line) => {
      const escaped = escapeXml(line).replace(/\.\.\./g, '<break time="380ms"/>');
      return `  <prosody rate="${cfg.ssmlRate}" pitch="${cfg.ssmlPitch}">${escaped}</prosody>`;
    })
    .join(`\n  <break time="${cfg.breakMs}ms"/>\n`);

  return `<speak>\n${body}\n</speak>`;
}
