export const APP_NAME = 'Call Analyzer - ETH';
export const APP_VERSION_NAME = '1.0.10';
export const APP_VERSION_CODE = 23;
export const APP_VERSION = APP_VERSION_NAME;
export const APP_RELEASE_LABEL = 'Ethiopian Talent Hub, Career Chat, Auto Dual-SIM & Smart Contacts';
export const APP_CONTACT_EMAIL = 'tesfutilahun33@gmail.com';
export const APP_TELEGRAM_HANDLE = 't.me/callanalyzer_eth';
export const APP_TELEGRAM_URL = 'https://t.me/callanalyzer_eth';
export const GUIDE_SEEN_KEY = 'callanalyzer.guideSeen.v1';
export const WHATS_NEW_SEEN_KEY = 'callanalyzer.whatsNewVersion.v1';
export const UPDATE_VERSION_URL = 'https://youthful-limiter-kjk7s.web.app/version.json';
export const UPDATE_CHECK_INTERVAL_MS = 24 * 60 * 60 * 1000;

export const APP_PRIVACY_NOTE =
  'Call logs, contacts, schedules, wishes, and notes stay strictly local on your device.';

export const LATEST_RELEASE_NOTES = [
  {
    id: 'ethiopian-talent-hub',
    title: 'Ethiopian Talent Hub & Real-Time Career Chat',
    detail: '2-per-row mobile talent cards, 4-step profile wizard with photo crop/resize, category-aware skill suggestions, live incoming/outgoing Career Chat, ratings, and full Amharic/English support.',
  },
  {
    id: 'multi-number-contacts',
    title: 'Multi-Number Contacts & Auto Dual-SIM',
    detail: 'Add, edit, delete, and set Primary or Secondary numbers per contact with automatic SIM call detection and 1-tap dialing.',
  },
  {
    id: 'duplicate-contact-merger',
    title: 'Smart Duplicate Contact Merger',
    detail: 'Automatically detects carrier or suffix duplicates (like "Abebe" + "Abebe SFC") and merges them cleanly in one tap.',
  },
  {
    id: 'best-time-and-savings',
    title: 'Best Time to Call & Airtime Savings Advisor',
    detail: 'See each contact’s peak answer window and preferred carrier line, plus 30-day Ethio Telecom & Safaricom bundle savings.',
  },
  {
    id: 'spam-flash-guard',
    title: 'Spam & Flash-Ring Guard',
    detail: 'Keeps spam-tagged callers out of missed-call triage & Work Reports and adds a 1-tap Hide Spam & Flash filter in Calls.',
  },
] as const;

export const ADMIN_RELEASE_NOTES = [
  {
    id: 'admin-test-lab',
    title: 'Admin-Only Test Lab',
    detail: 'UI test versions (v1.0.4–v1.1.0), 10s background alarm test, and per-category notification icon testers.',
  },
  {
    id: 'promo-studio-scenes',
    title: 'Streamlined Promo Studio',
    detail: 'Collapsible story hooks, script scenes, and cleaner optional auto-captions.',
  },
] as const;

export const APP_FEATURES = [
  {
    title: 'Dual-SIM Auto Sync & Backups',
    detail: 'Auto-sync Android calls & contacts, import CSV/JSON/vCard, and backup.',
  },
  {
    title: 'Usage Charts & PDF Reports',
    detail: 'Inspect call volume, ETB spend, and carrier splits with PDF export.',
  },
  {
    title: 'Voice Bundles & Carrier USSD',
    detail: 'Track SIM minute packages, expiry, and dial USSD shortcodes fast.',
  },
  {
    title: 'Ethiopian Calendar & Privacy',
    detail: 'Track holidays, birthdays, and follow-ups with 4-digit PIN lock.',
  },
] as const;
