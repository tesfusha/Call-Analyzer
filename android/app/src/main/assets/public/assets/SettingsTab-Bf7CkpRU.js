const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/AchievementsModal-BGlNZ3OS.js","assets/rolldown-runtime-DQp2zzRu.js","assets/vendor-icons-DkXSjauP.js","assets/vendor-react-DJT9Yrwq.js","assets/vendor-motion-TnwEVXu1.js","assets/use-reduced-motion-CelCPAVA.js","assets/index-6dL4IE0d.js","assets/CallsContext-DgoWYCJ-.js","assets/vendor-firebase-QkE8cfqz.js","assets/backNavigation-CCWT4frs.js","assets/useLockBodyScroll-DsbGnCTG.js","assets/DateTimePicker-D0UZ3GQW.js","assets/schedule-DSIY470d.js","assets/index-Bf9_80zQ.css","assets/milestoneShare-3j2BPIJG.js","assets/esm-DG3vrzQj.js"])))=>i.map(i=>d[i]);
import { a as __toESM, r as __exportAll } from "./rolldown-runtime-DQp2zzRu.js";
import { An as require_react, Cn as Award, Dt as Info, En as ArrowUpDown, F as ShieldCheck, Gt as Download, H as Search, It as Flame, Lt as Fingerprint, P as Signal, Qt as Cloud, R as Share2, S as Trash2, V as Send, Vt as FileDown, W as RefreshCw, Wt as ExternalLink, Xt as Contact, _ as Type, _t as LogOut, ct as Minus, dn as Calendar, en as CircleQuestionMark, g as Upload, gt as Mail, it as Palette, j as Smartphone, n as X, nt as PenLine, on as ChevronDown, p as UserPlus, q as Plus, rn as CircleCheck, t as Zap, tn as CirclePlay, u as Users, v as Trophy, vt as LogIn, yn as Bell, yt as Lock, zt as FileText } from "./vendor-icons-DkXSjauP.js";
import { f as require_jsx_runtime, t as motion } from "./vendor-motion-TnwEVXu1.js";
import { n as AnimatePresence, t as useReducedMotion } from "./use-reduced-motion-CelCPAVA.js";
import { B as PrivacyPolicyModal, O as ImportPreviewModal, R as FlaticonIcon, S as __vitePreload, V as BrandLogo, d as callsToHtmlReport, f as downloadTextFile, k as CustomSelect, l as buildVersionedBackupJson, m as shareContactVcard, u as callsToCsv } from "./index-6dL4IE0d.js";
import { $ as parseVCardContacts, An as playUiSound, D as formatDisplayNameOrPhone, Dn as triggerHaptic, En as setHapticsEnabledStorage, I as POINTS_CONFIG, N as BADGE_DEFINITIONS, Q as parseCsvContacts, St as formatTime, Tn as isHapticsEnabled, Vt as CARRIER_PRESETS, X as loadAllPhoneContacts, Y as isContactPickerSupported, c as parseBackupImport, cn as getNativeHomeWidgetStatus, et as pickPhoneContacts, g as buildHomeWidgetSnapshot, jn as setUiSoundsEnabledStorage, kn as isUiSoundsEnabled, mn as isNativeCapacitor, n as useCalls, s as buildImportPreview, tt as readUploadedTextFile, un as hasNativeCallLogSyncPlugin, wn as syncNativeHomeWidget, xn as requestPinNativeHomeWidget, yt as firstGraphemes, z as canSyncAllPhoneContacts } from "./CallsContext-DgoWYCJ-.js";
import { c as APP_NAME, d as APP_TELEGRAM_HANDLE, f as APP_TELEGRAM_URL, o as APP_CONTACT_EMAIL, p as APP_VERSION, s as APP_FEATURES, u as APP_RELEASE_LABEL } from "./backNavigation-CCWT4frs.js";
import { t as exportCallHistoryPdfReport } from "./pdfExport-BuVY1lja.js";
// src/components/SettingsTab.tsx
var SettingsTab_exports = /* @__PURE__ */ __exportAll({ SettingsTab: () => SettingsTab });
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var AchievementsModal = (0, import_react.lazy)(() => __vitePreload(() => import("./AchievementsModal-BGlNZ3OS.js").then((m) => ({ default: m.AchievementsModal })), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15])));
var CALLBACK_DELAY_OPTIONS = [
	15,
	30,
	60,
	120
];
var MISSED_CALL_REMINDER_DELAYS = [
	5,
	7,
	10
];
var EVENT_LEAD_OPTIONS = [
	0,
	3,
	7,
	14
];
var QUIET_DAYS_OPTIONS = [
	14,
	30,
	45
];
var WEEKLY_GOAL_PRESETS = [
	3,
	5,
	7
];
var HOURS = Array.from({ length: 24 }, (_, h) => h);
var LONG_GAP_DAY_OPTIONS = [
	14,
	30,
	60,
	90
];
var MORNING_SUMMARY_HOUR_OPTIONS = [
	6,
	7,
	8,
	9,
	10
];
var ALERT_TYPE_OPTIONS = [
	{
		key: "missedCalls",
		label: "Missed calls",
		description: "Notify & count unreturned missed calls"
	},
	{
		key: "longGapCalls",
		label: "Calls after 30+ days",
		description: "Alert when someone calls after 30+ days"
	},
	{
		key: "scheduledCalls",
		label: "Scheduled calls",
		description: "Notify & count scheduled callbacks"
	},
	{
		key: "birthdays",
		label: "Birthdays",
		description: "Daily alerts for birthdays & events"
	},
	{
		key: "holidays",
		label: "Holiday wishes",
		description: "Festive pop greetings on Ethiopian holidays"
	},
	{
		key: "morningSummary",
		label: "Morning call summary",
		description: "Daily morning recap of yesterday's call activity"
	},
	{
		key: "quietContacts",
		label: "Quiet contacts",
		description: "Surface quiet contacts to reconnect with"
	}
];
var ACCORDION_SECTIONS = [
	{
		id: "appearance",
		titleKey: "settings.sectionAppearance",
		title: "Appearance, Theme & Font Size",
		icon: Palette,
		keywords: "appearance theme dark bright auto light font size text scale vibration haptics date header banner strip placement quick actions fab bottom sheet morph card top strip speed dial ገጽታ"
	},
	{
		id: "security",
		titleKey: "settings.sectionSecurity",
		title: "App Lock (Fingerprint & PIN)",
		icon: ShieldCheck,
		keywords: "security app lock screen lock fingerprint biometric pin 4-digit passcode unlock auto-lock መቆለፊያ"
	},
	{
		id: "sim_tariffs",
		titleKey: "settings.sectionSimTariffs",
		title: "SIM Labels, Tariffs & Monthly Budget",
		icon: Signal,
		keywords: "sim etc sfc ethio telecom safaricom tariff rate etb billing per-second per-minute budget ታሪፍ በጀት"
	},
	{
		id: "reminders",
		titleKey: "settings.sectionReminders",
		title: "Reminders, Alerts & Reconnect Goal",
		icon: Bell,
		keywords: "reminders alerts notifications missed call delay 5 7 10 saved contacts weekly reconnect goal quiet hours battery permissions test notification bell badge ማስታወሻ"
	},
	{
		id: "calendar",
		titleKey: "settings.sectionCalendar",
		title: "Ethiopian Calendar & Language",
		icon: Calendar,
		keywords: "ethiopian calendar amharic english geez numerals date header ec gc language widget home screen ቋንቋ አማርኛ ዊጀት ቀን መቁጠሪያ"
	},
	{
		id: "backup",
		titleKey: "settings.sectionBackup",
		title: "Contacts & Call History Backup",
		icon: ArrowUpDown,
		keywords: "backup export import csv json pdf html vcf vcard contacts birthdays clear history delete local data private hidden unknown phone sync device total resync cloud web sync call logs ምትኬ"
	},
	{
		id: "about",
		titleKey: "settings.sectionAbout",
		title: "About App, Help Bot & Support",
		icon: Info,
		keywords: "about version build updates whats new guide features privacy contact email telegram channel support chatbot faq bot admin chat help ድጋፍ"
	}
];
function SettingsTab({ onOpenReminders, onOpenGuide, onOpenWhatsNew, onOpenAndroidSetup, onSelectContact, onCheckForUpdates, onOpenHelpSupport, onOpenProfileEdit, onHardRefresh, isHardRefreshing = false }) {
	const { calls, contacts, scheduledCalls, favorites, dismissedMissedIds, mutedAlertKeys, tariffs, setTariffs, simLabels, setSimLabels, calendarPrefs, setCalendarPrefs, reminderPrefs, setReminderPrefs, alertTypePrefs, setAlertTypePrefs, voiceBundles, uiLang, setUiLang, t, theme, themePreference, systemIsDark, setThemeMode, fontSizeScale, setFontSizeScale, fontFamily, setFontFamily, dateHeaderStyle, setDateHeaderStyle, quickActionsStyle, setQuickActionsStyle, savedContactsLayout, setSavedContactsLayout, notificationsEnabled, setNotificationsEnabled, notificationPermission, nativeAlarmReliability, requestAlertPermissions, pinEnabled, autoLockMinutes, setAutoLockMinutes, setAppPin, clearAppPin, lockApp, biometricAvailable, biometricUnlockEnabled, toggleBiometricUnlock, authUser, cachedSession, authLoading, isGuest, authProvider, profileName, userPhotoUrl, userBio, userPhone, openAuthPrompt, exitGuestMode, syncStatus, lastSyncedAt, signOutAccount, deleteAllLocalData, deleteUserAccount, syncNow, callLogSyncEnabled, callLogCloudSyncing, callLogCloudSyncProgress, lastCallLogCloudSyncAt, setCallLogSyncEnabled, clearCloudCallLogs, canSyncPhoneCalls, includeHiddenCallNumbers, setIncludeHiddenCallNumbers, deviceCallLogStats, refreshDeviceCallLogStats, syncPhoneCalls, availableTags, customTags, streaks, effectiveStreaks, badges, pointsHistory, score, topContactStatuses, contactMilestones, wishTemplates, sentWishes, snoozedQuietUntil, reconnectProgress, expandedSettingsSections, setExpandedSettingsSections, rebuildScore, importBackupPackage, importContactProfiles, clearCalls, showNotice } = useCalls();
	const prefersReducedMotion = useReducedMotion();
	const [sim1Label, setSim1Label] = (0, import_react.useState)(simLabels.sim1Label);
	const [sim2Label, setSim2Label] = (0, import_react.useState)(simLabels.sim2Label);
	const [sim1Rate, setSim1Rate] = (0, import_react.useState)(String(tariffs.sim1RatePerMin));
	const [sim2Rate, setSim2Rate] = (0, import_react.useState)(String(tariffs.sim2RatePerMin));
	const [budgetEtb, setBudgetEtb] = (0, import_react.useState)(String(tariffs.monthlyBudgetEtb));
	const [billingMode, setBillingMode] = (0, import_react.useState)(tariffs.billingMode);
	const [settingsQuery, setSettingsQuery] = (0, import_react.useState)("");
	const [newPin, setNewPin] = (0, import_react.useState)("");
	const [confirmPin, setConfirmPin] = (0, import_react.useState)("");
	const [confirmClear, setConfirmClear] = (0, import_react.useState)(false);
	const [confirmDeleteAll, setConfirmDeleteAll] = (0, import_react.useState)(false);
	const [checkingUpdate, setCheckingUpdate] = (0, import_react.useState)(false);
	const [exportingPdf, setExportingPdf] = (0, import_react.useState)(false);
	const [achievementsOpen, setAchievementsOpen] = (0, import_react.useState)(false);
	const [achievementsTab, setAchievementsTab] = (0, import_react.useState)("general");
	const [pendingImport, setPendingImport] = (0, import_react.useState)(null);
	const [hapticsEnabled, setHapticsEnabled] = (0, import_react.useState)(() => isHapticsEnabled());
	const [uiSoundsEnabled, setUiSoundsEnabled] = (0, import_react.useState)(() => isUiSoundsEnabled());
	const [biometricBusy, setBiometricBusy] = (0, import_react.useState)(false);
	const [syncingPhoneHistory, setSyncingPhoneHistory] = (0, import_react.useState)(false);
	const [refreshingCallStats, setRefreshingCallStats] = (0, import_react.useState)(false);
	const fileInputRef = (0, import_react.useRef)(null);
	const contactsFileInputRef = (0, import_react.useRef)(null);
	const [privacyPolicyOpen, setPrivacyPolicyOpen] = (0, import_react.useState)(false);
	const [widgetCardOpen, setWidgetCardOpen] = (0, import_react.useState)(false);
	const [widgetStatus, setWidgetStatus] = (0, import_react.useState)({
		supported: false,
		canPinWidget: false,
		widgetCount: 0
	});
	const [pinningWidget, setPinningWidget] = (0, import_react.useState)(false);
	const [confirmDeleteAccount, setConfirmDeleteAccount] = (0, import_react.useState)(false);
	const [deleteAccountPassword, setDeleteAccountPassword] = (0, import_react.useState)("");
	const [deleteAccountBusy, setDeleteAccountBusy] = (0, import_react.useState)(false);
	const [deleteAccountError, setDeleteAccountError] = (0, import_react.useState)("");
	const [pinEditorOpen, setPinEditorOpen] = (0, import_react.useState)(false);
	const [biometricDrawerOpen, setBiometricDrawerOpen] = (0, import_react.useState)(false);
	const [simPresetsOpen, setSimPresetsOpen] = (0, import_react.useState)(false);
	const [alertTypesOpen, setAlertTypesOpen] = (0, import_react.useState)(false);
	const [quietHoursOpen, setQuietHoursOpen] = (0, import_react.useState)(false);
	const [backupDangerOpen, setBackupDangerOpen] = (0, import_react.useState)(false);
	const [aboutFeaturesOpen, setAboutFeaturesOpen] = (0, import_react.useState)(false);
	const [aboutPrivacyOpen, setAboutPrivacyOpen] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setSim1Label(simLabels.sim1Label);
		setSim2Label(simLabels.sim2Label);
	}, [simLabels]);
	(0, import_react.useEffect)(() => {
		setSim1Rate(String(tariffs.sim1RatePerMin));
		setSim2Rate(String(tariffs.sim2RatePerMin));
		setBudgetEtb(String(tariffs.monthlyBudgetEtb));
		setBillingMode(tariffs.billingMode);
	}, [tariffs]);
	const handleImport = async (e) => {
		const file = e.target.files?.[0];
		e.target.value = "";
		if (!file) return;
		try {
			const text = await readUploadedTextFile(file);
			const pkg = parseBackupImport(text, file.name);
			const preview = buildImportPreview(file.name, pkg, {
				calls,
				contacts,
				availableTags,
				scheduledCalls
			});
			if (preview.totalRowsEvaluated === 0 && !preview.isBackup && preview.problems.length > 0) {
				showNotice(preview.problems[0]);
				return;
			}
			setPendingImport({
				pkg,
				preview
			});
		} catch {
			showNotice("Could not read the selected file.");
		}
	};
	const handleConfirmImport = () => {
		if (!pendingImport) return;
		const counts = importBackupPackage(pendingImport.pkg);
		setPendingImport(null);
		const parts = [];
		if (counts.callsAdded > 0) parts.push(`Imported ${counts.callsAdded} call${counts.callsAdded === 1 ? "" : "s"}`);
		else if (counts.callsMerged > 0) parts.push(`Merged notes/tags on ${counts.callsMerged} existing call${counts.callsMerged === 1 ? "" : "s"}`);
		else if (counts.restoredSections.length > 0) parts.push(`Restored ${counts.restoredSections.join(", ")}`);
		else parts.push("No new calls added");
		if (counts.callsDuplicates > 0) parts.push(`${counts.callsDuplicates} duplicate${counts.callsDuplicates === 1 ? "" : "s"} skipped`);
		showNotice(parts.join(" · "), counts.callsAdded > 0 || counts.restoredSections.length > 0 ? "success" : "tap");
	};
	const handleContactsFileImport = async (e) => {
		const file = e.target.files?.[0];
		e.target.value = "";
		if (!file) return;
		try {
			const text = await readUploadedTextFile(file);
			const parsed = file.name.toLowerCase().endsWith(".vcf") || text.includes("BEGIN:VCARD") ? parseVCardContacts(text) : parseCsvContacts(text);
			if (parsed.length === 0) {
				showNotice("No contacts with phone numbers found in that file.");
				return;
			}
			const counts = importContactProfiles(parsed);
			showNotice(`Synced ${counts.added + counts.updated} contacts (${counts.added} new, ${counts.updated} updated).`);
		} catch {
			showNotice("Could not read the contacts file.");
		}
	};
	const activeAccount = authUser ?? (cachedSession?.emailVerified ? cachedSession : null);
	const triggerCallImport = () => {
		if (isGuest || !activeAccount) {
			openAuthPrompt("signin", "Login or create an account to import your call history.");
			return;
		}
		fileInputRef.current?.click();
	};
	const triggerContactsFileImport = () => {
		if (isGuest || !activeAccount) {
			openAuthPrompt("signin", "Login or create an account to import phone contacts.");
			return;
		}
		contactsFileInputRef.current?.click();
	};
	const [syncingPhoneContacts, setSyncingPhoneContacts] = (0, import_react.useState)(false);
	const handleLoadAllPhoneContacts = async () => {
		if (isGuest || !activeAccount) {
			openAuthPrompt("signin", "Login or create an account to load phone contacts.");
			return;
		}
		setSyncingPhoneContacts(true);
		try {
			const res = await loadAllPhoneContacts();
			if (!res.supported || !res.granted) {
				showNotice(res.error ?? "Could not load phone contacts.");
				return;
			}
			if (res.contacts.length === 0) {
				showNotice("No saved phone contacts with numbers found on this device.");
				return;
			}
			const counts = importContactProfiles(res.contacts);
			showNotice(`Loaded ${res.contacts.length} phone contact${res.contacts.length === 1 ? "" : "s"} (${counts.added} added, ${counts.updated} updated).`, "success");
		} finally {
			setSyncingPhoneContacts(false);
		}
	};
	const handlePhoneContactsPick = async () => {
		if (isGuest || !activeAccount) {
			openAuthPrompt("signin", "Login or create an account to import phone contacts.");
			return;
		}
		const res = await pickPhoneContacts();
		if (!res.supported || res.error) {
			showNotice(res.error ?? "Phone contact picker unavailable here.");
			return;
		}
		if (res.contacts.length === 0) {
			showNotice("No contacts selected.");
			return;
		}
		const counts = importContactProfiles(res.contacts);
		showNotice(`Imported ${counts.added + counts.updated} phone contact${counts.added + counts.updated === 1 ? "" : "s"}.`);
	};
	const handleAllowAlerts = async () => {
		if (notificationPermission === "granted") {
			setNotificationsEnabled(true);
			return;
		}
		if (await requestAlertPermissions() === "granted") setNotificationsEnabled(true);
	};
	const handleSavePin = async () => {
		if (!/^\d{4}$/.test(newPin)) {
			showNotice("Enter a 4-digit numeric PIN.");
			return;
		}
		if (newPin !== confirmPin) {
			showNotice("PIN confirmation does not match.");
			return;
		}
		await setAppPin(newPin);
		setNewPin("");
		setConfirmPin("");
	};
	const contactCount = Object.keys(contacts).length;
	const birthdayCount = Object.values(contacts).filter((c) => c.birthday !== null).length;
	const isDark = theme === "dark-gray";
	const effectivePhotoUrl = userPhotoUrl ?? activeAccount?.photoURL ?? null;
	const effectiveDisplayName = profileName || activeAccount?.displayName || activeAccount?.email?.split("@")[0] || "Signed-in Account";
	const weeklyGoal = Math.min(14, Math.max(1, Math.round(reminderPrefs.weeklyReconnectGoal ?? 3)));
	const handleShareMyContact = async () => {
		if (!activeAccount) return;
		try {
			const delivery = await shareContactVcard({
				name: effectiveDisplayName,
				number: userPhone || "",
				email: activeAccount.email || null
			});
			if (delivery === "native") showNotice("Contact card (.vcf) saved to Downloads & ready to share.");
			else if (delivery === "shared") showNotice("Contact card ready to share.");
			else showNotice("Contact details copied to clipboard.");
		} catch {
			showNotice("Could not share your contact card.");
		}
	};
	const sectionSummaries = (0, import_react.useMemo)(() => ({
		score_badges: `${score} pts · ${effectiveStreaks.currentStreak}d streak · ${badges.length}/${BADGE_DEFINITIONS.length} badges`,
		appearance: `${themePreference === "system" ? "Auto" : isDark ? "Dark" : "Bright"} · ${fontFamily === "outfit" ? "Outfit" : fontFamily === "manrope" ? "Manrope" : fontFamily === "space" ? "Space Grotesk" : fontFamily === "dm" ? "DM Sans" : "Plus Jakarta"} · ${fontSizeScale === "default" ? "Standard" : fontSizeScale === "large" ? "Larger" : "Biggest"} text`,
		security: pinEnabled && biometricUnlockEnabled ? `Fingerprint + PIN · ${autoLockMinutes === 0 ? "Instant" : `${autoLockMinutes}m`}` : biometricUnlockEnabled ? `Fingerprint lock active · ${autoLockMinutes === 0 ? "Instant" : `${autoLockMinutes}m`}` : pinEnabled ? `4-digit PIN active · ${autoLockMinutes === 0 ? "Instant" : `${autoLockMinutes}m`}` : "No app lock set",
		sim_tariffs: `${simLabels.sim1Label} / ${simLabels.sim2Label} · ${tariffs.billingMode}`,
		reminders: `${notificationsEnabled ? "Alerts on" : "Alerts off"} · ${reminderPrefs.missedCallReminderDelayMinutes}m delay · Goal ${weeklyGoal}/wk`,
		calendar: `${calendarPrefs.defaultLang === "amharic" ? "አማርኛ" : "English"} · ${calendarPrefs.dateDisplay === "both" ? "EC + GC" : "EC only"}`,
		backup: `${calls.length} call${calls.length === 1 ? "" : "s"} · ${contactCount} saved contact${contactCount === 1 ? "" : "s"}`,
		about: `v${APP_VERSION} · build 22`
	}), [
		score,
		effectiveStreaks.currentStreak,
		badges.length,
		themePreference,
		isDark,
		fontFamily,
		fontSizeScale,
		dateHeaderStyle,
		pinEnabled,
		biometricUnlockEnabled,
		autoLockMinutes,
		simLabels.sim1Label,
		simLabels.sim2Label,
		tariffs.billingMode,
		notificationsEnabled,
		reminderPrefs.missedCallReminderDelayMinutes,
		weeklyGoal,
		calendarPrefs.defaultLang,
		calendarPrefs.dateDisplay,
		calls.length,
		contactCount
	]);
	const normalizedQuery = settingsQuery.trim().toLowerCase();
	const isSearching = normalizedQuery.length > 0;
	const visibleSections = (0, import_react.useMemo)(() => {
		if (!isSearching) return ACCORDION_SECTIONS;
		return ACCORDION_SECTIONS.filter((sec) => sec.title.toLowerCase().includes(normalizedQuery) || t(sec.titleKey).toLowerCase().includes(normalizedQuery) || sec.keywords.includes(normalizedQuery) || sectionSummaries[sec.id].toLowerCase().includes(normalizedQuery));
	}, [
		isSearching,
		normalizedQuery,
		sectionSummaries,
		t
	]);
	const widgetSnapshot = (0, import_react.useMemo)(() => buildHomeWidgetSnapshot({
		calls,
		dismissedMissedIds,
		favorites,
		voiceBundles,
		billingMode: tariffs.billingMode,
		uiLang,
		isDark
	}), [
		calls,
		dismissedMissedIds,
		favorites,
		voiceBundles,
		tariffs.billingMode,
		uiLang,
		isDark
	]);
	(0, import_react.useEffect)(() => {
		if (!widgetCardOpen || !isNativeCapacitor()) return;
		getNativeHomeWidgetStatus().then((status) => {
			setWidgetStatus(status);
		});
	}, [widgetCardOpen]);
	const handlePinHomeWidget = async () => {
		if (pinningWidget) return;
		setPinningWidget(true);
		triggerHaptic("tap");
		try {
			await syncNativeHomeWidget(widgetSnapshot);
			if (await requestPinNativeHomeWidget()) showNotice(uiLang === "am" ? "የመነሻ ገጽ ዊጀት መጨመሪያ ተከፍቷል።" : "Android home-screen widget prompt opened.", "success");
			else showNotice(t("widget.androidHint"));
			const nextStatus = await getNativeHomeWidgetStatus();
			setWidgetStatus(nextStatus);
		} finally {
			setPinningWidget(false);
		}
	};
	const backupSectionOpen = isSearching ? visibleSections.some((sec) => sec.id === "backup") : expandedSettingsSections.includes("backup");
	(0, import_react.useEffect)(() => {
		if (!backupSectionOpen || !canSyncPhoneCalls || deviceCallLogStats) return;
		refreshDeviceCallLogStats();
	}, [
		backupSectionOpen,
		canSyncPhoneCalls,
		deviceCallLogStats,
		refreshDeviceCallLogStats
	]);
	const handleFullPhoneCallSync = async () => {
		if (syncingPhoneHistory) return;
		setSyncingPhoneHistory(true);
		triggerHaptic("tap");
		try {
			await syncPhoneCalls({ fullResync: true });
			await refreshDeviceCallLogStats();
		} finally {
			setSyncingPhoneHistory(false);
		}
	};
	const toggleSection = (id) => {
		triggerHaptic("tap");
		if (expandedSettingsSections.includes(id)) setExpandedSettingsSections(expandedSettingsSections.filter((item) => item !== id));
		else setExpandedSettingsSections([...expandedSettingsSections, id]);
	};
	const renderSectionBody = (id) => {
		switch (id) {
			case "appearance": {
				const fontStyleOptions = [
					{
						key: "jakarta",
						shortLabel: "Jakarta",
						fullLabel: "Plus Jakarta",
						familyCss: "'Plus Jakarta Sans', 'Noto Sans Ethiopic', sans-serif"
					},
					{
						key: "outfit",
						shortLabel: "Outfit",
						fullLabel: "Outfit",
						familyCss: "'Outfit', 'Noto Sans Ethiopic', sans-serif"
					},
					{
						key: "manrope",
						shortLabel: "Manrope",
						fullLabel: "Manrope",
						familyCss: "'Manrope', 'Noto Sans Ethiopic', sans-serif"
					},
					{
						key: "space",
						shortLabel: "Space",
						fullLabel: "Space Grotesk",
						familyCss: "'Space Grotesk', 'Noto Sans Ethiopic', sans-serif"
					},
					{
						key: "dm",
						shortLabel: "DM Sans",
						fullLabel: "DM Sans",
						familyCss: "'DM Sans', 'Noto Sans Ethiopic', sans-serif"
					}
				];
				const dateHeaderOptions = [
					{
						key: "calls-strip",
						label: "Calls",
						desc: "Tappable Ethiopian date strip at the top of Calls."
					},
					{
						key: "sub-bar",
						label: "Sub-Bar",
						desc: "Slim date bar tucked right below the top bar."
					},
					{
						key: "header",
						label: "Header",
						desc: "Stack Ethiopian & Gregorian dates under the app name."
					},
					{
						key: "hidden",
						label: "Hidden",
						desc: "Clean top bar only; view dates inside Calendar."
					}
				];
				const quickActionOptions = [
					{
						key: "sheet",
						label: "Sheet",
						desc: "Swipe-to-dismiss bottom sheet with 2×2 tiles & 991 bar."
					},
					{
						key: "morph",
						label: "Card",
						desc: "Floating button expands into a compact 2-column card."
					},
					{
						key: "top-strip",
						label: "Top Bar",
						desc: "No floating button; 1-tap shortcut bar above Calls."
					},
					{
						key: "speed-dial",
						label: "Dial",
						desc: "Fans out labeled floating shortcuts upward from FAB."
					}
				];
				const savedContactsLayoutOptions = [{
					key: "compact",
					label: "Compact",
					desc: "Front icon buttons (Wish, Schedule, Details) on one row."
				}, {
					key: "labeled",
					label: "Labeled",
					desc: "Text buttons (Wish, Schedule, Details) below each contact."
				}];
				const activeDateHint = dateHeaderOptions.find((o) => o.key === dateHeaderStyle)?.desc ?? "";
				const activeQuickHint = quickActionOptions.find((o) => o.key === quickActionsStyle)?.desc ?? "";
				const activeSavedContactsHint = savedContactsLayoutOptions.find((o) => o.key === savedContactsLayout)?.desc ?? "";
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3.5 sm:p-4 divide-y divide-[#DDE4EA] dark:divide-[var(--dark-border)]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pb-3 space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs font-semibold text-[#08246B] dark:text-white inline-flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Palette, {
										size: 13,
										className: "text-[#FF6A00]"
									}), "Theme"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
									children: themePreference === "system" ? `Auto (${systemIsDark ? "Dark" : "Bright"})` : isDark ? "Dark" : "Bright"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-3 gap-1 p-1 rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)]",
								children: [
									{
										key: "system",
										label: "Auto"
									},
									{
										key: "light",
										label: "Bright"
									},
									{
										key: "dark-gray",
										label: "Dark"
									}
								].map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-pressed": themePreference === opt.key,
									onClick: () => setThemeMode(opt.key),
									className: `min-h-[34px] px-1 py-1 rounded-lg text-[10.5px] sm:text-[11px] font-semibold whitespace-nowrap transition-colors ${themePreference === opt.key ? "bg-[#FF6A00] text-white" : "text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white"}`,
									children: opt.label
								}, opt.key))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "py-3 space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs font-semibold text-[#08246B] dark:text-white inline-flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Type, {
										size: 13,
										className: "text-[#FF6A00]"
									}), "Font Size"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
									children: ["Abebe · አበበ ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono tabular-nums text-[#FF6A00]",
										children: "12m"
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-3 gap-1 p-1 rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)]",
								children: [
									{
										key: "default",
										label: "Default"
									},
									{
										key: "large",
										label: "Larger"
									},
									{
										key: "xlarge",
										label: "Biggest"
									}
								].map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-pressed": fontSizeScale === opt.key,
									onClick: () => {
										triggerHaptic("tap");
										setFontSizeScale(opt.key);
									},
									className: `min-h-[34px] px-1 py-1 rounded-lg text-[10.5px] sm:text-[11px] font-semibold whitespace-nowrap transition-colors ${fontSizeScale === opt.key ? "bg-[#FF6A00] text-white" : "text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white"}`,
									children: opt.label
								}, opt.key))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "py-3 space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs font-semibold text-[#08246B] dark:text-white inline-flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Type, {
										size: 13,
										className: "text-[#FF6A00]"
									}), "Font Style"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
									children: fontStyleOptions.find((f) => f.key === fontFamily)?.fullLabel ?? "Plus Jakarta"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-5 gap-1 p-1 rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)]",
								children: fontStyleOptions.map((opt) => {
									const active = fontFamily === opt.key;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										"aria-pressed": active,
										onClick: () => {
											setFontFamily(opt.key);
											showNotice(`Font switched to ${opt.fullLabel}.`, false);
										},
										style: { fontFamily: opt.familyCss },
										className: `min-h-[36px] px-1 py-1 rounded-lg text-center transition-colors flex flex-col items-center justify-center leading-tight ${active ? "bg-[#FF6A00] text-white" : "text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] font-bold leading-none",
											children: "Aa"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "mt-0.5 text-[9px] sm:text-[9.5px] font-semibold leading-tight max-w-full",
											children: opt.shortLabel
										})]
									}, opt.key);
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "py-3 space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs font-semibold text-[#08246B] dark:text-white inline-flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, {
										size: 13,
										className: "text-[#FF6A00]"
									}), "Header Date"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10.5px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug",
									children: activeDateHint
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-4 gap-1 p-1 rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)]",
								children: dateHeaderOptions.map((opt) => {
									const selected = dateHeaderStyle === opt.key;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										"aria-pressed": selected,
										onClick: () => setDateHeaderStyle(opt.key),
										className: `min-h-[34px] px-0.5 py-1 rounded-lg text-[10.5px] sm:text-[11px] font-semibold whitespace-nowrap transition-colors ${selected ? "bg-[#FF6A00] text-white" : "text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white"}`,
										children: opt.label
									}, opt.key);
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "py-3 space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs font-semibold text-[#08246B] dark:text-white inline-flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, {
										size: 13,
										className: "text-[#FF6A00]"
									}), "Quick Actions"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10.5px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug",
									children: activeQuickHint
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-4 gap-1 p-1 rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)]",
								children: quickActionOptions.map((opt) => {
									const selected = quickActionsStyle === opt.key;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										"aria-pressed": selected,
										onClick: () => setQuickActionsStyle(opt.key),
										className: `min-h-[34px] px-0.5 py-1 rounded-lg text-[10.5px] sm:text-[11px] font-semibold whitespace-nowrap transition-colors ${selected ? "bg-[#FF6A00] text-white" : "text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white"}`,
										children: opt.label
									}, opt.key);
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "py-3 space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs font-semibold text-[#08246B] dark:text-white inline-flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, {
										size: 13,
										className: "text-[#FF6A00]"
									}), "Saved Contacts"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10.5px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug",
									children: activeSavedContactsHint
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-2 gap-1 p-1 rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)]",
								children: savedContactsLayoutOptions.map((opt) => {
									const selected = savedContactsLayout === opt.key;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										"aria-pressed": selected,
										onClick: () => setSavedContactsLayout(opt.key),
										className: `min-h-[34px] px-2 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap transition-colors ${selected ? "bg-[#FF6A00] text-white" : "text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white"}`,
										children: opt.label
									}, opt.key);
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pt-3 flex items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-xs font-semibold text-[#08246B] dark:text-white",
									children: "Vibration Feedback"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug",
									children: "Subtle haptic pulse on taps and saves"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								role: "switch",
								"aria-checked": hapticsEnabled,
								onClick: () => {
									const next = !hapticsEnabled;
									setHapticsEnabled(next);
									setHapticsEnabledStorage(next);
									if (next) {
										triggerHaptic("success");
										showNotice("Vibration feedback enabled.", false);
									} else showNotice("Vibration feedback muted.", false);
								},
								className: `relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${hapticsEnabled ? "bg-[#FF6A00]" : "bg-[#CBD5E1] dark:bg-[var(--dark-border)]"}`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${hapticsEnabled ? "translate-x-6" : "translate-x-1"}` })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pt-3 flex items-center justify-between gap-3 border-t border-[#DDE4EA] dark:border-[var(--dark-border)]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-xs font-semibold text-[#08246B] dark:text-white",
									children: "UI Sound Effects"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug",
									children: "Crisp tactile clicks, notifications, and chimes"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								role: "switch",
								"aria-checked": uiSoundsEnabled,
								onClick: () => {
									const next = !uiSoundsEnabled;
									setUiSoundsEnabled(next);
									setUiSoundsEnabledStorage(next);
									if (next) {
										playUiSound("switchOn");
										showNotice("UI sound effects enabled.", false);
									} else showNotice("UI sound effects muted.", false);
								},
								className: `relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${uiSoundsEnabled ? "bg-[#FF6A00]" : "bg-[#CBD5E1] dark:bg-[var(--dark-border)]"}`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${uiSoundsEnabled ? "translate-x-6" : "translate-x-1"}` })
							})]
						})
					]
				});
			}
			case "security": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3.5 sm:p-4 divide-y divide-[#DDE4EA] dark:divide-[var(--dark-border)]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "pb-3 space-y-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"aria-expanded": pinEditorOpen,
								onClick: () => {
									triggerHaptic("tap");
									setPinEditorOpen((v) => !v);
								},
								className: "flex-1 min-w-0 flex items-center justify-between gap-2 text-left",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-xs font-semibold text-[#08246B] dark:text-white",
										children: "4-Digit App Lock PIN"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug",
										children: pinEnabled ? "Active on this device" : biometricAvailable ? "Not set · optional fallback for fingerprint" : "Use 4-digit PIN to lock this device"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
									size: 15,
									className: `shrink-0 text-[#4B5563] dark:text-[var(--dark-text-secondary)] transition-transform ${pinEditorOpen ? "rotate-180 text-[#FF6A00]" : ""}`
								})]
							}), (pinEnabled || biometricUnlockEnabled) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: lockApp,
								className: "min-h-[34px] px-2.5 py-1 rounded-lg bg-[#FF6A00] hover:bg-[#E65F00] text-[11px] font-semibold text-white flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { size: 12 }), "Lock"]
							})]
						}), pinEditorOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pt-1 space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "password",
									inputMode: "numeric",
									maxLength: 4,
									value: newPin,
									onChange: (e) => setNewPin(e.target.value.replace(/\D/g, "").slice(0, 4)),
									placeholder: pinEnabled ? "New PIN" : "4-digit PIN",
									"aria-label": "New 4-digit screen lock PIN",
									className: "rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-2 text-xs font-mono tracking-widest text-[#08246B] dark:text-white placeholder:text-[#8A93A0] placeholder:tracking-normal focus:outline-none focus:border-[#FF6A00]"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "password",
									inputMode: "numeric",
									maxLength: 4,
									value: confirmPin,
									onChange: (e) => setConfirmPin(e.target.value.replace(/\D/g, "").slice(0, 4)),
									placeholder: "Confirm PIN",
									"aria-label": "Confirm 4-digit screen lock PIN",
									className: "rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-2 text-xs font-mono tracking-widest text-[#08246B] dark:text-white placeholder:text-[#8A93A0] placeholder:tracking-normal focus:outline-none focus:border-[#FF6A00]"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => void handleSavePin(),
									className: "flex-1 min-h-[38px] px-3 py-1.5 rounded-xl bg-[#08246B] hover:bg-[#0B308E] text-xs font-semibold text-white whitespace-nowrap transition-colors",
									children: pinEnabled ? "Update PIN" : "Enable PIN"
								}), pinEnabled && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: clearAppPin,
									className: "min-h-[38px] px-3 py-1.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#DC2626] dark:text-[#F28B82] hover:bg-[#DC2626]/10 whitespace-nowrap transition-colors",
									children: "Remove"
								})]
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "py-3 space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-semibold text-[#08246B] dark:text-white",
								children: "Auto-Lock"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
								children: "Default: 5 min idle"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-4 gap-1 p-1 rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)]",
							children: [
								{
									value: 0,
									label: "Now"
								},
								{
									value: 1,
									label: "1m"
								},
								{
									value: 5,
									label: "5m"
								},
								{
									value: 15,
									label: "15m"
								}
							].map((opt) => {
								const active = autoLockMinutes === opt.value;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setAutoLockMinutes(opt.value),
									"aria-pressed": active,
									className: `min-h-[34px] px-1 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap transition-colors ${active ? "bg-[#FF6A00] text-white" : "text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white"}`,
									children: opt.label
								}, opt.value);
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "pt-3 space-y-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							"aria-expanded": biometricDrawerOpen,
							onClick: () => {
								triggerHaptic("tap");
								setBiometricDrawerOpen((v) => !v);
							},
							className: "w-full flex items-center justify-between gap-2.5 text-left",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2.5 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-8 h-8 rounded-lg bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fingerprint, { size: 16 })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-semibold text-[#08246B] dark:text-white",
										children: "Fingerprint App Lock"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug",
										children: !isNativeCapacitor() ? "Available on Android · use 4-digit PIN here" : !biometricAvailable ? "No fingerprint sensor · use 4-digit PIN above" : biometricUnlockEnabled ? "Active · auto-locks after idle time" : "Off · tap to enable"
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
								size: 15,
								className: `shrink-0 text-[#4B5563] dark:text-[var(--dark-text-secondary)] transition-transform ${biometricDrawerOpen ? "rotate-180 text-[#FF6A00]" : ""}`
							})]
						}), biometricDrawerOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "pt-2 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] space-y-2.5",
							children: !isNativeCapacitor() ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
								children: "Fingerprint App Lock runs automatically on Android phones with a fingerprint sensor. Set a 4-digit PIN above to lock on web."
							}) : !biometricAvailable ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
								children: "No fingerprint is enrolled on this phone. Use the 4-Digit App Lock PIN above instead, or add a fingerprint in Android Settings → Security."
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-semibold text-[#08246B] dark:text-white",
										children: "Lock app with Fingerprint"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
										children: "Automatically enabled · unlocks with your phone fingerprint"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									role: "switch",
									"aria-checked": biometricUnlockEnabled,
									disabled: biometricBusy,
									onClick: async () => {
										setBiometricBusy(true);
										try {
											await toggleBiometricUnlock(!biometricUnlockEnabled);
										} finally {
											setBiometricBusy(false);
										}
									},
									className: `min-h-[34px] px-3 py-1 rounded-lg border text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${biometricUnlockEnabled ? "bg-[#FF6A00] border-[#FF6A00] text-white" : "border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#08246B] dark:text-white bg-white dark:bg-[var(--dark-surface)]"}`,
									children: biometricUnlockEnabled ? "On" : "Off"
								})]
							})
						})]
					})
				]
			});
			case "sim_tariffs": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3.5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug",
							children: "SIM labels, rates & 30-day budget"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-2 gap-1 p-1 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)]",
							children: ["per-second", "per-minute"].map((mode) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									triggerHaptic("tap");
									setBillingMode(mode);
								},
								className: `min-h-[32px] px-2.5 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap transition-colors ${billingMode === mode ? "bg-[#FF6A00] text-white" : "text-[#4B5563] dark:text-[var(--dark-text-secondary)]"}`,
								children: mode === "per-second" ? "Per sec" : "Per min"
							}, mode))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] overflow-hidden",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							"aria-expanded": simPresetsOpen,
							onClick: () => {
								triggerHaptic("tap");
								setSimPresetsOpen((v) => !v);
							},
							className: "w-full min-h-[40px] px-3 py-2 flex items-center justify-between gap-2 text-left hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-xs font-semibold text-[#08246B] dark:text-white",
									children: "Carrier Presets"
								}), !simPresetsOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug",
									children: "Ethio Telecom & Safaricom quick setup"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-1.5 shrink-0 text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: simPresetsOpen ? "Hide" : "Pick" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
									size: 14,
									className: `transition-transform ${simPresetsOpen ? "rotate-180" : ""}`
								})]
							})]
						}), simPresetsOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "p-2.5 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] grid grid-cols-1 sm:grid-cols-2 gap-2",
							children: CARRIER_PRESETS.map((preset) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									setSim1Label(preset.simLabels.sim1Label);
									setSim2Label(preset.simLabels.sim2Label);
									setSim1Rate(String(preset.tariffs.sim1RatePerMin));
									setSim2Rate(String(preset.tariffs.sim2RatePerMin));
									setBillingMode(preset.tariffs.billingMode);
									setBudgetEtb(String(preset.tariffs.monthlyBudgetEtb));
									setSimLabels(preset.simLabels);
									setTariffs(preset.tariffs);
									setSimPresetsOpen(false);
									showNotice(`Applied ${preset.name} preset.`);
								},
								className: "min-h-[44px] px-3 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#FF6A00] bg-[#EEF2F6]/60 dark:bg-[var(--dark-canvas)] text-left transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-semibold text-[#08246B] dark:text-white",
									children: preset.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums leading-snug",
									children: preset.description
								})]
							}, preset.id))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
								children: "SIM 1 Name"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								maxLength: 40,
								value: sim1Label,
								onChange: (e) => setSim1Label(e.target.value),
								placeholder: "ETC",
								className: "w-full rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-2 text-xs text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
								children: "SIM 2 Name"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								maxLength: 40,
								value: sim2Label,
								onChange: (e) => setSim2Label(e.target.value),
								placeholder: "SFC",
								className: "w-full rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-2 text-xs text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-3 gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10.5px] sm:text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] block leading-snug",
									children: "SIM 1 ETB/m"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "number",
									min: 0,
									step: "0.05",
									value: sim1Rate,
									onChange: (e) => setSim1Rate(e.target.value),
									className: "w-full rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-2.5 py-2 text-xs font-mono tabular-nums text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10.5px] sm:text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] block leading-snug",
									children: "SIM 2 ETB/m"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "number",
									min: 0,
									step: "0.05",
									value: sim2Rate,
									onChange: (e) => setSim2Rate(e.target.value),
									className: "w-full rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-2.5 py-2 text-xs font-mono tabular-nums text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10.5px] sm:text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] block leading-snug",
									children: "30d Budget"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "number",
									min: 0,
									step: "10",
									value: budgetEtb,
									onChange: (e) => setBudgetEtb(e.target.value),
									className: "w-full rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-2.5 py-2 text-xs font-mono tabular-nums text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex justify-end",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								setSimLabels({
									sim1Label,
									sim2Label
								});
								setTariffs({
									sim1RatePerMin: Math.max(0, Number(sim1Rate) || 0),
									sim2RatePerMin: Math.max(0, Number(sim2Rate) || 0),
									billingMode,
									monthlyBudgetEtb: Math.max(0, Number(budgetEtb) || 0)
								});
							},
							className: "min-h-[40px] px-4 py-2 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors",
							children: "Save SIM & tariffs"
						})
					})
				]
			});
			case "reminders": {
				const activeAlertTypesCount = ALERT_TYPE_OPTIONS.filter((item) => item.key === "longGapCalls" ? alertTypePrefs.longGapCalls !== false : item.key === "morningSummary" ? alertTypePrefs.morningSummary !== false : Boolean(alertTypePrefs[item.key])).length;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3.5 sm:p-4 divide-y divide-[#DDE4EA] dark:divide-[var(--dark-border)]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "pb-3 space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-semibold text-[#08246B] dark:text-white",
											children: "Notifications"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
											children: notificationPermission === "granted" ? "Allowed" : notificationPermission === "denied" ? "Blocked in phone settings" : notificationPermission === "unsupported" ? "Unavailable here" : "Not requested"
										})]
									}), notificationPermission === "granted" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-2 gap-1 p-1 rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setNotificationsEnabled(true),
											className: `min-h-[34px] px-2 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap transition-colors ${notificationsEnabled ? "bg-[#FF6A00] text-white" : "text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white"}`,
											children: "Alerts: On"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setNotificationsEnabled(false),
											className: `min-h-[34px] px-2 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap transition-colors ${!notificationsEnabled ? "bg-[#08246B] dark:bg-white/15 text-white" : "text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white"}`,
											children: "Alerts: Off"
										})]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-2 gap-1 p-1 rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => void handleAllowAlerts(),
											className: "min-h-[34px] px-2 py-1 rounded-lg text-[11px] font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] whitespace-nowrap transition-colors",
											children: "Allow alerts"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setNotificationsEnabled(!notificationsEnabled),
											className: `min-h-[34px] px-2 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap transition-colors ${notificationsEnabled ? "bg-[#FF6A00] text-white" : "text-[#4B5563] dark:text-[var(--dark-text-secondary)]"}`,
											children: notificationsEnabled ? "Alerts: On" : "Alerts: Off"
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "py-3 space-y-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-semibold text-[#08246B] dark:text-white",
											children: "Callback Snooze"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
											children: "Default quick delay"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-4 gap-1 p-1 rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)]",
										children: CALLBACK_DELAY_OPTIONS.map((mins) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setReminderPrefs({
												...reminderPrefs,
												callbackDelayMinutes: mins
											}),
											className: `min-h-[34px] px-1 py-1 rounded-lg text-[11px] font-mono tabular-nums font-semibold whitespace-nowrap transition-colors ${reminderPrefs.callbackDelayMinutes === mins ? "bg-[#FF6A00] text-white" : "text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white"}`,
											children: mins >= 60 ? `${mins / 60}h` : `${mins}m`
										}, mins))
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "py-3 space-y-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-semibold text-[#08246B] dark:text-white",
											children: "Birthday & Holiday Notice"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
											children: "Lead time"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-4 gap-1 p-1 rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)]",
										children: EVENT_LEAD_OPTIONS.map((days) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setReminderPrefs({
												...reminderPrefs,
												eventLeadDays: days
											}),
											className: `min-h-[34px] px-1 py-1 rounded-lg text-[11px] font-mono tabular-nums font-semibold whitespace-nowrap transition-colors ${reminderPrefs.eventLeadDays === days ? "bg-[#FF6A00] text-white" : "text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white"}`,
											children: days === 0 ? "Today" : `${days}d`
										}, days))
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "py-3 space-y-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-semibold text-[#08246B] dark:text-white",
											children: "Quiet Contact Threshold"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
											children: "Days without calls"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-3 gap-1 p-1 rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)]",
										children: QUIET_DAYS_OPTIONS.map((days) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => setReminderPrefs({
												...reminderPrefs,
												quietContactDays: days
											}),
											className: `min-h-[34px] px-1 py-1 rounded-lg text-[11px] font-mono tabular-nums font-semibold whitespace-nowrap transition-colors ${reminderPrefs.quietContactDays === days ? "bg-[#FF6A00] text-white" : "text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white"}`,
											children: [days, "d"]
										}, days))
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "py-3 space-y-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "block text-xs font-semibold text-[#08246B] dark:text-white",
												children: "Missed-Call Alert"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "block text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug",
												children: "Alert if missed call isn't returned"
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setReminderPrefs({
												...reminderPrefs,
												missedCallReminderEnabled: !reminderPrefs.missedCallReminderEnabled
											}),
											className: `min-h-[32px] px-2.5 py-1 rounded-lg border text-[11px] font-semibold whitespace-nowrap shrink-0 transition-colors ${reminderPrefs.missedCallReminderEnabled ? "bg-[#FF6A00] border-[#FF6A00] text-white" : "bg-white dark:bg-[var(--dark-surface)] border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#08246B] dark:text-white"}`,
											children: reminderPrefs.missedCallReminderEnabled ? "On" : "Off"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-3 gap-1 p-1 rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)]",
										children: MISSED_CALL_REMINDER_DELAYS.map((mins) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											disabled: !reminderPrefs.missedCallReminderEnabled,
											onClick: () => setReminderPrefs({
												...reminderPrefs,
												missedCallReminderDelayMinutes: mins
											}),
											className: `min-h-[34px] px-1 py-1 rounded-lg text-[11px] font-mono tabular-nums font-semibold whitespace-nowrap transition-colors disabled:opacity-50 ${reminderPrefs.missedCallReminderDelayMinutes === mins ? "bg-[#FF6A00] text-white" : "text-[#4B5563] dark:text-[var(--dark-text-secondary)]"}`,
											children: [mins, " min"]
										}, mins))
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "py-3 flex items-center justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-semibold text-[#08246B] dark:text-white",
											children: "Only remind for saved contacts"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug",
											children: "Skip alerts for unknown numbers"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										role: "switch",
										"aria-checked": Boolean(reminderPrefs.onlySavedContactsReminder),
										"aria-label": "Only remind for saved contacts",
										onClick: () => setReminderPrefs({
											...reminderPrefs,
											onlySavedContactsReminder: !reminderPrefs.onlySavedContactsReminder
										}),
										className: `relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors ${reminderPrefs.onlySavedContactsReminder ? "bg-[#FF6A00] border-[#FF6A00]" : "bg-[#DDE4EA] dark:bg-[var(--dark-elevated)] border-[#CBD5E1] dark:border-[var(--dark-border)]"}`,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `inline-block h-4.5 w-4.5 rounded-full bg-white shadow transition-transform ${reminderPrefs.onlySavedContactsReminder ? "translate-x-5" : "translate-x-1"}` })
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "pt-3 space-y-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-semibold text-[#08246B] dark:text-white",
											children: "Weekly Reconnect Goal"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
											children: "Catch-ups per week"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-[1fr_auto] items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "grid grid-cols-3 gap-1 p-1 rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)]",
											children: WEEKLY_GOAL_PRESETS.map((goal) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => setReminderPrefs({
													...reminderPrefs,
													weeklyReconnectGoal: goal
												}),
												className: `min-h-[32px] px-1.5 rounded-lg text-[11px] font-mono font-semibold tabular-nums whitespace-nowrap transition-colors ${weeklyGoal === goal ? "bg-[#FF6A00] text-white" : "text-[#4B5563] dark:text-[var(--dark-text-secondary)]"}`,
												children: [goal, "/wk"]
											}, goal))
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)]",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													disabled: weeklyGoal <= 1,
													onClick: () => setReminderPrefs({
														...reminderPrefs,
														weeklyReconnectGoal: Math.max(1, weeklyGoal - 1)
													}),
													"aria-label": "Decrease weekly reconnect goal",
													className: "min-h-[34px] min-w-[32px] flex items-center justify-center text-[#08246B] dark:text-white disabled:opacity-40",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, { size: 13 })
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "px-1.5 text-xs font-mono font-bold tabular-nums text-[#08246B] dark:text-white",
													children: weeklyGoal
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													disabled: weeklyGoal >= 14,
													onClick: () => setReminderPrefs({
														...reminderPrefs,
														weeklyReconnectGoal: Math.min(14, weeklyGoal + 1)
													}),
													"aria-label": "Increase weekly reconnect goal",
													className: "min-h-[34px] min-w-[32px] flex items-center justify-center text-[#08246B] dark:text-white disabled:opacity-40",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { size: 13 })
												})
											]
										})]
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] overflow-hidden",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"aria-expanded": alertTypesOpen,
								onClick: () => {
									triggerHaptic("tap");
									setAlertTypesOpen((v) => !v);
								},
								className: "w-full min-h-[42px] px-3.5 py-2 flex items-center justify-between gap-2 text-left hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "min-w-0 flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-xs font-semibold text-[#08246B] dark:text-white",
										children: "Alert Types & Bell Badge"
									}), !alertTypesOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "block text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug tabular-nums",
										children: [
											activeAlertTypesCount,
											"/",
											ALERT_TYPE_OPTIONS.length,
											" active ·",
											" ",
											alertTypePrefs.morningSummary !== false ? `${alertTypePrefs.morningSummaryHour ?? 8}:00 AM recap` : `${alertTypePrefs.longGapDays ?? 30}d gap`
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex items-center gap-1.5 shrink-0 text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: alertTypesOpen ? "Hide" : "Edit" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
										size: 14,
										className: `transition-transform ${alertTypesOpen ? "rotate-180" : ""}`
									})]
								})]
							}), alertTypesOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "border-t border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] divide-y divide-[#DDE4EA] dark:divide-[var(--dark-border)]",
								children: [
									ALERT_TYPE_OPTIONS.map((item) => {
										const enabled = item.key === "longGapCalls" ? alertTypePrefs.longGapCalls !== false : item.key === "morningSummary" ? alertTypePrefs.morningSummary !== false : Boolean(alertTypePrefs[item.key]);
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "px-3.5 py-2.5 flex items-center justify-between gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs font-semibold text-[#08246B] dark:text-white",
													children: item.label
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
													children: item.description
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												role: "switch",
												"aria-checked": enabled,
												"aria-label": `Toggle ${item.label} alerts`,
												onClick: () => setAlertTypePrefs({
													...alertTypePrefs,
													[item.key]: !enabled
												}),
												className: `relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors ${enabled ? "bg-[#FF6A00] border-[#FF6A00]" : "bg-[#DDE4EA] dark:bg-[var(--dark-elevated)] border-[#CBD5E1] dark:border-[var(--dark-border)]"}`,
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `inline-block h-4.5 w-4.5 rounded-full bg-white shadow transition-transform ${enabled ? "translate-x-5" : "translate-x-1"}` })
											})]
										}, item.key);
									}),
									alertTypePrefs.morningSummary !== false && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "px-3.5 py-2.5 space-y-1.5 bg-[#F8FAFC]/60 dark:bg-[var(--dark-canvas)]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-semibold text-[#08246B] dark:text-white",
												children: "Morning summary time"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
												children: "Skips quiet days"
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "grid grid-cols-5 gap-1 p-1 rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)]",
											children: MORNING_SUMMARY_HOUR_OPTIONS.map((hour) => {
												const activeHour = alertTypePrefs.morningSummaryHour ?? 8;
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => setAlertTypePrefs({
														...alertTypePrefs,
														morningSummaryHour: hour
													}),
													className: `min-h-[32px] px-1 py-1 rounded-lg text-[11px] font-mono tabular-nums font-semibold whitespace-nowrap transition-colors ${activeHour === hour ? "bg-[#FF6A00] text-white" : "text-[#4B5563] dark:text-[var(--dark-text-secondary)]"}`,
													children: [hour, " AM"]
												}, hour);
											})
										})]
									}),
									alertTypePrefs.longGapCalls !== false && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "px-3.5 py-2.5 space-y-1.5 bg-[#F8FAFC]/60 dark:bg-[var(--dark-canvas)]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-semibold text-[#08246B] dark:text-white",
												children: "Long-gap call threshold"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
												children: "Silence days"
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "grid grid-cols-4 gap-1 p-1 rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)]",
											children: LONG_GAP_DAY_OPTIONS.map((days) => {
												const activeDays = alertTypePrefs.longGapDays ?? 30;
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => setAlertTypePrefs({
														...alertTypePrefs,
														longGapDays: days
													}),
													className: `min-h-[32px] px-1.5 py-1 rounded-lg text-[11px] font-mono tabular-nums font-semibold whitespace-nowrap transition-colors ${activeDays === days ? "bg-[#FF6A00] text-white" : "text-[#4B5563] dark:text-[var(--dark-text-secondary)]"}`,
													children: [days, "d"]
												}, days);
											})
										})]
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] overflow-hidden",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"aria-expanded": quietHoursOpen,
								onClick: () => {
									triggerHaptic("tap");
									setQuietHoursOpen((v) => !v);
								},
								className: "w-full min-h-[42px] px-3.5 py-2 flex items-center justify-between gap-2 text-left hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "min-w-0 flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-xs font-semibold text-[#08246B] dark:text-white",
										children: "Overnight Quiet Hours"
									}), !quietHoursOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug tabular-nums",
										children: reminderPrefs.quietHoursEnabled ? `On · ${String(reminderPrefs.quietStartHour).padStart(2, "0")}:00–${String(reminderPrefs.quietEndHour).padStart(2, "0")}:00` : "Off · silence popups during sleep"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex items-center gap-1.5 shrink-0 text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: quietHoursOpen ? "Hide" : "Edit" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
										size: 14,
										className: `transition-transform ${quietHoursOpen ? "rotate-180" : ""}`
									})]
								})]
							}), quietHoursOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-3.5 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] flex flex-wrap items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setReminderPrefs({
										...reminderPrefs,
										quietHoursEnabled: !reminderPrefs.quietHoursEnabled
									}),
									className: `min-h-[36px] px-3 py-1.5 rounded-xl border text-xs font-semibold whitespace-nowrap transition-colors ${reminderPrefs.quietHoursEnabled ? "bg-[#FF6A00] border-[#FF6A00] text-white" : "border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#08246B] dark:text-white"}`,
									children: reminderPrefs.quietHoursEnabled ? "Quiet Hours: On" : "Quiet Hours: Off"
								}), reminderPrefs.quietHoursEnabled && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5 text-xs",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomSelect, {
											ariaLabel: "Quiet hours start",
											value: String(reminderPrefs.quietStartHour),
											variant: "inset",
											compact: true,
											options: HOURS.map((h) => ({
												value: String(h),
												label: `${String(h).padStart(2, "0")}:00`
											})),
											onChange: (val) => setReminderPrefs({
												...reminderPrefs,
												quietStartHour: Number(val)
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
											children: "to"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomSelect, {
											ariaLabel: "Quiet hours end",
											value: String(reminderPrefs.quietEndHour),
											variant: "inset",
											compact: true,
											options: HOURS.map((h) => ({
												value: String(h),
												label: `${String(h).padStart(2, "0")}:00`
											})),
											onChange: (val) => setReminderPrefs({
												...reminderPrefs,
												quietEndHour: Number(val)
											})
										})
									]
								})]
							})]
						}),
						onOpenAndroidSetup && (isNativeCapacitor() || hasNativeCallLogSyncPlugin()) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] px-3.5 py-2.5 flex items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-semibold text-[#08246B] dark:text-white leading-snug",
									children: "App Permissions"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: `text-[11px] leading-snug ${isNativeCapacitor() && nativeAlarmReliability.ready && nativeAlarmReliability.exactAlarm !== "granted" ? "font-medium text-[#FF6A00]" : "text-[#4B5563] dark:text-[var(--dark-text-secondary)]"}`,
									children: isNativeCapacitor() && nativeAlarmReliability.ready && nativeAlarmReliability.exactAlarm !== "granted" ? "Exact alarms off · Needed when app is closed" : isNativeCapacitor() && nativeAlarmReliability.ready && !nativeAlarmReliability.batteryOptimizationIgnored && nativeAlarmReliability.isAggressiveOem ? "Battery restricted · May delay closed-app alarms" : "Calls, contacts, alerts & battery"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: onOpenAndroidSetup,
								className: "min-h-[36px] px-3 py-1.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] hover:border-[#FF6A00] text-xs font-semibold text-[#08246B] dark:text-white whitespace-nowrap shrink-0 transition-colors",
								children: "Manage"
							})]
						})
					]
				});
			}
			case "calendar": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3.5 sm:p-4 divide-y divide-[#DDE4EA] dark:divide-[var(--dark-border)]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pb-3 space-y-1.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-semibold text-[#08246B] dark:text-white",
										children: t("settings.uiLanguageTitle")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
										children: uiLang === "am" ? "አማርኛ / English" : "English / አማርኛ"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug",
									children: t("settings.uiLanguageHint")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-2 gap-1 p-1 rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)]",
									children: ["en", "am"].map((lang) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => {
											triggerHaptic("tap");
											setUiLang(lang);
										},
										className: `min-h-[36px] px-2 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${uiLang === lang ? "bg-[#FF6A00] text-white" : "text-[#4B5563] dark:text-[var(--dark-text-secondary)]"}`,
										children: lang === "en" ? t("common.english") : t("common.amharic")
									}, lang))
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "py-3 space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-semibold text-[#08246B] dark:text-white",
									children: uiLang === "am" ? "የቀን መቁጠሪያ ቋንቋ" : "Calendar Language"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
									children: uiLang === "am" ? "ወራት እና በዓላት" : "Default month & holiday labels"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-2 gap-1 p-1 rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)]",
								children: ["english", "amharic"].map((lang) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setCalendarPrefs({
										...calendarPrefs,
										defaultLang: lang
									}),
									className: `min-h-[34px] px-2 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${calendarPrefs.defaultLang === lang ? "bg-[#FF6A00] text-white" : "text-[#4B5563] dark:text-[var(--dark-text-secondary)]"}`,
									children: lang === "english" ? "English" : "አማርኛ"
								}, lang))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "py-3 space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-semibold text-[#08246B] dark:text-white",
									children: "Ge'ez Numerals (፩፪፫)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
									children: "Day numbers"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-2 gap-1 p-1 rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)]",
								children: [false, true].map((enabled) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setCalendarPrefs({
										...calendarPrefs,
										defaultGeezNumerals: enabled
									}),
									className: `min-h-[34px] px-2 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${calendarPrefs.defaultGeezNumerals === enabled ? "bg-[#FF6A00] text-white" : "text-[#4B5563] dark:text-[var(--dark-text-secondary)]"}`,
									children: enabled ? "On (፩፪፫)" : "Off (123)"
								}, String(enabled)))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pt-3 space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-semibold text-[#08246B] dark:text-white",
									children: "Header Date Format"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
									children: "Top date bar"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-2 gap-1 p-1 rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)]",
								children: [{
									key: "ec-first",
									label: "EC only"
								}, {
									key: "both",
									label: "EC + GC"
								}].map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setCalendarPrefs({
										...calendarPrefs,
										dateDisplay: opt.key
									}),
									className: `min-h-[34px] px-2 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${calendarPrefs.dateDisplay === opt.key ? "bg-[#FF6A00] text-white" : "text-[#4B5563] dark:text-[var(--dark-text-secondary)]"}`,
									children: opt.label
								}, opt.key))
							})]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] overflow-hidden",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						"aria-expanded": widgetCardOpen,
						onClick: () => {
							triggerHaptic("tap");
							setWidgetCardOpen((prev) => !prev);
						},
						className: "w-full min-h-[48px] px-3.5 py-2.5 flex items-center justify-between gap-2.5 text-left hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] transition-colors",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2.5 min-w-0 flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-8 h-8 rounded-lg bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, { size: 15 })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-xs font-semibold text-[#08246B] dark:text-white leading-snug",
									children: t("widget.cardTitle")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] truncate",
									children: widgetStatus.widgetCount > 0 ? t("widget.addedCount", { count: widgetStatus.widgetCount }) : t("widget.cardSubtitle")
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
							size: 15,
							className: `text-[#4B5563] dark:text-[var(--dark-text-secondary)] shrink-0 transition-transform ${widgetCardOpen ? "rotate-180 text-[#FF6A00]" : ""}`
						})]
					}), widgetCardOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-3.5 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] space-y-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-[#F8FAFC] dark:bg-[#1E2228] border border-[#DDE4EA] dark:border-[#30363F] p-3 space-y-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] font-bold text-[#08246B] dark:text-white truncate",
									children: "Call Analyzer - ETH"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] font-bold text-[#FF6A00] tabular-nums shrink-0",
									children: widgetSnapshot.ecDateLabel
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-white dark:bg-[#272C34] border border-[#E5E9F0] dark:border-[#383F49] px-2.5 py-2 space-y-0.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-[10px] font-semibold text-[#4B5563] dark:text-[#A0AEC0]",
										children: widgetSnapshot.missedLabel
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `block text-xs font-bold tabular-nums truncate ${widgetSnapshot.unreturnedMissedCount > 0 ? "text-[#DC2626] dark:text-[#F87171]" : "text-[#10B981]"}`,
										children: widgetSnapshot.missedValueLabel
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-white dark:bg-[#272C34] border border-[#E5E9F0] dark:border-[#383F49] px-2.5 py-2 space-y-0.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-[10px] font-semibold text-[#4B5563] dark:text-[#A0AEC0]",
										children: widgetSnapshot.bundleLabel
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `block text-xs font-bold tabular-nums truncate ${widgetSnapshot.bundleStatusLevel === "expired" ? "text-[#DC2626] dark:text-[#F87171]" : widgetSnapshot.bundleStatusLevel === "low" ? "text-[#FF6A00]" : widgetSnapshot.bundleStatusLevel === "ok" ? "text-[#10B981]" : "text-[#08246B] dark:text-white"}`,
										children: widgetSnapshot.bundleRemainingLabel
									})]
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug flex-1 min-w-[180px]",
								children: t("widget.androidHint")
							}), isNativeCapacitor() && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: pinningWidget,
								onClick: () => void handlePinHomeWidget(),
								className: "min-h-[38px] px-3.5 py-1.5 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] disabled:opacity-50 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors",
								children: t("widget.addToHome")
							})]
						})]
					})]
				})]
			});
			case "backup": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3.5 sm:p-4 space-y-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2.5 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-8 h-8 rounded-lg bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Contact, { size: 16 })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-xs font-semibold text-[#08246B] dark:text-white leading-snug",
										children: "Phone Contacts & Birthdays"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums leading-snug",
										children: [
											contactCount,
											" saved · ",
											birthdayCount,
											" birthdays · stored on device"
										]
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: onOpenReminders,
								className: "min-h-[34px] px-2.5 py-1 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-[11px] font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, {
									size: 12,
									className: "text-[#FF6A00]"
								}), "Wishes"]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [
								canSyncAllPhoneContacts() && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: syncingPhoneContacts,
									onClick: () => void handleLoadAllPhoneContacts(),
									className: "min-h-[38px] px-3 py-1.5 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] disabled:opacity-60 text-xs font-semibold text-white flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
										size: 14,
										className: syncingPhoneContacts ? "animate-spin" : ""
									}), syncingPhoneContacts ? "Loading..." : "Sync contacts"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: syncingPhoneContacts,
									onClick: () => void handlePhoneContactsPick(),
									className: canSyncAllPhoneContacts() ? "min-h-[38px] px-3 py-1.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] disabled:opacity-60 flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors" : "min-h-[38px] px-3 py-1.5 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] disabled:opacity-60 text-xs font-semibold text-white flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Contact, { size: 14 }), isContactPickerSupported() ? "Pick contacts" : "Contact picker"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: triggerContactsFileImport,
									className: "min-h-[38px] px-3 py-1.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { size: 14 }), "Import .vcf / .csv"]
								})
							]
						})]
					}),
					canSyncPhoneCalls && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3.5 sm:p-4 space-y-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start gap-2.5 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-8 h-8 rounded-lg bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0 mt-0.5",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, { size: 16 })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 space-y-0.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "text-xs font-semibold text-[#08246B] dark:text-white leading-snug",
											children: "Device Call Log Sync"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums leading-snug",
											children: [
												"In app: ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-semibold text-[#08246B] dark:text-white",
													children: calls.length.toLocaleString()
												}),
												" · On phone:",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-semibold text-[#08246B] dark:text-white",
													children: deviceCallLogStats ? deviceCallLogStats.totalRows.toLocaleString() : "—"
												})
											]
										}),
										deviceCallLogStats && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] text-[#8A93A0] dark:text-[var(--dark-text-muted)] tabular-nums leading-snug",
											children: [
												deviceCallLogStats.withNumberCount.toLocaleString(),
												" numbered ·",
												" ",
												deviceCallLogStats.hiddenCount.toLocaleString(),
												" private/hidden"
											]
										}),
										deviceCallLogStats && (deviceCallLogStats.totalRows === 2e3 || deviceCallLogStats.totalRows === 500) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[10.5px] text-[#64748B] dark:text-[var(--dark-text-muted)] leading-snug pt-0.5",
											children: [
												"Your phone OS keeps only the latest",
												" ",
												deviceCallLogStats.totalRows.toLocaleString(),
												" calls on device; Call Analyzer keeps older synced calls in app storage so your total grows past ",
												deviceCallLogStats.totalRows.toLocaleString(),
												"."
											]
										})
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5 shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: refreshingCallStats || syncingPhoneHistory,
									onClick: () => {
										triggerHaptic("tap");
										setRefreshingCallStats(true);
										refreshDeviceCallLogStats().finally(() => setRefreshingCallStats(false));
									},
									"aria-label": "Refresh phone call log totals",
									className: "min-h-[36px] px-2.5 py-1 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-[11px] font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] disabled:opacity-50 flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
										size: 12,
										className: refreshingCallStats ? "animate-spin text-[#FF6A00]" : "text-[#FF6A00]"
									}), "Totals"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: syncingPhoneHistory,
									onClick: () => void handleFullPhoneCallSync(),
									className: "min-h-[36px] px-3 py-1.5 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] disabled:opacity-60 text-xs font-semibold text-white flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
										size: 13,
										className: syncingPhoneHistory ? "animate-spin" : ""
									}), syncingPhoneHistory ? "Syncing..." : "Sync All"]
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pt-2.5 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] flex items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-semibold text-[#08246B] dark:text-white",
									children: "Include Private / Hidden Calls"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug",
									children: "Sync restricted & unknown callers to history (excluded from reminders)"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								role: "switch",
								"aria-checked": includeHiddenCallNumbers,
								"aria-label": "Include Private / Hidden Calls",
								disabled: syncingPhoneHistory,
								onClick: () => {
									triggerHaptic("tap");
									setIncludeHiddenCallNumbers(!includeHiddenCallNumbers);
								},
								className: `relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors disabled:opacity-60 ${includeHiddenCallNumbers ? "bg-[#FF6A00] border-[#FF6A00]" : "bg-[#DDE4EA] dark:bg-[var(--dark-elevated)] border-[#CBD5E1] dark:border-[var(--dark-border)]"}`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `inline-block h-4.5 w-4.5 rounded-full bg-white shadow transition-transform ${includeHiddenCallNumbers ? "translate-x-5" : "translate-x-1"}` })
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3.5 sm:p-4 space-y-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start gap-2.5 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: `w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${authUser && callLogSyncEnabled ? "bg-[#ECFDF5] dark:bg-[#10B981]/15 text-[#059669] dark:text-[#34D399]" : "bg-[#EEF2F6] dark:bg-[var(--dark-elevated)] text-[#4B5563] dark:text-[var(--dark-text-secondary)]"}`,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cloud, { size: 15 })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-xs font-semibold text-[#08246B] dark:text-white leading-snug",
										children: "Sync Call Logs to Web"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug mt-0.5 break-words",
										children: !activeAccount ? "Sign in to privately sync up to 50,000 calls in chunked batches between Android & web." : !authUser ? "Offline · Reconnect to manage private cloud call-log sync." : callLogSyncEnabled ? callLogCloudSyncing ? callLogCloudSyncProgress && callLogCloudSyncProgress.totalBatches > 0 ? `${callLogCloudSyncProgress.phase === "pull" ? "Loading" : "Syncing"} batch ${callLogCloudSyncProgress.completedBatches}/${callLogCloudSyncProgress.totalBatches} (${callLogCloudSyncProgress.processedCalls.toLocaleString()} calls)...` : "Syncing phone calls in batches..." : lastCallLogCloudSyncAt ? `Private sync on · Updated ${formatTime(lastCallLogCloudSyncAt)} · Only you can read` : "Private sync on · Up to 50,000 calls sync in batches between phone & web" : "Keep calls on this device only, or turn on to view phone calls on web."
									})]
								})]
							}), authUser ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								role: "switch",
								"aria-checked": callLogSyncEnabled,
								"aria-label": "Toggle Sync Call Logs to Web",
								disabled: callLogCloudSyncing,
								onClick: () => {
									triggerHaptic("tap");
									setCallLogSyncEnabled(!callLogSyncEnabled);
								},
								className: `relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors disabled:opacity-60 ${callLogSyncEnabled ? "bg-[#FF6A00]" : "bg-[#CBD5E1] dark:bg-[#3A3D45]"}`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `inline-block h-4.5 w-4.5 rounded-full bg-white shadow-sm transition-transform ${callLogSyncEnabled ? "translate-x-[22px]" : "translate-x-[3px]"}` })
							}) : activeAccount ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "min-h-[28px] px-2.5 py-1 rounded-lg bg-[#EEF2F6] dark:bg-[var(--dark-elevated)] text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] whitespace-nowrap shrink-0",
								children: "Offline"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => openAuthPrompt("signin", "Sign in to enable private Sync Call Logs to Web."),
								className: "min-h-[34px] px-3 py-1 rounded-lg bg-[#FF6A00] hover:bg-[#E65F00] text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors",
								children: "Login"
							})]
						}), authUser && callLogSyncEnabled && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2 pt-2 border-t border-[#DDE4EA]/70 dark:border-[var(--dark-border)]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10.5px] text-[#64748B] dark:text-[var(--dark-text-muted)]",
								children: "Owner-only private storage · Admins cannot view"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: callLogCloudSyncing,
								onClick: () => {
									triggerHaptic("tap");
									clearCloudCallLogs();
								},
								className: "text-[11px] font-semibold text-[#DC2626] dark:text-[#F28B82] hover:underline disabled:opacity-50 shrink-0",
								children: "Clear cloud copy"
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-xs font-semibold text-[#08246B] dark:text-white",
								children: "Call History & Backup Files"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums",
								children: [
									calls.length,
									" call",
									calls.length === 1 ? "" : "s",
									" on device",
									!canSyncPhoneCalls ? " · Web/iOS uses file import" : ""
								]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: triggerCallImport,
								className: "min-h-[38px] px-3 py-1.5 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-xs font-semibold text-white flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { size: 14 }), "Import File"]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 sm:grid-cols-4 gap-1.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: calls.length === 0,
									onClick: async () => {
										try {
											const delivery = await downloadTextFile("call-log-export.csv", callsToCsv(calls), "text/csv;charset=utf-8", "Call Log Export (CSV)");
											showNotice(delivery === "native" ? "CSV saved to Downloads & ready to share." : "CSV exported.");
										} catch {
											showNotice("Could not export CSV report.");
										}
									},
									className: "min-h-[38px] px-2.5 py-1.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] disabled:opacity-40 flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 13 }), "CSV"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: calls.length === 0 && contactCount === 0 && scheduledCalls.length === 0 && customTags.length === 0 && pointsHistory.length === 0 && badges.length === 0 && contactMilestones.length === 0,
									onClick: async () => {
										try {
											const jsonBackup = buildVersionedBackupJson({
												calls,
												tags: customTags,
												contacts: Object.values(contacts),
												settings: {
													tariffs,
													simLabels,
													calendarPrefs,
													reminderPrefs,
													alertTypePrefs,
													voiceBundles,
													notificationsEnabled,
													themePreference,
													fontSizeScale,
													fontFamily,
													profileName,
													expandedSettingsSections
												},
												streaks,
												score,
												pointsHistory,
												badges,
												contactMilestones,
												scheduledCalls,
												favorites: Array.from(favorites),
												dismissedMissedIds: Array.from(dismissedMissedIds),
												mutedAlertKeys,
												wishTemplates,
												sentWishes,
												snoozedQuietUntil,
												reconnectProgress
											});
											const delivery = await downloadTextFile("call-analyzer-backup.json", jsonBackup, "application/json;charset=utf-8", "Call Analyzer Backup (JSON)");
											showNotice(delivery === "native" ? "Versioned backup (.json) saved to Downloads & ready to share." : "Versioned backup (.json) exported.");
										} catch {
											showNotice("Could not export JSON backup.");
										}
									},
									className: "min-h-[38px] px-2.5 py-1.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] disabled:opacity-40 flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 13 }), "Backup .json"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: calls.length === 0 || exportingPdf,
									onClick: async () => {
										setExportingPdf(true);
										try {
											const delivery = await exportCallHistoryPdfReport({
												calls,
												tariffs,
												simLabels
											});
											showNotice(delivery === "native" ? "PDF saved to Downloads & ready to share." : "Formatted PDF report with charts exported.");
										} catch {
											showNotice("Could not generate PDF report.");
										} finally {
											setExportingPdf(false);
										}
									},
									className: "min-h-[38px] px-2.5 py-1.5 rounded-xl bg-[#08246B] hover:bg-[#0D328E] dark:bg-[#FF6A00] dark:hover:bg-[#E65F00] disabled:opacity-40 text-xs font-semibold text-white flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileDown, { size: 13 }), exportingPdf ? "PDF..." : "PDF Report"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: calls.length === 0,
									onClick: async () => {
										try {
											const delivery = await downloadTextFile("call-statement.html", callsToHtmlReport(calls, tariffs, simLabels), "text/html;charset=utf-8", "Call Statement Report");
											showNotice(delivery === "native" ? "Statement (.html) saved to Downloads & ready to share." : "Printable statement (.html) exported.");
										} catch {
											showNotice("Could not export HTML statement.");
										}
									},
									className: "min-h-[38px] px-2.5 py-1.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] disabled:opacity-40 flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, {
										size: 13,
										className: "text-[#FF6A00]"
									}), "Statement"]
								})
							]
						})]
					}),
					(calls.length > 0 || activeAccount) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-[#EF4444]/30 bg-[#FEF2F2]/60 dark:bg-[#EF4444]/5 overflow-hidden",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							"aria-expanded": backupDangerOpen,
							onClick: () => {
								triggerHaptic("tap");
								setBackupDangerOpen((v) => !v);
							},
							className: "w-full min-h-[42px] px-3.5 py-2 flex items-center justify-between gap-2 text-left hover:bg-[#FEE2E2]/50 dark:hover:bg-[#EF4444]/10 transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-xs font-semibold text-[#DC2626] dark:text-[#F28B82]",
									children: "Danger Zone"
								}), !backupDangerOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug",
									children: "Clear history, reset device data, or delete account"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-1.5 shrink-0 text-[11px] font-semibold text-[#DC2626] dark:text-[#F28B82]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: backupDangerOpen ? "Hide" : "Open" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
									size: 14,
									className: `transition-transform ${backupDangerOpen ? "rotate-180" : ""}`
								})]
							})]
						}), backupDangerOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3.5 border-t border-[#EF4444]/25 bg-white dark:bg-[var(--dark-surface)] divide-y divide-[#DDE4EA] dark:divide-[var(--dark-border)] space-y-3",
							children: [
								calls.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
										children: "Clear call records on this device"
									}), !confirmClear ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setConfirmClear(true),
										className: "min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-semibold text-[#DC2626] dark:text-[#F28B82] hover:bg-[#DC2626]/10 flex items-center gap-1.5 whitespace-nowrap shrink-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { size: 14 }), "Clear history"]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setConfirmClear(false),
											className: "min-h-[34px] px-2.5 rounded-lg text-xs font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
											children: "Cancel"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => {
												clearCalls();
												setConfirmClear(false);
											},
											className: "min-h-[34px] px-3 rounded-lg bg-[#DC2626] text-xs font-semibold text-white whitespace-nowrap shrink-0",
											children: "Confirm clear"
										})]
									})]
								}),
								activeAccount && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "pt-3 flex flex-wrap items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0 flex-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-semibold text-[#08246B] dark:text-white",
											children: "Delete all device data"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
											children: "Erases local calls, contacts, streaks, and PIN"
										})]
									}), !confirmDeleteAll ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setConfirmDeleteAll(true),
										className: "min-h-[36px] px-3 py-1.5 rounded-xl border border-[#DC2626]/40 text-xs font-semibold text-[#DC2626] dark:text-[#F28B82] hover:bg-[#DC2626]/10 flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { size: 14 }), "Reset device"]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setConfirmDeleteAll(false),
											className: "min-h-[34px] px-2.5 rounded-lg text-xs font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
											children: "Cancel"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: async () => {
												await deleteAllLocalData();
												setConfirmDeleteAll(false);
											},
											className: "min-h-[34px] px-3 rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors",
											children: "Yes, erase all"
										})]
									})]
								}),
								authUser && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "pt-3 space-y-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0 flex-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs font-semibold text-[#DC2626] dark:text-[#F28B82]",
												children: "Delete account permanently"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
												children: "Removes account, cloud settings, and device data"
											})]
										}), !confirmDeleteAccount && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												setConfirmDeleteAccount(true);
												setDeleteAccountPassword("");
												setDeleteAccountError("");
											},
											className: "min-h-[36px] px-3 py-1.5 rounded-xl border border-[#DC2626]/50 text-xs font-semibold text-[#DC2626] dark:text-[#F28B82] hover:bg-[#DC2626]/10 flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { size: 14 }), "Delete account"]
										})]
									}), confirmDeleteAccount && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl bg-[#FEE2E2]/60 dark:bg-[#EF4444]/10 border border-[#FCA5A5] dark:border-[#EF4444]/35 p-3 space-y-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs font-semibold text-[#991B1B] dark:text-[#FCA5A5]",
												children: authProvider === "google" ? "Confirm with Google before deleting permanently." : "Enter your password to confirm deletion:"
											}),
											authProvider !== "google" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "password",
												autoComplete: "current-password",
												value: deleteAccountPassword,
												onChange: (e) => setDeleteAccountPassword(e.target.value),
												placeholder: "Current account password",
												className: "w-full min-h-[38px] rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-1.5 text-xs text-[#08246B] dark:text-white focus:outline-none focus:border-[#DC2626]"
											}),
											deleteAccountError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs font-medium text-[#DC2626] dark:text-[#FCA5A5]",
												children: deleteAccountError
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-end gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													disabled: deleteAccountBusy,
													onClick: () => {
														setConfirmDeleteAccount(false);
														setDeleteAccountPassword("");
														setDeleteAccountError("");
													},
													className: "min-h-[36px] px-3 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
													children: "Cancel"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													disabled: deleteAccountBusy,
													onClick: async () => {
														setDeleteAccountError("");
														setDeleteAccountBusy(true);
														try {
															const res = await deleteUserAccount(authProvider === "google" ? void 0 : deleteAccountPassword);
															if (!res.ok) {
																setDeleteAccountError(res.error || "Could not delete account right now.");
																return;
															}
															setConfirmDeleteAccount(false);
															setDeleteAccountPassword("");
														} finally {
															setDeleteAccountBusy(false);
														}
													},
													className: "min-h-[36px] px-3.5 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] disabled:opacity-50 text-xs font-semibold text-white whitespace-nowrap transition-colors",
													children: deleteAccountBusy ? "Deleting..." : "Delete permanently"
												})]
											})
										]
									})]
								})
							]
						})]
					})
				]
			});
			case "about": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandLogo, { size: 36 }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5 flex-wrap",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-xs font-bold text-[#08246B] dark:text-white",
									children: APP_NAME
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[10px] font-mono tabular-nums font-semibold px-1.5 py-0.5 rounded bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00]",
									children: [
										"v",
										APP_VERSION,
										" · build ",
										22
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[10px] leading-snug text-[#4B5563] dark:text-[var(--dark-text-secondary)] break-words",
								children: APP_RELEASE_LABEL
							})]
						})]
					}),
					(onCheckForUpdates || onOpenWhatsNew || onOpenGuide) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-3 gap-1.5",
						children: [
							onCheckForUpdates && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: checkingUpdate,
								onClick: async () => {
									setCheckingUpdate(true);
									try {
										await onCheckForUpdates();
									} finally {
										setCheckingUpdate(false);
									}
								},
								className: "min-h-[36px] px-1.5 py-1.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] hover:border-[#FF6A00] disabled:opacity-50 text-[10.5px] sm:text-[11px] font-semibold text-[#08246B] dark:text-white flex items-center justify-center gap-1 whitespace-nowrap transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
									size: 12,
									className: `text-[#FF6A00] shrink-0 ${checkingUpdate ? "animate-spin" : ""}`
								}), checkingUpdate ? "Checking" : "Updates"]
							}),
							onOpenWhatsNew && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: onOpenWhatsNew,
								className: "min-h-[36px] px-1.5 py-1.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] hover:border-[#FF6A00] text-[10.5px] sm:text-[11px] font-semibold text-[#08246B] dark:text-white flex items-center justify-center gap-1 whitespace-nowrap transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlaticonIcon, {
									name: "fi-rr-rocket-lunch",
									className: "text-[12px] text-[#FF6A00] shrink-0"
								}), "What's New"]
							}),
							onOpenGuide && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: onOpenGuide,
								className: "min-h-[36px] px-1.5 py-1.5 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-[10.5px] sm:text-[11px] font-semibold text-white flex items-center justify-center gap-1 whitespace-nowrap transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CirclePlay, {
									size: 12,
									className: "shrink-0"
								}), "Guide"]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] overflow-hidden",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							"aria-expanded": aboutFeaturesOpen,
							onClick: () => {
								triggerHaptic("tap");
								setAboutFeaturesOpen((v) => !v);
							},
							className: "w-full min-h-[40px] px-3 py-2 flex items-center justify-between gap-2 text-left hover:bg-white/60 dark:hover:bg-[var(--dark-elevated)] transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-xs font-semibold text-[#08246B] dark:text-white",
									children: "App Highlights"
								}), !aboutFeaturesOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "block text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug",
									children: [APP_FEATURES.length, " key capabilities"]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-1.5 shrink-0 text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: aboutFeaturesOpen ? "Hide" : "View" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
									size: 14,
									className: `transition-transform ${aboutFeaturesOpen ? "rotate-180" : ""}`
								})]
							})]
						}), aboutFeaturesOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "p-2.5 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] grid grid-cols-1 sm:grid-cols-2 gap-2",
							children: APP_FEATURES.map((feat) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-lg bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-2.5 space-y-0.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] font-semibold text-[#08246B] dark:text-white flex items-center gap-1.5 leading-tight",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
										size: 12,
										className: "text-[#FF6A00] shrink-0"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: feat.title })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[10px] leading-snug text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
									children: feat.detail
								})]
							}, feat.title))
						})]
					}),
					onOpenHelpSupport && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => onOpenHelpSupport("bot"),
							className: "min-h-[44px] rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#FF6A00] px-3 py-2 flex items-center gap-2 text-left transition-colors group",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "w-7 h-7 rounded-lg bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlaticonIcon, {
									name: "fi-rr-chatbot-speech-bubble",
									className: "text-[14px]"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] font-bold text-[#08246B] dark:text-white group-hover:text-[#FF6A00] transition-colors leading-snug",
									children: "Helper Bot"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[10px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug",
									children: "Quick FAQ"
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => onOpenHelpSupport("admin"),
							className: "min-h-[44px] rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#FF6A00] px-3 py-2 flex items-center gap-2 text-left transition-colors group",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "w-7 h-7 rounded-lg bg-white dark:bg-[#08246B]/35 text-[#08246B] dark:text-[#7FA6FF] flex items-center justify-center shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlaticonIcon, {
									name: "fi-rr-user-headset",
									className: "text-[14px]"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] font-bold text-[#08246B] dark:text-white group-hover:text-[#FF6A00] transition-colors leading-snug",
									children: "Chat Admin"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[10px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug",
									children: "Direct help"
								})]
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: `mailto:${APP_CONTACT_EMAIL}`,
							className: "min-h-[42px] rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#FF6A00] px-2.5 py-2 flex items-center justify-between gap-1.5 transition-colors group",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "w-6 h-6 rounded-lg bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { size: 12 })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] font-semibold text-[#08246B] dark:text-white leading-snug",
									children: "Email"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, {
								size: 12,
								className: "text-[#4B5563] dark:text-[var(--dark-text-secondary)] shrink-0"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: APP_TELEGRAM_URL,
							target: "_blank",
							rel: "noopener noreferrer",
							className: "min-h-[42px] rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#FF6A00] px-2.5 py-2 flex items-center justify-between gap-1.5 transition-colors group",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "w-6 h-6 rounded-lg bg-white dark:bg-[#08246B]/35 text-[#08246B] dark:text-[#7FA6FF] flex items-center justify-center shrink-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { size: 12 })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] font-semibold text-[#08246B] dark:text-white leading-snug break-all",
									children: APP_TELEGRAM_HANDLE
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, {
								size: 12,
								className: "text-[#4B5563] dark:text-[var(--dark-text-secondary)] shrink-0"
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] overflow-hidden",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							"aria-expanded": aboutPrivacyOpen,
							onClick: () => {
								triggerHaptic("tap");
								setAboutPrivacyOpen((v) => !v);
							},
							className: "w-full min-h-[40px] px-3 py-2 flex items-center justify-between gap-2 text-left hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-xs font-semibold text-[#08246B] dark:text-white",
									children: "Privacy & Policies"
								}), !aboutPrivacyOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug",
									children: "On-device privacy note & policy"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-1.5 shrink-0 text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: aboutPrivacyOpen ? "Hide" : "Open" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
									size: 14,
									className: `transition-transform ${aboutPrivacyOpen ? "rotate-180" : ""}`
								})]
							})]
						}), aboutPrivacyOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] space-y-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] leading-snug text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
								children: "Call logs, contacts, schedules, wishes, and notes stay strictly local on your device."
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setPrivacyPolicyOpen(true),
									className: "min-h-[36px] px-2.5 py-1 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] text-[11px] font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {
										size: 13,
										className: "text-[#10B981]"
									}), "Privacy Policy"]
								}), onOpenGuide && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: onOpenGuide,
									className: "min-h-[36px] px-2.5 py-1 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] text-[11px] font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, {
										size: 13,
										className: "text-[#FF6A00]"
									}), "How it works"]
								})]
							})]
						})]
					})
				]
			});
			case "score_badges": return null;
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				ref: fileInputRef,
				type: "file",
				accept: ".csv,.json,.txt,text/csv,application/json,text/plain",
				className: "hidden",
				onChange: handleImport
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				ref: contactsFileInputRef,
				type: "file",
				accept: ".vcf,.csv,text/vcard,text/x-vcard,text/csv",
				className: "hidden",
				onChange: handleContactsFileImport
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-xl font-bold text-[#08246B] dark:text-white",
						children: t("settings.title")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
						children: uiLang === "am" ? "መለያዎን፣ ምርጫዎችን፣ ማንቂያዎችን እና ምትኬን ያስተዳድሩ" : "Manage your account, preferences, alerts, and local backups"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					role: "group",
					"aria-label": t("settings.uiLanguageTitle"),
					className: "inline-flex items-center p-0.5 rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] shrink-0",
					children: ["en", "am"].map((lang) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							triggerHaptic("tap");
							setUiLang(lang);
						},
						className: `min-h-[32px] px-2.5 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap transition-colors ${uiLang === lang ? "bg-[#FF6A00] text-white" : "text-[#4B5563] dark:text-[var(--dark-text-secondary)]"}`,
						children: lang === "en" ? "EN" : "አማርኛ"
					}, lang))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-5 space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start gap-3.5 min-w-0",
					children: [activeAccount ? effectivePhotoUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: effectivePhotoUrl,
						alt: effectiveDisplayName,
						referrerPolicy: "no-referrer",
						decoding: "async",
						className: "w-14 h-14 rounded-full object-cover border-2 border-[#FF6A00]/30 shrink-0"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-14 h-14 rounded-full bg-[#FF6A00] text-white text-lg font-bold flex items-center justify-center shrink-0",
						children: firstGraphemes(effectiveDisplayName, 1).toLocaleUpperCase()
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-14 h-14 rounded-full bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cloud, { size: 24 })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex-1 min-w-0 space-y-1",
						children: authLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-base font-bold text-[#08246B] dark:text-white leading-snug",
							children: "Checking account..."
						}) : activeAccount ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-baseline gap-x-2 gap-y-0.5 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-base font-bold text-[#08246B] dark:text-white leading-snug break-words",
									children: effectiveDisplayName
								}), userPhone ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs font-mono font-semibold tabular-nums text-[#FF6A00] leading-snug",
									children: ["· ", userPhone]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										triggerHaptic("tap");
										onOpenProfileEdit?.();
									},
									className: "text-xs font-medium text-[#FF6A00] hover:underline",
									children: "· Add phone number"
								})]
							}),
							userBio ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-[#08246B]/85 dark:text-white/85 leading-relaxed break-words line-clamp-2",
								children: userBio
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-[#8A93A0] dark:text-[var(--dark-text-muted)] leading-snug",
								children: "Add a short bio so friends recognize you on Call ID."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug pt-0.5 break-words",
								children: [syncStatus === "syncing" ? "Syncing..." : syncStatus === "offline" ? "Offline · Saved on device" : syncStatus === "error" ? "Sync attention needed" : lastSyncedAt ? `Synced ${formatTime(lastSyncedAt)}` : "Cloud sync active", activeAccount.email ? ` · ${activeAccount.email}` : ""]
							})
						] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-base font-bold text-[#08246B] dark:text-white leading-snug",
							children: isGuest ? "Guest Mode (Sample Preview)" : "Sign in required"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs leading-relaxed text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
							children: isGuest ? "Preview mode. Sign in to import calls & sync settings." : "Sign in to access your private calls and settings."
						})] })
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "pt-3.5 border-t border-[#DDE4EA] dark:border-[var(--dark-border)]",
					children: activeAccount ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									triggerHaptic("tap");
									onOpenProfileEdit?.();
								},
								className: "min-h-[44px] px-3.5 py-2 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-xs font-semibold text-white flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, { size: 14 }), "Edit profile"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => void handleShareMyContact(),
								className: "min-h-[44px] px-3.5 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, {
									size: 14,
									className: "text-[#FF6A00]"
								}), "Share contact"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => onHardRefresh ? void onHardRefresh() : void syncNow(),
								disabled: syncStatus === "syncing" || isHardRefreshing,
								className: "min-h-[44px] px-3.5 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] disabled:opacity-50 flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
									size: 14,
									className: syncStatus === "syncing" || isHardRefreshing ? "animate-spin" : ""
								}), isHardRefreshing ? "Refreshing..." : "Sync now"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => void signOutAccount(),
								className: "min-h-[44px] px-3.5 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#DC2626] dark:text-[#F28B82] hover:bg-[#DC2626]/10 flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { size: 14 }), "Sign out"]
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: authLoading,
								onClick: () => openAuthPrompt("signin"),
								className: "min-h-[44px] px-4 py-2 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] disabled:opacity-50 text-xs font-semibold text-white flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogIn, { size: 15 }), "Login"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: authLoading,
								onClick: () => openAuthPrompt("signup"),
								className: "min-h-[44px] px-3.5 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] disabled:opacity-50 flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { size: 15 }), "Create Account"]
							}),
							isGuest && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: exitGuestMode,
								className: "min-h-[44px] px-3.5 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white whitespace-nowrap shrink-0 transition-colors",
								children: "Exit Guest"
							})
						]
					})
				})]
			}),
			!isGuest && activeAccount && (() => {
				const topContact = topContactStatuses[0] ?? null;
				const activeContactCount = topContactStatuses.filter((c) => c.currentStreak > 0).length;
				const milestoneContactsCount = topContactStatuses.filter((c) => c.longestStreak >= 3).length;
				const topContactName = topContact ? formatDisplayNameOrPhone(topContact.displayName, topContact.number) : "";
				const scoreMatchesSearch = isSearching && ("general score & badges streaks points badges".includes(normalizedQuery) || sectionSummaries.score_badges.toLowerCase().includes(normalizedQuery));
				const isScoreOpen = scoreMatchesSearch || expandedSettingsSections.includes("score_badges");
				if (isSearching && !scoreMatchesSearch) return null;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] overflow-hidden",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							if (isSearching) {
								setSettingsQuery("");
								if (!expandedSettingsSections.includes("score_badges")) setExpandedSettingsSections([...expandedSettingsSections, "score_badges"]);
								return;
							}
							toggleSection("score_badges");
						},
						"aria-expanded": isScoreOpen,
						"aria-controls": "settings-section-score_badges",
						className: "w-full min-h-[60px] px-4 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-[#F8FAFC] dark:hover:bg-[var(--dark-elevated-60)] transition-colors",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3 min-w-0 flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-9 h-9 rounded-xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { size: 18 })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-sm font-semibold text-[#08246B] dark:text-white leading-snug break-words",
									children: "General Score & Badges"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-words tabular-nums",
									children: sectionSummaries.score_badges
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
							size: 17,
							className: `text-[#4B5563] dark:text-[var(--dark-text-secondary)] shrink-0 transition-transform duration-200 ${isScoreOpen ? "rotate-180 text-[#FF6A00]" : ""}`
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
						initial: false,
						children: isScoreOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
							id: "settings-section-score_badges",
							initial: prefersReducedMotion ? { opacity: 0 } : {
								opacity: 0,
								height: 0
							},
							animate: prefersReducedMotion ? { opacity: 1 } : {
								opacity: 1,
								height: "auto"
							},
							exit: prefersReducedMotion ? { opacity: 0 } : {
								opacity: 0,
								height: 0
							},
							transition: {
								duration: prefersReducedMotion ? .1 : .2,
								ease: [
									.22,
									1,
									.36,
									1
								]
							},
							className: "overflow-hidden",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "px-4 sm:px-5 pb-5 pt-3 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] space-y-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
											children: "Stored locally in IndexedDB · East Africa Time (UTC+3)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "w-full sm:w-auto min-w-0 flex flex-wrap items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => {
													triggerHaptic("tap");
													const rebuilt = rebuildScore();
													showNotice(`Score rebuilt: ${rebuilt} pts.`, "success");
												},
												className: "min-h-[38px] px-3 py-1.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center gap-1.5 whitespace-nowrap transition-colors",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
													size: 13,
													className: "text-[#FF6A00]"
												}), "Rebuild"]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => {
													triggerHaptic("tap");
													setAchievementsTab("general");
													setAchievementsOpen(true);
												},
												className: "min-h-[38px] px-3.5 py-1.5 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-xs font-semibold text-white flex items-center gap-1.5 whitespace-nowrap transition-colors",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { size: 14 }), "View History & Badges"]
											})]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-3 gap-2.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3 text-center",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-lg font-mono font-bold tabular-nums text-[#FF6A00]",
													children: score
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[11px] font-semibold text-[#08246B] dark:text-white",
													children: "General Score (pts)"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3 text-center",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-lg font-mono font-bold tabular-nums text-[#08246B] dark:text-white flex items-center justify-center gap-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, {
														size: 15,
														className: "text-[#FF6A00]"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [effectiveStreaks.currentStreak, "d"] })]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
													children: [
														"Daily Streak (Best ",
														effectiveStreaks.longestStreak,
														"d)"
													]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3 text-center",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-lg font-mono font-bold tabular-nums text-[#10B981]",
													children: [
														badges.length,
														"/",
														BADGE_DEFINITIONS.length
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
													children: "General Badges"
												})]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-2 sm:grid-cols-3 gap-2",
										children: BADGE_DEFINITIONS.map((def) => {
											const earned = badges.some((b) => b.id === def.id);
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: `rounded-xl border px-3 py-2 flex items-center gap-2 min-w-0 ${earned ? "bg-[#FFF0E6]/65 dark:bg-[#FF6A00]/12 border-[#FF6A00]/40 text-[#08246B] dark:text-white" : "bg-[#EEF2F6]/60 dark:bg-[var(--dark-canvas)] border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#4B5563] dark:text-[var(--dark-text-secondary)] opacity-75"}`,
												children: [earned ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, {
													size: 14,
													className: "text-[#FF6A00] shrink-0"
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
													size: 13,
													className: "text-[#8A93A0] shrink-0"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "min-w-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-xs font-semibold leading-snug break-words",
														children: def.title
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-[10px] leading-snug break-words opacity-80",
														children: def.requirementLabel
													})]
												})]
											}, def.id);
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "pt-3 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] flex flex-wrap items-center justify-between gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-start gap-2.5 min-w-0 flex-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "w-8 h-8 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] text-[#FF6A00] flex items-center justify-center shrink-0 mt-0.5",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { size: 15 })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs font-semibold text-[#08246B] dark:text-white",
													children: "Contact Streaks & Badges"
												}), topContact ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums leading-snug break-words",
													children: [
														"Status with ",
														topContactName,
														":",
														" ",
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "font-semibold text-[#FF6A00]",
															children: topContact.statusHeadline
														}),
														" ",
														"· ",
														topContact.contactScore,
														" pts · ",
														activeContactCount,
														" active ·",
														" ",
														milestoneContactsCount,
														" reached 3d+"
													]
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
													children: "Connect with any contact on consecutive EAT days to unlock 3d–365d badges."
												})]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												triggerHaptic("tap");
												setAchievementsTab("contacts");
												setAchievementsOpen(true);
											},
											className: "min-h-[38px] px-3 py-1.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors tabular-nums",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, {
												size: 13,
												className: "text-[#FF6A00]"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
												"Contact Streaks (",
												topContactStatuses.length,
												")"
											] })]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
										children: [
											"+",
											POINTS_CONFIG.DAILY_FIRST_OPEN,
											" daily open · +",
											POINTS_CONFIG.QUICK_MISSED_CALLBACK,
											" quick callback · +",
											POINTS_CONFIG.CALL_TAG_OR_NOTE,
											" tag/note · +",
											POINTS_CONFIG.STREAK_MILESTONE_BONUS,
											" streaks"
										]
									})
								]
							})
						}, "section-body-score_badges")
					})]
				});
			})(),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative flex-1 min-w-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
							size: 15,
							className: "absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8A93A0] pointer-events-none"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "search",
							value: settingsQuery,
							onChange: (e) => setSettingsQuery(e.target.value),
							placeholder: t("settings.searchPlaceholder"),
							"aria-label": t("settings.searchPlaceholder"),
							className: "w-full min-h-[42px] pl-9 pr-9 py-2 rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white placeholder:text-[#8A93A0] dark:placeholder:text-[var(--dark-text-muted)] focus:outline-none focus:border-[#FF6A00]"
						}),
						settingsQuery && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setSettingsQuery(""),
							"aria-label": "Clear settings search",
							className: "absolute right-1.5 top-1/2 -translate-y-1/2 min-h-[32px] min-w-[32px] flex items-center justify-center text-[#8A93A0] hover:text-[#08246B] dark:hover:text-white",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 14 })
						})
					]
				}), (expandedSettingsSections.length > 0 || isSearching) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => {
						triggerHaptic("tap");
						setSettingsQuery("");
						setExpandedSettingsSections([]);
					},
					className: "min-h-[42px] px-3.5 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-xs font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] whitespace-nowrap shrink-0 transition-colors",
					children: "Collapse all"
				})]
			}),
			visibleSections.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-6 text-center space-y-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-semibold text-[#08246B] dark:text-white",
					children: "No matching settings"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
					children: "Try searching for PIN, SIM, reminders, calendar, backup, or updates."
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-2.5",
				children: visibleSections.map((sec) => {
					const Icon = sec.icon;
					const isOpen = isSearching || expandedSettingsSections.includes(sec.id);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] overflow-hidden",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								if (isSearching) {
									setSettingsQuery("");
									if (!expandedSettingsSections.includes(sec.id)) setExpandedSettingsSections([...expandedSettingsSections, sec.id]);
									return;
								}
								toggleSection(sec.id);
							},
							"aria-expanded": isOpen,
							"aria-controls": `settings-section-${sec.id}`,
							className: "w-full min-h-[60px] px-4 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-[#F8FAFC] dark:hover:bg-[var(--dark-elevated-60)] transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3 min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-9 h-9 rounded-xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { size: 17 })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "text-sm font-semibold text-[#08246B] dark:text-white leading-snug break-words",
										children: t(sec.titleKey)
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-words tabular-nums",
										children: sectionSummaries[sec.id]
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
								size: 17,
								className: `text-[#4B5563] dark:text-[var(--dark-text-secondary)] shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180 text-[#FF6A00]" : ""}`
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
							initial: false,
							children: isOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
								id: `settings-section-${sec.id}`,
								initial: prefersReducedMotion ? { opacity: 0 } : {
									opacity: 0,
									height: 0
								},
								animate: prefersReducedMotion ? { opacity: 1 } : {
									opacity: 1,
									height: "auto"
								},
								exit: prefersReducedMotion ? { opacity: 0 } : {
									opacity: 0,
									height: 0
								},
								transition: {
									duration: prefersReducedMotion ? .1 : .2,
									ease: [
										.22,
										1,
										.36,
										1
									]
								},
								className: "overflow-hidden",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "px-4 sm:px-5 pb-5 pt-3 border-t border-[#DDE4EA] dark:border-[var(--dark-border)]",
									children: renderSectionBody(sec.id)
								})
							}, `section-body-${sec.id}`)
						})]
					}, sec.id);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImportPreviewModal, {
				pending: pendingImport,
				onClose: () => setPendingImport(null),
				onConfirm: handleConfirmImport
			}),
			achievementsOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
				fallback: null,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AchievementsModal, {
					open: achievementsOpen,
					onClose: () => setAchievementsOpen(false),
					initialTab: achievementsTab,
					onSelectContact
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PrivacyPolicyModal, {
				open: privacyPolicyOpen,
				onClose: () => setPrivacyPolicyOpen(false)
			})
		]
	});
}
export { SettingsTab_exports as n, SettingsTab as t };
