export const APP_NAME = 'Call Analyzer - ETH';
export const APP_VERSION_NAME = '1.0.13';
export const APP_VERSION_CODE = 27;
export const APP_VERSION = APP_VERSION_NAME;
export const APP_RELEASE_LABEL =
  'Faster calls and searchable services';
export const APP_CONTACT_EMAIL = 'tesfutilahun33@gmail.com';
export const DEMO_RECORDING_ADMIN_EMAIL = 'tesfutilahun66@gmail.com';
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
    id: 'calls-first',
    title: 'More room for recent calls',
    detail: 'Score & streaks starts collapsed. Tap it to see details. Find Schedule beside your call history and open milestones when you choose.',
  },
  {
    id: 'services',
    title: 'Find a service by name or number',
    detail: 'Open Usage → Services for mobile codes, emergency numbers, rides, food and parcels. Motors includes seven listings with alternative numbers where available.',
  },
  {
    id: 'direct-navigation',
    title: 'Fewer taps to get around',
    detail: 'Settings and Career or Admin now have their own tabs. Import calls directly from the Calls toolbar.',
  },
  {
    id: 'unanswered-checkins-and-holiday-alerts',
    title: 'Unanswered Call Check-Ins & 7:00 AM Holiday Alerts',
    detail:
      'Get automatic check-in reminders (5/10/15/30 min) when someone does not answer your outgoing call, 7:00 AM Ethiopian holiday alerts, and sleek compact swipe-up pop notifications.',
  },
  {
    id: 'dual-streaks-and-talk-milestones',
    title: 'Dual Day Streaks, Talk Milestones & Keep-Going Nudges',
    detail:
      'Track per-contact Day Streaks (3d, 5d, 1 wk, 2 wks, 1 mo, 1+ mo Special) alongside Talk Time milestones (15m–3+ hrs Special) with keep-going nudges and shareable cards.',
  },
  {
    id: 'ride-delivery-short-calls',
    title: 'Ethiopian Ride & Delivery Short Calls',
    detail:
      '1-tap dialing for Ride (8294), Yango (8610), food delivery, and Addis couriers right from Calls, Usage → Carrier, and Quick Actions.',
  },
  {
    id: 'usage-packages-budgets',
    title: 'Voice Packages & Collapsible SIM Budgets',
    detail:
      'Streamlined Usage Packages tab with compact SIM 1 & SIM 2 budget editing, filtered Dual-SIM stats, per-contact search, and 3-tile Carrier shortcuts.',
  },
  {
    id: 'focused-wishes-social-prefill',
    title: 'Faster Bell, Horizontal Holidays & Pre-Filled Wishes',
    detail:
      'Instant 3-tab Wishes & Alerts hub (Follow-ups, Wishes, Reconnect), full-width Ethiopian holiday selector, and auto pre-filled SMS, WhatsApp, Telegram & Instagram wishes.',
  },
  {
    id: 'ethiopian-talent-hub',
    title: 'Ethiopian Talent Hub, Smart Contacts & Duplicate Merger',
    detail:
      'Mobile Talent Hub with live Career Chat, multi-number contact merging, automatic carrier duplicate detection, and 1-tap spam/flash-ring caller filtering.',
  },
] as const;

export const ADMIN_RELEASE_NOTES = [
  {
    id: 'admin-6-task-grid',
    title: '6-Task Admin Grid (3 per Row)',
    detail:
      'Consolidated Admin console (Stats, Users, Inbox, Broadcasts, Career, Promo & Lab) arranged 3 per row for fast phone & desktop workflows.',
  },
  {
    id: 'cloud-run-backend',
    title: 'Google Cloud Run Backend & Auto Webhook',
    detail:
      'Live /api/health diagnostics, automatic HTTPS Telegram webhook registration, and deployment controls inside Broadcasts.',
  },
  {
    id: 'promo-studio-test-lab',
    title: 'Promo Studio, Higgsfield Video Mode & Style Lab',
    detail:
      'Updated v1.0.10 Build 24 ShotCraft & Higgsfield creative reels, live Pop Notification Style Lab (Options A/B/C), UI Craft previews (v1.0.4–v1.1.0), and 10s background alarm testers.',
  },
] as const;

export const APP_FEATURES = [
  {
    title: 'Dual-SIM Auto Sync & Backups',
    detail: 'Auto-sync Android calls & contacts, merge numbers, and export backups.',
  },
  {
    title: 'Usage Charts & PDF Reports',
    detail: 'Inspect call volume, ETB spend, and carrier splits with PDF export.',
  },
  {
    title: 'Voice Packages, Ride & USSD',
    detail: 'Track SIM minute packages, dial Ride 8294 / Yango 8610, and launch USSD fast.',
  },
  {
    title: 'Ethiopian Calendar & Wishes',
    detail: 'Track holidays & birthdays with pre-filled SMS/WhatsApp/Telegram wishes and PIN lock.',
  },
] as const;
