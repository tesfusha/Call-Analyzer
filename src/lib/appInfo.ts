export const APP_NAME = 'Call Analyzer - ETH';
export const APP_VERSION_NAME = '1.0.8';
export const APP_VERSION_CODE = 16;
export const APP_VERSION = APP_VERSION_NAME;
export const APP_RELEASE_LABEL = 'Quick Actions, Collapsible UI & Offline Sync';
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
    id: 'quick-action-styles',
    title: 'Custom Quick Action Bar',
    detail: 'Choose your preferred quick action launcher layout right in Settings.',
  },
  {
    id: 'collapsible-clean-ui',
    title: 'Compact One-Row & Collapsible UI',
    detail: 'Static single-row appearance controls, collapsible options, and clearer wording.',
  },
  {
    id: 'clearer-heatmap',
    title: 'Clearer Activity Heatmap',
    detail: 'Upgraded Analytics heatmap with clearer peak labels and easier daily reading.',
  },
  {
    id: 'offline-sync-reliability',
    title: 'Resilient Offline Sync',
    detail: 'Seamless local-first offline fallback with automatic cloud sync recovery.',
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
