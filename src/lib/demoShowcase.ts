import { DEMO_RECORDING_ADMIN_EMAIL } from '@/src/lib/appInfo';
import { getContactKey } from '@/src/lib/contacts';
import type { TariffConfig } from '@/src/lib/ethiopia';
import { toEatDateString } from '@/src/lib/gamification';
import { getEatWeekKey } from '@/src/lib/reminders';
import type {
  CallDirection,
  CallRecord,
  ContactProfile,
  PointsHistoryEntry,
  ReconnectProgressRecord,
  ScheduledCall,
  SimCarriers,
  SimLabels,
  SimSlot,
  StreakRecord,
  VoiceBundles,
} from '@/src/types/call';

/**
 * Returns true ONLY for the dedicated Admin 2 promo/demo recording account.
 * That account is hard-blocked from reading real device call logs or contacts
 * so screen recordings never leak personal numbers.
 */
export function isDemoRecordingAccountEmail(email?: string | null): boolean {
  if (!email) return false;
  return email.trim().toLowerCase() === DEMO_RECORDING_ADMIN_EMAIL.toLowerCase();
}

export interface DemoShowcaseBundle {
  calls: CallRecord[];
  contacts: Record<string, ContactProfile>;
  scheduledCalls: ScheduledCall[];
  favoritesArray: string[];
  tariffs: TariffConfig;
  simLabels: SimLabels;
  simCarriers: SimCarriers;
  voiceBundles: VoiceBundles;
  streaks: StreakRecord;
  pointsHistory: PointsHistoryEntry[];
  reconnectProgress: ReconnectProgressRecord;
  profileName: string;
}

export interface DemoRecordingSceneItem {
  id: string;
  section: string;
  tab: string;
  recommendedSec: number;
  highlightFeature: string;
  recordingAction: string;
}

/**
 * Curated scene-by-scene recording shot list (~75s master capture) designed
 * so Admin 2 can record one smooth vertical walkthrough and slice into
 * standalone 15–30s TikTok / Reels / Shorts / Telegram clips.
 */
export const DEMO_RECORDING_SCENE_PLAN: readonly DemoRecordingSceneItem[] = [
  {
    id: 'scene-calls-home',
    section: '1. Calls Home, Dual-SIM & Smart Filters',
    tab: 'Calls',
    recommendedSec: 10,
    highlightFeature: 'Ethio Telecom + Safaricom logs, missed calls & spam/flash-ring filter',
    recordingAction: 'Slow scroll Today & Yesterday calls, tap SIM 1 / SIM 2 filter chip once.',
  },
  {
    id: 'scene-ride-short-calls',
    section: '2. Ride (8294), Yango (8610) & Delivery',
    tab: 'Calls / Quick Actions',
    recommendedSec: 8,
    highlightFeature: '1-tap Ethiopian Ride, Yango & courier short-call shortcuts',
    recordingAction: 'Open Quick Actions / Ride shortcuts, show 8294 & 8610 1-tap dial tiles.',
  },
  {
    id: 'scene-followups-unanswered',
    section: '3. Follow-Ups, Unanswered Check-In & Scheduled Call',
    tab: 'Bell → Follow-ups',
    recommendedSec: 10,
    highlightFeature: 'Missed call callbacks, Unanswered outgoing check-in & HR interview reminder',
    recordingAction: 'Tap Bell icon → Follow-ups tab, show Dawit HR scheduled call & Selam missed call.',
  },
  {
    id: 'scene-wishes-holidays',
    section: '4. Ethiopian Calendar, Birthdays & Pre-Filled Wishes',
    tab: 'Bell → Wishes / Calendar',
    recommendedSec: 10,
    highlightFeature: 'Today’s birthday + 13-month Ethiopian holidays with 1-tap Amharic/English wishes',
    recordingAction: 'Open Wishes tab → tap Selamawit Birthday Wish → show Telegram/WhatsApp/SMS pre-fill.',
  },
  {
    id: 'scene-reconnect-streaks',
    section: '5. Quiet Contacts, Dual Streaks & Talk Milestones',
    tab: 'Bell → Reconnect & Analytics',
    recommendedSec: 12,
    highlightFeature: 'Quiet friend alerts (Bereket 35d) + Mom 8-day / 1-hr Milestone card',
    recordingAction: 'Show Reconnect tab, then open Analytics → Contact Streaks & tap Mom’s shareable milestone card.',
  },
  {
    id: 'scene-usage-bundles',
    section: '6. Dual-SIM ETB Spend, Voice Packages & USSD',
    tab: 'Usage',
    recommendedSec: 10,
    highlightFeature: 'Ethio Telecom vs Safaricom cost breakdown, Voice Packages & USSD shortcuts',
    recordingAction: 'Open Usage tab → show SIM 1 & SIM 2 package bars, ETB spend chart & Carrier shortcuts.',
  },
  {
    id: 'scene-analytics-pdf',
    section: '7. Analytics Charts, Top Callers & PDF Report',
    tab: 'Analytics',
    recommendedSec: 8,
    highlightFeature: 'Top callers, peak calling hours, Call Wrapped & 1-tap PDF export',
    recordingAction: 'Scroll Top Callers & call duration chart, briefly open Call Wrapped or PDF export button.',
  },
  {
    id: 'scene-career-privacy',
    section: '8. Ethiopian Talent Hub & Local PIN Privacy',
    tab: 'Career & Settings',
    recommendedSec: 10,
    highlightFeature: 'Ethiopian Talent Hub directory + 100% on-device PIN / Fingerprint lock',
    recordingAction: 'Show Career Talent Hub briefly, then Settings → Security PIN lock & Privacy badge.',
  },
] as const;

const MINUTE_MS = 60_000;
const HOUR_MS = 3_600_000;
const DAY_MS = 86_400_000;

function makeDemoCallId(index: number, number: string, timestamp: number): string {
  const digits = number.replace(/[^0-9]/g, '').slice(-6) || '000000';
  return `demo_showcase_${index}_${digits}_${Math.floor(timestamp / 1000)}`;
}

/**
 * Generates a rich, fresh-relative-to-now Ethiopian demo dataset exclusively for
 * Admin 2 (`tesfutilahun66@gmail.com`). Uses strictly fictional placeholder numbers
 * (+2519110001xx / +2517110002xx) that never collide with real people or legacy
 * cleanup filters.
 */
export function buildAdmin2DemoShowcase(now: Date = new Date()): DemoShowcaseBundle {
  const nowMs = now.getTime();
  const todayMonth = now.getMonth() + 1;
  const todayDay = now.getDate();

  const plus2Days = new Date(nowMs + 2 * DAY_MS);
  const plus4Days = new Date(nowMs + 4 * DAY_MS);

  // Align relative day helper so consecutive EAT days are always deterministic
  const startOfTodayApprox = nowMs - ((now.getHours() * 60 + now.getMinutes()) * MINUTE_MS);
  const eatDayAt = (daysAgo: number, hourOfDay: number, minute = 15): number => {
    const candidate = startOfTodayApprox - daysAgo * DAY_MS + hourOfDay * HOUR_MS + minute * MINUTE_MS;
    return Math.min(candidate, nowMs - 10 * MINUTE_MS);
  };

  const contactList: ContactProfile[] = [
    {
      key: getContactKey('+251911000101'),
      number: '+251911000101',
      name: 'Mom (Eteye Tigist)',
      tag: 'Family',
      birthday: { month: 5, day: 14, calendar: 'gregorian' },
      events: [
        {
          id: 'demo-evt-mom-dinner',
          title: 'Family Buna & Dinner',
          month: plus4Days.getMonth() + 1,
          day: plus4Days.getDate(),
          calendar: 'gregorian',
        },
      ],
      notes: 'Calls every evening around 7 PM',
      telegramUsername: 'eteye_demo',
      isPrimary: true,
      updatedAt: nowMs - 2 * HOUR_MS,
    },
    {
      key: getContactKey('+251911000102'),
      number: '+251911000102',
      name: 'Hanna Girma',
      tag: 'Family',
      birthday: { month: 9, day: 11, calendar: 'gregorian' },
      events: [],
      notes: 'Sister · Bole',
      telegramUsername: 'hanna_demo',
      instagramUsername: 'hanna.addis',
      updatedAt: nowMs - DAY_MS,
    },
    {
      key: getContactKey('+251911000103'),
      number: '+251911000103',
      name: 'Selamawit Bekele',
      tag: 'Friends',
      birthday: { month: todayMonth, day: todayDay, calendar: 'gregorian' },
      events: [],
      notes: 'Birthday today! Send Amharic wish on Telegram',
      telegramUsername: 'selam_demo',
      instagramUsername: 'selam.addis',
      updatedAt: nowMs - 30 * MINUTE_MS,
    },
    {
      key: getContactKey('+251711000201'),
      number: '+251711000201',
      name: 'Dawit Tadesse (HR)',
      tag: 'Work',
      birthday: null,
      events: [],
      notes: 'Senior Recruiter · Addis Tech Hub',
      telegramUsername: 'dawit_hr_demo',
      updatedAt: nowMs - 1 * HOUR_MS,
    },
    {
      key: getContactKey('+251711000202'),
      number: '+251711000202',
      name: 'Abel Kassahun',
      tag: 'Work',
      birthday: null,
      events: [],
      notes: 'Product Designer · Safaricom line',
      telegramUsername: 'abel_ui_demo',
      updatedAt: nowMs - 2 * DAY_MS,
    },
    {
      key: getContactKey('+251911000105'),
      number: '+251911000105',
      name: 'Yonas Kebede',
      tag: 'Friends',
      birthday: { month: plus2Days.getMonth() + 1, day: plus2Days.getDate(), calendar: 'gregorian' },
      events: [],
      notes: 'Ethio Telecom SIM — also has Safaricom number',
      telegramUsername: 'yonas_demo',
      updatedAt: nowMs - 3 * DAY_MS,
    },
    {
      key: getContactKey('+251711000205'),
      number: '+251711000205',
      name: 'Yonas Kebede',
      tag: 'Friends',
      birthday: null,
      events: [],
      notes: 'Safaricom SIM (duplicate contact merge demo)',
      updatedAt: nowMs - 3 * DAY_MS,
    },
    {
      key: getContactKey('+251911000106'),
      number: '+251911000106',
      name: 'Bereket Alemu',
      tag: 'Friends',
      birthday: null,
      events: [],
      notes: 'University roommate — check in soon!',
      telegramUsername: 'bereket_demo',
      updatedAt: nowMs - 35 * DAY_MS,
    },
    {
      key: getContactKey('+251711000204'),
      number: '+251711000204',
      name: 'Mekdes Hailu',
      tag: 'Family',
      birthday: null,
      events: [],
      notes: 'Cousin in Hawassa',
      updatedAt: nowMs - 28 * DAY_MS,
    },
    {
      key: getContactKey('+251911000109'),
      number: '+251911000109',
      name: 'Dr. Kidist Tesfaye',
      tag: 'VIP',
      birthday: null,
      events: [],
      notes: 'Clinic follow-up contact',
      updatedAt: nowMs - 5 * DAY_MS,
    },
  ];

  const contacts: Record<string, ContactProfile> = {};
  for (const profile of contactList) {
    contacts[profile.key] = profile;
  }

  type SeedCall = {
    number: string;
    name: string | null;
    direction: CallDirection;
    sim: SimSlot;
    timestamp: number;
    duration: number;
    note: string | null;
    tag: string | null;
  };

  const rawCalls: SeedCall[] = [
    // === TODAY: Highlights for immediate home screen & notifications ===
    // 1. Recent unanswered outgoing call (triggers Unanswered Call Check-In!)
    {
      number: '+251711000201',
      name: 'Dawit Tadesse (HR)',
      direction: 'outgoing',
      sim: 'SIM 2',
      timestamp: nowMs - 14 * MINUTE_MS,
      duration: 0,
      note: 'Tried confirming interview slot',
      tag: 'Work',
    },
    // 2. Recent missed call from today's birthday friend
    {
      number: '+251911000103',
      name: 'Selamawit Bekele',
      direction: 'missed',
      sim: 'SIM 1',
      timestamp: nowMs - 26 * MINUTE_MS,
      duration: 0,
      note: null,
      tag: 'Friends',
    },
    // 3. Ride 8294 & Yango 8610 Ethiopian short calls
    {
      number: '8294',
      name: 'RIDE Ethiopia',
      direction: 'outgoing',
      sim: 'SIM 1',
      timestamp: nowMs - 52 * MINUTE_MS,
      duration: 48,
      note: 'Bole Medhanialem pickup',
      tag: 'Delivery',
    },
    {
      number: '8610',
      name: 'Yango Addis',
      direction: 'outgoing',
      sim: 'SIM 2',
      timestamp: nowMs - 3 * HOUR_MS,
      duration: 36,
      note: 'Kazanchis office ride',
      tag: 'Delivery',
    },
    // 4. Mom today (completes 8-day streak + 1 hr talk milestone!)
    {
      number: '+251911000101',
      name: 'Mom (Eteye Tigist)',
      direction: 'incoming',
      sim: 'SIM 1',
      timestamp: nowMs - 2 * HOUR_MS,
      duration: 620,
      note: 'Morning check-in & Sunday lunch plan',
      tag: 'Family',
    },
    // 5. Long-gap return call (Dr. Kidist called back after 38 days)
    {
      number: '+251911000109',
      name: 'Dr. Kidist Tesfaye',
      direction: 'incoming',
      sim: 'SIM 1',
      timestamp: nowMs - 4 * HOUR_MS,
      duration: 215,
      note: 'Annual checkup appointment confirmed',
      tag: 'VIP',
    },
    // 6. Flash-ring / Spam caller cluster (for 1-tap Spam/Flash filter)
    {
      number: '+251999000901',
      name: null,
      direction: 'missed',
      sim: 'SIM 1',
      timestamp: nowMs - 95 * MINUTE_MS,
      duration: 0,
      note: null,
      tag: null,
    },
    {
      number: '+251999000901',
      name: null,
      direction: 'incoming',
      sim: 'SIM 1',
      timestamp: nowMs - 140 * MINUTE_MS,
      duration: 2,
      note: null,
      tag: null,
    },
    {
      number: '+251999000901',
      name: null,
      direction: 'missed',
      sim: 'SIM 1',
      timestamp: nowMs - 220 * MINUTE_MS,
      duration: 0,
      note: null,
      tag: null,
    },
    // 7. Work call on Safaricom SIM 2
    {
      number: '+251711000202',
      name: 'Abel Kassahun',
      direction: 'outgoing',
      sim: 'SIM 2',
      timestamp: nowMs - 5 * HOUR_MS,
      duration: 485,
      note: 'Reviewed v1.0.10 promo banner layout',
      tag: 'Work',
    },

    // === YESTERDAY (Populates 8:00 AM Yesterday Summary cleanly) ===
    {
      number: '+251911000101',
      name: 'Mom (Eteye Tigist)',
      direction: 'outgoing',
      sim: 'SIM 1',
      timestamp: eatDayAt(1, 19, 20),
      duration: 540,
      note: 'Evening catch-up',
      tag: 'Family',
    },
    {
      number: '+251911000102',
      name: 'Hanna Girma',
      direction: 'incoming',
      sim: 'SIM 1',
      timestamp: eatDayAt(1, 17, 10),
      duration: 390,
      note: 'Gift idea for Selam’s birthday',
      tag: 'Family',
    },
    {
      number: '+251711000201',
      name: 'Dawit Tadesse (HR)',
      direction: 'incoming',
      sim: 'SIM 2',
      timestamp: eatDayAt(1, 14, 35),
      duration: 690,
      note: 'Technical interview details & salary range',
      tag: 'Work',
    },
    {
      number: '+251911000105',
      name: 'Yonas Kebede',
      direction: 'outgoing',
      sim: 'SIM 1',
      timestamp: eatDayAt(1, 12, 15),
      duration: 260,
      note: 'Coffee near Piassa',
      tag: 'Friends',
    },
    {
      number: '+251711000205',
      name: 'Yonas Kebede',
      direction: 'incoming',
      sim: 'SIM 2',
      timestamp: eatDayAt(1, 11, 50),
      duration: 145,
      note: 'Called from Safaricom line',
      tag: 'Friends',
    },
    {
      number: '8294',
      name: 'RIDE Ethiopia',
      direction: 'outgoing',
      sim: 'SIM 1',
      timestamp: eatDayAt(1, 8, 45),
      duration: 42,
      note: 'Morning airport drop-off',
      tag: 'Delivery',
    },

    // === MOM 8-DAY CONSECUTIVE STREAK (Days 2..7 ago, > 65 mins total) ===
    {
      number: '+251911000101',
      name: 'Mom (Eteye Tigist)',
      direction: 'incoming',
      sim: 'SIM 1',
      timestamp: eatDayAt(2, 19, 10),
      duration: 510,
      note: null,
      tag: 'Family',
    },
    {
      number: '+251911000101',
      name: 'Mom (Eteye Tigist)',
      direction: 'outgoing',
      sim: 'SIM 1',
      timestamp: eatDayAt(3, 18, 50),
      duration: 480,
      note: null,
      tag: 'Family',
    },
    {
      number: '+251911000101',
      name: 'Mom (Eteye Tigist)',
      direction: 'incoming',
      sim: 'SIM 1',
      timestamp: eatDayAt(4, 19, 30),
      duration: 560,
      note: null,
      tag: 'Family',
    },
    {
      number: '+251911000101',
      name: 'Mom (Eteye Tigist)',
      direction: 'outgoing',
      sim: 'SIM 1',
      timestamp: eatDayAt(5, 18, 25),
      duration: 495,
      note: null,
      tag: 'Family',
    },
    {
      number: '+251911000101',
      name: 'Mom (Eteye Tigist)',
      direction: 'incoming',
      sim: 'SIM 1',
      timestamp: eatDayAt(6, 19, 5),
      duration: 525,
      note: null,
      tag: 'Family',
    },
    {
      number: '+251911000101',
      name: 'Mom (Eteye Tigist)',
      direction: 'outgoing',
      sim: 'SIM 1',
      timestamp: eatDayAt(7, 19, 40),
      duration: 440,
      note: 'Weekly family check-in',
      tag: 'Family',
    },

    // === HANNA 4-DAY STREAK ENDING YESTERDAY (Triggers "Keep streak alive today!" nudge) ===
    {
      number: '+251911000102',
      name: 'Hanna Girma',
      direction: 'outgoing',
      sim: 'SIM 1',
      timestamp: eatDayAt(2, 16, 20),
      duration: 310,
      note: null,
      tag: 'Family',
    },
    {
      number: '+251911000102',
      name: 'Hanna Girma',
      direction: 'incoming',
      sim: 'SIM 1',
      timestamp: eatDayAt(3, 15, 45),
      duration: 285,
      note: null,
      tag: 'Family',
    },
    {
      number: '+251911000102',
      name: 'Hanna Girma',
      direction: 'outgoing',
      sim: 'SIM 1',
      timestamp: eatDayAt(4, 17, 30),
      duration: 420,
      note: 'Weekend market list',
      tag: 'Family',
    },

    // === LAST 3–20 DAYS: Rich Dual-SIM Analytics, ETB Spend & Talk Time ===
    {
      number: '+251711000201',
      name: 'Dawit Tadesse (HR)',
      direction: 'outgoing',
      sim: 'SIM 2',
      timestamp: eatDayAt(3, 10, 20),
      duration: 780,
      note: 'Initial screening call',
      tag: 'Work',
    },
    {
      number: '+251711000201',
      name: 'Dawit Tadesse (HR)',
      direction: 'incoming',
      sim: 'SIM 2',
      timestamp: eatDayAt(6, 11, 15),
      duration: 840,
      note: 'Portfolio walkthrough',
      tag: 'Work',
    },
    {
      number: '+251711000202',
      name: 'Abel Kassahun',
      direction: 'incoming',
      sim: 'SIM 2',
      timestamp: eatDayAt(2, 14, 10),
      duration: 615,
      note: 'Sprint review sync',
      tag: 'Work',
    },
    {
      number: '+251711000202',
      name: 'Abel Kassahun',
      direction: 'outgoing',
      sim: 'SIM 2',
      timestamp: eatDayAt(5, 16, 40),
      duration: 530,
      note: null,
      tag: 'Work',
    },
    {
      number: '+251711000202',
      name: 'Abel Kassahun',
      direction: 'outgoing',
      sim: 'SIM 2',
      timestamp: eatDayAt(9, 11, 25),
      duration: 470,
      note: 'Client feedback review',
      tag: 'Work',
    },
    {
      number: '+251911000103',
      name: 'Selamawit Bekele',
      direction: 'outgoing',
      sim: 'SIM 1',
      timestamp: eatDayAt(4, 20, 15),
      duration: 510,
      note: 'Planned Saturday dinner',
      tag: 'Friends',
    },
    {
      number: '+251911000103',
      name: 'Selamawit Bekele',
      direction: 'incoming',
      sim: 'SIM 1',
      timestamp: eatDayAt(8, 18, 30),
      duration: 465,
      note: null,
      tag: 'Friends',
    },
    {
      number: '+251911000105',
      name: 'Yonas Kebede',
      direction: 'outgoing',
      sim: 'SIM 1',
      timestamp: eatDayAt(5, 13, 10),
      duration: 325,
      note: null,
      tag: 'Friends',
    },
    {
      number: '+251911000105',
      name: 'Yonas Kebede',
      direction: 'incoming',
      sim: 'SIM 1',
      timestamp: eatDayAt(11, 15, 20),
      duration: 410,
      note: 'Football match tickets',
      tag: 'Friends',
    },
    {
      number: '+251711000205',
      name: 'Yonas Kebede',
      direction: 'outgoing',
      sim: 'SIM 2',
      timestamp: eatDayAt(12, 17, 5),
      duration: 245,
      note: null,
      tag: 'Friends',
    },
    {
      number: '8294',
      name: 'RIDE Ethiopia',
      direction: 'outgoing',
      sim: 'SIM 1',
      timestamp: eatDayAt(4, 8, 30),
      duration: 54,
      note: null,
      tag: 'Delivery',
    },
    {
      number: '8610',
      name: 'Yango Addis',
      direction: 'outgoing',
      sim: 'SIM 2',
      timestamp: eatDayAt(6, 18, 15),
      duration: 39,
      note: null,
      tag: 'Delivery',
    },
    {
      number: '+251911000112',
      name: 'Addis Courier',
      direction: 'incoming',
      sim: 'SIM 1',
      timestamp: eatDayAt(7, 13, 50),
      duration: 75,
      note: 'Package delivered at reception',
      tag: 'Delivery',
    },
    {
      number: '+251711000202',
      name: 'Abel Kassahun',
      direction: 'outgoing',
      sim: 'SIM 2',
      timestamp: eatDayAt(14, 10, 45),
      duration: 640,
      note: 'Architecture call',
      tag: 'Work',
    },
    {
      number: '+251911000101',
      name: 'Mom (Eteye Tigist)',
      direction: 'incoming',
      sim: 'SIM 1',
      timestamp: eatDayAt(15, 19, 10),
      duration: 580,
      note: null,
      tag: 'Family',
    },
    {
      number: '+251911000102',
      name: 'Hanna Girma',
      direction: 'outgoing',
      sim: 'SIM 1',
      timestamp: eatDayAt(16, 16, 5),
      duration: 360,
      note: null,
      tag: 'Family',
    },
    {
      number: '+251711000201',
      name: 'Dawit Tadesse (HR)',
      direction: 'outgoing',
      sim: 'SIM 2',
      timestamp: eatDayAt(18, 11, 30),
      duration: 520,
      note: null,
      tag: 'Work',
    },
    {
      number: '+251911000103',
      name: 'Selamawit Bekele',
      direction: 'outgoing',
      sim: 'SIM 1',
      timestamp: eatDayAt(20, 20, 0),
      duration: 430,
      note: null,
      tag: 'Friends',
    },

    // === QUIET CONTACTS (Frequent before, silent for 28–35 days → Reconnect tab!) ===
    {
      number: '+251911000106',
      name: 'Bereket Alemu',
      direction: 'outgoing',
      sim: 'SIM 1',
      timestamp: eatDayAt(35, 18, 20),
      duration: 420,
      note: 'Last catch-up before busy sprint',
      tag: 'Friends',
    },
    {
      number: '+251911000106',
      name: 'Bereket Alemu',
      direction: 'incoming',
      sim: 'SIM 1',
      timestamp: eatDayAt(39, 17, 10),
      duration: 310,
      note: null,
      tag: 'Friends',
    },
    {
      number: '+251911000106',
      name: 'Bereket Alemu',
      direction: 'outgoing',
      sim: 'SIM 1',
      timestamp: eatDayAt(43, 19, 0),
      duration: 280,
      note: null,
      tag: 'Friends',
    },
    {
      number: '+251911000106',
      name: 'Bereket Alemu',
      direction: 'incoming',
      sim: 'SIM 1',
      timestamp: eatDayAt(47, 16, 30),
      duration: 365,
      note: null,
      tag: 'Friends',
    },
    {
      number: '+251711000204',
      name: 'Mekdes Hailu',
      direction: 'incoming',
      sim: 'SIM 2',
      timestamp: eatDayAt(28, 15, 40),
      duration: 390,
      note: 'Hawassa family update',
      tag: 'Family',
    },
    {
      number: '+251711000204',
      name: 'Mekdes Hailu',
      direction: 'outgoing',
      sim: 'SIM 2',
      timestamp: eatDayAt(32, 16, 15),
      duration: 270,
      note: null,
      tag: 'Family',
    },
    {
      number: '+251711000204',
      name: 'Mekdes Hailu',
      direction: 'incoming',
      sim: 'SIM 2',
      timestamp: eatDayAt(36, 18, 5),
      duration: 340,
      note: null,
      tag: 'Family',
    },

    // === OLDER CALL FOR LONG-GAP RETURN COMPARISON (Dr. Kidist 38 days ago) ===
    {
      number: '+251911000109',
      name: 'Dr. Kidist Tesfaye',
      direction: 'outgoing',
      sim: 'SIM 1',
      timestamp: eatDayAt(38, 10, 30),
      duration: 185,
      note: 'Lab results review',
      tag: 'VIP',
    },
  ];

  const calls: CallRecord[] = rawCalls
    .map((entry, idx) => ({
      id: makeDemoCallId(idx, entry.number, entry.timestamp),
      number: entry.number,
      name: entry.name,
      direction: entry.direction,
      sim: entry.sim,
      timestamp: Math.round(entry.timestamp),
      duration: entry.duration,
      note: entry.note,
      tag: entry.tag,
    }))
    .sort((a, b) => b.timestamp - a.timestamp);

  const scheduledCalls: ScheduledCall[] = [
    {
      id: 'demo-sched-interview',
      number: '+251711000201',
      name: 'Dawit Tadesse (HR)',
      scheduledFor: nowMs + 2 * HOUR_MS,
      note: 'Confirm Tuesday 10:00 AM technical interview',
      sourceCallId: calls[0]?.id ?? null,
      status: 'pending',
      notifiedAt: null,
      createdAt: nowMs - 12 * MINUTE_MS,
    },
    {
      id: 'demo-sched-birthday',
      number: '+251911000103',
      name: 'Selamawit Bekele',
      scheduledFor: nowMs + 4 * HOUR_MS,
      note: 'Call back & wish happy birthday!',
      sourceCallId: calls[1]?.id ?? null,
      status: 'pending',
      notifiedAt: null,
      createdAt: nowMs - 20 * MINUTE_MS,
    },
  ];

  const favoritesArray = [
    getContactKey('+251911000101'),
    getContactKey('+251711000201'),
  ];

  const voiceBundles: VoiceBundles = {
    sim1: {
      enabled: true,
      name: 'Ethio Monthly 300 Min',
      totalMinutes: 300,
      priceEtb: 180,
      startedAt: nowMs - 12 * DAY_MS,
      expiresAt: nowMs + 18 * DAY_MS,
    },
    sim2: {
      enabled: true,
      name: 'Safaricom 120 Min Pack',
      totalMinutes: 120,
      priceEtb: 110,
      startedAt: nowMs - 8 * DAY_MS,
      expiresAt: nowMs + 22 * DAY_MS,
    },
  };

  const todayEat = toEatDateString(nowMs);
  const streaks: StreakRecord = {
    currentStreak: 7,
    longestStreak: 12,
    lastActiveDate: todayEat,
    totalActiveDays: 19,
  };

  const pointsHistory: PointsHistoryEntry[] = [
    {
      id: 'demo-pt-1',
      reason: 'daily_open',
      points: 5,
      label: 'Daily check-in',
      timestamp: nowMs - 3 * HOUR_MS,
      eatDate: todayEat,
    },
    {
      id: 'demo-pt-2',
      reason: 'quick_callback',
      points: 10,
      label: 'Quick callback to Dawit Tadesse',
      timestamp: nowMs - DAY_MS,
      eatDate: toEatDateString(nowMs - DAY_MS),
    },
    {
      id: 'demo-pt-3',
      reason: 'streak_bonus',
      points: 20,
      label: '7-Day Streak Bonus',
      timestamp: nowMs - 2 * DAY_MS,
      eatDate: toEatDateString(nowMs - 2 * DAY_MS),
    },
    {
      id: 'demo-pt-4',
      reason: 'wish_opened',
      points: 5,
      label: 'Sent holiday wish',
      timestamp: nowMs - 3 * DAY_MS,
      eatDate: toEatDateString(nowMs - 3 * DAY_MS),
    },
    {
      id: 'demo-pt-5',
      reason: 'reconnect_contact',
      points: 10,
      label: 'Reconnected with family',
      timestamp: nowMs - 4 * DAY_MS,
      eatDate: toEatDateString(nowMs - 4 * DAY_MS),
    },
  ];

  return {
    calls,
    contacts,
    scheduledCalls,
    favoritesArray,
    tariffs: {
      sim1RatePerMin: 0.72,
      sim2RatePerMin: 0.85,
      billingMode: 'per-second',
      monthlyBudgetEtb: 500,
    },
    simLabels: {
      sim1Label: 'Ethio Telecom',
      sim2Label: 'Safaricom ETH',
    },
    simCarriers: {
      sim1: 'ETC',
      sim2: 'SFC',
    },
    voiceBundles,
    streaks,
    pointsHistory,
    reconnectProgress: {
      weekKey: getEatWeekKey(nowMs),
      contactedKeys: [getContactKey('+251911000109')],
    },
    profileName: 'Abebe Bikila (Demo)',
  };
}

export function buildDemoScenePlanClipboardText(): string {
  const totalSec = DEMO_RECORDING_SCENE_PLAN.reduce((sum, item) => sum + item.recommendedSec, 0);
  const lines = [
    `Call Analyzer - ETH · Admin 2 Screen Recording Plan (~${totalSec}s total)`,
    'Tip: Enable Do Not Disturb, record 9:16 portrait, pause 1 second between taps so cutting clips is effortless.',
    '',
  ];
  let cursorSec = 0;
  for (const item of DEMO_RECORDING_SCENE_PLAN) {
    const start = cursorSec;
    const end = cursorSec + item.recommendedSec;
    cursorSec = end;
    lines.push(
      `${item.section} [${start}s–${end}s · ${item.recommendedSec}s] (${item.tab})`,
      `  Feature: ${item.highlightFeature}`,
      `  Action: ${item.recordingAction}`,
      '',
    );
  }
  return lines.join('\n').trim();
}
