export const APP_NAME = 'Call Analyzer - ETH';
export const APP_VERSION_NAME = '1.0.9';
export const APP_VERSION_CODE = 19;
export const APP_VERSION = APP_VERSION_NAME;
export const APP_RELEASE_LABEL = 'Guided Profile, Auto Lock & Clean Contacts';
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
    id: 'profile-avatars',
    title: 'Guided Profile & Instant Save',
    detail: 'Set username, phone, short bio, and avatar with instant local-first saving.',
  },
  {
    id: 'quick-action-styles',
    title: 'Compact & Labeled Saved Contacts',
    detail: 'Cleaner contact cards with front Wish, Schedule & Details controls in Appearance.',
  },
  {
    id: 'biometric-autolock',
    title: 'Auto 5-Min App Lock',
    detail: 'Fingerprint App Lock enables automatically with seamless PIN fallback.',
  },
  {
    id: 'modern-fonts',
    title: 'Smart Defaults & Mobile Polish',
    detail: 'Large Outfit font, smooth 1-tap Dial, faster modals, and safe Android footer spacing.',
  },
] as const;

export const ADMIN_RELEASE_NOTES = [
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
