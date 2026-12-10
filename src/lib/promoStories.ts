import { APP_VERSION, APP_VERSION_CODE } from '@/src/lib/appInfo';

export type PromoStoryId =
  | 'interview'
  | 'birthday'
  | 'emergency'
  | 'quietSelam'
  | 'holiday'
  | 'v109'
  | 'curiosityReel';

export type PromoStorySceneId =
  | 'story_interview_call'
  | 'story_interview_schedule'
  | 'story_interview_saved'
  | 'story_interview_cta'
  | 'story_birthday_alert'
  | 'story_birthday_compose'
  | 'story_birthday_sent'
  | 'story_birthday_cta'
  | 'story_emergency_panic'
  | 'story_emergency_dial'
  | 'story_emergency_connected'
  | 'story_emergency_cta'
  | 'story_selam_quiet'
  | 'story_selam_insight'
  | 'story_selam_reconnect'
  | 'story_selam_cta'
  | 'story_holiday_calendar'
  | 'story_holiday_detail'
  | 'story_holiday_wishes'
  | 'story_holiday_cta'
  | 'story_v109_widget'
  | 'story_v109_bilingual'
  | 'story_v109_bundles'
  | 'story_v109_cta'
  | 'story_curiosity_daily'
  | 'story_curiosity_recap'
  | 'story_curiosity_alerts'
  | 'story_curiosity_cta';

export interface PromoStorySceneTemplate {
  id: PromoStorySceneId;
  shortTitle: string;
  durationSec: number;
}

export interface PromoStoryDefinition {
  id: PromoStoryId;
  title: string;
  shortLabel: string;
  tagline: string;
  defaultHeadline: string;
  scenes: PromoStorySceneTemplate[];
}

export interface StoryPromoCopy {
  kicker: string;
  title: string;
  subtitle: string;
  bullet1: string;
  bullet2: string;
}

export const PROMO_STORIES: ReadonlyArray<PromoStoryDefinition> = [
  {
    id: 'interview',
    title: '01. Job Interview Saved',
    shortLabel: 'Job Interview Saved',
    tagline: 'Scheduled next week’s HR interview call — reminder saved the big day.',
    defaultHeadline: 'HR called for next Tuesday’s interview.',
    scenes: [
      { id: 'story_interview_call', shortTitle: 'HR Call Arrives', durationSec: 4.2 },
      { id: 'story_interview_schedule', shortTitle: 'Schedule Call', durationSec: 4.5 },
      { id: 'story_interview_saved', shortTitle: 'Alert Saves Day', durationSec: 4.6 },
      { id: 'story_interview_cta', shortTitle: 'Never Miss Again', durationSec: 4.0 },
    ],
  },
  {
    id: 'birthday',
    title: '02. Friend’s Birthday Reminder',
    shortLabel: 'Friend’s Birthday',
    tagline: '8:00 AM birthday alert + instant Amharic wish before anyone else.',
    defaultHeadline: 'You almost forgot Dawit’s birthday.',
    scenes: [
      { id: 'story_birthday_alert', shortTitle: '8 AM Alert', durationSec: 4.2 },
      { id: 'story_birthday_compose', shortTitle: 'Amharic Wish', durationSec: 4.5 },
      { id: 'story_birthday_sent', shortTitle: 'First to Greet', durationSec: 4.4 },
      { id: 'story_birthday_cta', shortTitle: 'Every Birthday', durationSec: 4.0 },
    ],
  },
  {
    id: 'emergency',
    title: '03. Urgent Emergency Call',
    shortLabel: 'Urgent Emergency',
    tagline: 'Seconds mattered — instant 1-tap dial to 907 Ambulance & 991 Police.',
    defaultHeadline: 'When seconds matter, don’t search.',
    scenes: [
      { id: 'story_emergency_panic', shortTitle: 'Urgent Moment', durationSec: 4.2 },
      { id: 'story_emergency_dial', shortTitle: '907 / 991 List', durationSec: 4.4 },
      { id: 'story_emergency_connected', shortTitle: '907 Connected', durationSec: 4.5 },
      { id: 'story_emergency_cta', shortTitle: 'Always Ready', durationSec: 4.0 },
    ],
  },
  {
    id: 'quietSelam',
    title: '04. Quiet Call: Selam & Meron',
    shortLabel: 'Quiet Call: Selam',
    tagline: 'Selam hadn’t called her university friend in 45 days — one nudge reconnected them.',
    defaultHeadline: 'Selam hadn’t called Meron in 45 days.',
    scenes: [
      { id: 'story_selam_quiet', shortTitle: '45 Days Quiet', durationSec: 4.3 },
      { id: 'story_selam_insight', shortTitle: 'Rhythm Check', durationSec: 4.4 },
      { id: 'story_selam_reconnect', shortTitle: '28-Min Catch-Up', durationSec: 4.6 },
      { id: 'story_selam_cta', shortTitle: 'Keep Ties Alive', durationSec: 4.0 },
    ],
  },
  {
    id: 'holiday',
    title: '05. Holiday Calendar & Wishes',
    shortLabel: 'Holiday & Wishes',
    tagline: 'Checked Genna on the Ethiopian calendar & greeted loved ones in Amharic.',
    defaultHeadline: 'Check Ethiopian holidays. Greet in seconds.',
    scenes: [
      { id: 'story_holiday_calendar', shortTitle: 'Check Calendar', durationSec: 4.3 },
      { id: 'story_holiday_detail', shortTitle: 'Genna Details', durationSec: 4.4 },
      { id: 'story_holiday_wishes', shortTitle: 'Send Wishes', durationSec: 4.6 },
      { id: 'story_holiday_cta', shortTitle: 'Every Holiday', durationSec: 4.0 },
    ],
  },
  {
    id: 'v109',
    title: `06. v${APP_VERSION} B${APP_VERSION_CODE}: Ride, Packages & Wishes`,
    shortLabel: `v${APP_VERSION} Build ${APP_VERSION_CODE}`,
    tagline:
      '1-tap Ride (8294) & Delivery calls, redesigned Usage Packages & SIM budgets, plus pre-filled social wishes.',
    defaultHeadline: `Call Analyzer v${APP_VERSION} Build ${APP_VERSION_CODE} is here.`,
    scenes: [
      { id: 'story_v109_widget', shortTitle: 'Ride 8294 & Delivery', durationSec: 4.3 },
      { id: 'story_v109_bilingual', shortTitle: 'Usage Packages & SIMs', durationSec: 4.4 },
      { id: 'story_v109_bundles', shortTitle: 'Wishes & Talent Hub', durationSec: 4.6 },
      { id: 'story_v109_cta', shortTitle: `Get v${APP_VERSION} B${APP_VERSION_CODE}`, durationSec: 4.0 },
    ],
  },
  {
    id: 'curiosityReel',
    title: '07. Daily Calls, Summaries & Smart Alerts',
    shortLabel: 'Daily & Smart Alerts',
    tagline:
      'Exact time talked with Dawit, daily calls & usage, Ride 8294/Delivery, 8 AM yesterday recap, quiet contacts, 7 AM wishes, scheduling & missed-call check-ins.',
    defaultHeadline: 'Who did you talk to most — and for how long?',
    scenes: [
      { id: 'story_curiosity_daily', shortTitle: 'Talk Time & Usage', durationSec: 4.3 },
      { id: 'story_curiosity_recap', shortTitle: 'Yesterday Recap & Ride', durationSec: 4.4 },
      { id: 'story_curiosity_alerts', shortTitle: 'Wishes, Schedule & Missed', durationSec: 4.6 },
      { id: 'story_curiosity_cta', shortTitle: 'Every Answer Offline', durationSec: 4.0 },
    ],
  },
];

const STORY_SCENE_SET = new Set<string>(
  PROMO_STORIES.flatMap((story) => story.scenes.map((sc) => sc.id)),
);

export function isPromoStorySceneId(id: string): id is PromoStorySceneId {
  return STORY_SCENE_SET.has(id);
}

export function getPromoStoryById(id: PromoStoryId): PromoStoryDefinition {
  return PROMO_STORIES.find((s) => s.id === id) ?? PROMO_STORIES[0];
}

export function getStoryScenePromoCopy(id: PromoStorySceneId, headline: string): StoryPromoCopy {
  const customHook = headline.trim();
  switch (id) {
    // Story 1: Job Interview Saved
    case 'story_interview_call':
      return {
        kicker: 'Story 01 · Monday 2:15 PM',
        title: customHook || 'HR called for next Tuesday’s interview.',
        subtitle: 'A busy week ahead makes it easy to forget an important scheduled call.',
        bullet1: 'Incoming Ethio Tech HR call logged automatically',
        bullet2: 'Tap once to lock next week’s interview reminder',
      };
    case 'story_interview_schedule':
      return {
        kicker: 'Act 02 · Scheduled in Seconds',
        title: 'Set Exact Date, Time & Early Alert',
        subtitle: 'Pick next Tuesday 10:00 AM, add your interview note, and set a 15-min heads-up.',
        bullet1: 'Dual Ethiopian & Gregorian date confirmation',
        bullet2: 'Saves right inside your on-device Call Calendar',
      };
    case 'story_interview_saved':
      return {
        kicker: 'Act 03 · Next Tuesday · 9:45 AM',
        title: 'The Reminder That Saved the Interview',
        subtitle: '15 minutes early, Call Analyzer - ETH alerts you so you dial in calm and prepared.',
        bullet1: 'One-tap Call Now directly from the reminder',
        bullet2: 'Connected on time — zero missed opportunities',
      };
    case 'story_interview_cta':
      return {
        kicker: 'Never Miss Career Moments',
        title: 'Schedule Every Important Callback',
        subtitle: 'Turn important phone calls into reliable reminders that protect your future.',
        bullet1: 'Private on-device call scheduling & alerts',
        bullet2: 'Built for Ethiopian Dual-SIM everyday life',
      };

    // Story 2: Friend's Birthday Reminder
    case 'story_birthday_alert':
      return {
        kicker: 'Story 02 · 8:00 AM Morning Alert',
        title: customHook || 'You almost forgot Dawit’s birthday.',
        subtitle: 'Mornings get hectic—at 8:00 AM sharp, Call Analyzer - ETH pops up right on time.',
        bullet1: 'Automatic morning birthday notifications',
        bullet2: 'Works with Ethiopian & Gregorian birthdays',
      };
    case 'story_birthday_compose':
      return {
        kicker: 'Act 02 · Instant Wish Composer',
        title: 'Warm Amharic & English Greetings',
        subtitle: 'Pick a heartfelt birthday template, customize Dawit’s name, and tap Telegram.',
        bullet1: 'Ready-made Amharic & English birthday wishes',
        bullet2: 'Direct share to Telegram, WhatsApp, or SMS',
      };
    case 'story_birthday_sent':
      return {
        kicker: 'Act 03 · First to Celebrate',
        title: 'Sent Before Anyone Else Woke Up',
        subtitle: 'Dawit lights up seeing you remembered first—and your greeter streak grows.',
        bullet1: 'Instant delivery confirmation & quick callback',
        bullet2: 'Keep close friends feeling truly remembered',
      };
    case 'story_birthday_cta':
      return {
        kicker: 'Celebrate Every Friend',
        title: 'Never Forget a Birthday Again',
        subtitle: 'Save birthdays once and let Call Analyzer - ETH remind you every year at 8 AM.',
        bullet1: 'Dual EC / GC birthday tracking built in',
        bullet2: 'One-tap wishes in Amharic & English',
      };

    // Story 3: Urgent Emergency Call
    case 'story_emergency_panic':
      return {
        kicker: 'Story 03 · 11:18 PM · Urgent',
        title: customHook || 'When seconds matter, don’t search.',
        subtitle: 'In an emergency, nobody has time to search online for the right local number.',
        bullet1: 'Instant offline Emergency Hotlines shortcut',
        bullet2: 'Preloaded Ethiopian national & Addis shortcodes',
      };
    case 'story_emergency_dial':
      return {
        kicker: 'Act 02 · Verified Ethiopian Codes',
        title: '991 Police · 907 Ambulance · 939 Fire',
        subtitle: 'Clear Amharic & English emergency labels let anyone tap the right help fast.',
        bullet1: 'Verified 24/7 Police, Ambulance, Fire & Power codes',
        bullet2: 'Large touch targets built for stressful moments',
      };
    case 'story_emergency_connected':
      return {
        kicker: 'Act 03 · Connected in 2 Seconds',
        title: 'Dialed 907 Ambulance in One Tap',
        subtitle: 'Direct native dial launches immediately—help is on the way without delay.',
        bullet1: 'Toll-free emergency dispatch connection',
        bullet2: 'Works even with zero mobile internet',
      };
    case 'story_emergency_cta':
      return {
        kicker: 'Safety Always One Tap Away',
        title: 'Keep Every Emergency Number Ready',
        subtitle: 'Have verified Ethiopian emergency hotlines right inside your daily call companion.',
        bullet1: '100% offline emergency directory included',
        bullet2: 'Free Android companion for every household',
      };

    // Story 4: Quiet Contact — Selam & University Friend
    case 'story_selam_quiet':
      return {
        kicker: 'Story 04 · Quiet Contacts Alert',
        title: customHook || 'Selam hadn’t called Meron in 45 days.',
        subtitle: 'Work and daily routines flew by—Call Analyzer - ETH gently spotted the silence.',
        bullet1: 'Learns your natural calling rhythm privately',
        bullet2: 'Highlights overdue close friends without nagging',
      };
    case 'story_selam_insight':
      return {
        kicker: 'Act 02 · Friendship Rhythm',
        title: 'Normally Every 2 Weeks — Now 45 Days',
        subtitle: 'Selam opens Meron’s contact rhythm, sees their history, and taps Call Now.',
        bullet1: 'Shows last call date & typical catch-up pace',
        bullet2: 'Respects quiet hours & saved contacts only',
      };
    case 'story_selam_reconnect':
      return {
        kicker: 'Act 03 · Reconnected in One Tap',
        title: '45 Days of Silence Turned Into 28 Minutes',
        subtitle: 'One quick tap brought two university friends right back into laughter.',
        bullet1: 'Quiet alert cleared automatically after calling',
        bullet2: 'Weekly reconnect goal completed 3/3',
      };
    case 'story_selam_cta':
      return {
        kicker: 'Keep Real Friendships Alive',
        title: 'Never Let Close Friends Drift Away',
        subtitle: 'Gentle Quiet-Contact nudges remind you to call the people who truly matter.',
        bullet1: 'Private on-device relationship rhythm tracker',
        bullet2: 'Built for family, classmates & close friends',
      };

    // Story 5: Holiday Calendar Check & Wishes
    case 'story_holiday_calendar':
      return {
        kicker: 'Story 05 · 13-Month Ethiopian Calendar',
        title: customHook || 'Check Ethiopian holidays. Greet in seconds.',
        subtitle: 'Open the dual Ethiopian / Gregorian calendar and spot upcoming holidays instantly.',
        bullet1: 'Full 13-month Ethiopian calendar with GC dates',
        bullet2: 'Clear holiday, birthday & scheduled call markers',
      };
    case 'story_holiday_detail':
      return {
        kicker: 'Act 02 · Dual EC / GC Details',
        title: 'Genna (ገና) · Tahsas 29 EC · Jan 7',
        subtitle: 'Tap Tahsas 29 to see the holiday countdown and the family & friends to greet.',
        bullet1: 'Accurate Ethiopian holidays from Enkutatash to Fasika',
        bullet2: 'Jump straight from the calendar into Wish Composer',
      };
    case 'story_holiday_wishes':
      return {
        kicker: 'Act 03 · Warm Holiday Greetings',
        title: 'Send Beautiful Amharic Wishes in 1 Tap',
        subtitle: 'Ready-made Amharic holiday wishes share directly to Telegram, WhatsApp, or SMS.',
        bullet1: 'Authentic holiday greetings written in Amharic & English',
        bullet2: 'Greet mom, dad, and close friends in seconds',
      };
    case 'story_holiday_cta':
      return {
        kicker: 'Every Ethiopian Holiday Built In',
        title: 'Calendar & Wishes Together in One App',
        subtitle: 'Track Ethiopian holidays and send warm greetings without switching apps.',
        bullet1: 'Enkutatash · Meskel · Genna · Timket · Fasika',
        bullet2: 'Download Call Analyzer - ETH for Android',
      };

    // Story 6: Latest Release (v1.0.10 Build 24)
    case 'story_v109_widget':
      return {
        kicker: `v${APP_VERSION} Build ${APP_VERSION_CODE} · Ride & Delivery Short Calls`,
        title: customHook || 'Dial Ride 8294, Yango 8610 & Delivery in 1 Tap',
        subtitle:
          'Call Ethiopian ride-hailing, food delivery, and Addis couriers straight from Calls, Usage → Carrier, or Quick Actions without memorizing numbers.',
        bullet1: 'Ride 8294, Yango 8610, food delivery & couriers ready',
        bullet2: '1-tap dialing right beside USSD & offline 991/907 hotlines',
      };
    case 'story_v109_bilingual':
      return {
        kicker: `v${APP_VERSION} Build ${APP_VERSION_CODE} · Usage Packages & SIM Budgets`,
        title: 'Redesigned Usage Packages & Collapsible SIM Budgets',
        subtitle:
          'Manage Ethio Telecom & Safaricom SIM 1 / SIM 2 packages cleanly with collapsible budget editing, filtered Dual-SIM stats, and full English / አማርኛ UI.',
        bullet1: 'Clean SIM 1 & SIM 2 package bars with collapsible editor',
        bullet2: 'Per-contact search, 3-tile Carrier tab & Merge in Contacts',
      };
    case 'story_v109_bundles':
      return {
        kicker: `v${APP_VERSION} Build ${APP_VERSION_CODE} · Instant Wishes & Talent Hub`,
        title: 'Pre-Filled Holiday Wishes & Ethiopian Talent Hub',
        subtitle:
          'Open the instant Wishes & Alerts Bell, pick any Ethiopian holiday horizontally, send pre-filled SMS/WhatsApp/Telegram/Instagram wishes, and connect in Career Chat.',
        bullet1: 'Auto pre-filled Amharic & English social greetings',
        bullet2: '2-per-row Ethiopian Talent Hub with live Career Chat',
      };
    case 'story_v109_cta':
      return {
        kicker: `Call Analyzer - ETH v${APP_VERSION} Build ${APP_VERSION_CODE}`,
        title: 'Experience the Best Ethiopian Call Companion',
        subtitle:
          'Ride & Delivery short calls, Dual-SIM Usage Packages, pre-filled social wishes, and 100% on-device privacy.',
        bullet1: 'Private on-device call logs, contacts & PIN/Biometric lock',
        bullet2: `Download Call Analyzer - ETH v${APP_VERSION} (B${APP_VERSION_CODE}) today`,
      };

    // Story 7: Daily Calls, Summaries & Smart Alerts (curiosityReel)
    case 'story_curiosity_daily':
      return {
        kicker: 'Story 07 · Exact Talk Time & Call Usage',
        title: customHook || 'See Exact Talk Time & Daily Calls in 1 View',
        subtitle:
          'Check 42m 10s talked with Dawit Bekele, 14 daily calls today, Dual-SIM ETC/SFC usage packages, and live talk-time milestones.',
        bullet1: 'Exact minutes & seconds per person with 1h / 3h+ milestones',
        bullet2: 'SIM 1 & SIM 2 voice packages & Birr usage clarity',
      };
    case 'story_curiosity_recap':
      return {
        kicker: 'Act 02 · 8 AM Recap & Ride / Delivery Dialer',
        title: 'Yesterday’s Summary + 1-Tap Ride 8294 & Delivery',
        subtitle:
          'Wake up at 8 AM to yesterday’s recap (25 calls · 11m · ~2.00 ETB · 5 missed) and dial Ride 8294, Yango 8610 or delivery in one tap.',
        bullet1: 'Automatic 8:00 AM daily recap banner right on your phone',
        bullet2: 'One-tap Ride, Yango, food delivery & Addis couriers',
      };
    case 'story_curiosity_alerts':
      return {
        kicker: 'Act 03 · Wishes, Scheduling, Quiet & Missed Alerts',
        title: 'Compact Option A Alerts That Keep Ties Strong',
        subtitle:
          'Spot 28-day quiet contacts like Selamawit, send 7 AM pre-filled SMS/WhatsApp/TG wishes, schedule callbacks (+15m), and get 10m missed check-ins.',
        bullet1: 'Unanswered 10m check-in & missed-call compact banner',
        bullet2: 'Scheduled call alerts + 1-tap social wishes & reconnects',
      };
    case 'story_curiosity_cta':
      return {
        kicker: `Call Analyzer - ETH v${APP_VERSION} B${APP_VERSION_CODE}`,
        title: 'Every Answer You’re Curious About — On-Device',
        subtitle:
          'Daily calls, talk time per contact, Ride 8294, usage, yesterday’s recap, quiet friends, wishes & scheduling — 100% private.',
        bullet1: 'Zero cloud tracking — only synthetic sample contacts in demos',
        bullet2: 'Download Call Analyzer Ethiopia on Telegram today',
      };
  }
}

export const AMHARIC_STORY_SCENE_LINES: Record<PromoStorySceneId, string> = {
  // Story 1: Job Interview
  story_interview_call:
    'ሰኞ ከሰዓት፣ ለሚቀጥለው ሳምንት ማክሰኞ ጠዋት የሥራ ቃለ መጠይቅ ጥሪ ደረሰዎት። በሥራ ብዛት ግን... ሊረሱት ይችላሉ!',
  story_interview_schedule:
    'በኮል አናላይዘር ኢትዮጵያ ውስጥ፣ ቀኑን፣ ሰዓቱን እና ማስታወሻውን፣ በአንድ ንክኪ በቀላሉ ያስቀምጡ።',
  story_interview_saved:
    'ማክሰኞ ጠዋት፣ ከቃለ መጠይቁ አሥራ አምስት ደቂቃ በፊት አፑ አስታውሶዎት፣ በሰዓቱ በመደወል ዕድልዎን አዳነ!',
  story_interview_cta:
    'አስፈላጊ የሥራ እና የሕይወት ጥሪዎች እንዳያመልጥዎት፣ ኮል አናላይዘር ኢትዮጵያን አሁኑኑ ይጫኑ!',

  // Story 2: Friend's Birthday
  story_birthday_alert:
    'ጠዋት ሁለት ሰዓት ላይ፣ የቅርብ ጓደኛዎ ዳዊት ልደት መሆኑን አፑ በትክክል አስታወሰዎት!',
  story_birthday_compose:
    'ሳይጨነቁ፣ የተዘጋጀውን ውብ የአማርኛ የልደት መልካም ምኞት መርጠው፣ በቴሌግራም ይላኩ።',
  story_birthday_sent:
    'ከማንም ቀድመው በማስታወስዎ፣ ዳዊት በጣኣም ተደሰተ! ወዳጅነትዎም ይበልጥ ጠነከረ።',
  story_birthday_cta:
    'የወዳጆችዎን ልደት መቼም እንዳይረሱ፣ ኮል አናላይዘር ኢትዮጵያን ዛሬውኑ ይጫኑ!',

  // Story 3: Urgent Emergency
  story_emergency_panic:
    'በድንገተኛ አደጋ ጊዜ፣ ሰከንዶች ወሳኝ ናቸው... ትክክለኛውን የአደጋ ቁጥር ለመፈለግ ጊዜ የለም!',
  story_emergency_dial:
    'ኮል አናላይዘር ኢትዮጵያ፣ ዘጠኝ መቶ ዘጠና አንድ ፖሊስ፣ ዘጠኝ መቶ ሰባት አምቡላንስ፣ እና ዘጠኝ መቶ ሰላሳ ዘጠኝ እሳት አደጋን በአንድ ቦታ ያቀርባል።',
  story_emergency_connected:
    'በአንድ ንክኪ፣ ዘጠኝ መቶ ሰባት አምቡላንስን በሁለት ሰከንድ ውስጥ ደውለው፣ አስቸኳይ እርዳታ አገኙ!',
  story_emergency_cta:
    'ያለ ኢንተርኔትም የሚሠራ የአደጋ ጊዜ ደዋይ በስልክዎ እንዲኖር፣ ኮል አናላይዘር ኢትዮጵያን አሁኑኑ ይጫኑ!',

  // Story 4: Quiet Contact — Selam
  story_selam_quiet:
    'ሰላም በሥራ ምክንያት፣ የዩኒቨርሲቲ ጓደኛዋን ሜሮንን ሳትደውልላት፣ አርባ አምስት ቀናት አለፉ...',
  story_selam_insight:
    'የኮል አናላይዘር ዝም ያሉ ወዳጆች ማስታወሻ፣ ሰላምን ቀስ ብሎ አስታወሳት፤ ወዲያውኑም ደወለች።',
  story_selam_reconnect:
    'የአርባ አምስት ቀን ዝምታ፣ በሃያ ስምንት ደቂቃ ደስተኛ ወግ እና ሳቅ ተቀየረ!',
  story_selam_cta:
    'የምትወዷቸውን ጓደኞች እንዳትርቁ፣ ኮል አናላይዘር ኢትዮጵያን አሁኑኑ ይጫኑ!',

  // Story 5: Holiday Calendar & Wishes
  story_holiday_calendar:
    'በዓል ሲቀርብ፣ በአፑ የኢትዮጵያ ካላንደር ላይ ቀኑን በግልጽ በአንድ ጊዜ ይመልከቱ።',
  story_holiday_detail:
    'ታኅሣሥ ሃያ ዘጠኝ የገና በዓል መድረሱን፣ እና መልካም ምኞት የሚልኩላቸውን ቤተሰቦች በቀላሉ ይዩ።',
  story_holiday_wishes:
    'ውብ የአማርኛ የበዓል መልካም ምኞት፣ በአንድ ንክኪ ለቤተሰብ እና ለጓደኞች ይላኩ!',
  story_holiday_cta:
    'የኢትዮጵያ ካላንደር እና የበዓል ምኞቶች በአንድ አፕ! ኮል አናላይዘር ኢትዮጵያን አሁኑኑ ይጫኑ!',

  // Story 6: Latest Release (v1.0.10 Build 24)
  story_v109_widget:
    'በአዲሱ ማሻሻያ፣ ራይድ 8294፣ ያንጎ 8610 እና የምግብ ዴሊቨሪ ቁጥሮችን ሳይፈልጉ በአንድ ንክኪ ወዲያውኑ ይደውሉ!',
  story_v109_bilingual:
    'የኢትዮ ቴሌኮም እና ሳፋሪኮም ፓኬጆችንና ወርሃዊ በጀትን በንጹሕ Usage ፓኬጆች ገጽ በአማርኛም ሆነ በእንግሊዝኛ ይቆጣጠሩ።',
  story_v109_bundles:
    'በፈጣን የምኞት ደወል የኢትዮጵያ በዓላትን መርጠው በSMS፣ WhatsApp፣ Telegram እና Instagram የተዘጋጀ ምኞት ይላኩ፤ የሥራ ባለሙያዎችንም ያግኙ።',
  story_v109_cta: `የራይድ ጥሪ፣ የUsage ፓኬጆች እና የበዓል ምኞቶች በአንድ አፕ! ኮል አናላይዘር ኢትዮጵያ v${APP_VERSION} (Build ${APP_VERSION_CODE}) አሁኑኑ ያውርዱ!`,

  // Story 7: Daily Calls, Summaries & Smart Alerts
  story_curiosity_daily:
    'ከዳዊት በቀለ ጋር አርባ ሁለት ደቂቃ እንዳወሩ፣ የዛሬን አሥራ አራት ጥሪዎች እና የሁለቱን ሲም የUsage ወጪ በቅጽበት ይዩ።',
  story_curiosity_recap:
    'ጠዋት ሁለት ሰዓት የትናንትን ማጠቃለያ 25 ጥሪዎችና 5 ያመለጡን ያግኙ፤ ራይድ 8294፣ ያንጎ 8610 እና ዴሊቨሪ በ1 ንክኪ ይደውሉ።',
  story_curiosity_alerts:
    'ረጅም ጊዜ የጠፉ ወዳጆችን ያስታውሱ፣ በ7 ሰዓት የበዓል ምኞት በWhatsApp/TG ይላኩ፣ ቀጠሮ (+15 ደቂቃ) እና ያመለጡ ጥሪዎችን ይከታተሉ።',
  story_curiosity_cta: `የዕለት ጥሪዎች፣ የትናንት ማጠቃለያ፣ ራይድ እና ዘመናዊ ማስታወሻዎች በአንድ አፕ! ኮል አናላይዘር v${APP_VERSION} አሁኑኑ ይጫኑ!`,
};

export const ENGLISH_STORY_SCENE_LINES: Record<PromoStorySceneId, string> = {
  // Story 1: Job Interview
  story_interview_call:
    'Monday afternoon, HR calls with a final job interview for next Tuesday at 10 AM — easy to forget in a busy week.',
  story_interview_schedule:
    'In Call Analyzer Ethiopia, you lock in the date, time, and note with one tap.',
  story_interview_saved:
    'Next Tuesday at 9:45 AM, the reminder pops up right on time — you dial in calm and nail the interview.',
  story_interview_cta:
    'Never miss career-changing calls. Download Call Analyzer Ethiopia for Android today.',

  // Story 2: Friend's Birthday
  story_birthday_alert:
    'At 8 AM sharp, Call Analyzer Ethiopia alerts you that today is your close friend Dawit’s birthday.',
  story_birthday_compose:
    'Pick a warm Amharic or English birthday wish and send it via Telegram in seconds.',
  story_birthday_sent:
    'You were the very first friend to celebrate him, brightening his whole morning.',
  story_birthday_cta:
    'Never forget a friend’s birthday again. Download Call Analyzer Ethiopia today.',

  // Story 3: Urgent Emergency
  story_emergency_panic:
    'In a late-night emergency, every second counts and nobody has time to search for hotline numbers.',
  story_emergency_dial:
    'Open Call Analyzer Ethiopia for instant offline access to 991 Police, 907 Ambulance, and 939 Fire.',
  story_emergency_connected:
    'One tap dials 907 Ambulance in two seconds flat so urgent help is immediately on the way.',
  story_emergency_cta:
    'Keep verified Ethiopian emergency hotlines one tap away. Download Call Analyzer Ethiopia.',

  // Story 4: Quiet Contact — Selam
  story_selam_quiet:
    'Work got busy, and Selam didn’t realize forty-five days had passed since calling her university friend Meron.',
  story_selam_insight:
    'Call Analyzer’s Quiet Contacts gently nudged Selam with their usual two-week friendship rhythm.',
  story_selam_reconnect:
    'One tap turned forty-five days of silence into a twenty-eight minute catch-up full of laughter.',
  story_selam_cta:
    'Keep real friendships alive with gentle reconnect reminders. Download Call Analyzer Ethiopia.',

  // Story 5: Holiday Calendar & Wishes
  story_holiday_calendar:
    'Check upcoming Ethiopian holidays effortlessly on the built-in dual Ethiopian and Gregorian calendar.',
  story_holiday_detail:
    'Tap Tahsas 29 to view Genna details and everyone in your circle you want to greet.',
  story_holiday_wishes:
    'Send heartfelt Amharic holiday wishes to family and friends over Telegram or SMS in one tap.',
  story_holiday_cta:
    'Ethiopian calendar and holiday wishes together in one app. Download Call Analyzer Ethiopia.',

  // Story 6: Latest Release (v1.0.10 Build 24)
  story_v109_widget:
    'Dial Ride 8294, Yango 8610, food delivery, and Addis couriers in one tap right from Calls or Usage Carrier.',
  story_v109_bilingual:
    'Track Ethio Telecom and Safaricom SIM 1 and SIM 2 Voice Packages with collapsible monthly budgets in English or Amharic.',
  story_v109_bundles:
    'Open the instant Wishes Bell, scroll Ethiopian holidays horizontally, send pre-filled WhatsApp, Telegram, or SMS greetings, and explore Ethiopian Talent Hub.',
  story_v109_cta: `Experience Call Analyzer - ETH v${APP_VERSION} Build ${APP_VERSION_CODE} — Ride short calls, Usage Packages, and pre-filled social wishes.`,

  // Story 7: Daily Calls, Summaries & Smart Alerts
  story_curiosity_daily:
    'See exact time talked like 42 minutes with Dawit Bekele, today’s 14 daily calls, and Dual-SIM usage packages in one clear view.',
  story_curiosity_recap:
    'Wake up at 8 AM to yesterday’s call summary — 25 calls, 11 minutes, 5 missed — plus 1-tap Ride 8294, Yango 8610, and food delivery calls.',
  story_curiosity_alerts:
    'Send 7 AM pre-filled holiday wishes on SMS or WhatsApp, spot 28-day quiet contacts like Selamawit, schedule callbacks, and get 10-minute missed check-ins.',
  story_curiosity_cta: `Daily calls, exact talk time, Ride 8294, yesterday’s recap, wishes, and scheduling — get Call Analyzer Ethiopia v${APP_VERSION} today.`,
};
