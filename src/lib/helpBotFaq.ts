import type { SettingsSectionId, TabKey } from '@/src/types/call';

export type HelpFaqCategory =
  | 'getting-started'
  | 'reminders'
  | 'tariffs'
  | 'calendar'
  | 'analytics'
  | 'privacy'
  | 'appearance';

export type HelpFaqAction = {
  label: string;
  kind: 'tab' | 'settings-section' | 'reminders' | 'guide' | 'admin-chat';
  tab?: TabKey;
  settingsSection?: SettingsSectionId;
};

export type HelpFaqEntry = {
  id: string;
  category: HelpFaqCategory;
  title: string;
  shortLabel: string;
  whereToFind: string;
  answer: string;
  steps?: string[];
  keywords: string[];
  followUps: string[];
  action?: HelpFaqAction;
};

export const HELP_FAQ_CATEGORIES: Array<{
  key: HelpFaqCategory;
  label: string;
}> = [
  { key: 'getting-started', label: 'Sync & Basics' },
  { key: 'reminders', label: 'Reminders & Alerts' },
  { key: 'tariffs', label: 'SIM & ETB Costs' },
  { key: 'calendar', label: 'Ethiopian Calendar' },
  { key: 'analytics', label: 'Stats & Contacts' },
  { key: 'privacy', label: 'Security & Backup' },
  { key: 'appearance', label: 'Themes & Fonts' },
];

export const HELP_FAQ_ENTRIES: HelpFaqEntry[] = [
  {
    id: 'tour-overview',
    category: 'getting-started',
    title: 'Full App Tour — What Can Call Analyzer - ETH Do?',
    shortLabel: 'Full App Tour',
    whereToFind: 'Bottom Navigation (Calls · Analytics · Usage · Calendar · Settings)',
    answer:
      'Call Analyzer - ETH turns your phone call history into clear Ethiopian insights—while keeping 100% of your call logs and contacts private on your device.',
    steps: [
      'Calls: Browse synced calls, filter by SIM/direction, view missed callbacks, VIPs, and dial Ride (8294), Yango (8610), Delivery, USSD & emergency codes.',
      'Analytics: Track talk time, call counts, Ethio Telecom / Safaricom ETB spend, peak hours, and top contacts.',
      'Usage: Compare SIM 1 vs SIM 2 airtime, Voice Packages & collapsible SIM budgets, plus 1-tap Carrier USSD, Ride & Delivery shortcuts.',
      'Calendar & Bell: Full Ethiopian & Gregorian calendar with horizontal holidays, birthdays, and pre-filled SMS, WhatsApp, Telegram & Instagram wishes.',
      'Settings: Customize theme, 5 modern fonts, header date placement, SIM tariffs, Biometric/PIN lock, and full JSON/CSV/PDF backups.',
    ],
    keywords: [
      'tour',
      'overview',
      'how does it work',
      'how it works',
      'what can it do',
      'features',
      'all features',
      'everything',
      'start',
      'guide',
      'help',
      'menu',
      'possible',
      'walkthrough',
    ],
    followUps: ['sync-calls', 'schedule-reminder', 'ethiopian-calendar', 'sim-tariffs'],
    action: {
      label: 'Launch Interactive Tour',
      kind: 'guide',
    },
  },
  {
    id: 'sync-calls',
    category: 'getting-started',
    title: 'How to Sync Phone Calls on Android',
    shortLabel: 'Sync Android Calls',
    whereToFind: 'Calls tab → Sync button (or pull down to refresh)',
    answer:
      'On the Android APK, Call Analyzer - ETH automatically syncs new call logs AND saved phonebook contacts (including contacts with multiple phone numbers) whenever Call Log and Contacts permissions are granted.',
    steps: [
      'Tap Settings → Contacts or Load all phone contacts once to grant Contacts permission — after that, new contacts and secondary numbers auto-sync on launch and resume.',
      'On the Calls tab, pull down or tap Sync to pull your latest calls immediately.',
      'Using the Web version? You can import .vcf / CSV contacts or a JSON backup from Settings.',
    ],
    keywords: [
      'sync',
      'import',
      'call log',
      'android',
      'permission',
      'calls not showing',
      'refresh',
      'missing calls',
      'load calls',
      'apk',
    ],
    followUps: ['missed-alerts', 'backup-export', 'privacy-local'],
    action: {
      label: 'Go to Calls Tab',
      kind: 'tab',
      tab: 'calls',
    },
  },
  {
    id: 'schedule-reminder',
    category: 'reminders',
    title: 'How to Schedule an Exact-Minute Call Reminder',
    shortLabel: 'Schedule Call Reminder',
    whereToFind: 'Bell icon → Action tab, or tap any Call / Contact → Schedule Callback',
    answer:
      'You can schedule a callback for any exact date and minute. On Android, reminders use exact alarms so they ring right on time even when your phone screen is off.',
    steps: [
      'Open the Bell icon (top right) or tap any call/contact and press Schedule.',
      'Pick the exact date, hour, and minute, add an optional note, and tap Save.',
      'If notifications are delayed on Xiaomi/Tecno/Samsung phones, allow "Alarms & reminders" and disable battery optimization for Call Analyzer - ETH.',
    ],
    keywords: [
      'schedule',
      'reminder',
      'alarm',
      'callback',
      'call back',
      'exact time',
      'not ringing',
      'notification',
      'notify',
      'ሪማይንደር',
      'ማስታወሻ',
    ],
    followUps: ['missed-alerts', 'quiet-hours', 'troubleshoot-notifications'],
    action: {
      label: 'Open Reminders Bell',
      kind: 'reminders',
    },
  },
  {
    id: 'missed-alerts',
    category: 'reminders',
    title: 'Missed Call Follow-Up Alerts',
    shortLabel: 'Missed Call Alerts',
    whereToFind: 'Bell icon (top right) · Configure in Settings → Reminders & Alerts',
    answer:
      'When you miss a call and have not called the person back, the app highlights it in your Action queue and sends a reminder after your chosen delay (5, 7, or 10 minutes).',
    steps: [
      'Tap the Bell icon to see unreturned missed calls and tap Call Back directly.',
      'Once you return the call or tap Dismiss, the alert clears automatically.',
      'In Settings → Reminders, you can limit alerts to saved contacts only or change the delay timer.',
    ],
    keywords: [
      'missed',
      'unreturned',
      'bell',
      'badge',
      'delay',
      '5 min',
      '7 min',
      '10 min',
      'mute alert',
      'follow up',
    ],
    followUps: ['schedule-reminder', 'quiet-hours', 'long-gap-quiet'],
    action: {
      label: 'Open Reminders Settings',
      kind: 'settings-section',
      settingsSection: 'reminders',
    },
  },
  {
    id: 'quiet-hours',
    category: 'reminders',
    title: 'Quiet Hours & Snoozing Alerts',
    shortLabel: 'Quiet Hours & Snooze',
    whereToFind: 'Settings → Reminders, Alerts & Reconnect Goal',
    answer:
      'Quiet Hours pause non-urgent missed-call and daily wish notifications overnight while still letting your manually scheduled exact-time call reminders ring.',
    steps: [
      'Open Settings → Reminders, Alerts & Reconnect Goal.',
      'Enable Quiet Hours and pick your start and end hours (e.g., 10 PM to 7 AM).',
      'You can also snooze all badge alerts for today from the Bell modal.',
    ],
    keywords: ['quiet hours', 'sleep', 'night', 'snooze', 'mute', 'do not disturb', 'dnd'],
    followUps: ['missed-alerts', 'schedule-reminder'],
    action: {
      label: 'Configure Quiet Hours',
      kind: 'settings-section',
      settingsSection: 'reminders',
    },
  },
  {
    id: 'sim-tariffs',
    category: 'tariffs',
    title: 'SIM 1 / SIM 2 Labels, Ethio Telecom & Safaricom Tariffs',
    shortLabel: 'SIM & ETB Tariffs',
    whereToFind: 'Settings → SIM Labels, Tariffs & Monthly Budget',
    answer:
      'Call Analyzer - ETH estimates your call spending in Ethiopian Birr (ETB) for both Ethio Telecom (ETC) and Safaricom Ethiopia (SFC) with per-second or per-minute billing.',
    steps: [
      'Go to Settings → SIM Labels, Tariffs & Monthly Budget.',
      'Rename SIM 1 and SIM 2 (for example: ETC Personal, Safaricom Work).',
      'Pick a carrier preset or enter your custom ETB/min rate and monthly budget.',
      'Track voice package minutes under the Usage tab.',
    ],
    keywords: [
      'sim',
      'sim1',
      'sim2',
      'tariff',
      'cost',
      'etb',
      'birr',
      'ethio telecom',
      'safaricom',
      'etc',
      'sfc',
      'budget',
      'bundle',
      'package',
      'voice',
      'ሲም',
      'ብር',
    ],
    followUps: ['analytics-usage', 'ussd-codes'],
    action: {
      label: 'Open SIM & Tariffs',
      kind: 'settings-section',
      settingsSection: 'sim_tariffs',
    },
  },
  {
    id: 'ussd-codes',
    category: 'tariffs',
    title: 'Ethiopian USSD, Ride & Delivery & Emergency Hotlines',
    shortLabel: 'USSD, Ride & Delivery & SOS',
    whereToFind: 'Calls → Tools or Usage → Carrier',
    answer:
      'Quickly dial Ethio Telecom & Safaricom USSD codes (*804#, *999#, *704#), Ethiopian ride, food & package delivery numbers (RIDE 8294, Feres 6090, Yango 8610, ZayRide 6303, Little Ride 7933, Adika 8210, beU 9533, klik 664, Wanza Express 9575, Ahununu 8414, Eshi 670, Ethio Post 8007), and emergency hotlines (991, 907, 939) with one tap.',
    steps: [
      'Open Usage → Carrier or Calls → Tools (or Quick Actions).',
      'Tap Ride & Delivery for Ride, Food, and Package numbers, or Emergency / USSD Codes.',
      'Tap any short code or direct number to open your phone dialer immediately.',
    ],
    keywords: [
      'ussd',
      'balance',
      'recharge',
      'emergency',
      'hotline',
      'ride',
      'taxi',
      'delivery',
      'food',
      'package',
      'parcel',
      'courier',
      '8294',
      '8610',
      '6090',
      '6303',
      '7878',
      '7933',
      '8210',
      '9533',
      '664',
      '9575',
      '8414',
      '670',
      '8007',
      'yango',
      'feres',
      'zayride',
      'little ride',
      'seregela',
      'adika',
      'nto',
      'beu',
      'klik',
      'deliver addis',
      'zmall',
      'daily eat',
      'wanza',
      'ahununu',
      'ethiopost',
      'eshi',
      'go express',
      'ethio delivery',
      'addis express',
      'easy express',
      'yes express',
      'short call',
      '991',
      '804',
      '999',
      '704',
      'code',
    ],
    followUps: ['sim-tariffs', 'tour-overview'],
    action: {
      label: 'Open Calls Tab',
      kind: 'tab',
      tab: 'calls',
    },
  },
  {
    id: 'ethiopian-calendar',
    category: 'calendar',
    title: 'Ethiopian Calendar, Holidays & Dual EC/GC Dates',
    shortLabel: 'Ethiopian Calendar',
    whereToFind: 'Calendar tab · Customize language in Settings → Ethiopian Calendar & Language',
    answer:
      'View a full 13-month Ethiopian calendar (including Pagume) alongside Gregorian dates, Ethiopian national & religious holidays, and your contacts’ birthdays.',
    steps: [
      'Open the Calendar tab to browse any Ethiopian month or jump to Today.',
      'In Settings → Ethiopian Calendar & Language, switch between English and አማርኛ, toggle Ge\'ez numerals, or choose EC-only vs EC + GC dates.',
      'Tap any holiday or birthday to send a ready-made wish.',
    ],
    keywords: [
      'calendar',
      'ethiopian',
      'ec',
      'gc',
      'gregorian',
      'amharic',
      'geez',
      'pagume',
      'holiday',
      'enkutatash',
      'meskel',
      'genna',
      'timket',
      'fasika',
      'ቀን',
      'ካላንደር',
      'በዓል',
    ],
    followUps: ['birthdays-wishes', 'header-date-style'],
    action: {
      label: 'Open Calendar Tab',
      kind: 'tab',
      tab: 'calendar',
    },
  },
  {
    id: 'birthdays-wishes',
    category: 'calendar',
    title: 'Contact Birthdays & 1-Tap Holiday Wishes',
    shortLabel: 'Birthdays & Wishes',
    whereToFind: 'Tap any Contact → Edit Birthday · Bell icon → Wishes tab',
    answer:
      'Save birthdays or anniversaries on any contact (in Ethiopian or Gregorian date) and get daily wish reminders with pre-written Amharic and English templates.',
    steps: [
      'Tap any contact from Calls or Analytics and add their birthday.',
      'Open the instant Bell icon → Wishes (or Calendar tab) and choose any upcoming Ethiopian holiday from the full-width horizontal picker.',
      'Pick SMS, WhatsApp, Telegram, or Instagram and tap Send to launch the app with your editable Amharic or English greeting pre-filled.',
    ],
    keywords: ['birthday', 'wish', 'wishes', 'greeting', 'telegram', 'whatsapp', 'instagram', 'sms', 'template', 'anniversary', 'ልደት'],
    followUps: ['ethiopian-calendar', 'contacts-vips'],
    action: {
      label: 'Open Calendar Tab',
      kind: 'tab',
      tab: 'calendar',
    },
  },
  {
    id: 'analytics-usage',
    category: 'analytics',
    title: 'Analytics, Voice Packages, Ride & Usage Breakdown',
    shortLabel: 'Analytics & Usage',
    whereToFind: 'Analytics tab & Usage tab (Packages · Carrier) in bottom bar',
    answer:
      'See who you talk to most, peak calling hours, SIM 1 vs SIM 2 airtime spend, collapsible Voice Packages & SIM budgets, plus 1-tap Ethiopian Ride (8294), Yango (8610), Delivery & USSD shortcuts.',
    steps: [
      'Open Analytics to view top contacts, talk-time charts, and peak hours.',
      'Filter by Today, 7 Days, 30 Days, or All Time.',
      'Open Usage → Packages to expand SIM 1 / SIM 2 voice packages & monthly budgets, or Usage → Carrier for USSD, Ride (8294), Yango (8610), and delivery short calls.',
    ],
    keywords: ['analytics', 'stats', 'chart', 'graph', 'top contact', 'peak hour', 'usage', 'packages', 'bundle', 'ride', '8294', 'yango', '8610', 'delivery', 'talk time', 'duration', 'report'],
    followUps: ['sim-tariffs', 'long-gap-quiet', 'streaks-badges'],
    action: {
      label: 'Open Analytics Tab',
      kind: 'tab',
      tab: 'analytics',
    },
  },
  {
    id: 'contacts-vips',
    category: 'analytics',
    title: 'VIP Contacts, Call Tags, Notes & Merging Duplicates',
    shortLabel: 'VIPs, Tags & Notes',
    whereToFind: 'Tap any Call or Contact name · Calls tab → VIPs',
    answer:
      'Organize important people with VIP stars, custom relationship tags (Family, Client, Work, Friend), private call notes, and duplicate-contact merging.',
    steps: [
      'Tap any call row to add a note or tag (you can also create your own custom tags).',
      'Tap the Star icon on a contact to pin them in your VIPs list.',
      'Has two phone numbers under one name? All numbers sync automatically and appear linked inside that contact’s detail card.',
    ],
    keywords: ['vip', 'favorite', 'star', 'tag', 'note', 'contact', 'merge', 'duplicate', 'rename', 'profile'],
    followUps: ['long-gap-quiet', 'birthdays-wishes'],
    action: {
      label: 'Open Calls Tab',
      kind: 'tab',
      tab: 'calls',
    },
  },
  {
    id: 'long-gap-quiet',
    category: 'analytics',
    title: 'Quiet Contacts & "Back in Touch" (30+ Days)',
    shortLabel: 'Quiet Contacts',
    whereToFind: 'Bell icon → Quiet tab · Settings → Reminders & Reconnect Goal',
    answer:
      'Stay close to people who matter: the Quiet tab surfaces friends or clients you have not spoken to recently, and "Back in Touch" highlights someone who calls after 30+ days of silence.',
    steps: [
      'Open Bell icon → Quiet to see contacts you haven’t called lately.',
      'Set your Weekly Reconnect Goal (e.g., 3 people/week) in Settings → Reminders.',
      'Tap Call or Snooze right from each quiet contact card.',
    ],
    keywords: ['quiet', 'reconnect', 'long gap', '30 days', 'back in touch', 'silence', 'weekly goal'],
    followUps: ['streaks-badges', 'contacts-vips'],
    action: {
      label: 'Open Reminders Bell',
      kind: 'reminders',
    },
  },
  {
    id: 'streaks-badges',
    category: 'analytics',
    title: 'Daily Streaks, General Points & Contact Streaks',
    shortLabel: 'Streaks & Badges',
    whereToFind: 'Calls tab top card · Settings → Score & Badges',
    answer:
      'Track your Daily Streak and General Points alongside your top Contact Streak right from the Calls screen, or open Score & Badges and Contact Streaks to see all milestones.',
    steps: [
      'On the Calls tab, tap Score & Badges or Contact Streaks in the top card.',
      'Earn points for checking in daily, returning missed calls quickly, and adding notes/tags.',
      'Share celebration cards whenever you unlock a multi-day milestone with a contact.',
    ],
    keywords: ['streak', 'score', 'points', 'badge', 'achievement', 'milestone', 'trophy', 'gamification', 'contact streak'],
    followUps: ['analytics-usage', 'tour-overview'],
    action: {
      label: 'Open Score & Badges',
      kind: 'settings-section',
      settingsSection: 'score_badges',
    },
  },
  {
    id: 'header-date-style',
    category: 'appearance',
    title: 'Customize Top Header & Date Placement',
    shortLabel: 'Header & Date Style',
    whereToFind: 'Settings → Appearance, Theme & Font Size → Header & Date Placement',
    answer:
      'Choose how your top bar looks: keep only your logo and app name in the top header with a clean Calls Strip or Header Sub-Bar, put the date in the header, or hide it completely.',
    steps: [
      'Open Settings → Appearance, Theme & Font Size.',
      'Scroll to "Header & Date Placement".',
      'Pick Calls Strip (default), Header Sub-Bar, In Top Header, or Hidden.',
      'Tapping the date strip anywhere jumps straight to the Ethiopian Calendar tab.',
    ],
    keywords: ['header', 'top bar', 'date placement', 'banner', 'strip', 'sub-bar', 'hide date', 'logo', 'appearance'],
    followUps: ['theme-font', 'ethiopian-calendar'],
    action: {
      label: 'Open Appearance Settings',
      kind: 'settings-section',
      settingsSection: 'appearance',
    },
  },
  {
    id: 'theme-font',
    category: 'appearance',
    title: 'Dark Mode, 5 Modern Fonts, Text Size & Vibration',
    shortLabel: 'Themes & 5 Fonts',
    whereToFind: 'Settings → Appearance, Theme, Fonts & Size',
    answer:
      'Switch between Auto, Bright, and Dark themes, pick from 5 modern typefaces (Plus Jakarta Sans, Outfit, Manrope, Space Grotesk, or DM Sans), adjust text size, and toggle haptics.',
    steps: [
      'Open Settings → Appearance, Theme, Fonts & Size.',
      'Select Auto, Bright, or Dark under Theme Style.',
      'Choose any of the 5 Modern Font Styles with a live Aa preview, plus Default, Larger, or Biggest text size.',
    ],
    keywords: [
      'theme',
      'dark',
      'light',
      'bright',
      'mode',
      'font',
      'fonts',
      'typeface',
      'jakarta',
      'outfit',
      'manrope',
      'space grotesk',
      'dm sans',
      'text size',
      'bigger',
      'smaller',
      'vibration',
      'haptic',
    ],
    followUps: ['header-date-style', 'pin-lock'],
    action: {
      label: 'Customize Theme & Fonts',
      kind: 'settings-section',
      settingsSection: 'appearance',
    },
  },
  {
    id: 'privacy-local',
    category: 'privacy',
    title: 'Privacy — Where Is My Call History Stored?',
    shortLabel: 'Privacy & Storage',
    whereToFind: '100% Local on your phone (IndexedDB) · Privacy Policy in Settings → About',
    answer:
      'Your call logs, phone numbers, contact names, notes, and scheduled reminders NEVER leave your device. Only your account email, theme, and tariff preferences sync to your account.',
    steps: [
      'All call history and contact profiles stay strictly on your phone.',
      'Before switching phones or uninstalling, export a JSON backup from Settings → Backup.',
      'You can wipe local call data or delete your cloud account permanently anytime from Settings → Backup.',
    ],
    keywords: ['privacy', 'policy', 'cloud', 'server', 'safe', 'secure', 'local', 'stored', 'data', 'private', 'delete data', 'delete account'],
    followUps: ['backup-export', 'pin-lock'],
    action: {
      label: 'Open Backup & Privacy',
      kind: 'settings-section',
      settingsSection: 'backup',
    },
  },
  {
    id: 'pin-lock',
    category: 'privacy',
    title: 'Biometric Unlock, 4-Digit PIN & 5-Min Auto-Lock',
    shortLabel: 'Biometric & PIN Lock',
    whereToFind: 'Settings → Security, Biometric & PIN Lock',
    answer:
      'Protect your call log with Fingerprint/Face unlock and a 4-digit PIN. By default, the app auto-locks after 5 minutes away or idle, and supports Forgot PIN recovery via your account password or Google.',
    steps: [
      'Go to Settings → Security, Biometric & PIN Lock to set a 4-digit PIN and enable Biometric Sign-In / Unlock.',
      'Adjust the Auto-Lock timeout (1 min, 5 min default, 15 min, or Never).',
      'Forgot your PIN? Tap "Forgot PIN?" on the lock screen to verify your password or Google sign-in and reset it safely.',
    ],
    keywords: [
      'pin',
      'lock',
      'biometric',
      'fingerprint',
      'face unlock',
      'auto lock',
      '5 min',
      'timeout',
      'forgot pin',
      'reset pin',
      'passcode',
      'security',
      'protect',
      'unlock',
      '4-digit',
    ],
    followUps: ['privacy-local', 'account-updates'],
    action: {
      label: 'Open Security Settings',
      kind: 'settings-section',
      settingsSection: 'security',
    },
  },
  {
    id: 'backup-export',
    category: 'privacy',
    title: 'Backup, Restore & Export (JSON, CSV, PDF, HTML, vCard)',
    shortLabel: 'Backup & Export',
    whereToFind: 'Settings → Contacts & Call History Backup',
    answer:
      'Export your complete workspace as a versioned JSON backup (calls, contacts, birthdays, tags, settings), or generate clean CSV spreadsheets, printable PDF/HTML reports, and contact vCards (.vcf).',
    steps: [
      'Open Settings → Contacts & Call History Backup.',
      'Tap Export JSON for a full restorable backup, or CSV / PDF / HTML for reports.',
      'To restore on a new phone, tap Import Backup — duplicates are skipped automatically.',
    ],
    keywords: ['backup', 'export', 'restore', 'import', 'json', 'csv', 'pdf', 'html', 'vcard', 'vcf', 'new phone', 'transfer'],
    followUps: ['privacy-local', 'sync-calls'],
    action: {
      label: 'Open Backup & Export',
      kind: 'settings-section',
      settingsSection: 'backup',
    },
  },
  {
    id: 'account-updates',
    category: 'getting-started',
    title: 'Account Sign-In, Password Reset, Updates & Admin Chat',
    shortLabel: 'Account & Updates',
    whereToFind: 'Profile Menu · Settings → About App, Updates & Contact',
    answer:
      'Sign in with Google or Email/Password (with email verification & Forgot Password reset email) to keep your settings synced. Check for new APK updates or chat directly with Admin inside this Help window.',
    steps: [
      'Forgot your password? Tap "Forgot password?" on the Sign-In screen or inside Profile → Password.',
      'Open Settings → About App, Updates & Contact and tap "Check for Updates".',
      'Need direct help? Switch to the "Chat with Admin" tab at the top of this window.',
    ],
    keywords: ['account', 'login', 'sign in', 'google', 'email', 'password', 'forgot password', 'verify', 'update', 'version', 'admin', 'contact', 'support', 'bug', 'feedback'],
    followUps: ['tour-overview', 'troubleshoot-notifications'],
    action: {
      label: 'Open About & Updates',
      kind: 'settings-section',
      settingsSection: 'about',
    },
  },
  {
    id: 'troubleshoot-notifications',
    category: 'reminders',
    title: 'Troubleshooting: Reminders or Sync Not Working',
    shortLabel: 'Troubleshooting',
    whereToFind: 'Settings → Notifications & Reminders & Android Permissions',
    answer:
      'Most Android sync or notification issues come from missing permissions or aggressive battery savers. You can check and fix both in under a minute.',
    steps: [
      'Open Settings → Notifications & Reminders and make sure Alerts are set to On (tap "Allow alerts" if needed).',
      'Open Android Settings → Apps → Call Analyzer - ETH → Battery → set to "Unrestricted".',
      'Ensure "Notifications", "Call logs", "Contacts", and "Alarms & reminders" are allowed.',
      'Still stuck? Switch to the "Chat with Admin" tab and tell us your phone model.',
    ],
    keywords: [
      'fix',
      'problem',
      'issue',
      'broken',
      'not working',
      'error',
      'battery',
      'xiaomi',
      'tecno',
      'infinix',
      'samsung',
      'troubleshoot',
      'delay',
    ],
    followUps: ['schedule-reminder', 'sync-calls', 'account-updates'],
    action: {
      label: 'Open Reminders Settings',
      kind: 'settings-section',
      settingsSection: 'reminders',
    },
  },
];

export function getFaqById(id: string): HelpFaqEntry | undefined {
  return HELP_FAQ_ENTRIES.find((item) => item.id === id);
}

export function getFaqsByCategory(category: HelpFaqCategory): HelpFaqEntry[] {
  return HELP_FAQ_ENTRIES.filter((item) => item.category === category);
}

function normalizeQuery(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export type HelpBotMatchResult = {
  matched: HelpFaqEntry | null;
  related: HelpFaqEntry[];
  isGreeting: boolean;
};

const GREETING_WORDS = new Set([
  'hi',
  'hello',
  'hey',
  'selam',
  'ሰላም',
  'good morning',
  'good afternoon',
  'good evening',
  'thanks',
  'thank you',
  'ameseginalehu',
]);

function scoreFaqEntry(entry: HelpFaqEntry, norm: string, tokens: string[]): number {
  let score = 0;
  const titleNorm = normalizeQuery(entry.title);
  const shortNorm = normalizeQuery(entry.shortLabel);
  const answerNorm = normalizeQuery(entry.answer);
  const whereNorm = normalizeQuery(entry.whereToFind);

  if (shortNorm === norm || titleNorm === norm) {
    score += 30;
  } else if (titleNorm.includes(norm) && norm.length >= 3) {
    score += 14;
  }

  for (const kw of entry.keywords) {
    const kwNorm = normalizeQuery(kw);
    if (!kwNorm) continue;
    if (norm === kwNorm) {
      score += 24;
    } else if (norm.includes(kwNorm)) {
      score += kwNorm.includes(' ') ? 14 : 9;
    } else if (kwNorm.includes(norm) && norm.length >= 3) {
      score += 8;
    } else if (tokens.some((tok) => kwNorm.includes(tok) && tok.length >= 3)) {
      score += 4;
    }
  }

  for (const tok of tokens) {
    if (shortNorm.includes(tok)) score += 6;
    if (titleNorm.includes(tok)) score += 5;
    if (whereNorm.includes(tok)) score += 3;
    if (answerNorm.includes(tok)) score += 2;
  }

  return score;
}

export function searchHelpFaqs(rawQuery: string, limit = 5): HelpFaqEntry[] {
  const norm = normalizeQuery(rawQuery);
  if (!norm) return [];
  const tokens = norm.split(' ').filter((t) => t.length >= 2);
  return HELP_FAQ_ENTRIES.map((entry) => ({
    entry,
    score: scoreFaqEntry(entry, norm, tokens),
  }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((item) => item.entry);
}

export function matchHelpFaq(rawQuery: string): HelpBotMatchResult {
  const norm = normalizeQuery(rawQuery);
  if (!norm) {
    return {
      matched: getFaqById('tour-overview') ?? HELP_FAQ_ENTRIES[0],
      related: HELP_FAQ_ENTRIES.slice(1, 5),
      isGreeting: true,
    };
  }

  if (GREETING_WORDS.has(norm)) {
    return {
      matched: null,
      related: [
        getFaqById('tour-overview')!,
        getFaqById('sync-calls')!,
        getFaqById('pin-lock')!,
        getFaqById('theme-font')!,
      ].filter(Boolean),
      isGreeting: true,
    };
  }

  const tokens = norm.split(' ').filter((t) => t.length >= 2);
  const scored = HELP_FAQ_ENTRIES.map((entry) => ({
    entry,
    score: scoreFaqEntry(entry, norm, tokens),
  }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);

  if (scored.length === 0) {
    return {
      matched: null,
      related: [
        getFaqById('tour-overview')!,
        getFaqById('sync-calls')!,
        getFaqById('schedule-reminder')!,
        getFaqById('pin-lock')!,
      ].filter(Boolean),
      isGreeting: false,
    };
  }

  const best = scored[0].entry;
  const related = scored
    .slice(1, 4)
    .map((s) => s.entry)
    .filter((e) => e.id !== best.id);

  return {
    matched: best,
    related,
    isGreeting: false,
  };
}
