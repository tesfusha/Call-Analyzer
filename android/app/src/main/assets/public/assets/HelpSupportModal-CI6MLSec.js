import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { $t as CircleCheck, B as Search, C as ThumbsDown, En as require_react, N as ShieldCheck, Nt as Fingerprint, S as ThumbsUp, V as RotateCcw, Xt as CircleQuestionMark, en as ChevronRight, gt as LogIn, hn as Bell, k as Smartphone, lt as MessageSquare, mn as BookOpen, n as X, nt as Palette, pt as MapPin, q as Phone, qt as Compass, tn as ChevronLeft, xn as ArrowUpRight, z as Send } from "./vendor-icons-B_cDp4zM.js";
import { p as require_react_dom } from "./vendor-recharts-B9g5bEKa.js";
import { f as require_jsx_runtime, t as motion } from "./vendor-motion-B5ZiYs55.js";
import { n as AnimatePresence, t as useReducedMotion } from "./use-reduced-motion-DomjTKOp.js";
import { D as FlaticonIcon, c as subscribeUserSupportThread, i as sendUserSupportMessage, n as markThreadReadByUser, s as subscribeSupportMessages } from "./index-o5O2ms2L.js";
import { r as useBackHandler } from "./backNavigation-ZpsNtuNU.js";
import { ln as triggerHaptic, n as useCalls, ut as formatDateTime } from "./CallsContext-BRF7J5yD.js";
import { t as useLockBodyScroll } from "./useLockBodyScroll-DTQw-sNe.js";
// src/lib/helpBotFaq.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_react_dom = require_react_dom();
var HELP_FAQ_CATEGORIES = [
	{
		key: "getting-started",
		label: "Sync & Basics"
	},
	{
		key: "reminders",
		label: "Reminders & Alerts"
	},
	{
		key: "tariffs",
		label: "SIM & ETB Costs"
	},
	{
		key: "calendar",
		label: "Ethiopian Calendar"
	},
	{
		key: "analytics",
		label: "Stats & Contacts"
	},
	{
		key: "privacy",
		label: "Security & Backup"
	},
	{
		key: "appearance",
		label: "Themes & Fonts"
	}
];
var HELP_FAQ_ENTRIES = [
	{
		id: "tour-overview",
		category: "getting-started",
		title: "Full App Tour — What Can Call Analyzer - ETH Do?",
		shortLabel: "Full App Tour",
		whereToFind: "Bottom Navigation (Calls · Analytics · Usage · Calendar · Settings)",
		answer: "Call Analyzer - ETH turns your phone call history into clear Ethiopian insights—while keeping 100% of your call logs and contacts private on your device.",
		steps: [
			"Calls: Browse synced calls, filter by SIM/direction, view missed callbacks, VIPs, and dial Ethiopian USSD/emergency codes.",
			"Analytics: Track talk time, call counts, Ethio Telecom / Safaricom ETB spend, peak hours, and top contacts.",
			"Usage: Compare SIM 1 vs SIM 2 airtime, voice bundle usage, and monthly budget progress.",
			"Calendar: Full Ethiopian & Gregorian calendar with holidays, contact birthdays, and 1-tap SMS/Telegram/WhatsApp wishes.",
			"Settings: Customize theme, 5 modern fonts, header date placement, SIM tariffs, Biometric/PIN lock, and full JSON/CSV/PDF backups."
		],
		keywords: [
			"tour",
			"overview",
			"how does it work",
			"how it works",
			"what can it do",
			"features",
			"all features",
			"everything",
			"start",
			"guide",
			"help",
			"menu",
			"possible",
			"walkthrough"
		],
		followUps: [
			"sync-calls",
			"schedule-reminder",
			"ethiopian-calendar",
			"sim-tariffs"
		],
		action: {
			label: "Launch Interactive Tour",
			kind: "guide"
		}
	},
	{
		id: "sync-calls",
		category: "getting-started",
		title: "How to Sync Phone Calls on Android",
		shortLabel: "Sync Android Calls",
		whereToFind: "Calls tab → Sync button (or pull down to refresh)",
		answer: "On the Android APK, Call Analyzer - ETH automatically syncs new call logs AND saved phonebook contacts (including contacts with multiple phone numbers) whenever Call Log and Contacts permissions are granted.",
		steps: [
			"Tap Settings → Contacts or Load all phone contacts once to grant Contacts permission — after that, new contacts and secondary numbers auto-sync on launch and resume.",
			"On the Calls tab, pull down or tap Sync to pull your latest calls immediately.",
			"Using the Web version? You can import .vcf / CSV contacts or a JSON backup from Settings."
		],
		keywords: [
			"sync",
			"import",
			"call log",
			"android",
			"permission",
			"calls not showing",
			"refresh",
			"missing calls",
			"load calls",
			"apk"
		],
		followUps: [
			"missed-alerts",
			"backup-export",
			"privacy-local"
		],
		action: {
			label: "Go to Calls Tab",
			kind: "tab",
			tab: "calls"
		}
	},
	{
		id: "schedule-reminder",
		category: "reminders",
		title: "How to Schedule an Exact-Minute Call Reminder",
		shortLabel: "Schedule Call Reminder",
		whereToFind: "Bell icon → Action tab, or tap any Call / Contact → Schedule Callback",
		answer: "You can schedule a callback for any exact date and minute. On Android, reminders use exact alarms so they ring right on time even when your phone screen is off.",
		steps: [
			"Open the Bell icon (top right) or tap any call/contact and press Schedule.",
			"Pick the exact date, hour, and minute, add an optional note, and tap Save.",
			"If notifications are delayed on Xiaomi/Tecno/Samsung phones, allow \"Alarms & reminders\" and disable battery optimization for Call Analyzer - ETH."
		],
		keywords: [
			"schedule",
			"reminder",
			"alarm",
			"callback",
			"call back",
			"exact time",
			"not ringing",
			"notification",
			"notify",
			"ሪማይንደር",
			"ማስታወሻ"
		],
		followUps: [
			"missed-alerts",
			"quiet-hours",
			"troubleshoot-notifications"
		],
		action: {
			label: "Open Reminders Bell",
			kind: "reminders"
		}
	},
	{
		id: "missed-alerts",
		category: "reminders",
		title: "Missed Call Follow-Up Alerts",
		shortLabel: "Missed Call Alerts",
		whereToFind: "Bell icon (top right) · Configure in Settings → Reminders & Alerts",
		answer: "When you miss a call and have not called the person back, the app highlights it in your Action queue and sends a reminder after your chosen delay (5, 7, or 10 minutes).",
		steps: [
			"Tap the Bell icon to see unreturned missed calls and tap Call Back directly.",
			"Once you return the call or tap Dismiss, the alert clears automatically.",
			"In Settings → Reminders, you can limit alerts to saved contacts only or change the delay timer."
		],
		keywords: [
			"missed",
			"unreturned",
			"bell",
			"badge",
			"delay",
			"5 min",
			"7 min",
			"10 min",
			"mute alert",
			"follow up"
		],
		followUps: [
			"schedule-reminder",
			"quiet-hours",
			"long-gap-quiet"
		],
		action: {
			label: "Open Reminders Settings",
			kind: "settings-section",
			settingsSection: "reminders"
		}
	},
	{
		id: "quiet-hours",
		category: "reminders",
		title: "Quiet Hours & Snoozing Alerts",
		shortLabel: "Quiet Hours & Snooze",
		whereToFind: "Settings → Reminders, Alerts & Reconnect Goal",
		answer: "Quiet Hours pause non-urgent missed-call and daily wish notifications overnight while still letting your manually scheduled exact-time call reminders ring.",
		steps: [
			"Open Settings → Reminders, Alerts & Reconnect Goal.",
			"Enable Quiet Hours and pick your start and end hours (e.g., 10 PM to 7 AM).",
			"You can also snooze all badge alerts for today from the Bell modal."
		],
		keywords: [
			"quiet hours",
			"sleep",
			"night",
			"snooze",
			"mute",
			"do not disturb",
			"dnd"
		],
		followUps: ["missed-alerts", "schedule-reminder"],
		action: {
			label: "Configure Quiet Hours",
			kind: "settings-section",
			settingsSection: "reminders"
		}
	},
	{
		id: "sim-tariffs",
		category: "tariffs",
		title: "SIM 1 / SIM 2 Labels, Ethio Telecom & Safaricom Tariffs",
		shortLabel: "SIM & ETB Tariffs",
		whereToFind: "Settings → SIM Labels, Tariffs & Monthly Budget",
		answer: "Call Analyzer - ETH estimates your call spending in Ethiopian Birr (ETB) for both Ethio Telecom (ETC) and Safaricom Ethiopia (SFC) with per-second or per-minute billing.",
		steps: [
			"Go to Settings → SIM Labels, Tariffs & Monthly Budget.",
			"Rename SIM 1 and SIM 2 (for example: ETC Personal, Safaricom Work).",
			"Pick a carrier preset or enter your custom ETB/min rate and monthly budget.",
			"Track voice package minutes under the Usage tab."
		],
		keywords: [
			"sim",
			"sim1",
			"sim2",
			"tariff",
			"cost",
			"etb",
			"birr",
			"ethio telecom",
			"safaricom",
			"etc",
			"sfc",
			"budget",
			"bundle",
			"package",
			"voice",
			"ሲም",
			"ብር"
		],
		followUps: ["analytics-usage", "ussd-codes"],
		action: {
			label: "Open SIM & Tariffs",
			kind: "settings-section",
			settingsSection: "sim_tariffs"
		}
	},
	{
		id: "ussd-codes",
		category: "tariffs",
		title: "Ethiopian USSD Codes & Emergency Hotlines",
		shortLabel: "USSD & Hotlines",
		whereToFind: "Calls tab → Tools category",
		answer: "Quickly dial Ethio Telecom & Safaricom balance/package USSD codes (*804#, *999#, *704#, etc.) and Ethiopian emergency hotlines (991, 907, 939) with one tap.",
		steps: [
			"Open the Calls tab and tap the Tools section.",
			"Choose Ethio Telecom, Safaricom, or Emergency Hotlines.",
			"Tap any code to open your phone dialer immediately."
		],
		keywords: [
			"ussd",
			"balance",
			"recharge",
			"emergency",
			"hotline",
			"991",
			"804",
			"999",
			"704",
			"code"
		],
		followUps: ["sim-tariffs", "tour-overview"],
		action: {
			label: "Open Calls Tab",
			kind: "tab",
			tab: "calls"
		}
	},
	{
		id: "ethiopian-calendar",
		category: "calendar",
		title: "Ethiopian Calendar, Holidays & Dual EC/GC Dates",
		shortLabel: "Ethiopian Calendar",
		whereToFind: "Calendar tab · Customize language in Settings → Ethiopian Calendar & Language",
		answer: "View a full 13-month Ethiopian calendar (including Pagume) alongside Gregorian dates, Ethiopian national & religious holidays, and your contacts’ birthdays.",
		steps: [
			"Open the Calendar tab to browse any Ethiopian month or jump to Today.",
			"In Settings → Ethiopian Calendar & Language, switch between English and አማርኛ, toggle Ge'ez numerals, or choose EC-only vs EC + GC dates.",
			"Tap any holiday or birthday to send a ready-made wish."
		],
		keywords: [
			"calendar",
			"ethiopian",
			"ec",
			"gc",
			"gregorian",
			"amharic",
			"geez",
			"pagume",
			"holiday",
			"enkutatash",
			"meskel",
			"genna",
			"timket",
			"fasika",
			"ቀን",
			"ካላንደር",
			"በዓል"
		],
		followUps: ["birthdays-wishes", "header-date-style"],
		action: {
			label: "Open Calendar Tab",
			kind: "tab",
			tab: "calendar"
		}
	},
	{
		id: "birthdays-wishes",
		category: "calendar",
		title: "Contact Birthdays & 1-Tap Holiday Wishes",
		shortLabel: "Birthdays & Wishes",
		whereToFind: "Tap any Contact → Edit Birthday · Bell icon → Wishes tab",
		answer: "Save birthdays or anniversaries on any contact (in Ethiopian or Gregorian date) and get daily wish reminders with pre-written Amharic and English templates.",
		steps: [
			"Tap any contact from Calls or Analytics and add their birthday.",
			"Open Bell icon → Wishes or Calendar tab on the day of an event.",
			"Tap Send Wish to open SMS, Telegram, or WhatsApp with your editable greeting."
		],
		keywords: [
			"birthday",
			"wish",
			"wishes",
			"greeting",
			"telegram",
			"whatsapp",
			"sms",
			"template",
			"anniversary",
			"ልደት"
		],
		followUps: ["ethiopian-calendar", "contacts-vips"],
		action: {
			label: "Open Calendar Tab",
			kind: "tab",
			tab: "calendar"
		}
	},
	{
		id: "analytics-usage",
		category: "analytics",
		title: "Analytics, Peak Hours & Usage Breakdown",
		shortLabel: "Analytics & Usage",
		whereToFind: "Analytics tab & Usage tab in bottom bar",
		answer: "See who you talk to most, your busiest calling hours, incoming vs outgoing duration, daily/weekly trends, and SIM 1 vs SIM 2 airtime spend.",
		steps: [
			"Open Analytics to view top contacts, talk-time charts, and peak hours.",
			"Filter by Today, 7 Days, 30 Days, or All Time.",
			"Open Usage to inspect SIM 1 / SIM 2 carrier splits, voice bundles, and budget alerts."
		],
		keywords: [
			"analytics",
			"stats",
			"chart",
			"graph",
			"top contact",
			"peak hour",
			"usage",
			"talk time",
			"duration",
			"report"
		],
		followUps: [
			"sim-tariffs",
			"long-gap-quiet",
			"streaks-badges"
		],
		action: {
			label: "Open Analytics Tab",
			kind: "tab",
			tab: "analytics"
		}
	},
	{
		id: "contacts-vips",
		category: "analytics",
		title: "VIP Contacts, Call Tags, Notes & Merging Duplicates",
		shortLabel: "VIPs, Tags & Notes",
		whereToFind: "Tap any Call or Contact name · Calls tab → VIPs",
		answer: "Organize important people with VIP stars, custom relationship tags (Family, Client, Work, Friend), private call notes, and duplicate-contact merging.",
		steps: [
			"Tap any call row to add a note or tag (you can also create your own custom tags).",
			"Tap the Star icon on a contact to pin them in your VIPs list.",
			"Has two phone numbers under one name? All numbers sync automatically and appear linked inside that contact’s detail card."
		],
		keywords: [
			"vip",
			"favorite",
			"star",
			"tag",
			"note",
			"contact",
			"merge",
			"duplicate",
			"rename",
			"profile"
		],
		followUps: ["long-gap-quiet", "birthdays-wishes"],
		action: {
			label: "Open Calls Tab",
			kind: "tab",
			tab: "calls"
		}
	},
	{
		id: "long-gap-quiet",
		category: "analytics",
		title: "Quiet Contacts & \"Back in Touch\" (30+ Days)",
		shortLabel: "Quiet Contacts",
		whereToFind: "Bell icon → Quiet tab · Settings → Reminders & Reconnect Goal",
		answer: "Stay close to people who matter: the Quiet tab surfaces friends or clients you have not spoken to recently, and \"Back in Touch\" highlights someone who calls after 30+ days of silence.",
		steps: [
			"Open Bell icon → Quiet to see contacts you haven’t called lately.",
			"Set your Weekly Reconnect Goal (e.g., 3 people/week) in Settings → Reminders.",
			"Tap Call or Snooze right from each quiet contact card."
		],
		keywords: [
			"quiet",
			"reconnect",
			"long gap",
			"30 days",
			"back in touch",
			"silence",
			"weekly goal"
		],
		followUps: ["streaks-badges", "contacts-vips"],
		action: {
			label: "Open Reminders Bell",
			kind: "reminders"
		}
	},
	{
		id: "streaks-badges",
		category: "analytics",
		title: "Daily Streaks, General Points & Contact Streaks",
		shortLabel: "Streaks & Badges",
		whereToFind: "Calls tab top card · Settings → Score & Badges",
		answer: "Track your Daily Streak and General Points alongside your top Contact Streak right from the Calls screen, or open Score & Badges and Contact Streaks to see all milestones.",
		steps: [
			"On the Calls tab, tap Score & Badges or Contact Streaks in the top card.",
			"Earn points for checking in daily, returning missed calls quickly, and adding notes/tags.",
			"Share celebration cards whenever you unlock a multi-day milestone with a contact."
		],
		keywords: [
			"streak",
			"score",
			"points",
			"badge",
			"achievement",
			"milestone",
			"trophy",
			"gamification",
			"contact streak"
		],
		followUps: ["analytics-usage", "tour-overview"],
		action: {
			label: "Open Score & Badges",
			kind: "settings-section",
			settingsSection: "score_badges"
		}
	},
	{
		id: "header-date-style",
		category: "appearance",
		title: "Customize Top Header & Date Placement",
		shortLabel: "Header & Date Style",
		whereToFind: "Settings → Appearance, Theme & Font Size → Header & Date Placement",
		answer: "Choose how your top bar looks: keep only your logo and app name in the top header with a clean Calls Strip or Header Sub-Bar, put the date in the header, or hide it completely.",
		steps: [
			"Open Settings → Appearance, Theme & Font Size.",
			"Scroll to \"Header & Date Placement\".",
			"Pick Calls Strip (default), Header Sub-Bar, In Top Header, or Hidden.",
			"Tapping the date strip anywhere jumps straight to the Ethiopian Calendar tab."
		],
		keywords: [
			"header",
			"top bar",
			"date placement",
			"banner",
			"strip",
			"sub-bar",
			"hide date",
			"logo",
			"appearance"
		],
		followUps: ["theme-font", "ethiopian-calendar"],
		action: {
			label: "Open Appearance Settings",
			kind: "settings-section",
			settingsSection: "appearance"
		}
	},
	{
		id: "theme-font",
		category: "appearance",
		title: "Dark Mode, 5 Modern Fonts, Text Size & Vibration",
		shortLabel: "Themes & 5 Fonts",
		whereToFind: "Settings → Appearance, Theme, Fonts & Size",
		answer: "Switch between Auto, Bright, and Dark themes, pick from 5 modern typefaces (Plus Jakarta Sans, Outfit, Manrope, Space Grotesk, or DM Sans), adjust text size, and toggle haptics.",
		steps: [
			"Open Settings → Appearance, Theme, Fonts & Size.",
			"Select Auto, Bright, or Dark under Theme Style.",
			"Choose any of the 5 Modern Font Styles with a live Aa preview, plus Default, Larger, or Biggest text size."
		],
		keywords: [
			"theme",
			"dark",
			"light",
			"bright",
			"mode",
			"font",
			"fonts",
			"typeface",
			"jakarta",
			"outfit",
			"manrope",
			"space grotesk",
			"dm sans",
			"text size",
			"bigger",
			"smaller",
			"vibration",
			"haptic"
		],
		followUps: ["header-date-style", "pin-lock"],
		action: {
			label: "Customize Theme & Fonts",
			kind: "settings-section",
			settingsSection: "appearance"
		}
	},
	{
		id: "privacy-local",
		category: "privacy",
		title: "Privacy — Where Is My Call History Stored?",
		shortLabel: "Privacy & Storage",
		whereToFind: "100% Local on your phone (IndexedDB) · Privacy Policy in Settings → About",
		answer: "Your call logs, phone numbers, contact names, notes, and scheduled reminders NEVER leave your device. Only your account email, theme, and tariff preferences sync to your account.",
		steps: [
			"All call history and contact profiles stay strictly on your phone.",
			"Before switching phones or uninstalling, export a JSON backup from Settings → Backup.",
			"You can wipe local call data or delete your cloud account permanently anytime from Settings → Backup."
		],
		keywords: [
			"privacy",
			"policy",
			"cloud",
			"server",
			"safe",
			"secure",
			"local",
			"stored",
			"data",
			"private",
			"delete data",
			"delete account"
		],
		followUps: ["backup-export", "pin-lock"],
		action: {
			label: "Open Backup & Privacy",
			kind: "settings-section",
			settingsSection: "backup"
		}
	},
	{
		id: "pin-lock",
		category: "privacy",
		title: "Biometric Unlock, 4-Digit PIN & 5-Min Auto-Lock",
		shortLabel: "Biometric & PIN Lock",
		whereToFind: "Settings → Security, Biometric & PIN Lock",
		answer: "Protect your call log with Fingerprint/Face unlock and a 4-digit PIN. By default, the app auto-locks after 5 minutes away or idle, and supports Forgot PIN recovery via your account password or Google.",
		steps: [
			"Go to Settings → Security, Biometric & PIN Lock to set a 4-digit PIN and enable Biometric Sign-In / Unlock.",
			"Adjust the Auto-Lock timeout (1 min, 5 min default, 15 min, or Never).",
			"Forgot your PIN? Tap \"Forgot PIN?\" on the lock screen to verify your password or Google sign-in and reset it safely."
		],
		keywords: [
			"pin",
			"lock",
			"biometric",
			"fingerprint",
			"face unlock",
			"auto lock",
			"5 min",
			"timeout",
			"forgot pin",
			"reset pin",
			"passcode",
			"security",
			"protect",
			"unlock",
			"4-digit"
		],
		followUps: ["privacy-local", "account-updates"],
		action: {
			label: "Open Security Settings",
			kind: "settings-section",
			settingsSection: "security"
		}
	},
	{
		id: "backup-export",
		category: "privacy",
		title: "Backup, Restore & Export (JSON, CSV, PDF, HTML, vCard)",
		shortLabel: "Backup & Export",
		whereToFind: "Settings → Contacts & Call History Backup",
		answer: "Export your complete workspace as a versioned JSON backup (calls, contacts, birthdays, tags, settings), or generate clean CSV spreadsheets, printable PDF/HTML reports, and contact vCards (.vcf).",
		steps: [
			"Open Settings → Contacts & Call History Backup.",
			"Tap Export JSON for a full restorable backup, or CSV / PDF / HTML for reports.",
			"To restore on a new phone, tap Import Backup — duplicates are skipped automatically."
		],
		keywords: [
			"backup",
			"export",
			"restore",
			"import",
			"json",
			"csv",
			"pdf",
			"html",
			"vcard",
			"vcf",
			"new phone",
			"transfer"
		],
		followUps: ["privacy-local", "sync-calls"],
		action: {
			label: "Open Backup & Export",
			kind: "settings-section",
			settingsSection: "backup"
		}
	},
	{
		id: "account-updates",
		category: "getting-started",
		title: "Account Sign-In, Password Reset, Updates & Admin Chat",
		shortLabel: "Account & Updates",
		whereToFind: "Profile Menu · Settings → About App, Updates & Contact",
		answer: "Sign in with Google or Email/Password (with email verification & Forgot Password reset email) to keep your settings synced. Check for new APK updates or chat directly with Admin inside this Help window.",
		steps: [
			"Forgot your password? Tap \"Forgot password?\" on the Sign-In screen or inside Profile → Password.",
			"Open Settings → About App, Updates & Contact and tap \"Check for Updates\".",
			"Need direct help? Switch to the \"Chat with Admin\" tab at the top of this window."
		],
		keywords: [
			"account",
			"login",
			"sign in",
			"google",
			"email",
			"password",
			"forgot password",
			"verify",
			"update",
			"version",
			"admin",
			"contact",
			"support",
			"bug",
			"feedback"
		],
		followUps: ["tour-overview", "troubleshoot-notifications"],
		action: {
			label: "Open About & Updates",
			kind: "settings-section",
			settingsSection: "about"
		}
	},
	{
		id: "troubleshoot-notifications",
		category: "reminders",
		title: "Troubleshooting: Reminders or Sync Not Working",
		shortLabel: "Troubleshooting",
		whereToFind: "Settings → Reminders → Test Notification & Android Permissions",
		answer: "Most Android sync or notification issues come from missing permissions or aggressive battery savers. You can test and fix both in under a minute.",
		steps: [
			"Open Settings → Reminders and tap \"Send Test Notification\" to confirm alerts work.",
			"Open Android Settings → Apps → Call Analyzer - ETH → Battery → set to \"Unrestricted\".",
			"Ensure \"Notifications\", \"Call logs\", \"Contacts\", and \"Alarms & reminders\" are allowed.",
			"Still stuck? Switch to the \"Chat with Admin\" tab and tell us your phone model."
		],
		keywords: [
			"fix",
			"problem",
			"issue",
			"broken",
			"not working",
			"error",
			"battery",
			"xiaomi",
			"tecno",
			"infinix",
			"samsung",
			"troubleshoot",
			"delay"
		],
		followUps: [
			"schedule-reminder",
			"sync-calls",
			"account-updates"
		],
		action: {
			label: "Open Reminders Settings",
			kind: "settings-section",
			settingsSection: "reminders"
		}
	}
];
function getFaqById(id) {
	return HELP_FAQ_ENTRIES.find((item) => item.id === id);
}
function getFaqsByCategory(category) {
	return HELP_FAQ_ENTRIES.filter((item) => item.category === category);
}
function normalizeQuery(text) {
	return text.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, " ").replace(/\s+/g, " ").trim();
}
var GREETING_WORDS = /* @__PURE__ */ new Set([
	"hi",
	"hello",
	"hey",
	"selam",
	"ሰላም",
	"good morning",
	"good afternoon",
	"good evening",
	"thanks",
	"thank you",
	"ameseginalehu"
]);
function scoreFaqEntry(entry, norm, tokens) {
	let score = 0;
	const titleNorm = normalizeQuery(entry.title);
	const shortNorm = normalizeQuery(entry.shortLabel);
	const answerNorm = normalizeQuery(entry.answer);
	const whereNorm = normalizeQuery(entry.whereToFind);
	if (shortNorm === norm || titleNorm === norm) score += 30;
	else if (titleNorm.includes(norm) && norm.length >= 3) score += 14;
	for (const kw of entry.keywords) {
		const kwNorm = normalizeQuery(kw);
		if (!kwNorm) continue;
		if (norm === kwNorm) score += 24;
		else if (norm.includes(kwNorm)) score += kwNorm.includes(" ") ? 14 : 9;
		else if (kwNorm.includes(norm) && norm.length >= 3) score += 8;
		else if (tokens.some((tok) => kwNorm.includes(tok) && tok.length >= 3)) score += 4;
	}
	for (const tok of tokens) {
		if (shortNorm.includes(tok)) score += 6;
		if (titleNorm.includes(tok)) score += 5;
		if (whereNorm.includes(tok)) score += 3;
		if (answerNorm.includes(tok)) score += 2;
	}
	return score;
}
function searchHelpFaqs(rawQuery, limit = 5) {
	const norm = normalizeQuery(rawQuery);
	if (!norm) return [];
	const tokens = norm.split(" ").filter((t) => t.length >= 2);
	return HELP_FAQ_ENTRIES.map((entry) => ({
		entry,
		score: scoreFaqEntry(entry, norm, tokens)
	})).filter((item) => item.score > 0).sort((a, b) => b.score - a.score).slice(0, limit).map((item) => item.entry);
}
function matchHelpFaq(rawQuery) {
	const norm = normalizeQuery(rawQuery);
	if (!norm) return {
		matched: getFaqById("tour-overview") ?? HELP_FAQ_ENTRIES[0],
		related: HELP_FAQ_ENTRIES.slice(1, 5),
		isGreeting: true
	};
	if (GREETING_WORDS.has(norm)) return {
		matched: null,
		related: [
			getFaqById("tour-overview"),
			getFaqById("sync-calls"),
			getFaqById("pin-lock"),
			getFaqById("theme-font")
		].filter(Boolean),
		isGreeting: true
	};
	const tokens = norm.split(" ").filter((t) => t.length >= 2);
	const scored = HELP_FAQ_ENTRIES.map((entry) => ({
		entry,
		score: scoreFaqEntry(entry, norm, tokens)
	})).filter((item) => item.score > 0).sort((a, b) => b.score - a.score);
	if (scored.length === 0) return {
		matched: null,
		related: [
			getFaqById("tour-overview"),
			getFaqById("sync-calls"),
			getFaqById("schedule-reminder"),
			getFaqById("pin-lock")
		].filter(Boolean),
		isGreeting: false
	};
	const best = scored[0].entry;
	return {
		matched: best,
		related: scored.slice(1, 4).map((s) => s.entry).filter((e) => e.id !== best.id),
		isGreeting: false
	};
}
// src/components/HelpSupportModal.tsx
var import_jsx_runtime = require_jsx_runtime();
var QUICK_START_CARDS = [
	{
		faqId: "tour-overview",
		title: "App Tour",
		subtitle: "See every feature",
		icon: Compass
	},
	{
		faqId: "sync-calls",
		title: "Sync Calls",
		subtitle: "Android logs & CSV",
		icon: Phone
	},
	{
		faqId: "pin-lock",
		title: "Biometric & PIN",
		subtitle: "Auto-lock & reset",
		icon: Fingerprint
	},
	{
		faqId: "theme-font",
		title: "Themes & Fonts",
		subtitle: "5 modern styles",
		icon: Palette
	}
];
var QUICK_POPULAR_TOPICS = [
	"schedule-reminder",
	"sim-tariffs",
	"ethiopian-calendar",
	"backup-export",
	"streaks-badges",
	"troubleshoot-notifications"
];
var ADMIN_STARTER_PROMPTS = [
	"I found a bug to report",
	"I have a feature suggestion",
	"Need help with Android call sync",
	"Question about my account"
];
function createInitialBotMessages() {
	return [{
		id: "welcome-bot",
		role: "bot",
		isWelcome: true,
		title: "How can I help you today?",
		text: "Pick a quick guide below, type any question, or jump straight to the setting you need — works 100% offline.",
		followUpIds: [
			"schedule-reminder",
			"sim-tariffs",
			"ethiopian-calendar",
			"backup-export"
		]
	}];
}
function getCategoryIcon(category) {
	switch (category) {
		case "getting-started": return Compass;
		case "reminders": return Bell;
		case "tariffs": return Smartphone;
		case "calendar": return BookOpen;
		case "analytics": return CircleQuestionMark;
		case "privacy": return ShieldCheck;
		case "appearance": return Palette;
	}
}
function HelpSupportModal({ open, initialTab = "bot", onClose, onNavigate }) {
	const { authUser, profileName, userPhotoUrl, openAuthPrompt } = useCalls();
	const prefersReducedMotion = useReducedMotion();
	useLockBodyScroll(open);
	const [tab, setTab] = (0, import_react.useState)(initialTab);
	const [selectedCategory, setSelectedCategory] = (0, import_react.useState)("all");
	const [showTopicsDrawer, setShowTopicsDrawer] = (0, import_react.useState)(false);
	const [topicSearch, setTopicSearch] = (0, import_react.useState)("");
	const [botInput, setBotInput] = (0, import_react.useState)("");
	const [botMessages, setBotMessages] = (0, import_react.useState)(createInitialBotMessages);
	const [feedbackByMsgId, setFeedbackByMsgId] = (0, import_react.useState)({});
	const [thread, setThread] = (0, import_react.useState)(null);
	const [chatMessages, setChatMessages] = (0, import_react.useState)([]);
	const [adminInput, setAdminInput] = (0, import_react.useState)("");
	const [sendingAdmin, setSendingAdmin] = (0, import_react.useState)(false);
	const [chatError, setChatError] = (0, import_react.useState)(null);
	const botScrollRef = (0, import_react.useRef)(null);
	const adminScrollRef = (0, import_react.useRef)(null);
	const categoryRailRef = (0, import_react.useRef)(null);
	const [canScrollCatLeft, setCanScrollCatLeft] = (0, import_react.useState)(false);
	const [canScrollCatRight, setCanScrollCatRight] = (0, import_react.useState)(false);
	const syncCategoryScrollHints = () => {
		const el = categoryRailRef.current;
		if (!el) return;
		setCanScrollCatLeft(el.scrollLeft > 4);
		setCanScrollCatRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
	};
	(0, import_react.useEffect)(() => {
		if (!open || tab !== "bot") return;
		const raf = window.requestAnimationFrame(syncCategoryScrollHints);
		window.addEventListener("resize", syncCategoryScrollHints);
		return () => {
			window.cancelAnimationFrame(raf);
			window.removeEventListener("resize", syncCategoryScrollHints);
		};
	}, [
		open,
		tab,
		showTopicsDrawer,
		selectedCategory
	]);
	const scrollCategoryRail = (direction) => {
		const el = categoryRailRef.current;
		if (!el) return;
		el.scrollBy({
			left: direction * 170,
			behavior: prefersReducedMotion ? "auto" : "smooth"
		});
	};
	(0, import_react.useEffect)(() => {
		if (open) {
			setTab(initialTab);
			setChatError(null);
		}
	}, [open, initialTab]);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		const onKey = (e) => {
			if (e.key === "Escape") onClose();
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [open, onClose]);
	useBackHandler({
		id: "help-support-modal",
		active: open,
		priority: 65,
		onBack: onClose
	});
	const verifiedUid = authUser && authUser.emailVerified ? authUser.uid : null;
	(0, import_react.useEffect)(() => {
		if (!open || !verifiedUid) {
			setThread(null);
			setChatMessages([]);
			return;
		}
		const unsubThread = subscribeUserSupportThread(verifiedUid, (next) => {
			setThread(next);
		});
		const unsubMsgs = subscribeSupportMessages(verifiedUid, { asAdmin: false }, (msgs) => {
			setChatMessages(msgs);
		});
		return () => {
			unsubThread();
			unsubMsgs();
		};
	}, [open, verifiedUid]);
	(0, import_react.useEffect)(() => {
		if (open && tab === "admin" && verifiedUid && thread?.unreadByUser) markThreadReadByUser(verifiedUid);
	}, [
		open,
		tab,
		verifiedUid,
		thread?.unreadByUser
	]);
	(0, import_react.useEffect)(() => {
		if (tab === "bot" && !showTopicsDrawer) botScrollRef.current?.scrollTo({
			top: botScrollRef.current.scrollHeight,
			behavior: prefersReducedMotion ? "auto" : "smooth"
		});
	}, [
		botMessages,
		tab,
		open,
		showTopicsDrawer,
		prefersReducedMotion
	]);
	(0, import_react.useEffect)(() => {
		if (tab === "admin") adminScrollRef.current?.scrollTo({
			top: adminScrollRef.current.scrollHeight,
			behavior: prefersReducedMotion ? "auto" : "smooth"
		});
	}, [
		chatMessages,
		tab,
		open,
		prefersReducedMotion
	]);
	const liveSuggestions = (0, import_react.useMemo)(() => {
		if (botInput.trim().length < 2) return [];
		return searchHelpFaqs(botInput, 3);
	}, [botInput]);
	const pushFaqReply = (entry, userPromptLabel) => {
		triggerHaptic("tap");
		setShowTopicsDrawer(false);
		setBotInput("");
		const stamp = `${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
		setBotMessages((prev) => [
			...prev,
			...userPromptLabel ? [{
				id: `u_${stamp}`,
				role: "user",
				text: userPromptLabel
			}] : [],
			{
				id: `b_${stamp}`,
				role: "bot",
				title: entry.title,
				text: entry.answer,
				whereToFind: entry.whereToFind,
				steps: entry.steps,
				followUpIds: entry.followUps,
				action: entry.action
			}
		]);
	};
	const handleResetBotChat = () => {
		triggerHaptic("tap");
		setShowTopicsDrawer(false);
		setTopicSearch("");
		setBotInput("");
		setFeedbackByMsgId({});
		setBotMessages(createInitialBotMessages());
	};
	const handleActionClick = (action) => {
		triggerHaptic("tap");
		if (action.kind === "admin-chat") {
			setTab("admin");
			return;
		}
		if (onNavigate) {
			onNavigate(action);
			onClose();
		}
	};
	const handleBotSubmit = (e) => {
		e.preventDefault();
		const raw = botInput.trim();
		if (!raw) return;
		setBotInput("");
		setShowTopicsDrawer(false);
		triggerHaptic("tap");
		const result = matchHelpFaq(raw);
		const stamp = `${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
		if (result.matched) {
			const followIds = [...result.matched.followUps, ...result.related.map((r) => r.id)].filter((v, idx, arr) => arr.indexOf(v) === idx).slice(0, 4);
			setBotMessages((prev) => [
				...prev,
				{
					id: `u_${stamp}`,
					role: "user",
					text: raw
				},
				{
					id: `b_${stamp}`,
					role: "bot",
					title: result.matched.title,
					text: result.matched.answer,
					whereToFind: result.matched.whereToFind,
					steps: result.matched.steps,
					followUpIds: followIds,
					action: result.matched.action
				}
			]);
			return;
		}
		if (result.isGreeting) {
			setBotMessages((prev) => [
				...prev,
				{
					id: `u_${stamp}`,
					role: "user",
					text: raw
				},
				{
					id: `b_${stamp}`,
					role: "bot",
					title: "Selam! How can I help today?",
					text: "Pick a quick guide below or tap \"All Topics\" to explore every feature in Call Analyzer - ETH.",
					followUpIds: result.related.map((r) => r.id)
				}
			]);
			return;
		}
		setBotMessages((prev) => [
			...prev,
			{
				id: `u_${stamp}`,
				role: "user",
				text: raw
			},
			{
				id: `b_${stamp}`,
				role: "bot",
				title: "I didn't find an exact match for that",
				text: "Try keywords like \"sync\", \"biometric\", \"fonts\", \"SIM tariff\", \"Ethiopian calendar\", or \"backup\" — or message the Admin directly.",
				followUpIds: result.related.map((r) => r.id),
				showAdminCta: true
			}
		]);
	};
	const handleSendAdminMessage = async (rawText) => {
		const text = (rawText ?? adminInput).trim();
		if (!text || sendingAdmin) return;
		setChatError(null);
		setSendingAdmin(true);
		try {
			await sendUserSupportMessage({
				text,
				userName: profileName || authUser?.displayName || null,
				userPhotoUrl: userPhotoUrl || authUser?.photoURL || null
			});
			if (!rawText) setAdminInput("");
			triggerHaptic("success");
		} catch (err) {
			setChatError(err instanceof Error ? err.message : "Could not send message right now.");
		} finally {
			setSendingAdmin(false);
		}
	};
	const browseEntries = (0, import_react.useMemo)(() => {
		const trimmed = topicSearch.trim();
		const base = selectedCategory === "all" ? HELP_FAQ_ENTRIES : getFaqsByCategory(selectedCategory);
		if (!trimmed) return base;
		const matchedIds = new Set(searchHelpFaqs(trimmed, HELP_FAQ_ENTRIES.length).map((e) => e.id));
		return base.filter((e) => matchedIds.has(e.id));
	}, [selectedCategory, topicSearch]);
	const hasConversationStarted = botMessages.length > 1;
	const modalContent = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		initial: { opacity: 0 },
		animate: { opacity: 1 },
		exit: { opacity: 0 },
		transition: { duration: prefersReducedMotion ? .08 : .12 },
		onClick: onClose,
		className: "fixed inset-0 z-50 bg-[#08246B]/55 dark:bg-black/75 flex items-end sm:items-center justify-center p-0 sm:p-4 overscroll-contain",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
			initial: prefersReducedMotion ? { opacity: 0 } : {
				opacity: 0,
				y: 14,
				scale: .985
			},
			animate: prefersReducedMotion ? { opacity: 1 } : {
				opacity: 1,
				y: 0,
				scale: 1
			},
			exit: prefersReducedMotion ? { opacity: 0 } : {
				opacity: 0,
				y: 10,
				scale: .985
			},
			transition: {
				duration: prefersReducedMotion ? .08 : .14,
				ease: [
					.16,
					1,
					.3,
					1
				]
			},
			onClick: (e) => e.stopPropagation(),
			role: "dialog",
			"aria-modal": "true",
			"aria-labelledby": "help-support-title",
			className: "w-full sm:max-w-lg h-[90dvh] sm:h-[660px] max-h-[92dvh] rounded-t-3xl sm:rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] shadow-2xl overflow-hidden flex flex-col pb-[env(safe-area-inset-bottom)]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-4 py-3.5 border-b border-[#DDE4EA] dark:border-[var(--dark-border)] shrink-0 space-y-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2.5 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-9 h-9 rounded-xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0",
								children: tab === "bot" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlaticonIcon, {
									name: "fi-rr-chatbot-speech-bubble",
									className: "text-[19px]"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlaticonIcon, {
									name: "fi-rr-user-headset",
									className: "text-[18px]"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									id: "help-support-title",
									className: "text-sm font-bold text-[#08246B] dark:text-white leading-snug",
									children: tab === "bot" ? "App Helper & FAQ Bot" : "Chat with Admin"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-words",
									children: tab === "bot" ? "Instant offline answers & one-tap shortcuts" : "Direct support from the Call Analyzer - ETH team"
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1 shrink-0",
							children: [tab === "bot" && hasConversationStarted && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: handleResetBotChat,
								"aria-label": "Start new chat",
								title: "New chat",
								className: "min-h-[38px] min-w-[38px] rounded-xl flex items-center justify-center text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] transition-colors",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { size: 16 })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: onClose,
								"aria-label": "Close help and support",
								className: "min-h-[38px] min-w-[38px] rounded-xl flex items-center justify-center text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] transition-colors",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 18 })
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						role: "tablist",
						"aria-label": "Help & Support mode",
						className: "grid grid-cols-2 gap-1 p-1 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							role: "tab",
							"aria-selected": tab === "bot",
							onClick: () => {
								triggerHaptic("tap");
								setTab("bot");
							},
							className: `min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors ${tab === "bot" ? "bg-[#FF6A00] text-white shadow-xs" : "text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlaticonIcon, {
								name: "fi-rr-chatbot-speech-bubble",
								className: "text-[14px]"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "App Helper Bot" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							role: "tab",
							"aria-selected": tab === "admin",
							onClick: () => {
								triggerHaptic("tap");
								setTab("admin");
							},
							className: `relative min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors ${tab === "admin" ? "bg-[#FF6A00] text-white shadow-xs" : "text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white"}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlaticonIcon, {
									name: "fi-rr-user-headset",
									className: "text-[14px]"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Chat with Admin" }),
								thread?.unreadByUser && tab !== "admin" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2 h-2 rounded-full bg-[#FF6A00] shrink-0" })
							]
						})]
					})]
				}),
				tab === "bot" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "px-4 py-2 border-b border-[#EEF2F6] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)]/70 space-y-2 shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									triggerHaptic("tap");
									setShowTopicsDrawer(false);
								},
								className: `min-h-[34px] px-2.5 py-1 rounded-lg text-[11px] font-semibold flex items-center justify-center gap-1.5 border transition-colors whitespace-nowrap ${!showTopicsDrawer ? "bg-[#08246B] dark:bg-[#FF6A00] text-white border-transparent shadow-xs" : "bg-white dark:bg-[var(--dark-surface)] text-[#4B5563] dark:text-[var(--dark-text-secondary)] border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#FF6A00] hover:text-[#08246B] dark:hover:text-white"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { size: 12 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Assistant" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									triggerHaptic("tap");
									setSelectedCategory("all");
									setShowTopicsDrawer(true);
								},
								className: `min-h-[34px] px-2.5 py-1 rounded-lg text-[11px] font-semibold flex items-center justify-center gap-1.5 border transition-colors whitespace-nowrap ${showTopicsDrawer && selectedCategory === "all" ? "bg-[#08246B] dark:bg-[#FF6A00] text-white border-transparent shadow-xs" : "bg-white dark:bg-[var(--dark-surface)] text-[#08246B] dark:text-white border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#FF6A00]"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Compass, { size: 12 }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"All Guides (",
									HELP_FAQ_ENTRIES.length,
									")"
								] })]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative flex items-center gap-1",
							children: [
								canScrollCatLeft && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => scrollCategoryRail(-1),
									"aria-label": "Scroll categories left",
									className: "w-7 h-7 rounded-lg bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#08246B] dark:text-white hover:border-[#FF6A00] flex items-center justify-center shrink-0 shadow-xs transition-colors",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { size: 14 })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									ref: categoryRailRef,
									onScroll: syncCategoryScrollHints,
									onWheel: (e) => {
										const el = categoryRailRef.current;
										if (!el) return;
										if (Math.abs(e.deltaY) > Math.abs(e.deltaX) && el.scrollWidth > el.clientWidth) el.scrollLeft += e.deltaY;
									},
									className: "flex-1 min-w-0 flex flex-nowrap items-center gap-1.5 overflow-x-auto no-scrollbar touch-pan-x scroll-smooth",
									children: HELP_FAQ_CATEGORIES.map((cat) => {
										const active = showTopicsDrawer && selectedCategory === cat.key;
										const CatIcon = getCategoryIcon(cat.key);
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: (e) => {
												triggerHaptic("tap");
												setSelectedCategory(cat.key);
												setShowTopicsDrawer(true);
												e.currentTarget.scrollIntoView({
													behavior: prefersReducedMotion ? "auto" : "smooth",
													inline: "center",
													block: "nearest"
												});
											},
											className: `h-7 px-2.5 rounded-lg text-[10.5px] inline-flex items-center gap-1.5 border whitespace-nowrap shrink-0 transition-colors ${active ? "bg-[#08246B] dark:bg-[#FF6A00] text-white border-transparent font-semibold" : "bg-white dark:bg-[var(--dark-surface)] border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#4B5563] dark:text-[var(--dark-text-secondary)] font-medium hover:border-[#FF6A00] hover:text-[#08246B] dark:hover:text-white"}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CatIcon, {
												size: 11,
												className: active ? "text-white" : "text-[#FF6A00]"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: cat.label })]
										}, cat.key);
									})
								}),
								canScrollCatRight && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => scrollCategoryRail(1),
									"aria-label": "Scroll categories right",
									className: "w-7 h-7 rounded-lg bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#08246B] dark:text-white hover:border-[#FF6A00] flex items-center justify-center shrink-0 shadow-xs transition-colors",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { size: 14 })
								})
							]
						})]
					}),
					showTopicsDrawer ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex-1 min-h-0 flex flex-col bg-[#F5F7FA]/60 dark:bg-[var(--dark-canvas)]/40",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-4 pt-3 pb-2 shrink-0 space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
										size: 14,
										className: "absolute left-3 top-1/2 -translate-y-1/2 text-[#8A93A0] pointer-events-none"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: topicSearch,
										onChange: (e) => setTopicSearch(e.target.value),
										placeholder: "Search guides (e.g. PIN, biometric, fonts, SIM, sync)...",
										className: "w-full min-h-[38px] pl-8 pr-8 rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white placeholder:text-[#8A93A0] focus:outline-none focus:border-[#FF6A00]"
									}),
									topicSearch && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setTopicSearch(""),
										"aria-label": "Clear topic search",
										className: "absolute right-2 top-1/2 -translate-y-1/2 p-1 text-[#8A93A0] hover:text-[#08246B] dark:hover:text-white",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 13 })
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									browseEntries.length,
									" ",
									browseEntries.length === 1 ? "guide" : "guides"
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setShowTopicsDrawer(false),
									className: "font-semibold text-[#FF6A00] hover:underline",
									children: "Back to Assistant"
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex-1 min-h-0 overflow-y-auto px-4 pb-4 space-y-2",
							children: browseEntries.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-5 text-center space-y-2.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs font-semibold text-[#08246B] dark:text-white",
										children: [
											"No guides match \"",
											topicSearch,
											"\""
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
										children: "Try another keyword or ask the Admin directly."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											setTab("admin");
											setAdminInput(topicSearch.trim());
										},
										className: "min-h-[36px] px-3.5 py-1.5 rounded-xl bg-[#FF6A00] text-white text-xs font-semibold inline-flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { size: 13 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Ask Admin" })]
									})
								]
							}) : browseEntries.map((entry) => {
								const CatIcon = getCategoryIcon(entry.category);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] p-3.5 space-y-2 hover:border-[#FF6A00]/70 transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => pushFaqReply(entry, entry.shortLabel),
										className: "w-full text-left flex items-start gap-2.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-8 h-8 rounded-xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0 mt-0.5",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CatIcon, { size: 15 })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0 flex-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs font-bold text-[#08246B] dark:text-white leading-snug",
												children: entry.title
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-1 text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-relaxed break-words",
												children: entry.answer
											})]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center justify-between gap-2 pt-1.5 border-t border-[#EEF2F6] dark:border-[var(--dark-border)]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-[10px] text-[#8A93A0] flex items-center gap-1 min-w-0 leading-snug break-words",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {
												size: 10,
												className: "text-[#FF6A00] shrink-0"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: entry.whereToFind })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1.5 shrink-0",
											children: [entry.action && onNavigate && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => handleActionClick(entry.action),
												className: "px-2.5 py-1 rounded-lg bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] hover:bg-[#FF6A00] hover:text-white text-[11px] font-semibold text-[#08246B] dark:text-white inline-flex items-center gap-1 transition-colors",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Open" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 11 })]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => pushFaqReply(entry, entry.shortLabel),
												className: "px-2.5 py-1 rounded-lg bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[11px] font-semibold text-[#FF6A00] hover:bg-[#FF6A00] hover:text-white transition-colors",
												children: "Read Steps"
											})]
										})]
									})]
								}, entry.id);
							})
						})]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						ref: botScrollRef,
						className: "flex-1 min-h-0 overflow-y-auto p-4 space-y-3.5 bg-[#F5F7FA]/60 dark:bg-[var(--dark-canvas)]/50",
						children: botMessages.map((msg) => {
							if (msg.role === "user") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
								initial: prefersReducedMotion ? false : {
									opacity: 0,
									y: 6
								},
								animate: {
									opacity: 1,
									y: 0
								},
								transition: { duration: .14 },
								className: "flex justify-end",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "max-w-[82%] rounded-2xl rounded-br-sm bg-[#FF6A00] text-white px-3.5 py-2 text-xs font-medium leading-relaxed shadow-xs",
									children: msg.text
								})
							}, msg.id);
							if (msg.isWelcome) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-3",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-4 space-y-3 shadow-xs",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-start gap-2.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "w-9 h-9 rounded-xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlaticonIcon, {
													name: "fi-rr-chatbot-speech-bubble",
													className: "text-[18px]"
												})
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-sm font-bold text-[#08246B] dark:text-white",
													children: msg.title
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "mt-0.5 text-xs leading-relaxed text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
													children: msg.text
												})]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "grid grid-cols-2 gap-2",
											children: QUICK_START_CARDS.map((card) => {
												const entry = getFaqById(card.faqId);
												if (!entry) return null;
												const Icon = card.icon;
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => pushFaqReply(entry, entry.shortLabel),
													className: "min-h-[56px] rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] hover:border-[#FF6A00] p-2.5 text-left flex items-center gap-2.5 transition-colors",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "w-8 h-8 rounded-lg bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { size: 15 })
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "min-w-0",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-xs font-bold text-[#08246B] dark:text-white leading-snug break-words",
															children: card.title
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-[10px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-words",
															children: card.subtitle
														})]
													})]
												}, card.faqId);
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "pt-1 border-t border-[#EEF2F6] dark:border-[var(--dark-border)] space-y-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
													children: "Popular questions"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => {
														triggerHaptic("tap");
														setSelectedCategory("all");
														setShowTopicsDrawer(true);
													},
													className: "text-[11px] font-semibold text-[#FF6A00] hover:underline",
													children: [
														"Browse all ",
														HELP_FAQ_ENTRIES.length,
														" →"
													]
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "grid grid-cols-2 gap-1.5",
												children: QUICK_POPULAR_TOPICS.map((fid) => {
													const target = getFaqById(fid);
													if (!target) return null;
													return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: () => pushFaqReply(target, target.shortLabel),
														className: "min-h-[36px] px-2.5 py-1.5 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] hover:border-[#FF6A00] text-[11px] font-semibold text-[#08246B] dark:text-white text-left leading-snug break-words transition-colors",
														children: target.shortLabel
													}, fid);
												})
											})]
										})
									]
								})
							}, msg.id);
							const feedback = feedbackByMsgId[msg.id];
							const showEscalation = msg.showAdminCta || feedback === "down";
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
								initial: prefersReducedMotion ? false : {
									opacity: 0,
									y: 8
								},
								animate: {
									opacity: 1,
									y: 0
								},
								transition: {
									duration: .16,
									ease: [
										.22,
										1,
										.36,
										1
									]
								},
								className: "flex items-start gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-7 h-7 rounded-lg bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0 mt-0.5",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlaticonIcon, {
										name: "fi-rr-chatbot-speech-bubble",
										className: "text-[14px]"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "max-w-[90%] rounded-2xl rounded-tl-sm bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3.5 py-3 space-y-2.5 shadow-xs",
									children: [
										msg.title && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-bold text-[#08246B] dark:text-white leading-snug",
											children: msg.title
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs leading-relaxed text-[#374151] dark:text-[var(--dark-text-secondary)]",
											children: msg.text
										}),
										msg.whereToFind && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-start gap-1.5 text-[11px] font-medium text-[#FF6A00] bg-[#FFF0E6]/70 dark:bg-[#FF6A00]/10 rounded-lg px-2.5 py-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {
												size: 12,
												className: "shrink-0 mt-0.5"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: msg.whereToFind })]
										}),
										msg.steps && msg.steps.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
											className: "space-y-1.5 text-[11px] leading-relaxed text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
											children: msg.steps.map((step, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
												className: "flex items-start gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "w-4 h-4 rounded-full bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] text-[10px] font-mono font-bold text-[#FF6A00] flex items-center justify-center shrink-0 mt-0.5",
													children: i + 1
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: step })]
											}, i))
										}),
										(msg.action || msg.steps || showEscalation) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "pt-1.5 border-t border-[#EEF2F6] dark:border-[var(--dark-border)] flex flex-wrap items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-center gap-1.5",
												children: [msg.action && onNavigate && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => handleActionClick(msg.action),
													className: "min-h-[34px] px-3 py-1 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-white text-[11px] font-semibold inline-flex items-center gap-1 transition-colors",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: msg.action.label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 13 })]
												}), showEscalation && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => {
														triggerHaptic("tap");
														setTab("admin");
													},
													className: "min-h-[34px] px-3 py-1 rounded-xl bg-[#08246B] dark:bg-[var(--dark-elevated)] hover:opacity-90 text-white text-[11px] font-semibold inline-flex items-center gap-1.5 transition-opacity",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { size: 12 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Ask Admin directly" })]
												})]
											}), !msg.showAdminCta && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-1 ml-auto",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[10px] text-[#8A93A0] mr-0.5",
														children: feedback === "up" ? "Helpful!" : feedback === "down" ? "Ask Admin?" : "Helpful?"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														"aria-label": "Mark answer helpful",
														onClick: () => {
															triggerHaptic("tap");
															setFeedbackByMsgId((prev) => ({
																...prev,
																[msg.id]: "up"
															}));
														},
														className: `w-7 h-7 rounded-lg flex items-center justify-center transition-colors ${feedback === "up" ? "bg-[#10B981]/15 text-[#059669] dark:text-[#34D399]" : "text-[#8A93A0] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-canvas)] hover:text-[#08246B] dark:hover:text-white"}`,
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThumbsUp, { size: 12 })
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														"aria-label": "Mark answer not helpful",
														onClick: () => {
															triggerHaptic("tap");
															setFeedbackByMsgId((prev) => ({
																...prev,
																[msg.id]: "down"
															}));
														},
														className: `w-7 h-7 rounded-lg flex items-center justify-center transition-colors ${feedback === "down" ? "bg-[#FFF0E6] dark:bg-[#FF6A00]/20 text-[#FF6A00]" : "text-[#8A93A0] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-canvas)] hover:text-[#08246B] dark:hover:text-white"}`,
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThumbsDown, { size: 12 })
													})
												]
											})]
										}),
										msg.followUpIds && msg.followUpIds.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "pt-0.5 flex flex-wrap gap-1.5",
											children: msg.followUpIds.map((fid) => {
												const target = getFaqById(fid);
												if (!target) return null;
												return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => pushFaqReply(target, target.shortLabel),
													className: "min-h-[30px] px-2.5 py-1 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] hover:border-[#FF6A00] text-[11px] font-semibold text-[#08246B] dark:text-white transition-colors",
													children: target.shortLabel
												}, fid);
											})
										})
									]
								})]
							}, msg.id);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "border-t border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] shrink-0",
						children: [liveSuggestions.length > 0 && !showTopicsDrawer && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-3 pt-2 pb-1 flex flex-wrap items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] font-semibold text-[#8A93A0] shrink-0",
								children: "Quick match:"
							}), liveSuggestions.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => pushFaqReply(item, item.shortLabel),
								className: "px-2.5 py-1 rounded-lg bg-[#FFF0E6]/80 dark:bg-[#FF6A00]/15 border border-[#FF6A00]/30 text-[11px] font-semibold text-[#FF6A00] hover:bg-[#FF6A00] hover:text-white transition-colors",
								children: item.shortLabel
							}, item.id))]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: handleBotSubmit,
							className: "px-3 py-2.5 flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: botInput,
								onChange: (e) => setBotInput(e.target.value),
								placeholder: "Ask anything (e.g. biometric, fonts, SIM, sync)...",
								className: "flex-1 min-h-[42px] px-3.5 rounded-xl bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white placeholder:text-[#8A93A0] focus:outline-none focus:border-[#FF6A00]"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "submit",
								disabled: !botInput.trim(),
								"aria-label": "Ask App Helper Bot",
								className: "min-h-[42px] min-w-[42px] px-3 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] disabled:opacity-40 text-white flex items-center justify-center transition-colors shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { size: 15 })
							})]
						})]
					})
				] }),
				tab === "admin" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: !verifiedUid ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex-1 flex flex-col items-center justify-center p-6 text-center space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-12 h-12 rounded-2xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { size: 22 })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1 max-w-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-bold text-[#08246B] dark:text-white",
								children: "Sign in to chat with Admin"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
								children: "Sign in with a verified account so the admin can reply directly to your thread."
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								onClose();
								openAuthPrompt("signin", "Sign in to chat with Admin Support.");
							},
							className: "min-h-[42px] px-4 py-2 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-xs font-semibold text-white inline-flex items-center gap-1.5 transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogIn, { size: 14 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Login / Create Account" })]
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					thread?.status === "resolved" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "px-4 py-2 bg-[#ECFDF5] dark:bg-[#10B981]/10 border-b border-[#10B981]/25 flex items-center gap-2 text-[11px] font-medium text-[#047857] dark:text-[#6EE7B7] shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
							size: 14,
							className: "shrink-0"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Marked resolved by Admin. Send a message anytime to reopen." })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						ref: adminScrollRef,
						className: "flex-1 min-h-0 overflow-y-auto p-4 space-y-3 bg-[#F5F7FA]/60 dark:bg-[var(--dark-canvas)]/50",
						children: chatMessages.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "py-6 text-center space-y-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-11 h-11 mx-auto rounded-2xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { size: 20 })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1 max-w-xs mx-auto",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-bold text-[#08246B] dark:text-white",
										children: "Message the Call Analyzer - ETH Admin"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
										children: "Report an issue, request a feature, or ask for help. Your conversation stays private between you and the admin."
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex flex-wrap justify-center gap-1.5",
									children: ADMIN_STARTER_PROMPTS.map((prompt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: sendingAdmin,
										onClick: () => setAdminInput(prompt),
										className: "min-h-[34px] px-3 py-1.5 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] hover:border-[#FF6A00] text-[11px] font-medium text-[#08246B] dark:text-white transition-colors",
										children: prompt
									}, prompt))
								})
							]
						}) : chatMessages.map((m) => {
							const mine = m.senderRole === "user";
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `flex flex-col ${mine ? "items-end" : "items-start"}`,
								children: [
									!mine && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "mb-1 inline-flex items-center gap-1 text-[10px] font-semibold text-[#FF6A00] px-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { size: 11 }), "Admin Support"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: `max-w-[84%] rounded-2xl px-3.5 py-2 text-xs leading-relaxed whitespace-pre-wrap break-words shadow-xs ${mine ? "rounded-br-sm bg-[#FF6A00] text-white" : "rounded-tl-sm bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#08246B] dark:text-white"}`,
										children: m.text
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "mt-1 px-1 text-[10px] font-mono tabular-nums text-[#8A93A0]",
										children: formatDateTime(m.createdAtMs)
									})
								]
							}, m.id);
						})
					}),
					chatError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "px-4 py-1.5 bg-[#FEF2F2] dark:bg-[#EF4444]/10 text-[11px] font-medium text-[#DC2626] dark:text-[#FCA5A5] shrink-0",
						children: chatError
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: (e) => {
							e.preventDefault();
							handleSendAdminMessage();
						},
						className: "px-3 py-2.5 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] flex items-center gap-2 shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							maxLength: 800,
							value: adminInput,
							onChange: (e) => setAdminInput(e.target.value),
							placeholder: "Write a message to Admin...",
							className: "flex-1 min-h-[42px] px-3.5 rounded-xl bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white placeholder:text-[#8A93A0] focus:outline-none focus:border-[#FF6A00]"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							disabled: sendingAdmin || !adminInput.trim(),
							"aria-label": "Send message to Admin",
							className: "min-h-[42px] min-w-[42px] px-3 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] disabled:opacity-40 text-white flex items-center justify-center transition-colors shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { size: 15 })
						})]
					})
				] }) })
			]
		})
	}, "help-support-modal") });
	if (typeof document === "undefined") return null;
	return (0, import_react_dom.createPortal)(modalContent, document.body);
}
export { HelpSupportModal };
