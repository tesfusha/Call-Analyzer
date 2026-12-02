export const APP_NAME = 'Call Analyzer - ETH';
export const APP_VERSION_NAME = '1.0.9';
export const APP_VERSION_CODE = 21;
export const APP_VERSION = APP_VERSION_NAME;
export const APP_RELEASE_LABEL = '50K Paginated Cloud Sync, Voice Bundles & Yesterday Analytics';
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
    id: 'paginated-cloud-sync',
    title: '50,000+ Call Log Paginated Sync',
    detail: 'Chunked, byte-bounded cloud batches with delta-only pushes and live batch progress past 2,000 calls.',
  },
  {
    id: 'reliable-voice-bundles',
    title: 'Instant Voice Package & Bundle Saving',
    detail: 'Smooth SIM 1 & SIM 2 voice bundle activation and setup edits with faster cloud sync reliability.',
  },
  {
    id: 'clearer-heatmap',
    title: 'Yesterday & Today Analytics',
    detail: 'Top Caller, Longest Call, collapsible Most Callers, and missed calls with 1-tap Call Back.',
  },
  {
    id: 'notification-actions',
    title: 'Vector Notification Icons & Deep Links',
    detail: 'Distinct category icons for summaries, missed calls, updates, and wishes that open straight to the right tab.',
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
