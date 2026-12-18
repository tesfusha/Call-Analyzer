import { CURRENT_BACKUP_SCHEMA_VERSION, makeCallId } from '@/src/lib/import';
import type { CallDirection, CallRecord, SimSlot } from '@/src/types/call';

type SampleCallSeed = {
  number: string;
  name: string | null;
  direction: CallDirection;
  sim: SimSlot;
  daysAgo: number;
  hour: number;
  minute: number;
  duration: number;
  note: string | null;
  tag: string | null;
};

const SAMPLE_CALL_SEEDS: SampleCallSeed[] = [
  // Today (varied times: early morning -> evening)
  { number: '+251928419834', name: 'Eleni Mengistu', direction: 'incoming', sim: 'SIM 1', daysAgo: 0, hour: 7, minute: 22, duration: 248, note: 'Morning check-in before work', tag: 'Family' },
  { number: '+251911204503', name: 'Dawit Mekonnen', direction: 'outgoing', sim: 'SIM 1', daysAgo: 0, hour: 9, minute: 10, duration: 412, note: 'Reviewed API deployment checklist', tag: 'Coworkers' },
  { number: '+251704663309', name: 'Natnael Bekele', direction: 'missed', sim: 'SIM 2', daysAgo: 0, hour: 10, minute: 45, duration: 0, note: null, tag: 'Client' },
  { number: '+251918440219', name: null, direction: 'incoming', sim: 'SIM 2', daysAgo: 0, hour: 12, minute: 18, duration: 64, note: 'Delivery rider at main gate', tag: 'Delivery' },
  { number: '+251712550006', name: 'Hanna Girma', direction: 'outgoing', sim: 'SIM 2', daysAgo: 0, hour: 14, minute: 5, duration: 530, note: 'Confirmed UI mockup colors', tag: 'Coworkers' },
  { number: '+251912308805', name: 'Bereket Tesfaye', direction: 'missed', sim: 'SIM 1', daysAgo: 0, hour: 16, minute: 32, duration: 0, note: null, tag: 'Client' },

  // Yesterday (morning -> late night)
  { number: '+251911204502', name: 'Tigist Mamo', direction: 'outgoing', sim: 'SIM 1', daysAgo: 1, hour: 8, minute: 14, duration: 195, note: 'Picked up groceries on the way', tag: 'Family' },
  { number: '+251915885511', name: 'Samuel Wolde', direction: 'incoming', sim: 'SIM 1', daysAgo: 1, hour: 11, minute: 3, duration: 318, note: 'Android test build passed', tag: 'Coworkers' },
  { number: '+251703410004', name: 'Selamawit Tadesse', direction: 'outgoing', sim: 'SIM 2', daysAgo: 1, hour: 13, minute: 48, duration: 620, note: 'Weekend coffee plan at Bole', tag: 'Friends' },
  { number: '+251921107713', name: 'Tewodros Desta', direction: 'incoming', sim: 'SIM 1', daysAgo: 1, hour: 15, minute: 27, duration: 145, note: 'Print batch ready for pickup', tag: 'Vendor' },
  { number: '+251944901233', name: null, direction: 'rejected', sim: 'SIM 1', daysAgo: 1, hour: 17, minute: 52, duration: 0, note: 'Unknown telemarketer', tag: 'Spam' },
  { number: '+251913441107', name: 'Yonas Kebede', direction: 'incoming', sim: 'SIM 2', daysAgo: 1, hour: 20, minute: 35, duration: 485, note: 'Saturday pitch booking confirmed', tag: 'Friends' },
  { number: '+251928419834', name: 'Eleni Mengistu', direction: 'outgoing', sim: 'SIM 1', daysAgo: 1, hour: 22, minute: 12, duration: 172, note: 'Goodnight call', tag: 'Family' },

  // 2 to 6 days ago (7d window)
  { number: '+251705329915', name: 'Eyob Getachew', direction: 'outgoing', sim: 'SIM 2', daysAgo: 2, hour: 9, minute: 50, duration: 740, note: 'Kotlin SIM reader sync bugfix', tag: 'Coworkers' },
  { number: '+251922431016', name: 'Mahlet Lemma', direction: 'incoming', sim: 'SIM 1', daysAgo: 2, hour: 12, minute: 40, duration: 295, note: 'Adama branch dispatch confirmed', tag: 'Client' },
  { number: '+251911204501', name: 'Abebe Tesfaye', direction: 'outgoing', sim: 'SIM 1', daysAgo: 2, hour: 18, minute: 15, duration: 360, note: 'Asked about weekend lunch', tag: 'Family' },
  { number: '+251713996612', name: 'Rahel Kassahun', direction: 'incoming', sim: 'SIM 2', daysAgo: 3, hour: 10, minute: 5, duration: 410, note: null, tag: 'Family' },
  { number: '+251923764319', name: 'Henok Solomon', direction: 'outgoing', sim: 'SIM 1', daysAgo: 3, hour: 14, minute: 22, duration: 268, note: 'Monthly expense approval', tag: 'Coworkers' },
  { number: '+251918875420', name: 'Kalkidan Sisay', direction: 'missed', sim: 'SIM 1', daysAgo: 3, hour: 16, minute: 55, duration: 0, note: null, tag: 'Client' },
  { number: '+251706986521', name: 'Biniyam Fekadu', direction: 'incoming', sim: 'SIM 2', daysAgo: 4, hour: 9, minute: 30, duration: 184, note: 'SSD quote sent on Telegram', tag: 'Vendor' },
  { number: '+251924197622', name: 'Tsion Demissie', direction: 'outgoing', sim: 'SIM 1', daysAgo: 4, hour: 19, minute: 12, duration: 315, note: 'Morning gym timing', tag: 'Friends' },
  { number: '+251911864329', name: 'Abel Zewdu', direction: 'incoming', sim: 'SIM 1', daysAgo: 5, hour: 11, minute: 44, duration: 92, note: 'Parcel delivered to reception', tag: 'Vendor' },
  { number: '+251701386551', name: 'Brook Admassu', direction: 'outgoing', sim: 'SIM 2', daysAgo: 5, hour: 15, minute: 18, duration: 845, note: 'Payment gateway walkthrough', tag: 'Client' },
  { number: '+251916218814', name: 'Kidist Assefa', direction: 'incoming', sim: 'SIM 1', daysAgo: 6, hour: 20, minute: 4, duration: 510, note: 'Book club next pick', tag: 'Friends' },
  { number: '+251918440219', name: null, direction: 'incoming', sim: 'SIM 2', daysAgo: 6, hour: 13, minute: 9, duration: 58, note: null, tag: null },

  // 8 to 28 days ago (30d window)
  { number: '+251919208723', name: 'Nahom Worku', direction: 'outgoing', sim: 'SIM 1', daysAgo: 8, hour: 10, minute: 15, duration: 225, note: 'Support ticket escalation', tag: 'Coworkers' },
  { number: '+251925420925', name: 'Daniel Berhane', direction: 'incoming', sim: 'SIM 1', daysAgo: 9, hour: 14, minute: 38, duration: 470, note: 'POS terminal onboarding', tag: 'Client' },
  { number: '+251707642127', name: 'Robel Endale', direction: 'outgoing', sim: 'SIM 2', daysAgo: 10, hour: 16, minute: 20, duration: 310, note: 'Weekly sales pipeline', tag: 'Coworkers' },
  { number: '+251914774410', name: 'Bethlehem Haile', direction: 'incoming', sim: 'SIM 1', daysAgo: 12, hour: 18, minute: 50, duration: 440, note: null, tag: 'Friends' },
  { number: '+251927186531', name: 'Kaleab Mulatu', direction: 'outgoing', sim: 'SIM 1', daysAgo: 14, hour: 11, minute: 12, duration: 690, note: 'Hotel Wi-Fi billing setup', tag: 'Client' },
  { number: '+251716975430', name: 'Semhal Abraha', direction: 'incoming', sim: 'SIM 2', daysAgo: 15, hour: 17, minute: 33, duration: 385, note: 'Event photo edits ready', tag: 'Friends' },
  { number: '+251912297632', name: 'Saba Hailu', direction: 'outgoing', sim: 'SIM 1', daysAgo: 17, hour: 9, minute: 40, duration: 275, note: 'New hire interview slot', tag: 'Coworkers' },
  { number: '+251911204503', name: 'Dawit Mekonnen', direction: 'incoming', sim: 'SIM 1', daysAgo: 18, hour: 21, minute: 5, duration: 540, note: 'Production database backup check', tag: 'Coworkers' },
  { number: '+251944901233', name: null, direction: 'blocked', sim: 'SIM 1', daysAgo: 19, hour: 12, minute: 55, duration: 0, note: null, tag: 'Spam' },
  { number: '+251709964339', name: 'Surafel Dereje', direction: 'outgoing', sim: 'SIM 2', daysAgo: 21, hour: 15, minute: 10, duration: 495, note: 'Cloud Run scaling review', tag: 'Coworkers' },
  { number: '+251913520935', name: 'Yohannes Fantahun', direction: 'incoming', sim: 'SIM 1', daysAgo: 23, hour: 10, minute: 28, duration: 365, note: 'Bahir Dar shipment update', tag: 'Client' },
  { number: '+251930175440', name: 'Hiwot Melese', direction: 'outgoing', sim: 'SIM 1', daysAgo: 25, hour: 19, minute: 45, duration: 280, note: 'Family gathering prep', tag: 'Family' },
  { number: '+251918440219', name: null, direction: 'missed', sim: 'SIM 2', daysAgo: 27, hour: 14, minute: 11, duration: 0, note: null, tag: null },

  // 31 to 88 days ago (90d window)
  { number: '+251917542117', name: 'Girum Negash', direction: 'incoming', sim: 'SIM 1', daysAgo: 34, hour: 18, minute: 20, duration: 615, note: 'Car service appointment', tag: 'Family' },
  { number: '+251717631036', name: 'Ruth Seyoum', direction: 'outgoing', sim: 'SIM 2', daysAgo: 39, hour: 11, minute: 5, duration: 390, note: 'Social campaign launch copy', tag: 'Coworkers' },
  { number: '+251929742137', name: 'Fitsum Gebre', direction: 'incoming', sim: 'SIM 1', daysAgo: 44, hour: 8, minute: 45, duration: 190, note: 'Generator fuel & filter check', tag: 'Vendor' },
  { number: '+251915286541', name: 'Tariku Gashaw', direction: 'outgoing', sim: 'SIM 1', daysAgo: 49, hour: 13, minute: 15, duration: 520, note: 'Mekelle quarterly order', tag: 'Client' },
  { number: '+251718397642', name: 'Rediet Kifle', direction: 'incoming', sim: 'SIM 2', daysAgo: 54, hour: 17, minute: 40, duration: 260, note: null, tag: 'Friends' },
  { number: '+251931408743', name: 'Temesgen Regassa', direction: 'missed', sim: 'SIM 1', daysAgo: 58, hour: 21, minute: 30, duration: 0, note: 'Night shift gate check', tag: 'Vendor' },
  { number: '+251916519844', name: 'Beza Teferi', direction: 'outgoing', sim: 'SIM 1', daysAgo: 63, hour: 10, minute: 50, duration: 430, note: 'Usability test findings', tag: 'Coworkers' },
  { number: '+251710620945', name: 'Kirubel Amare', direction: 'incoming', sim: 'SIM 2', daysAgo: 68, hour: 20, minute: 18, duration: 350, note: 'Voiceover studio booking', tag: 'Friends' },
  { number: '+251932731046', name: 'Melat Chala', direction: 'outgoing', sim: 'SIM 1', daysAgo: 74, hour: 16, minute: 5, duration: 495, note: 'Dire Dawa visit dates', tag: 'Family' },
  { number: '+251917842147', name: 'Elias Habtamu', direction: 'incoming', sim: 'SIM 1', daysAgo: 81, hour: 12, minute: 22, duration: 285, note: 'Office lease discussion', tag: 'Client' },
  { number: '+251719953248', name: 'Sosina Legesse', direction: 'outgoing', sim: 'SIM 2', daysAgo: 86, hour: 9, minute: 15, duration: 330, note: 'Support SLA review', tag: 'Coworkers' },

  // 95 to 330 days ago (year / all-time history across months)
  { number: '+251933164349', name: 'Zelalem Tamiru', direction: 'incoming', sim: 'SIM 1', daysAgo: 98, hour: 10, minute: 12, duration: 215, note: 'Tire replacement invoice', tag: 'Vendor' },
  { number: '+251918275450', name: 'Nardos Mesfin', direction: 'outgoing', sim: 'SIM 1', daysAgo: 112, hour: 18, minute: 55, duration: 460, note: 'Birthday dinner plan', tag: 'Friends' },
  { number: '+251934497652', name: 'Samrawit Fikru', direction: 'incoming', sim: 'SIM 1', daysAgo: 128, hour: 14, minute: 25, duration: 540, note: 'Holiday trip to Gondar', tag: 'Family' },
  { number: '+251919508753', name: 'Anteneh Kassaye', direction: 'outgoing', sim: 'SIM 1', daysAgo: 145, hour: 11, minute: 40, duration: 395, note: 'Q3 usage metrics export', tag: 'Coworkers' },
  { number: '+251702619854', name: 'Feven Wondimu', direction: 'incoming', sim: 'SIM 2', daysAgo: 164, hour: 17, minute: 10, duration: 310, note: 'Gallery opening invite', tag: 'Friends' },
  { number: '+251935720955', name: 'Biruk Alemayehu', direction: 'outgoing', sim: 'SIM 1', daysAgo: 182, hour: 9, minute: 35, duration: 780, note: 'Enterprise annual renewal', tag: 'Client' },
  { number: '+251926753228', name: 'Eden Tefera', direction: 'incoming', sim: 'SIM 1', daysAgo: 205, hour: 15, minute: 48, duration: 290, note: 'Exam results celebration', tag: 'Family' },
  { number: '+251715319824', name: 'Bethelhem Ayele', direction: 'outgoing', sim: 'SIM 2', daysAgo: 224, hour: 19, minute: 5, duration: 420, note: 'Hawassa lake meetup', tag: 'Family' },
  { number: '+251910531026', name: 'Mekdes Shiferaw', direction: 'incoming', sim: 'SIM 1', daysAgo: 248, hour: 8, minute: 30, duration: 155, note: 'Building HOA meeting', tag: 'Friends' },
  { number: '+251708308733', name: 'Mikias Yilma', direction: 'outgoing', sim: 'SIM 2', daysAgo: 271, hour: 21, minute: 15, duration: 605, note: 'Catch-up call', tag: 'Friends' },
  { number: '+251914853238', name: 'Lidia Tsegaye', direction: 'incoming', sim: 'SIM 1', daysAgo: 295, hour: 6, minute: 50, duration: 140, note: 'Early morning run meetup', tag: 'Friends' },
  { number: '+251714653218', name: 'Frehiwot Abate', direction: 'missed', sim: 'SIM 2', daysAgo: 312, hour: 13, minute: 20, duration: 0, note: null, tag: 'Friends' },
  { number: '+251928419834', name: 'Eleni Mengistu', direction: 'outgoing', sim: 'SIM 1', daysAgo: 330, hour: 17, minute: 45, duration: 720, note: 'Ethiopian Christmas wishes', tag: 'Family' },
];

export function buildSampleCallLogs(now: Date = new Date()): CallRecord[] {
  const dayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0, 0);
  const nowMs = now.getTime();

  return SAMPLE_CALL_SEEDS.map((seed) => {
    const dt = new Date(dayStart.getTime() - seed.daysAgo * 86_400_000);
    dt.setHours(seed.hour, seed.minute, 0, 0);
    // Keep same-day calls strictly in the past relative to `now`
    const timestamp = dt.getTime() > nowMs ? nowMs - (seed.hour * 60 + seed.minute) * 1000 : dt.getTime();
    return {
      id: makeCallId({
        number: seed.number,
        timestamp,
        direction: seed.direction,
        duration: seed.duration,
      }),
      number: seed.number,
      name: seed.name,
      direction: seed.direction,
      sim: seed.sim,
      timestamp,
      duration: seed.duration,
      note: seed.note,
      tag: seed.tag,
    };
  }).sort((a, b) => b.timestamp - a.timestamp);
}

export function buildSampleCallLogsBackupJson(now: Date = new Date()): string {
  const calls = buildSampleCallLogs(now);
  const tags = Array.from(
    new Set(calls.map((c) => c.tag?.trim()).filter((t): t is string => Boolean(t))),
  );
  return JSON.stringify(
    {
      schemaVersion: CURRENT_BACKUP_SCHEMA_VERSION,
      exportedAt: now.toISOString(),
      calls,
      tags,
    },
    null,
    2,
  );
}
