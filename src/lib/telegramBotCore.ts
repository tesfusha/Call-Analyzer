import {
  APP_CONTACT_EMAIL,
  APP_NAME,
  APP_TELEGRAM_HANDLE,
  APP_TELEGRAM_URL,
  APP_VERSION_NAME,
  LATEST_RELEASE_NOTES,
} from '@/src/lib/appInfo';
import type { CalendarLang } from '@/src/lib/ethiopianCalendar';
import { getFaqById, matchHelpFaq, type HelpFaqEntry } from '@/src/lib/helpBotFaq';

export type TelegramInlineButton =
  | { text: string; callback_data: string }
  | { text: string; url: string }
  | { text: string; web_app: { url: string } };

export type TelegramInlineKeyboardMarkup = {
  inline_keyboard: TelegramInlineButton[][];
};

export type TelegramReplyPayload = {
  text: string;
  parse_mode: 'HTML';
  disable_web_page_preview?: boolean;
  reply_markup?: TelegramInlineKeyboardMarkup;
};

export type TelegramBotCommandDef = {
  command: string;
  description: string;
};

export type FeedbackCategory = 'feedback' | 'bug' | 'feature';

export type GuideTopicId =
  | 'install'
  | 'sync'
  | 'alerts'
  | 'tariffs'
  | 'morning'
  | 'privacy';

export type ReleaseManifestInfo = {
  versionName: string;
  apkUrl?: string | null;
  notes?: string | null;
};

export type BotContextOptions = {
  lang: CalendarLang;
  firstName?: string;
  webAppUrl?: string;
  release?: ReleaseManifestInfo | null;
};

export const TELEGRAM_BOT_COMMANDS: TelegramBotCommandDef[] = [
  { command: 'start', description: 'Open main menu' },
  { command: 'guide', description: 'Step-by-step user guide' },
  { command: 'feedback', description: 'Send feedback, bug or idea' },
  { command: 'info', description: 'App info, version & APK' },
  { command: 'faq', description: 'Quick answers & FAQ' },
  { command: 'privacy', description: 'Privacy & security details' },
  { command: 'share', description: 'Share app with friends' },
  { command: 'lang', description: 'Switch English / Amharic' },
];

export function escapeTelegramHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function sanitizeHttpsUrl(raw: string | null | undefined): string | null {
  if (!raw) return null;
  try {
    const parsed = new URL(raw.trim());
    if (parsed.protocol !== 'https:') return null;
    return parsed.toString();
  } catch {
    return null;
  }
}

function buildMainMenuKeyboard(lang: CalendarLang, webAppUrl?: string): TelegramInlineKeyboardMarkup {
  const safeWebUrl = sanitizeHttpsUrl(webAppUrl);
  const isAm = lang === 'amharic';

  const rows: TelegramInlineButton[][] = [
    [
      { text: isAm ? '📖 መመሪያ' : '📖 User Guide', callback_data: 'cmd:guide' },
      { text: isAm ? '📱 መረጃ እና APK' : '📱 App & APK', callback_data: 'cmd:info' },
    ],
    [
      { text: isAm ? '💬 ድጋፍ እና አስተያየት' : '💬 Support & Feedback', callback_data: 'cmd:feedback' },
      { text: isAm ? '❓ ፈጣን ጥያቄዎች' : '❓ Quick FAQ', callback_data: 'cmd:faq' },
    ],
    [
      { text: isAm ? '📣 ለጓደኛ አጋራ' : '📣 Share App', callback_data: 'cmd:share' },
      {
        text: isAm ? '🇬🇧 English' : '🇪🇹 አማርኛ',
        callback_data: isAm ? 'lang:english' : 'lang:amharic',
      },
    ],
  ];

  if (safeWebUrl) {
    rows.push([
      {
        text: isAm ? '🌐 ዌብ መተግበሪያ ክፈት' : '🌐 Open Web App',
        web_app: { url: safeWebUrl },
      },
    ]);
  }

  return { inline_keyboard: rows };
}

export function buildWelcomeReply(opts: BotContextOptions): TelegramReplyPayload {
  const isAm = opts.lang === 'amharic';
  const cleanName = escapeTelegramHtml((opts.firstName ?? '').trim().slice(0, 40));
  const greeting = cleanName
    ? isAm
      ? `ሰላም <b>${cleanName}</b> 👋`
      : `Selam <b>${cleanName}</b> 👋`
    : isAm
      ? 'ሰላም 👋'
      : 'Selam 👋';

  const text = isAm
    ? [
        `🇪🇹 <b>${escapeTelegramHtml(APP_NAME)}</b>`,
        `${greeting}`,
        '',
        'ኦፊሴላዊ የድጋፍ፣ መመሪያ እና መረጃ ማዕከል።',
        'ከታች ይምረጡ ወይም ማንኛውንም ጥያቄ ይጻፉ 👇',
      ].join('\n')
    : [
        `🇪🇹 <b>${escapeTelegramHtml(APP_NAME)}</b>`,
        `${greeting}`,
        '',
        'Official Support, Guide &amp; Release Hub.',
        'Pick a section below or type any question 👇',
      ].join('\n');

  return {
    text,
    parse_mode: 'HTML',
    disable_web_page_preview: true,
    reply_markup: buildMainMenuKeyboard(opts.lang, opts.webAppUrl),
  };
}

export function buildGuideMenuReply(opts: BotContextOptions): TelegramReplyPayload {
  const isAm = opts.lang === 'amharic';
  const text = isAm
    ? [
        '📖 <b>የአጠቃቀም መመሪያ</b>',
        'ርዕስ ይምረጡ 👇',
      ].join('\n')
    : [
        '📖 <b>User Guide</b>',
        'Choose a topic below 👇',
      ].join('\n');

  return {
    text,
    parse_mode: 'HTML',
    reply_markup: {
      inline_keyboard: [
        [
          { text: isAm ? '📥 APK መጫን' : '📥 Install APK', callback_data: 'guide:install' },
          { text: isAm ? '📞 Sync & ፈቃዶች' : '📞 Dual-SIM Sync', callback_data: 'guide:sync' },
        ],
        [
          { text: isAm ? '🔔 ማሳወቂያ ችግር' : '🔔 Fix Alerts', callback_data: 'guide:alerts' },
          { text: isAm ? '💰 ETB & ፓኬጅ' : '💰 ETB & Bundles', callback_data: 'guide:tariffs' },
        ],
        [
          { text: isAm ? '☀️ 8 AM & በዓላት' : '☀️ 8 AM & Holidays', callback_data: 'guide:morning' },
          { text: isAm ? '🔒 ግላዊነት & PIN' : '🔒 Privacy & PIN', callback_data: 'guide:privacy' },
        ],
        [
          { text: isAm ? '⬅️ ተመለስ' : '⬅️ Back', callback_data: 'cmd:start' },
        ],
      ],
    },
  };
}

export function buildGuideTopicReply(topic: GuideTopicId, opts: BotContextOptions): TelegramReplyPayload {
  const isAm = opts.lang === 'amharic';

  const guides: Record<GuideTopicId, { en: string[]; am: string[] }> = {
    install: {
      en: [
        '📥 <b>Install Android APK</b>',
        '',
        `1. Download APK from <b>App &amp; APK</b> or ${escapeTelegramHtml(APP_TELEGRAM_HANDLE)}`,
        '2. Tap the <code>.apk</code> file to open it',
        '3. Allow <i>Install unknown apps</i> if prompted → <b>Install</b>',
        '4. Updating? Install directly on top — your data stays safe.',
      ],
      am: [
        '📥 <b>APK መጫኛ መመሪያ</b>',
        '',
        `1. ከ<b>መረጃ እና APK</b> ወይም ${escapeTelegramHtml(APP_TELEGRAM_HANDLE)} ያውርዱ`,
        '2. የወረደውን <code>.apk</code> ፋይል ይጫኑ',
        '3. <i>Install unknown apps</i> ከጠየቀ ይፍቀዱ → <b>Install</b>',
        '4. ሲያሻሽሉ በላዩ ላይ ይጫኑ — ዳታዎ አይጠፋም።',
      ],
    },
    sync: {
      en: [
        '📞 <b>Dual-SIM Sync &amp; Permissions</b>',
        '',
        '1. Allow <b>Call Logs</b> for automatic call sync',
        '2. Allow <b>Phone State</b> to split SIM 1 (ETC) &amp; SIM 2 (Safaricom)',
        '3. Allow <b>Contacts</b> so names &amp; multi-number contacts link',
        '4. Pull down on <b>Calls</b> anytime to refresh.',
      ],
      am: [
        '📞 <b>Dual-SIM Sync እና ፈቃዶች</b>',
        '',
        '1. <b>Call Logs</b> ይፍቀዱ — ጥሪዎች በራሳቸው ይገባሉ',
        '2. <b>Phone State</b> ይፍቀዱ — SIM 1 (ETC) እና SIM 2 (SFC) ይለያሉ',
        '3. <b>Contacts</b> ይፍቀዱ — ስሞች እና ባለ 2 ቁጥር ኮንታክቶች ይያያዛሉ',
        '4. በ<b>Calls</b> ገጽ ላይ ወደ ታች በመሳብ ያድሱ።',
      ],
    },
    alerts: {
      en: [
        '🔔 <b>Fix Alerts (Samsung / Tecno / Infinix / Xiaomi)</b>',
        '',
        '1. Open <b>Settings → Reminders</b> in the app',
        '2. Enable <b>Notifications</b> + <b>Exact Alarms</b>',
        '3. Set Battery to <b>Unrestricted / Don’t optimize</b>',
        '4. Turn on <b>Autostart</b> (Tecno/Infinix/Xiaomi)',
        '5. Check <b>Quiet Hours</b> is not muting the time.',
      ],
      am: [
        '🔔 <b>የማሳወቂያ ችግር መፍቻ</b>',
        '',
        '1. <b>Settings → Reminders</b> ይክፈቱ',
        '2. <b>Notifications</b> + <b>Exact Alarms</b> ያብሩ',
        '3. Battery → <b>Unrestricted / Don’t optimize</b> ያድርጉ',
        '4. ለ Tecno/Infinix/Xiaomi <b>Autostart</b> ያብሩ',
        '5. <b>Quiet Hours</b> ሰዓቱን እንዳልዘጋው ያረጋግጡ።',
      ],
    },
    tariffs: {
      en: [
        '💰 <b>Dual-SIM, Packages &amp; Ride Shortcuts</b>',
        '',
        '1. Open <b>Settings → SIM &amp; Tariffs</b>',
        '2. Set SIM labels (<code>ETC</code> / <code>SFC</code>) &amp; rate per min',
        '3. Choose <b>Per-Second</b> or <b>Per-Minute</b> billing',
        '4. Track SIM 1/SIM 2 minutes &amp; budgets in <b>Usage → Packages</b>',
        '5. Dial USSD, Ride (<code>8294</code>), Yango (<code>8610</code>) &amp; Delivery in <b>Usage → Carrier</b>.',
      ],
      am: [
        '💰 <b>Dual-SIM፣ ፓኬጆች እና ፈጣን ቁጥሮች</b>',
        '',
        '1. <b>Settings → SIM &amp; Tariffs</b> ይክፈቱ',
        '2. የSIM ስም (<code>ETC</code> / <code>SFC</code>) እና ዋጋ ያስገቡ',
        '3. <b>Per-Second</b> ወይም <b>Per-Minute</b> ይምረጡ',
        '4. የSIM 1/SIM 2 ደቂቃ እና በጀት በ<b>Usage → ፓኬጆች</b> ይከታተሉ',
        '5. USSD፣ ራይድ (<code>8294</code>)፣ ያንጎ (<code>8610</code>) እና ዴሊቨሪ በ<b>Usage → ኔትወርክ</b> ይደውሉ።',
      ],
    },
    morning: {
      en: [
        '☀️ <b>8:00 AM Recap &amp; Pre-Filled Holiday Wishes</b>',
        '',
        '• <b>Morning Recap (8 AM):</b> Quick summary of yesterday’s calls, talk time, ETB &amp; missed calls (no numbers shown).',
        '• <b>Quiet on 0 calls:</b> Skips silently if you had no calls.',
        '• <b>Instant Wishes &amp; Alerts Bell:</b> Pick any Ethiopian holiday and send pre-filled SMS, WhatsApp, Telegram or Instagram wishes in 1 tap.',
        '',
        '⚙️ Edit in <b>Settings → Reminders</b>.',
      ],
      am: [
        '☀️ <b>የጠዋት 2:00 ማጠቃለያ እና የበዓል ምኞቶች</b>',
        '',
        '• <b>የጠዋት ማጠቃለያ:</b> የትናንት ጥሪ ብዛት፣ ሰዓት፣ ETB እና ያልተመለሱ (ያለ ስልክ ቁጥር)።',
        '• <b>0 ጥሪ ሲሆን:</b> በዝምታ ያልፋል።',
        '• <b>ፈጣን የምኞት ማዕከል:</b> የኢትዮጵያ በዓላትን በመምረጥ በSMS፣ WhatsApp፣ Telegram ወይም Instagram የተዘጋጀ ምኞት በ1 ንክኪ ይላኩ።',
        '',
        '⚙️ ቅንብር: <b>Settings → Reminders</b>።',
      ],
    },
    privacy: {
      en: [
        '🔒 <b>Privacy, PIN &amp; Backups</b>',
        '',
        '• <b>100% On-Device:</b> Call logs &amp; contacts never leave your phone.',
        '• <b>App Lock:</b> 4-digit PIN + Fingerprint/Face in <b>Settings → Security</b>.',
        '• <b>Lock-Screen Safe:</b> Alerts show totals only, never names or numbers.',
        '• <b>Export Anytime:</b> JSON backup, CSV, or PDF in <b>Settings → Backup</b>.',
      ],
      am: [
        '🔒 <b>ግላዊነት፣ PIN እና ባክአፕ</b>',
        '',
        '• <b>100% በስልክዎ ብቻ:</b> የጥሪ ታሪክ እና ኮንታክቶች ከስልክዎ አይወጡም።',
        '• <b>PIN &amp; አሻራ:</b> በ<b>Settings → Security</b> ይቆልፉ።',
        '• <b>ደህንነቱ የተጠበቀ:</b> ማሳወቂያዎች ስም ወይም ቁጥር አያሳዩም።',
        '• <b>ባክአፕ:</b> JSON፣ CSV ወይም PDF በ<b>Settings → Backup</b>።',
      ],
    },
  };

  const lines = isAm ? guides[topic].am : guides[topic].en;
  return {
    text: lines.join('\n'),
    parse_mode: 'HTML',
    disable_web_page_preview: true,
    reply_markup: {
      inline_keyboard: [
        [
          { text: isAm ? '⬅️ መመሪያዎች' : '⬅️ All Guides', callback_data: 'cmd:guide' },
          { text: isAm ? '🐞 እገዛ ጠይቅ' : '🐞 Need Help?', callback_data: 'fb:bug' },
        ],
        [{ text: isAm ? '🏠 ዋና ማውጫ' : '🏠 Main Menu', callback_data: 'cmd:start' }],
      ],
    },
  };
}

export function buildFeedbackHubReply(opts: BotContextOptions): TelegramReplyPayload {
  const isAm = opts.lang === 'amharic';
  const text = isAm
    ? [
        '💬 <b>ድጋፍ እና አስተያየት</b>',
        '',
        'ምን መላክ ይፈልጋሉ? ከታች ይምረጡ (Screenshot መላክም ይችላሉ) 👇',
      ].join('\n')
    : [
        '💬 <b>Support &amp; Feedback</b>',
        '',
        'Choose an option below — messages &amp; screenshots go straight to our team 👇',
      ].join('\n');

  return {
    text,
    parse_mode: 'HTML',
    reply_markup: {
      inline_keyboard: [
        [{ text: isAm ? '💬 አስተያየት ላክ' : '💬 Send Feedback', callback_data: 'fb:feedback' }],
        [
          { text: isAm ? '🐞 ችግር ሪፖርት አድርግ' : '🐞 Report a Bug', callback_data: 'fb:bug' },
          { text: isAm ? '💡 አዲስ ሀሳብ' : '💡 Request Feature', callback_data: 'fb:feature' },
        ],
        [{ text: isAm ? '⬅️ ተመለስ' : '⬅️ Back', callback_data: 'cmd:start' }],
      ],
    },
  };
}

export function buildFaqMenuReply(opts: BotContextOptions): TelegramReplyPayload {
  const isAm = opts.lang === 'amharic';
  const text = isAm
    ? [
        '❓ <b>ፈጣን ጥያቄዎች (FAQ)</b>',
        '',
        'ከታች ይምረጡ ወይም የራስዎን ጥያቄ እዚህ ይጻፉ 👇',
      ].join('\n')
    : [
        '❓ <b>Quick FAQ</b>',
        '',
        'Tap a common question below, or type your own question in chat 👇',
      ].join('\n');

  return {
    text,
    parse_mode: 'HTML',
    reply_markup: {
      inline_keyboard: [
        [
          { text: isAm ? '📞 Dual-SIM Sync' : '📞 Dual-SIM Sync', callback_data: 'faq:sync-calls' },
          { text: isAm ? '💰 የETB ወጪ' : '💰 ETB Spend', callback_data: 'faq:sim-tariffs' },
        ],
        [
          { text: isAm ? '🔒 PIN & አሻራ' : '🔒 PIN & Biometrics', callback_data: 'faq:pin-lock' },
          { text: isAm ? '💾 ባክአፕ & PDF' : '💾 Backup & PDF', callback_data: 'faq:backup-export' },
        ],
        [
          { text: isAm ? '🔔 ማሳወቂያ ችግር' : '🔔 Missed Alerts', callback_data: 'guide:alerts' },
          { text: isAm ? '🗓️ የኢትዮጵያ ቀን' : '🗓️ Ethiopian Calendar', callback_data: 'faq:ethiopian-calendar' },
        ],
        [
          { text: isAm ? '💬 ቡድኑን ጠይቅ' : '💬 Ask Team', callback_data: 'cmd:feedback' },
          { text: isAm ? '⬅️ ተመለስ' : '⬅️ Back', callback_data: 'cmd:start' },
        ],
      ],
    },
  };
}

export function buildAppInfoReply(opts: BotContextOptions): TelegramReplyPayload {
  const isAm = opts.lang === 'amharic';
  const versionName = opts.release?.versionName?.trim() || APP_VERSION_NAME;
  const apkUrl = sanitizeHttpsUrl(opts.release?.apkUrl);
  const safeWebUrl = sanitizeHttpsUrl(opts.webAppUrl);

  const lines = isAm
    ? [
        `📱 <b>${escapeTelegramHtml(APP_NAME)}</b> · <code>v${escapeTelegramHtml(versionName)}</code>`,
        'የDual-SIM ጥሪ ትንታኔ፣ ETB ወጪ እና የኢትዮጵያ ቀን መቁጠሪያ 🇪🇹',
        '',
        `📢 ቻናል: ${escapeTelegramHtml(APP_TELEGRAM_HANDLE)}`,
        `✉️ ኢሜይል: <code>${escapeTelegramHtml(APP_CONTACT_EMAIL)}</code>`,
      ]
    : [
        `📱 <b>${escapeTelegramHtml(APP_NAME)}</b> · <code>v${escapeTelegramHtml(versionName)}</code>`,
        'Dual-SIM call analytics, ETB tracker &amp; Ethiopian Calendar 🇪🇹',
        '',
        `📢 Channel: ${escapeTelegramHtml(APP_TELEGRAM_HANDLE)}`,
        `✉️ Email: <code>${escapeTelegramHtml(APP_CONTACT_EMAIL)}</code>`,
      ];

  const rows: TelegramInlineButton[][] = [];
  if (apkUrl) {
    rows.push([
      {
        text: isAm ? `⬇️ APK v${versionName} አውርድ` : `⬇️ Download APK v${versionName}`,
        url: apkUrl,
      },
    ]);
  }
  rows.push([
    { text: isAm ? '✨ አዲስ ነገር' : '✨ What’s New', callback_data: 'info:whatsnew' },
    { text: isAm ? '📥 የመጫኛ መመሪያ' : '📥 Install Guide', callback_data: 'guide:install' },
  ]);
  const linkRow: TelegramInlineButton[] = [
    {
      text: isAm ? '📢 ኦፊሴላዊ ቻናል' : '📢 Official Channel',
      url: APP_TELEGRAM_URL,
    },
  ];
  if (safeWebUrl) {
    linkRow.push({
      text: isAm ? '🌐 ዌብ ክፈት' : '🌐 Web App',
      web_app: { url: safeWebUrl },
    });
  }
  rows.push(linkRow);
  rows.push([{ text: isAm ? '⬅️ ተመለስ' : '⬅️ Back', callback_data: 'cmd:start' }]);

  return {
    text: lines.join('\n'),
    parse_mode: 'HTML',
    disable_web_page_preview: true,
    reply_markup: { inline_keyboard: rows },
  };
}

export function buildWhatsNewReply(opts: BotContextOptions): TelegramReplyPayload {
  const isAm = opts.lang === 'amharic';
  const versionName = opts.release?.versionName?.trim() || APP_VERSION_NAME;
  const customNotes = opts.release?.notes?.trim();

  const items = customNotes
    ? [escapeTelegramHtml(customNotes.slice(0, 450))]
    : LATEST_RELEASE_NOTES.slice(0, 4).map(
        (n) => `• <b>${escapeTelegramHtml(n.title)}</b> — ${escapeTelegramHtml(n.detail)}`,
      );

  const lines = isAm
    ? [
        `✨ <b>አዲስ ነገር · v${escapeTelegramHtml(versionName)}</b>`,
        '',
        '• <b>8:00 AM ማጠቃለያ እና በዓላት:</b> የትናንት ጥሪ ማጠቃለያ + የበዓል ምኞት ማሳወቂያ',
        '• <b>Dual-SIM Sync:</b> ETC &amp; Safaricom + ETB ወጪ እና ፓኬጅ',
        '• <b>ግላዊነት:</b> 100% በስልክዎ ብቻ + PIN/አሻራ ቆልፍ',
      ]
    : [
        `✨ <b>What’s New · v${escapeTelegramHtml(versionName)}</b>`,
        '',
        ...items,
        '• <b>8 AM Recap &amp; Holidays</b> — Privacy-safe morning summary &amp; holiday wishes.',
      ];

  return {
    text: lines.join('\n'),
    parse_mode: 'HTML',
    disable_web_page_preview: true,
    reply_markup: {
      inline_keyboard: [
        [
          { text: isAm ? '⬅️ መረጃ እና APK' : '⬅️ Back to App Info', callback_data: 'cmd:info' },
          { text: isAm ? '🏠 ዋና ማውጫ' : '🏠 Main Menu', callback_data: 'cmd:start' },
        ],
      ],
    },
  };
}

export function buildShareReply(opts: BotContextOptions): TelegramReplyPayload {
  const isAm = opts.lang === 'amharic';
  const shareUrl = APP_TELEGRAM_URL;
  const shareCaptionEn =
    'Try Call Analyzer - ETH 🇪🇹 — Dual-SIM (ETC & Safaricom) call analytics, ETB cost tracker, Ethiopian Calendar & 100% private!';
  const shareCaptionAm =
    'Call Analyzer - ETH 🇪🇹 ይሞክሩ — የETC እና Safaricom የጥሪ ትንታኔ፣ ETB ወጪ፣ የኢትዮጵያ ቀን መቁጠሪያ እና 100% ግላዊ!';

  const tgShareHref = `https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(isAm ? shareCaptionAm : shareCaptionEn)}`;

  const lines = isAm
    ? [
        '📣 <b>ለጓደኞች ያጋሩ</b>',
        '',
        'ከታች ያለውን ቁልፍ ተጭነው በቀጥታ ይላኩ 👇',
      ]
    : [
        '📣 <b>Share Call Analyzer - ETH</b>',
        '',
        'Tap below to forward directly to any friend or group 👇',
      ];

  return {
    text: lines.join('\n'),
    parse_mode: 'HTML',
    disable_web_page_preview: true,
    reply_markup: {
      inline_keyboard: [
        [
          {
            text: isAm ? '🚀 አሁን በቴሌግራም አጋራ' : '🚀 Share on Telegram',
            url: tgShareHref,
          },
        ],
        [{ text: isAm ? '⬅️ ተመለስ' : '⬅️ Back', callback_data: 'cmd:start' }],
      ],
    },
  };
}

export function buildFeedbackPromptReply(
  category: FeedbackCategory,
  opts: BotContextOptions,
): TelegramReplyPayload {
  const isAm = opts.lang === 'amharic';
  const labels: Record<FeedbackCategory, { enTitle: string; amTitle: string; enHint: string; amHint: string }> = {
    feedback: {
      enTitle: '💬 Send Feedback',
      amTitle: '💬 አስተያየት ላክ',
      enHint: 'Type your message below — we reply right here in this chat.',
      amHint: 'አስተያየትዎን ከታች ጽፈው ይላኩ — ምላሻችን እዚሁ ይደርስዎታል።',
    },
    bug: {
      enTitle: '🐞 Report a Bug',
      amTitle: '🐞 ችግር ሪፖርት አድርግ',
      enHint: 'Describe what happened (+ phone model). Screenshots welcome!',
      amHint: 'ችግሩን (+ የስልክ ሞዴል) ይጻፉ። Screenshot መላክም ይችላሉ!',
    },
    feature: {
      enTitle: '💡 Request Feature',
      amTitle: '💡 አዲስ ሀሳብ',
      enHint: 'Share your feature idea below — we read every suggestion!',
      amHint: 'እንዲጨመር የሚፈልጉትን ሀሳብ ከታች ይጻፉ!',
    },
  };

  const meta = labels[category];
  const text = isAm
    ? [`<b>${meta.amTitle}</b>`, '', meta.amHint].join('\n')
    : [`<b>${meta.enTitle}</b>`, '', meta.enHint].join('\n');

  return {
    text,
    parse_mode: 'HTML',
    reply_markup: {
      inline_keyboard: [
        [{ text: isAm ? '❌ ሰርዝ' : '❌ Cancel', callback_data: 'fb:cancel' }],
      ],
    },
  };
}

export function buildFeedbackConfirmedReply(
  category: FeedbackCategory,
  deliveredToAdmin: boolean,
  opts: BotContextOptions,
): TelegramReplyPayload {
  const isAm = opts.lang === 'amharic';
  const tagEn = category === 'bug' ? 'bug report' : category === 'feature' ? 'feature idea' : 'feedback';
  const tagAm = category === 'bug' ? 'የችግር ሪፖርትዎ' : category === 'feature' ? 'አዲስ ሀሳብዎ' : 'አስተያየትዎ';

  const text = isAm
    ? [
        `✅ <b>እናመሰግናለን! ${tagAm} ደርሶናል።</b>`,
        deliveredToAdmin
          ? 'በቅርቡ እዚሁ ቻት መልስ እንሰጥዎታለን።'
          : `ቀጥታ ድጋፍ: ${escapeTelegramHtml(APP_TELEGRAM_HANDLE)}`,
      ].join('\n')
    : [
        `✅ <b>Thanks! Your ${tagEn} has been received.</b>`,
        deliveredToAdmin
          ? 'Our team will reply to you right here soon.'
          : `Direct contact: ${escapeTelegramHtml(APP_TELEGRAM_HANDLE)}`,
      ].join('\n');

  return {
    text,
    parse_mode: 'HTML',
    disable_web_page_preview: true,
    reply_markup: {
      inline_keyboard: [
        [
          { text: isAm ? '📖 መመሪያ' : '📖 User Guide', callback_data: 'cmd:guide' },
          { text: isAm ? '🏠 ዋና ማውጫ' : '🏠 Main Menu', callback_data: 'cmd:start' },
        ],
      ],
    },
  };
}

export function formatAdminForwardText(params: {
  category: FeedbackCategory;
  userChatId: number;
  firstName?: string;
  username?: string;
  lang: CalendarLang;
  messageText: string;
  maxBodyLength?: number;
}): string {
  const badge =
    params.category === 'bug'
      ? '🐞 Bug Report'
      : params.category === 'feature'
        ? '💡 Feature Request'
        : '💬 User Feedback';

  const cleanName = escapeTelegramHtml((params.firstName ?? 'User').trim().slice(0, 48));
  const cleanUser =
    params.username && /^[a-zA-Z0-9_]{3,64}$/.test(params.username)
      ? ` (@${escapeTelegramHtml(params.username)})`
      : '';
  const bodyLimit = Math.max(100, Math.min(1500, params.maxBodyLength ?? 1500));
  const safeBody = escapeTelegramHtml(params.messageText.trim().slice(0, bodyLimit));

  return [
    `<b>${badge}</b> · <code>#uid:${params.userChatId}</code>`,
    `<b>From:</b> ${cleanName}${cleanUser} (${params.lang === 'amharic' ? 'AM' : 'EN'})`,
    '',
    safeBody,
    '',
    '<i>↩️ Reply directly to this message to answer the user.</i>',
  ].join('\n');
}

export function extractTargetUserIdFromBotMessage(textOrCaption: string | undefined): number | null {
  if (!textOrCaption) return null;
  const match = /#uid:(\d{4,20})/.exec(textOrCaption);
  if (!match) return null;
  const id = Number(match[1]);
  return Number.isSafeInteger(id) && id > 0 ? id : null;
}

export function buildFaqEntryReply(entry: HelpFaqEntry, opts: BotContextOptions, related: HelpFaqEntry[] = []): TelegramReplyPayload {
  const isAm = opts.lang === 'amharic';
  const lines: string[] = [
    `💡 <b>${escapeTelegramHtml(entry.title)}</b>`,
    '',
    escapeTelegramHtml(entry.answer),
  ];

  if (entry.steps && entry.steps.length > 0) {
    lines.push('');
    entry.steps.slice(0, 4).forEach((step, idx) => {
      lines.push(`${idx + 1}. ${escapeTelegramHtml(step)}`);
    });
  }

  lines.push('', `📍 <i>${escapeTelegramHtml(entry.whereToFind)}</i>`);

  const rows: TelegramInlineButton[][] = [];
  if (related.length > 0) {
    const relatedRow = related.slice(0, 2).map((r) => ({
      text: `🔎 ${r.shortLabel.slice(0, 22)}`,
      callback_data: `faq:${r.id}`,
    }));
    rows.push(relatedRow);
  }
  rows.push([
    { text: isAm ? '⬅️ ፈጣን ጥያቄዎች' : '⬅️ Quick FAQ', callback_data: 'cmd:faq' },
    { text: isAm ? '💬 ቡድኑን ጠይቅ' : '💬 Ask Team', callback_data: 'cmd:feedback' },
  ]);
  rows.push([{ text: isAm ? '🏠 ዋና ማውጫ' : '🏠 Main Menu', callback_data: 'cmd:start' }]);

  return {
    text: lines.join('\n'),
    parse_mode: 'HTML',
    disable_web_page_preview: true,
    reply_markup: { inline_keyboard: rows },
  };
}

export function buildHelpReply(opts: BotContextOptions): TelegramReplyPayload {
  return buildWelcomeReply(opts);
}

export type BotInteractionOutcome = {
  reply: TelegramReplyPayload;
  newLang?: CalendarLang;
  setFeedbackMode?: FeedbackCategory | null;
};

export function handleTelegramTextCommand(
  rawText: string,
  opts: BotContextOptions,
): BotInteractionOutcome {
  const trimmed = rawText.trim().slice(0, 600);
  if (!trimmed) {
    return { reply: buildWelcomeReply(opts) };
  }

  const match = /^\/([a-z0-9_]+)(?:@[a-z0-9_]+)?(?:\s+([\s\S]*))?$/i.exec(trimmed);
  if (match) {
    const cmd = match[1].toLowerCase();
    switch (cmd) {
      case 'start':
      case 'menu':
      case 'help':
        return { setFeedbackMode: null, reply: buildWelcomeReply(opts) };
      case 'guide':
      case 'tutorial':
      case 'setup':
        return { setFeedbackMode: null, reply: buildGuideMenuReply(opts) };
      case 'faq':
        return { setFeedbackMode: null, reply: buildFaqMenuReply(opts) };
      case 'feedback':
      case 'contact':
      case 'support':
        return { setFeedbackMode: null, reply: buildFeedbackHubReply(opts) };
      case 'bug':
      case 'report':
        return { setFeedbackMode: 'bug', reply: buildFeedbackPromptReply('bug', opts) };
      case 'feature':
      case 'idea':
        return { setFeedbackMode: 'feature', reply: buildFeedbackPromptReply('feature', opts) };
      case 'info':
      case 'about':
      case 'app':
      case 'download':
      case 'apk':
      case 'version':
        return { setFeedbackMode: null, reply: buildAppInfoReply(opts) };
      case 'privacy':
      case 'security':
        return { setFeedbackMode: null, reply: buildGuideTopicReply('privacy', opts) };
      case 'share':
      case 'invite':
        return { setFeedbackMode: null, reply: buildShareReply(opts) };
      case 'lang':
      case 'language': {
        const nextLang: CalendarLang = opts.lang === 'amharic' ? 'english' : 'amharic';
        return {
          newLang: nextLang,
          setFeedbackMode: null,
          reply: buildWelcomeReply({ ...opts, lang: nextLang }),
        };
      }
      case 'cancel':
        return { setFeedbackMode: null, reply: buildWelcomeReply(opts) };
      default:
        return { reply: buildWelcomeReply(opts) };
    }
  }

  const faqMatch = matchHelpFaq(trimmed);
  if (faqMatch.matched) {
    return {
      reply: buildFaqEntryReply(faqMatch.matched, opts, faqMatch.related),
    };
  }

  if (faqMatch.isGreeting) {
    return { reply: buildWelcomeReply(opts) };
  }

  const isAm = opts.lang === 'amharic';
  return {
    reply: {
      text: isAm
        ? '🤔 ቀጥተኛ መልስ አላገኘሁም። ከታች ይምረጡ 👇'
        : '🤔 No exact guide match found. Choose an option below 👇',
      parse_mode: 'HTML',
      reply_markup: {
        inline_keyboard: [
          [
            { text: isAm ? '💬 ቡድኑን ጠይቅ' : '💬 Ask Support Team', callback_data: 'fb:feedback' },
            { text: isAm ? '❓ ፈጣን ጥያቄዎች' : '❓ Quick FAQ', callback_data: 'cmd:faq' },
          ],
          [{ text: isAm ? '🏠 ዋና ማውጫ' : '🏠 Main Menu', callback_data: 'cmd:start' }],
        ],
      },
    },
  };
}

export function handleTelegramCallbackData(
  data: string,
  opts: BotContextOptions,
): BotInteractionOutcome {
  const clean = data.trim().slice(0, 64);

  if (clean === 'lang:amharic' || clean === 'lang:english') {
    const nextLang: CalendarLang = clean === 'lang:amharic' ? 'amharic' : 'english';
    return {
      newLang: nextLang,
      setFeedbackMode: null,
      reply: buildWelcomeReply({ ...opts, lang: nextLang }),
    };
  }

  if (clean === 'fb:cancel') {
    return { setFeedbackMode: null, reply: buildFeedbackHubReply(opts) };
  }
  if (clean === 'fb:feedback' || clean === 'fb:bug' || clean === 'fb:feature') {
    const category = clean.slice(3) as FeedbackCategory;
    return {
      setFeedbackMode: category,
      reply: buildFeedbackPromptReply(category, opts),
    };
  }

  if (clean.startsWith('guide:')) {
    const topic = clean.slice('guide:'.length) as GuideTopicId;
    if (
      topic === 'install' ||
      topic === 'sync' ||
      topic === 'alerts' ||
      topic === 'tariffs' ||
      topic === 'morning' ||
      topic === 'privacy'
    ) {
      return { setFeedbackMode: null, reply: buildGuideTopicReply(topic, opts) };
    }
    return { setFeedbackMode: null, reply: buildGuideMenuReply(opts) };
  }

  if (clean.startsWith('faq:')) {
    const faqId = clean.slice('faq:'.length);
    const entry = getFaqById(faqId);
    if (entry) {
      const related = entry.followUps
        .map((id) => getFaqById(id))
        .filter((e): e is HelpFaqEntry => Boolean(e));
      return { setFeedbackMode: null, reply: buildFaqEntryReply(entry, opts, related) };
    }
    return { setFeedbackMode: null, reply: buildFaqMenuReply(opts) };
  }

  switch (clean) {
    case 'cmd:start':
      return { setFeedbackMode: null, reply: buildWelcomeReply(opts) };
    case 'cmd:guide':
      return { setFeedbackMode: null, reply: buildGuideMenuReply(opts) };
    case 'cmd:feedback':
      return { setFeedbackMode: null, reply: buildFeedbackHubReply(opts) };
    case 'cmd:faq':
      return { setFeedbackMode: null, reply: buildFaqMenuReply(opts) };
    case 'cmd:info':
      return { setFeedbackMode: null, reply: buildAppInfoReply(opts) };
    case 'info:whatsnew':
      return { setFeedbackMode: null, reply: buildWhatsNewReply(opts) };
    case 'cmd:privacy':
      return { setFeedbackMode: null, reply: buildGuideTopicReply('privacy', opts) };
    case 'cmd:share':
      return { setFeedbackMode: null, reply: buildShareReply(opts) };
    default:
      return { setFeedbackMode: null, reply: buildWelcomeReply(opts) };
  }
}
