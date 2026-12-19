import type { CalendarLang } from '@/src/lib/ethiopianCalendar';

export type UiLang = 'en' | 'am';

export const UI_LANG_STORAGE_KEY = 'ca_eth_ui_lang_v1';

export const UI_STRINGS_EN = {
  // Navigation tabs
  'nav.calls': 'Calls',
  'nav.analytics': 'Analytics',
  'nav.usage': 'Usage',
  'nav.calendar': 'Calendar',
  'nav.career': 'Career',
  'nav.settings': 'Settings',
  'nav.admin': 'Admin',

  // Common UI
  'common.loadingView': 'Loading view...',
  'common.all': 'All',
  'common.save': 'Save',
  'common.cancel': 'Cancel',
  'common.close': 'Close',
  'common.dismiss': 'Dismiss',
  'common.reply': 'Reply',
  'common.export': 'Export',
  'common.sync': 'Sync',
  'common.syncing': 'Syncing...',
  'common.refresh': 'Refresh',
  'common.search': 'Search',
  'common.today': 'Today',
  'common.yesterday': 'Yesterday',
  'common.days7': '7 Days',
  'common.days30': '30 Days',
  'common.english': 'English',
  'common.amharic': 'አማርኛ',
  'common.exitToast': 'Press back again to exit',
  'common.offlineSyncNotice': "You're offline. Connect to sync & check updates.",

  // Onboarding / Landing Hero
  'onboarding.eyebrow': 'Built for Ethiopia · Dual-SIM · 13-Month Calendar',
  'onboarding.headlinePrefix': 'Every call, Birr & callback — ',
  'onboarding.headlineAccent': 'under control.',
  'onboarding.subtitle':
    'Track Ethio Telecom & Safaricom costs, spot unreturned missed calls, stay close to contacts, and follow the Ethiopian calendar — privately on your device.',
  'onboarding.ctaSignIn': 'Sign In',
  'onboarding.ctaCreate': 'Create Account',
  'onboarding.ctaGuest': 'Try Guest Preview',
  'onboarding.privacyBadge': 'Private by design · Call logs stay on your device',
  'onboarding.langLabel': 'App language',

  // Welcome Hero
  'welcome.goodMorning': 'Good morning',
  'welcome.goodAfternoon': 'Good afternoon',
  'welcome.goodEvening': 'Good evening',
  'welcome.selamPrefix': 'Selam',
  'welcome.callsLabel': '{count} calls',
  'welcome.contactsLabel': '{count} contacts',
  'welcome.callbacksDue': '{count} callback due',
  'welcome.callbacksDuePlural': '{count} callbacks due',
  'welcome.emptyHint': 'Sync calls or import a file to get started',
  'welcome.syncPhone': 'Sync Phone',
  'welcome.importFile': 'Import File',
  'welcome.todayWord': 'today',
  'welcome.inDays': 'in {days}d',

  // Calls Tab
  'calls.title': 'Calls',
  'calls.searchPlaceholder': 'Search name, number, notes...',
  'calls.filterAll': 'All',
  'calls.filterIncoming': 'Incoming',
  'calls.filterOutgoing': 'Outgoing',
  'calls.filterMissed': 'Missed',
  'calls.filterUnreturned': 'Unreturned',
  'calls.unreturnedTitle': 'Unreturned Missed Calls',
  'calls.syncCalls': 'Sync Phone',
  'calls.importCalls': 'Import',
  'calls.noCallsTitle': 'No call history yet',
  'calls.noCallsBody': 'Sync your Android call log or import a CSV / JSON backup to see insights.',
  'calls.noMatchesTitle': 'No matching calls',
  'calls.noMatchesBody': 'Try adjusting your search or filter chips.',

  // Analytics Tab
  'analytics.title': 'Analytics',
  'analytics.subtitle': 'Call patterns, spend & top contacts',
  'analytics.wrapped': 'Wrapped',
  'analytics.tabOverview': 'Overview',
  'analytics.tabContacts': 'Contacts',
  'analytics.tabInsights': 'Insights',
  'analytics.totalCalls': 'Total Calls',
  'analytics.talkTime': 'Talk Time',
  'analytics.estCost': 'Est. Cost',
  'analytics.answerRate': 'Answer Rate',
  'analytics.workReportTitle': 'Work Mode Report',
  'analytics.workReportSubtitle': 'Separate business calls, spend & unreturned leads',
  'analytics.workPdf': 'Work Expense PDF',

  // Usage Tab
  'usage.title': 'SIM Usage & Services',
  'usage.subtitle': 'Ethio Telecom (09x) & Safaricom (07x)',
  'usage.tabSim': 'SIM Usage',
  'usage.tabBundles': 'Packages',
  'usage.tabUssd': 'USSD',
  'usage.workModeTitle': 'Work vs Personal SIM Mode',
  'usage.workModeSubtitle': 'Assign each SIM as Personal, Work, or Mixed',
  'usage.prefixSplitTitle': '30-Day Outgoing Prefix Split',
  'usage.bundleAlertTitle': 'Voice Package Alert',
  'usage.presetAll': 'All',
  'usage.presetEtc': 'ETC 09x',
  'usage.presetSfc': 'SFC 07x',

  // Settings Tab
  'settings.title': 'Settings',
  'settings.searchPlaceholder': 'Search settings (theme, SIM, PIN, backup, language...)',
  'settings.uiLanguageTitle': 'App Interface Language',
  'settings.uiLanguageHint': 'Switch navigation, Calls, Analytics, Usage & Home Widget between English and Amharic.',
  'settings.sectionAppearance': 'Appearance, Theme & Font Size',
  'settings.sectionSecurity': 'App Lock (Fingerprint & PIN)',
  'settings.sectionSimTariffs': 'SIM Labels, Tariffs & Monthly Budget',
  'settings.sectionReminders': 'Reminders, Alerts & Reconnect Goal',
  'settings.sectionCalendar': 'Ethiopian Calendar & Language',
  'settings.sectionBackup': 'Contacts & Call History Backup',
  'settings.sectionAbout': 'About App, Help Bot & Support',

  // Android Home Widget
  'widget.cardTitle': 'Android Home-Screen Widget',
  'widget.cardSubtitle': 'Ethiopian Date, Unreturned Missed Calls & Voice Bundle at a glance',
  'widget.addToHome': 'Add to Home Screen',
  'widget.addedCount': '{count} active on home screen',
  'widget.androidHint': 'Long-press your Android home screen -> Widgets -> Call Analyzer - ETH.',
  'widget.missedLabel': 'Missed',
  'widget.bundleLabel': 'Voice Bundle',
  'widget.noBundle': 'No bundle',
  'widget.expired': 'Expired',
  'widget.minLeft': '{min}m left',
  'widget.allClear': 'All clear',

  // Career Directory Tab
  'career.eyebrow': 'Ethiopian Career Directory',
  'career.title': 'Ethiopian Talent Hub',
  'career.subtitle': 'Browse and hire verified professionals across Ethiopia or publish your career profile.',
  'career.messages': 'Messages',
  'career.createProfile': 'Create Profile',
  'career.editProfile': 'Edit Profile',
  'career.searchPlaceholder': 'Search by name, title, skill, or city (e.g. Designer, React, Addis Ababa)...',
  'career.sortTopRated': 'Top Rated',
  'career.sortNewest': 'Recently Updated',
  'career.sortVerified': 'Verified First',
  'career.allCities': 'All Cities',
  'career.allWorkModes': 'All Work Modes',
  'career.allAvailability': 'Any Availability',
  'career.savedOnly': 'Saved',
  'career.clearFilters': 'Clear',
  'career.availAvailable': 'Available for Hire',
  'career.availFreelance': 'Freelance / Part-Time',
  'career.availBusy': 'Currently Busy',
  'career.modeOnsite': 'On-site',
  'career.modeRemote': 'Remote',
  'career.modeHybrid': 'Hybrid',
  'career.verifiedBadge': 'Verified Pro',
  'career.loading': 'Loading career directory...',
  'career.emptyTitle': 'No career profiles found',
  'career.emptyBody': 'No professionals match your search or filter criteria. Try adjusting filters or publish your profile!',
  'career.emptySavedBody': 'You have not shortlisted any profiles yet. Tap the bookmark icon on any professional to save them here.',
  'career.viewProfile': 'View Profile',
  'career.experienceCount': '{count} experience',
  'career.profileStrength': 'Profile strength: {pct}%',
  'career.completeProfile': 'Complete',
  'career.sendMessage': 'Send Message',
  'career.share': 'Share',
  'career.shareCopied': 'Profile card & Telegram link copied!',
  'career.shareCta': 'View full profile & message directly on Call Analyzer - ETH:',
  'career.newMessageBadge': 'Career Chat',
  'career.replyAction': 'Reply',
  'career.edit': 'Edit',
  'career.rateTitle': 'Rate this professional',
  'career.submitRating': 'Submit Rating',
  'career.updateRating': 'Update Rating',
  'career.cropAction': 'Crop / Resize',
  'career.cropTitle': 'Crop & Resize Photo',
  'career.cropHint': 'Drag image to reposition · Pinch or slide to zoom',
  'career.cropSizeLabel': 'Output size',
  'career.cropReset': 'Reset',
  'career.cropApply': 'Apply Photo',
  'career.skillsSuggestedFor': 'Suggested for {category}',
  'career.layoutGrid2': '2 per row',
  'career.layoutList1': '1 per row',
  'career.chatTitle': 'Career Chat',
  'career.chatSubtitle': 'Incoming & outgoing messages in real time',
  'career.chatSearch': 'Search people or messages...',
  'career.chatFilterAll': 'All',
  'career.chatFilterIncoming': 'Incoming',
  'career.chatFilterOutgoing': 'Outgoing',
  'career.chatEmptyTitle': 'No conversations yet',
  'career.chatEmptyBody': 'Start chatting with professionals from the Talent Hub or pick someone below.',
  'career.chatStartNew': 'Start a chat',
  'career.chatPlaceholder': 'Write a message...',
  'career.chatSend': 'Send',
  'career.chatYou': 'You',
  'career.chatSelectThread': 'Select a conversation to view incoming and outgoing messages.',
  'career.chatSayHello': 'Send the first message to start chatting.',
  'career.catDesign': 'Design & Creative',
  'career.catTech': 'Software & Tech',
  'career.catBusiness': 'Business & Finance',
  'career.catMarketing': 'Marketing & Media',
  'career.catEngineering': 'Engineering & Trades',
  'career.catEducation': 'Education & Consulting',
} as const;

export type UiStringKey = keyof typeof UI_STRINGS_EN;

export const UI_STRINGS_AM: Record<UiStringKey, string> = {
  // Navigation tabs (compact Amharic labels for mobile width safety)
  'nav.calls': 'ጥሪዎች',
  'nav.analytics': 'ትንታኔ',
  'nav.usage': 'አጠቃቀም',
  'nav.calendar': 'ቀን መቁጠሪያ',
  'nav.career': 'የስራ ዕድል',
  'nav.settings': 'ቅንብሮች',
  'nav.admin': 'አስተዳዳሪ',

  // Common UI
  'common.loadingView': 'በመጫን ላይ...',
  'common.all': 'ሁሉም',
  'common.save': 'አስቀምጥ',
  'common.cancel': 'ሰርዝ',
  'common.close': 'ዝጋ',
  'common.dismiss': 'አስወግድ',
  'common.reply': 'መልስ',
  'common.export': 'ላክ',
  'common.sync': 'አስምር',
  'common.syncing': 'በማስመር ላይ...',
  'common.refresh': 'አድስ',
  'common.search': 'ፈልግ',
  'common.today': 'ዛሬ',
  'common.yesterday': 'ትናንት',
  'common.days7': '7 ቀን',
  'common.days30': '30 ቀን',
  'common.english': 'English',
  'common.amharic': 'አማርኛ',
  'common.exitToast': 'ለመውጣት እንደገና ተመለስን ይጫኑ',
  'common.offlineSyncNotice': 'ከመስመር ውጭ ነዎት። ለማስመር ኢንተርኔት ያገናኙ።',

  // Onboarding / Landing Hero
  'onboarding.eyebrow': 'ለኢትዮጵያ የተሰራ · ባለሁለት SIM · 13 ወር ቀን መቁጠሪያ',
  'onboarding.headlinePrefix': 'እያንዳንዱ ጥሪ፣ ብር እና መልሶ መደወያ — ',
  'onboarding.headlineAccent': 'በእጅዎ ቁጥጥር።',
  'onboarding.subtitle':
    'የኢትዮ ቴሌኮም እና ሳፋሪኮም ወጪዎችን ይከታተሉ፣ ያልተመለሱ ጥሪዎችን ይለዩ፣ ከወዳጆችዎ ጋር ይገናኙ እና የኢትዮጵያ ቀን መቁጠሪያን ይከተሉ — ሙሉ በሙሉ በስልክዎ ላይ።',
  'onboarding.ctaSignIn': 'ግባ',
  'onboarding.ctaCreate': 'መለያ ፍጠር',
  'onboarding.ctaGuest': 'በእንግዳ ይሞክሩ',
  'onboarding.privacyBadge': 'ግላዊነት የተጠበቀ · የጥሪ ታሪክ በስልክዎ ላይ ይቀመጣል',
  'onboarding.langLabel': 'የመተግበሪያ ቋንቋ',

  // Welcome Hero
  'welcome.goodMorning': 'እንደምን አደሩ',
  'welcome.goodAfternoon': 'እንደምን ዋሉ',
  'welcome.goodEvening': 'እንደምን አመሹ',
  'welcome.selamPrefix': 'ሰላም',
  'welcome.callsLabel': '{count} ጥሪዎች',
  'welcome.contactsLabel': '{count} እውቂያዎች',
  'welcome.callbacksDue': '{count} ያልተመለሰ ጥሪ',
  'welcome.callbacksDuePlural': '{count} ያልተመለሱ ጥሪዎች',
  'welcome.emptyHint': 'ለመጀመር ጥሪዎችን ያስምሩ ወይም ፋይል ያስገቡ',
  'welcome.syncPhone': 'ስልክ አስምር',
  'welcome.importFile': 'ፋይል አስገባ',
  'welcome.todayWord': 'ዛሬ',
  'welcome.inDays': 'በ{days} ቀን',

  // Calls Tab
  'calls.title': 'ጥሪዎች',
  'calls.searchPlaceholder': 'ስም፣ ቁጥር ወይም ማስታወሻ ፈልግ...',
  'calls.filterAll': 'ሁሉም',
  'calls.filterIncoming': 'ገቢ',
  'calls.filterOutgoing': 'ወጪ',
  'calls.filterMissed': 'ያልተነሳ',
  'calls.filterUnreturned': 'ያልተመለሱ',
  'calls.unreturnedTitle': 'ያልተመለሱ ጥሪዎች',
  'calls.syncCalls': 'ስልክ አስምር',
  'calls.importCalls': 'አስገባ',
  'calls.noCallsTitle': 'ገና የጥሪ ታሪክ የለም',
  'calls.noCallsBody': 'ትንታኔ ለማየት የስልክዎን ጥሪ ታሪክ ያስምሩ ወይም CSV / JSON ፋይል ያስገቡ።',
  'calls.noMatchesTitle': 'ምንም የሚዛመድ ጥሪ የለም',
  'calls.noMatchesBody': 'የፍለጋ ቃልዎን ወይም ማጣሪያውን ይቀይሩ።',

  // Analytics Tab
  'analytics.title': 'ትንታኔ',
  'analytics.subtitle': 'የጥሪ ዘይቤ፣ ወጪ እና ዋና እውቂያዎች',
  'analytics.wrapped': 'ወርሃዊ',
  'analytics.tabOverview': 'አጠቃላይ',
  'analytics.tabContacts': 'እውቂያዎች',
  'analytics.tabInsights': 'ግንዛቤ',
  'analytics.totalCalls': 'ጠቅላላ ጥሪ',
  'analytics.talkTime': 'የንግግር ጊዜ',
  'analytics.estCost': 'ግምታዊ ወጪ',
  'analytics.answerRate': 'የመመለስ መጠን',
  'analytics.workReportTitle': 'የስራ ጥሪ ሪፖርት',
  'analytics.workReportSubtitle': 'የስራ ጥሪዎችን፣ ወጪን እና ያልተመለሱ ደንበኞችን ይለዩ',
  'analytics.workPdf': 'የስራ ወጪ PDF',

  // Usage Tab
  'usage.title': 'SIM አጠቃቀም እና አገልግሎቶች',
  'usage.subtitle': 'ኢትዮ ቴሌኮም (09x) እና ሳፋሪኮም (07x)',
  'usage.tabSim': 'SIM አጠቃቀም',
  'usage.tabBundles': 'ፓኬጆች',
  'usage.tabUssd': 'USSD ኮዶች',
  'usage.workModeTitle': 'የስራ እና የግል SIM ሁኔታ',
  'usage.workModeSubtitle': 'እያንዳንዱን SIM የግል፣ የስራ ወይም የተቀላቀለ ይመድቡ',
  'usage.prefixSplitTitle': 'የ30 ቀን ወጪ ጥሪ ክፍፍል',
  'usage.bundleAlertTitle': 'የድምጽ ፓኬጅ ማንቂያ',
  'usage.presetAll': 'ሁሉም',
  'usage.presetEtc': 'ETC 09x',
  'usage.presetSfc': 'SFC 07x',

  // Settings Tab
  'settings.title': 'ቅንብሮች',
  'settings.searchPlaceholder': 'ቅንብሮችን ፈልግ (ገጽታ፣ SIM፣ PIN፣ ቋንቋ...)',
  'settings.uiLanguageTitle': 'የመተግበሪያ ቋንቋ',
  'settings.uiLanguageHint': 'አሰሳ፣ ጥሪዎች፣ ትንታኔ፣ አጠቃቀም እና የመነሻ ዊጀትን በእንግሊዝኛ እና በአማርኛ ይቀይሩ።',
  'settings.sectionAppearance': 'ገጽታ፣ ብርሃን እና የፊደል መጠን',
  'settings.sectionSecurity': 'የመተግበሪያ መቆለፊያ (ጣት አሻራ እና PIN)',
  'settings.sectionSimTariffs': 'የSIM ስያሜ፣ ታሪፍ እና ወርሃዊ በጀት',
  'settings.sectionReminders': 'ማስታወሻዎች፣ ማንቂያዎች እና ግብ',
  'settings.sectionCalendar': 'የኢትዮጵያ ቀን መቁጠሪያ እና ቋንቋ',
  'settings.sectionBackup': 'የእውቂያ እና የጥሪ ታሪክ ምትኬ',
  'settings.sectionAbout': 'ስለ መተግበሪያው፣ እገዛ እና ድጋፍ',

  // Android Home Widget
  'widget.cardTitle': 'የአንድሮይድ መነሻ ገጽ ዊጀት',
  'widget.cardSubtitle': 'የዛሬ የኢትዮጵያ ቀን፣ ያልተመለሱ ጥሪዎች እና ቀሪ የድምጽ ጥቅል በጨረፍታ',
  'widget.addToHome': 'ወደ መነሻ ገጽ ጨምር',
  'widget.addedCount': '{count} ዊጀት በመነሻ ገጽ ላይ ንቁ ነው',
  'widget.androidHint': 'መነሻ ገጽዎን ረዘም ላለ ጊዜ ይጫኑ -> Widgets -> Call Analyzer - ETH።',
  'widget.missedLabel': 'ያልተመለሱ',
  'widget.bundleLabel': 'የድምጽ ጥቅል',
  'widget.noBundle': 'ጥቅል የለም',
  'widget.expired': 'ጊዜው አልፏል',
  'widget.minLeft': '{min} ደቂቃ ቀሪ',
  'widget.allClear': 'ሁሉም ተመልሷል',

  // Career Directory Tab
  'career.eyebrow': 'የኢትዮጵያ የሙያ ማውጫ',
  'career.title': 'የኢትዮጵያ ባለሙያዎች ማዕከል',
  'career.subtitle': 'በመላው ኢትዮጵያ ያሉ የተረጋገጡ ባለሙያዎችን ያግኙ ወይም የራስዎን የሙያ መገለጫ ያትሙ።',
  'career.messages': 'መልዕክቶች',
  'career.createProfile': 'መገለጫ ፍጠር',
  'career.editProfile': 'መገለጫ አስተካክል',
  'career.searchPlaceholder': 'በስም፣ ሙያ፣ ክህሎት ወይም ከተማ ፈልግ (ለምሳሌ ዲዛይነር፣ አዲስ አበባ)...',
  'career.sortTopRated': 'ከፍተኛ ደረጃ',
  'career.sortNewest': 'በቅርብ የዘመኑ',
  'career.sortVerified': 'የተረጋገጡ ቅድሚያ',
  'career.allCities': 'ሁሉም ከተሞች',
  'career.allWorkModes': 'ሁሉም የስራ ሁኔታ',
  'career.allAvailability': 'ሁሉም ዝግጁነት',
  'career.savedOnly': 'የተቀመጡ',
  'career.clearFilters': 'አጽዳ',
  'career.availAvailable': 'ለስራ ዝግጁ',
  'career.availFreelance': 'ፍሪላንስ / ትርፍ ሰዓት',
  'career.availBusy': 'በስራ ተጠምዷል',
  'career.modeOnsite': 'በአካል',
  'career.modeRemote': 'በርቀት',
  'career.modeHybrid': 'ድብልቅ',
  'career.verifiedBadge': 'የተረጋገጠ ባለሙያ',
  'career.loading': 'የሙያ ማውጫ በመጫን ላይ...',
  'career.emptyTitle': 'ምንም የሙያ መገለጫ አልተገኘም',
  'career.emptyBody': 'ከፍለጋዎ ወይም ማጣሪያዎ ጋር የሚዛመድ ባለሙያ የለም። ማጣሪያውን ይቀይሩ ወይም መገለጫዎን ያትሙ!',
  'career.emptySavedBody': 'ገና ምንም ባለሙያ አላስቀመጡም። ለማስቀመጥ በማንኛውም መገለጫ ላይ የዕልባት ምልክቱን ይጫኑ።',
  'career.viewProfile': 'መገለጫ ይመልከቱ',
  'career.experienceCount': '{count} የስራ ልምድ',
  'career.profileStrength': 'የመገለጫ ሙሉነት: {pct}%',
  'career.completeProfile': 'አሟላ',
  'career.sendMessage': 'መልዕክት ላክ',
  'career.share': 'አጋራ',
  'career.shareCopied': 'የመገለጫ ካርድ እና የቴሌግራም አገናኝ ተቀድቷል!',
  'career.shareCta': 'ሙሉ መገለጫውን ለማየት እና በቀጥታ መልዕክት ለመላክ Call Analyzer - ETH ይጠቀሙ፦',
  'career.newMessageBadge': 'የሙያ ውይይት',
  'career.replyAction': 'መልስ',
  'career.edit': 'አስተካክል',
  'career.rateTitle': 'ለዚህ ባለሙያ ደረጃ ይስጡ',
  'career.submitRating': 'ደረጃ ላክ',
  'career.updateRating': 'ደረጃ አዘምን',
  'career.cropAction': 'ቁረጥ / መጠን አስተካክል',
  'career.cropTitle': 'ፎቶ ቁረጥ እና መጠን አስተካክል',
  'career.cropHint': 'ቦታ ለማስተካከል ፎቶውን ይጎትቱ · ለማጉላት ተንሸራታቹን ይጠቀሙ',
  'career.cropSizeLabel': 'የውጤት መጠን',
  'career.cropReset': 'ዳግም አስጀምር',
  'career.cropApply': 'ፎቶውን ተጠቀም',
  'career.skillsSuggestedFor': 'ለ{category} የተመከሩ',
  'career.layoutGrid2': '2 በአንድ ረድፍ',
  'career.layoutList1': '1 በአንድ ረድፍ',
  'career.chatTitle': 'የሙያ ውይይት',
  'career.chatSubtitle': 'ገቢ እና ወጪ መልዕክቶች በቀጥታ',
  'career.chatSearch': 'ሰዎችን ወይም መልዕክቶችን ፈልግ...',
  'career.chatFilterAll': 'ሁሉም',
  'career.chatFilterIncoming': 'ገቢ',
  'career.chatFilterOutgoing': 'ወጪ',
  'career.chatEmptyTitle': 'ገና ምንም ውይይት የለም',
  'career.chatEmptyBody': 'ከባለሙያዎች ጋር ውይይት ለመጀመር ከታች ይምረጡ ወይም ከማውጫው ይላኩ።',
  'career.chatStartNew': 'ውይይት ጀምር',
  'career.chatPlaceholder': 'መልዕክት ይጻፉ...',
  'career.chatSend': 'ላክ',
  'career.chatYou': 'እርስዎ',
  'career.chatSelectThread': 'ገቢ እና ወጪ መልዕክቶችን ለማየት ውይይት ይምረጡ።',
  'career.chatSayHello': 'ውይይቱን ለመጀመር የመጀመሪያውን መልዕክት ይላኩ።',
  'career.catDesign': 'ዲዛይን እና ፈጠራ',
  'career.catTech': 'ሶፍትዌር እና ቴክኖሎጂ',
  'career.catBusiness': 'ቢዝነስ እና ፋይናንስ',
  'career.catMarketing': 'ማርኬቲንግ እና ሚዲያ',
  'career.catEngineering': 'ምህንድስና እና ሙያ',
  'career.catEducation': 'ትምህርት እና አማካሪ',
};

export const UI_STRINGS: Record<UiLang, Record<UiStringKey, string>> = {
  en: UI_STRINGS_EN,
  am: UI_STRINGS_AM,
};

export function loadUiLang(): UiLang {
  if (typeof window === 'undefined') return 'en';
  try {
    const raw = window.localStorage.getItem(UI_LANG_STORAGE_KEY);
    return raw === 'am' ? 'am' : 'en';
  } catch {
    return 'en';
  }
}

export function saveUiLang(lang: UiLang): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(UI_LANG_STORAGE_KEY, lang);
  } catch {
    // Ignore storage quota errors
  }
}

export function uiLangToCalendarLang(lang: UiLang): CalendarLang {
  return lang === 'am' ? 'amharic' : 'english';
}

export function translateUi(
  lang: UiLang,
  key: UiStringKey,
  vars?: Record<string, string | number>,
): string {
  const dict = UI_STRINGS[lang] ?? UI_STRINGS_EN;
  let template = dict[key] ?? UI_STRINGS_EN[key] ?? key;
  if (vars) {
    for (const [k, v] of Object.entries(vars)) {
      template = template.split(`{${k}}`).join(String(v));
    }
  }
  return template;
}
