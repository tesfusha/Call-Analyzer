export type CallDirection =
  | 'incoming'
  | 'outgoing'
  | 'missed'
  | 'rejected'
  | 'blocked'
  | 'voicemail';

export type SimSlot = 'SIM 1' | 'SIM 2' | null;

export type SimSlotCarrier = 'ETC' | 'SFC' | 'other';

export type SimCarriers = {
  sim1: SimSlotCarrier;
  sim2: SimSlotCarrier;
};

export type SimSyncPrefs = {
  sim1Enabled: boolean;
  sim2Enabled: boolean;
};

export type CallRecord = {
  id: string;
  number: string;
  name: string | null;
  direction: CallDirection;
  sim: SimSlot;
  timestamp: number;
  duration: number;
  note: string | null;
  tag: string | null;
  /** When the user last changed the name, note or tag; decides which side wins in cloud sync. */
  editedAt?: number;
};

export type CallPatch = Partial<Pick<CallRecord, 'note' | 'tag' | 'name'>>;

export type TimeRange = 'all' | 'today' | 'yesterday' | '7d' | '30d' | '90d' | 'year' | 'custom';

export type DateRangeFilter = {
  start: string; // YYYY-MM-DD
  end: string;   // YYYY-MM-DD
} | null;

export type TabKey = 'calls' | 'analytics' | 'usage' | 'calendar' | 'career' | 'settings' | 'admin';

export type CalendarKind = 'gregorian' | 'ethiopian';

export type ContactBirthday = {
  month: number;
  day: number;
  year?: number;
  calendar: CalendarKind;
};

export type ContactEvent = {
  id: string;
  title: string;
  month: number;
  day: number;
  year?: number;
  calendar: CalendarKind;
};

export type ContactProfile = {
  key: string; // normalised phone key
  number: string;
  name: string;
  tag: string; // Family | Friends | Coworkers | custom
  birthday: ContactBirthday | null;
  events: ContactEvent[];
  notes: string;
  telegramUsername?: string;
  instagramUsername?: string;
  isPrimary?: boolean;
  updatedAt: number;
};

export type ScheduledCallStatus = 'pending' | 'completed' | 'dismissed';

export type ScheduledCall = {
  id: string;
  number: string;
  name: string | null;
  scheduledFor: number;
  note: string | null;
  sourceCallId?: string | null;
  status: ScheduledCallStatus;
  notifiedAt?: number | null;
  createdAt: number;
};

export type SimLabels = {
  sim1Label: string;
  sim2Label: string;
};

export type CalendarPrefs = {
  defaultLang: 'english' | 'amharic';
  defaultGeezNumerals: boolean;
  dateDisplay: 'ec-first' | 'both';
};

export type DateHeaderStyle = 'calls-strip' | 'sub-bar' | 'header' | 'hidden';
export type QuickActionsStyle = 'sheet' | 'morph' | 'top-strip' | 'speed-dial';
export type SavedContactsLayout = 'compact' | 'labeled';
export type BottomNavStyle = 'classic' | 'floating' | 'auto-hide' | 'compact-scroll';

export type BroadcastKind = 'update' | 'announcement' | 'tip' | 'urgent';
export type BroadcastDisplayMode = 'banner' | 'ticker' | 'ribbon' | 'popup';
export type BroadcastAudience = 'all' | 'android' | 'web';

export type BroadcastMessage = {
  id: string;
  title: string;
  message: string;
  kind: BroadcastKind;
  displayMode: BroadcastDisplayMode;
  audience: BroadcastAudience;
  actionLabel: string | null;
  actionUrl: string | null;
  active: boolean;
  createdBy: string;
  createdAtMs: number;
  updatedAtMs: number;
};

export type BroadcastInput = {
  title: string;
  message: string;
  kind: BroadcastKind;
  displayMode: BroadcastDisplayMode;
  audience: BroadcastAudience;
  actionLabel?: string | null;
  actionUrl?: string | null;
  active?: boolean;
};

export type SupportThreadStatus = 'open' | 'resolved';
export type SupportSenderRole = 'user' | 'admin';

export type SupportThread = {
  uid: string;
  userName: string;
  userEmail: string;
  userPhotoUrl: string | null;
  status: SupportThreadStatus;
  lastMessageText: string;
  lastMessageSender: SupportSenderRole;
  lastMessageAtMs: number;
  unreadByAdmin: boolean;
  unreadByUser: boolean;
  createdAtMs: number;
  updatedAtMs: number;
};

export type SupportMessage = {
  id: string;
  threadUid: string;
  senderUid: string;
  senderRole: SupportSenderRole;
  senderName: string;
  text: string;
  createdAtMs: number;
};

export type ReminderPrefs = {
  callbackDelayMinutes: number;
  missedCallReminderEnabled: boolean;
  missedCallReminderDelayMinutes: 5 | 7 | 10;
  onlySavedContactsReminder?: boolean;
  weeklyReconnectGoal?: number;
  eventLeadDays: number;
  quietContactDays: number;
  quietHoursEnabled: boolean;
  quietStartHour: number;
  quietEndHour: number;
};

export type VoiceBundleSlot = {
  enabled: boolean;
  name: string;
  totalMinutes: number;
  priceEtb: number;
  startedAt: number;
  expiresAt: number;
};

export type VoiceBundles = {
  sim1: VoiceBundleSlot;
  sim2: VoiceBundleSlot;
};

export type AuthProviderType = 'google' | 'password';

export type RegisteredUserRecord = {
  uid: string;
  displayName: string;
  email: string;
  phone?: string | null;
  bio?: string | null;
  authProvider?: AuthProviderType | null;
  photoURL: string | null;
  registeredAtMs: number;
  lastActiveAtMs: number;
  todayActiveSeconds?: number;
  totalActiveSeconds?: number;
  activeDateEat?: string | null;
  appVersion?: string | null;
  platform?: 'android' | 'web' | null;
};

export type StreakRecord = {
  currentStreak: number;
  longestStreak: number;
  lastActiveDate: string | null;
  totalActiveDays?: number;
};

export type BadgeRecord = {
  id: string;
  title?: string;
  description?: string;
  unlockedAt: number;
};

export type PointsReason =
  | 'daily_open'
  | 'quick_callback'
  | 'call_tag_or_note'
  | 'streak_bonus'
  | 'contact_milestone'
  | 'wish_opened'
  | 'reconnect_contact';

export type PointsHistoryEntry = {
  id: string;
  reason: PointsReason;
  points: number;
  label: string;
  timestamp: number;
  eatDate: string;
  meta?: string;
};

export type ContactBadgeItem = {
  id: string;
  days: number;
  minutes: number;
  shortLabel: string;
  title: string;
  description: string;
  points: number;
  earned: boolean;
  unlockedEatDate: string | null;
  isSpecialRecognition?: boolean;
  kind?: 'talk_time' | 'days';
};

export type ContactMilestoneRun = {
  days: number;
  minutes?: number;
  streakStartDate: string;
  reachedDate: string;
  kind?: 'talk_time' | 'days';
};

export type ContactMilestoneRecord = {
  id: string;
  contactKey: string;
  days: number;
  minutes?: number;
  shortLabel?: string;
  isSpecialRecognition?: boolean;
  milestoneKind?: 'talk_time' | 'days';
  streakStartDate: string;
  reachedDate: string;
  badgeId: string;
  badgeTitle: string;
  points: number;
  awardedAt: number;
  celebratedAt: number | null;
};

export type ContactStreakStatus = {
  contactKey: string;
  number: string;
  displayName: string;
  tag: string;
  currentStreak: number;
  longestStreak: number;
  totalConnectedDays: number;
  totalConnectedCalls: number;
  totalTalkSeconds: number;
  longestCallSeconds: number;
  quickCallbacksCount: number;
  taggedOrNotedCallsCount: number;
  lastConnectedDate: string | null;
  currentStreakStartDate: string | null;
  milestoneRuns: ContactMilestoneRun[];
  contactScore: number;
  unlockedMilestones: number[];
  nextMilestoneDays: number | null;
  daysToNextMilestone: number;
  nextMilestoneMinutes: number | null;
  nextMilestoneLabel: string | null;
  secondsToNextMilestone: number;
  currentTierLabel: string | null;
  hasSpecialRecognition: boolean;
  statusHeadline: string;
  statusSubtext: string;
  badges: ContactBadgeItem[];
  earnedBadgesCount: number;
  dayBadges: ContactBadgeItem[];
  earnedDayBadgesCount: number;
  dayMilestoneRuns: ContactMilestoneRun[];
  nextDayMilestoneDays: number | null;
  nextDayMilestoneLabel: string | null;
  daysUntilNextDayMilestone: number;
  currentDayTierLabel: string | null;
  hasDaySpecialRecognition: boolean;
  calledToday: boolean;
  streakAtRiskToday: boolean;
  streakEncouragementText: string | null;
};

export type CallsTabState = {
  lastOpenedAt: number;
  unseenCallIds: string[];
};

export type UnansweredOutgoingDelayMinutes = 5 | 10 | 15 | 30;

export type AlertTypePrefs = {
  missedCalls: boolean;
  scheduledCalls: boolean;
  birthdays: boolean;
  holidays: boolean;
  quietContacts: boolean;
  longGapCalls?: boolean;
  longGapDays?: number;
  morningSummary?: boolean;
  morningSummaryHour?: number;
  unansweredOutgoingReminderEnabled?: boolean;
  unansweredOutgoingReminderDelayMinutes?: UnansweredOutgoingDelayMinutes;
  streakEncouragementEnabled?: boolean;
};

export type WishChannel = 'sms' | 'whatsapp' | 'telegram' | 'instagram' | 'copy';

export type WishOccasionType = 'holiday' | 'birthday' | 'other' | 'reconnect';

export type WishTemplateMap = Record<string, string>;

export type SentWishRecord = {
  id: string;
  contactKey: string;
  occasionKey: string;
  year: number;
  channel: WishChannel;
  timestamp: number;
};

export type ReconnectProgressRecord = {
  weekKey: string;
  contactedKeys: string[];
};

export type SettingsSectionId =
  | 'score_badges'
  | 'appearance'
  | 'security'
  | 'sim_tariffs'
  | 'reminders'
  | 'calendar'
  | 'backup'
  | 'about';

export type WishComposerContext = {
  contactNumber: string;
  contactName: string;
  contactKey?: string;
  tag?: string;
  occasionType: WishOccasionType;
  occasionKey: string;
  occasionName: string;
  initialText?: string;
  telegramUsername?: string;
  instagramUsername?: string;
};

export type BackupSettingsSnapshot = {
  tariffs?: {
    sim1RatePerMin: number;
    sim2RatePerMin: number;
    billingMode: 'per-second' | 'per-minute';
    monthlyBudgetEtb: number;
  };
  simLabels?: SimLabels;
  calendarPrefs?: CalendarPrefs;
  reminderPrefs?: ReminderPrefs;
  alertTypePrefs?: AlertTypePrefs;
  voiceBundles?: VoiceBundles;
  notificationsEnabled?: boolean;
  themePreference?: 'system' | 'light' | 'dark-gray';
  fontSizeScale?: 'small' | 'default' | 'large' | 'xlarge';
  fontFamily?: 'jakarta' | 'outfit' | 'manrope' | 'space' | 'dm';
  profileName?: string;
  expandedSettingsSections?: SettingsSectionId[];
};

export type DailyActiveRecord = {
  id: string;
  uid: string;
  date: string; // YYYY-MM-DD in East Africa Time
  openedAtMs: number;
};

export type AppUpdateNotice = {
  versionCode: number;
  versionName: string;
  apkUrl: string;
  notes: string;
  mandatory: boolean;
  paused?: boolean;
  fromBroadcast?: boolean;
  broadcastTitle?: string;
  actionLabel?: string | null;
};

export type AppReleaseConfig = {
  versionCode: number;
  versionName: string;
  apkUrl: string;
  notes: string;
  mandatory: boolean;
  paused?: boolean;
  updatedBy: string;
  updatedAtMs: number;
};

export type AppReleaseInput = {
  versionCode: number;
  versionName: string;
  apkUrl: string;
  notes: string;
  mandatory: boolean;
  paused?: boolean;
};

export type PopToastStyle =
  | 'classic'
  | 'compact-inline'
  | 'dynamic-pill'
  | 'slim-expandable';

export type InAppNotificationPop = {
  id: string;
  kind:
    | 'inbox-user'
    | 'inbox-admin'
    | 'career-message'
    | 'broadcast'
    | 'holiday'
    | 'morning-summary'
    | 'schedule-reminder';
  title: string;
  body: string;
  badgeLabel: string;
  actionLabel: string;
  secondaryActionLabel?: string;
  scheduledCallId?: string;
  phoneNumber?: string;
  senderPhotoUrl?: string | null;
  threadUid?: string;
  broadcastId?: string;
  broadcastKind?: BroadcastKind;
  holidayKey?: string;
  toastStyle?: PopToastStyle;
  createdAtMs: number;
};

export type CareerExperience = {
  id: string;
  role: string;
  company: string;
  period: string;
  highlights?: string;
};

export type CareerContacts = {
  phone?: string;
  telegram?: string;
  whatsapp?: string;
  email?: string;
};

export type CareerAvailability = 'available' | 'freelance' | 'busy';
export type CareerWorkMode = 'onsite' | 'remote' | 'hybrid';

export type CareerProfile = {
  uid: string;
  name: string;
  title: string;
  category: string;
  bio: string;
  location?: string;
  photoURL?: string;
  skills?: string[];
  availability?: CareerAvailability;
  workMode?: CareerWorkMode;
  verified?: boolean;
  portfolioLinks: string[];
  experience: CareerExperience[];
  contacts: CareerContacts;
  published: boolean;
  ratingAvg: number;
  ratingCount: number;
  updatedAtMs: number;
};

export type CareerRatingRecord = {
  raterUid: string;
  profileUid: string;
  rating: number;
  review?: string;
  createdAtMs: number;
};

export type CareerMessage = {
  id: string;
  senderUid: string;
  senderName: string;
  recipientUid: string;
  recipientName: string;
  subject: string;
  text: string;
  read: boolean;
  createdAtMs: number;
};


