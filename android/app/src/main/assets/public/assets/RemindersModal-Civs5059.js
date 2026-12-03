import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { $ as PhoneIncoming, $t as Clock, An as require_react, Gt as Download, H as Search, Q as PhoneMissed, S as Trash2, Vt as FileDown, Y as Phone, Yt as Copy, bn as BellRing, cn as CheckCheck, dt as MessageSquare, h as UserCheck, hn as Cake, in as ChevronRight, ln as ChartColumn, n as X, on as ChevronDown, q as Plus, sn as Check, xn as BellOff, yn as Bell } from "./vendor-icons-DkXSjauP.js";
import { n as require_react_dom } from "./vendor-react-DJT9Yrwq.js";
import { f as require_jsx_runtime, t as motion } from "./vendor-motion-TnwEVXu1.js";
import { n as AnimatePresence, t as useReducedMotion } from "./use-reduced-motion-CelCPAVA.js";
import { A as ContactAvatar, D as QuickReplyModal, E as SimpleScheduleTimePicker, M as CategoryPanel, N as CategoryTabs, R as FlaticonIcon, f as downloadTextFile, k as CustomSelect } from "./index-6dL4IE0d.js";
import { C as quietContactsAnalysis, D as formatDisplayNameOrPhone, G as getContactKey, It as getEthiopianMonthName, K as getFrequentAndLongCallers, Lt as getHolidaysInGregorianYearOrUpcoming, Ot as buildBirthdayWish, R as DEFAULT_RELATIONSHIP_TAGS, T as triageUnreturnedMissedCalls, Xt as formatEtb, _ as buildPeriodReport, _n as openBatteryOptimizationSettings, b as formatReportClipboard, bt as formatDateTime, kt as buildHolidayWish, mn as isNativeCapacitor, n as useCalls, q as getUpcomingContactEvents, vn as openExactAlarmSettings, x as getEatWeekKey, xt as formatDuration, y as findLongGapReturnCalls } from "./CallsContext-DgoWYCJ-.js";
import { t as exportCallHistoryPdfReport } from "./pdfExport-BuVY1lja.js";
import { i as formatScheduledLabel, o as parseDateTimeLocalValue, r as formatScheduledCountdown, s as toDateTimeLocalValue, t as buildScheduledCallIcs } from "./schedule-DSIY470d.js";
import { r as useBackHandler } from "./backNavigation-CCWT4frs.js";
import { t as useLockBodyScroll } from "./useLockBodyScroll-DsbGnCTG.js";
// src/components/RemindersModal.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_react_dom = require_react_dom();
var import_jsx_runtime = require_jsx_runtime();
var REMINDERS_META = {
	action: {
		title: "Follow-ups & Scheduled Callbacks",
		description: "Scheduled callback reminders and unreturned missed calls"
	},
	wishes: {
		title: "Birthdays & Holiday Wishes",
		description: "Upcoming birthdays, special events, and Ethiopian holiday greetings"
	},
	quiet: {
		title: "Quiet Contacts",
		description: "Frequent callers you have not spoken with recently"
	},
	reports: {
		title: "Weekly & Monthly Reports",
		description: "Talk-time, direction split, airtime spend, and PDF export"
	}
};
function RemindersModal({ open, onClose, onCallBack, onSelectContact, initialCategory = "action" }) {
	const { calls, contacts, favorites, scheduledCalls, tariffs, simLabels, calendarPrefs, reminderPrefs, alertTypePrefs, isAlertsSnoozedToday, snoozeAlertsForToday, resumeSnoozedAlertsToday, readAlertSet, markAllAlertsRead, dismissedMissedIds, mutedAlertKeys, mutedAlertSet, muteAlertKey, unmuteAlertKey, dismissMissedCall, dismissLongGapCall, scheduleCall, completeScheduledCall, snoozeScheduledCall, removeScheduledCall, notificationsEnabled, setNotificationsEnabled, notificationPermission, requestAlertPermissions, nativeAlarmReliability, refreshNativeAlarmReliability, sentWishes, snoozedQuietUntil, snoozeQuietContact, reconnectProgress, recordQuietReconnect, openWishComposer, showNotice } = useCalls();
	useLockBodyScroll(open);
	const prefersReducedMotion = useReducedMotion();
	const [activeCategory, setActiveCategory] = (0, import_react.useState)("action");
	const [recipientFilter, setRecipientFilter] = (0, import_react.useState)("all");
	const [wishSearch, setWishSearch] = (0, import_react.useState)("");
	const [selectedHolidayId, setSelectedHolidayId] = (0, import_react.useState)("");
	const [newSchedOpen, setNewSchedOpen] = (0, import_react.useState)(false);
	const [schedContactQuery, setSchedContactQuery] = (0, import_react.useState)("");
	const [schedNumber, setSchedNumber] = (0, import_react.useState)("");
	const [schedName, setSchedName] = (0, import_react.useState)("");
	const [schedAt, setSchedAt] = (0, import_react.useState)(() => toDateTimeLocalValue(Date.now() + 36e5));
	const [schedNote, setSchedNote] = (0, import_react.useState)("");
	const [exportingPdf, setExportingPdf] = (0, import_react.useState)(false);
	const [quietFilter, setQuietFilter] = (0, import_react.useState)("all");
	const [showAllQuiet, setShowAllQuiet] = (0, import_react.useState)(false);
	const [dormantOpen, setDormantOpen] = (0, import_react.useState)(false);
	const [openSnoozeKey, setOpenSnoozeKey] = (0, import_react.useState)(null);
	const [mutedUndo, setMutedUndo] = (0, import_react.useState)(null);
	const [quickReplyTarget, setQuickReplyTarget] = (0, import_react.useState)(null);
	const [swipeState, setSwipeState] = (0, import_react.useState)(null);
	const swipeStartRef = (0, import_react.useRef)(null);
	const bodyScrollRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		if (open) {
			setActiveCategory(initialCategory);
			setOpenSnoozeKey(null);
			setShowAllQuiet(false);
			setDormantOpen(false);
			setMutedUndo(null);
			setSwipeState(null);
			if (isNativeCapacitor()) refreshNativeAlarmReliability();
		}
	}, [
		open,
		initialCategory,
		refreshNativeAlarmReliability
	]);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		const onKey = (e) => {
			if (e.key === "Escape") onClose();
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [open, onClose]);
	(0, import_react.useEffect)(() => {
		if (bodyScrollRef.current) bodyScrollRef.current.scrollTop = 0;
	}, [activeCategory, open]);
	useBackHandler({
		id: "reminders-modal",
		active: open,
		priority: 45,
		onBack: onClose
	});
	useBackHandler({
		id: "reminders-new-schedule-form",
		active: open && newSchedOpen,
		priority: 48,
		onBack: () => setNewSchedOpen(false),
		hasUnsavedChanges: () => Boolean(schedNumber.trim() || schedName.trim() || schedNote.trim()),
		unsavedMessage: "You have an unsaved scheduled call draft. Discard it and go back?"
	});
	const pendingScheduled = (0, import_react.useMemo)(() => {
		if (!open) return [];
		return scheduledCalls.filter((s) => s.status === "pending" && !mutedAlertSet.has(`sched:${s.id}`)).sort((a, b) => a.scheduledFor - b.scheduledFor);
	}, [
		open,
		scheduledCalls,
		mutedAlertSet
	]);
	const upcomingHolidays = (0, import_react.useMemo)(() => {
		if (!open) return [];
		return getHolidaysInGregorianYearOrUpcoming(/* @__PURE__ */ new Date(), Math.max(365, reminderPrefs.eventLeadDays), calendarPrefs.defaultLang).filter((h) => !mutedAlertSet.has(`holiday:${h.key}`));
	}, [
		open,
		reminderPrefs.eventLeadDays,
		calendarPrefs.defaultLang,
		mutedAlertSet
	]);
	const upcomingEvents = (0, import_react.useMemo)(() => {
		if (!open) return [];
		return getUpcomingContactEvents(contacts, calls, Math.max(14, reminderPrefs.eventLeadDays)).filter((evt) => !mutedAlertSet.has(`bday:${evt.contactKey}`));
	}, [
		open,
		contacts,
		calls,
		reminderPrefs.eventLeadDays,
		mutedAlertSet
	]);
	const frequentAndLong = (0, import_react.useMemo)(() => {
		if (!open || activeCategory !== "wishes") return [];
		return getFrequentAndLongCallers(calls, contacts);
	}, [
		open,
		activeCategory,
		calls,
		contacts
	]);
	const quietAnalysis = (0, import_react.useMemo)(() => {
		if (!open) return {
			active: [],
			dormant: []
		};
		const now = /* @__PURE__ */ new Date();
		const nowMs = now.getTime();
		const analysis = quietContactsAnalysis(calls, {
			now,
			contacts,
			favorites: Array.from(favorites),
			maxIntervalDays: reminderPrefs.quietContactDays
		});
		return {
			active: analysis.active.filter((q) => {
				const snoozedUntil = snoozedQuietUntil[q.contactKey] ?? 0;
				return !mutedAlertSet.has(`quiet:${q.contactKey}`) && snoozedUntil <= nowMs;
			}),
			dormant: analysis.dormant.filter((q) => !mutedAlertSet.has(`quiet:${q.contactKey}`))
		};
	}, [
		open,
		calls,
		contacts,
		favorites,
		reminderPrefs.quietContactDays,
		mutedAlertSet,
		snoozedQuietUntil
	]);
	const quiet = quietAnalysis.active;
	const quietCategoryCounts = (0, import_react.useMemo)(() => {
		if (!open || activeCategory !== "quiet") return {
			all: quiet.length,
			family: 0,
			friends: 0,
			business: 0
		};
		let family = 0;
		let friends = 0;
		let business = 0;
		quiet.forEach((q) => {
			const lower = q.tag.trim().toLowerCase();
			if (lower.includes("family")) family += 1;
			else if (lower.includes("friend")) friends += 1;
			else if (lower.includes("business") || lower.includes("work") || lower.includes("coworker")) business += 1;
		});
		return {
			all: quiet.length,
			family,
			friends,
			business
		};
	}, [
		open,
		activeCategory,
		quiet
	]);
	const filteredQuiet = (0, import_react.useMemo)(() => {
		if (!open || activeCategory !== "quiet") return [];
		if (quietFilter === "all") return quiet;
		return quiet.filter((q) => {
			const lower = q.tag.trim().toLowerCase();
			if (quietFilter === "family") return lower.includes("family");
			if (quietFilter === "friends") return lower.includes("friend");
			return lower.includes("business") || lower.includes("work") || lower.includes("coworker");
		});
	}, [
		open,
		activeCategory,
		quiet,
		quietFilter
	]);
	const displayedQuiet = (0, import_react.useMemo)(() => {
		if (!open || activeCategory !== "quiet") return [];
		return showAllQuiet ? filteredQuiet : filteredQuiet.slice(0, 5);
	}, [
		open,
		activeCategory,
		filteredQuiet,
		showAllQuiet
	]);
	const currentYear = (/* @__PURE__ */ new Date()).getFullYear();
	const weekKey = getEatWeekKey();
	const weeklyGoal = Math.max(1, Math.min(14, Math.round(reminderPrefs.weeklyReconnectGoal ?? 3)));
	const weeklyContactedCount = reconnectProgress.weekKey === weekKey ? reconnectProgress.contactedKeys.length : 0;
	const hasSentWishThisYear = (cKey, occKey) => sentWishes.some((w) => w.contactKey === cKey && w.occasionKey === occKey && w.year === currentYear);
	const unreturnedTriaged = (0, import_react.useMemo)(() => {
		if (!open) return [];
		return triageUnreturnedMissedCalls(calls, dismissedMissedIds, favorites).filter((item) => !mutedAlertSet.has(`missed:${item.contactKey}`));
	}, [
		open,
		calls,
		dismissedMissedIds,
		favorites,
		mutedAlertSet
	]);
	const unreturned = (0, import_react.useMemo)(() => unreturnedTriaged.map((item) => item.latest), [unreturnedTriaged]);
	const longGapReturnCalls = (0, import_react.useMemo)(() => {
		if (!open || alertTypePrefs.longGapCalls === false) return [];
		return findLongGapReturnCalls(calls, {
			contacts,
			favorites: Array.from(favorites),
			minGapDays: alertTypePrefs.longGapDays ?? 30,
			maxAgeDays: 7
		}).filter((item) => !dismissedMissedIds.has(`longgap:${item.id}`) && !mutedAlertSet.has(`longgap:${item.contactKey}`));
	}, [
		open,
		alertTypePrefs.longGapCalls,
		alertTypePrefs.longGapDays,
		calls,
		contacts,
		favorites,
		dismissedMissedIds,
		mutedAlertSet
	]);
	const weekly = (0, import_react.useMemo)(() => open && activeCategory === "reports" ? buildPeriodReport(calls, "weekly", tariffs, /* @__PURE__ */ new Date()) : null, [
		open,
		activeCategory,
		calls,
		tariffs
	]);
	const monthly = (0, import_react.useMemo)(() => open && activeCategory === "reports" ? buildPeriodReport(calls, "monthly", tariffs, /* @__PURE__ */ new Date()) : null, [
		open,
		activeCategory,
		calls,
		tariffs
	]);
	const allActiveAlertKeys = (0, import_react.useMemo)(() => {
		if (!open) return [];
		const keys = [];
		longGapReturnCalls.forEach((item) => keys.push(`longgap:${item.id}`));
		unreturned.forEach((m) => keys.push(`missed:${m.id}`));
		pendingScheduled.forEach((s) => keys.push(`sched:${s.id}:${s.scheduledFor}`));
		upcomingEvents.forEach((e) => keys.push(`bday:${e.id}:${e.daysUntil}`));
		upcomingHolidays.forEach((h) => keys.push(`holiday:${h.key}:${h.daysUntil}`));
		return keys;
	}, [
		open,
		longGapReturnCalls,
		unreturned,
		pendingScheduled,
		upcomingEvents,
		upcomingHolidays
	]);
	const unreadAlertKeys = (0, import_react.useMemo)(() => {
		if (!open) return [];
		return allActiveAlertKeys.filter((k) => !readAlertSet.has(k));
	}, [
		open,
		allActiveAlertKeys,
		readAlertSet
	]);
	const unifiedContacts = (0, import_react.useMemo)(() => {
		if (!open || activeCategory !== "wishes") return [];
		const byKey = /* @__PURE__ */ new Map();
		frequentAndLong.forEach((caller) => {
			const reasonLabel = caller.reason === "both" ? "Frequent & long-time caller" : caller.reason === "frequent" ? "Frequent caller" : "Long-time caller";
			byKey.set(caller.key, {
				key: caller.key,
				number: caller.number,
				name: caller.name,
				tag: caller.tag,
				count: caller.count,
				duration: caller.duration,
				isSaved: Boolean(contacts[caller.key]),
				subtitle: `${caller.count} calls · ${formatDuration(caller.duration)} · ${reasonLabel}`
			});
		});
		Object.values(contacts).forEach((profile) => {
			const existing = byKey.get(profile.key);
			if (existing) {
				existing.name = profile.name || existing.name;
				existing.tag = profile.tag || existing.tag;
				existing.number = profile.number || existing.number;
				existing.isSaved = true;
			} else byKey.set(profile.key, {
				key: profile.key,
				number: profile.number,
				name: profile.name,
				tag: profile.tag,
				count: 0,
				duration: 0,
				isSaved: true,
				subtitle: "Saved contact"
			});
		});
		return [...byKey.values()].sort((a, b) => {
			if (a.isSaved !== b.isSaved) return a.isSaved ? -1 : 1;
			if (b.count !== a.count) return b.count - a.count;
			return a.name.localeCompare(b.name);
		});
	}, [
		open,
		activeCategory,
		frequentAndLong,
		contacts
	]);
	const filteredWishRecipients = (0, import_react.useMemo)(() => {
		if (!open || activeCategory !== "wishes") return [];
		const q = wishSearch.trim().toLowerCase();
		return unifiedContacts.filter((item) => {
			if (recipientFilter !== "all" && item.tag.toLowerCase() !== recipientFilter.toLowerCase()) return false;
			if (!q) return true;
			return item.name.toLowerCase().includes(q) || item.number.toLowerCase().includes(q) || item.tag.toLowerCase().includes(q);
		});
	}, [
		open,
		activeCategory,
		unifiedContacts,
		recipientFilter,
		wishSearch
	]);
	const filteredScheduleContacts = (0, import_react.useMemo)(() => {
		if (!open || !newSchedOpen) return [];
		const q = schedContactQuery.trim().toLowerCase();
		const list = Object.values(contacts).sort((a, b) => a.name.localeCompare(b.name));
		if (!q) return list;
		return list.filter((c) => c.name.toLowerCase().includes(q) || c.number.toLowerCase().includes(q) || c.tag.toLowerCase().includes(q));
	}, [
		open,
		newSchedOpen,
		contacts,
		schedContactQuery
	]);
	const holidayUid = (h) => `${h.key}-${h.ethiopian.year}-${h.ethiopian.month}-${h.ethiopian.day}`;
	const activeHoliday = upcomingHolidays.find((h) => holidayUid(h) === selectedHolidayId) ?? upcomingHolidays[0] ?? null;
	const copyText = async (text, message) => {
		try {
			await navigator.clipboard.writeText(text);
			showNotice(message);
		} catch {
			showNotice("Clipboard unavailable in this browser.");
		}
	};
	const handleAlertAction = async () => {
		let permission = notificationPermission;
		if (permission !== "granted") {
			permission = await requestAlertPermissions();
			if (permission !== "granted") return;
		}
		setNotificationsEnabled(true);
		showNotice("Alerts enabled.", "success");
	};
	const categories = [
		{
			key: "action",
			label: "Follow-ups",
			icon: Clock,
			count: longGapReturnCalls.length + unreturned.length + pendingScheduled.length
		},
		{
			key: "wishes",
			label: "Wishes",
			flaticon: "fi-rr-gift",
			count: upcomingEvents.length + upcomingHolidays.length
		},
		{
			key: "quiet",
			label: "Quiet",
			icon: UserCheck,
			count: quiet.length
		},
		{
			key: "reports",
			label: "Reports",
			icon: ChartColumn
		}
	];
	const activeMeta = REMINDERS_META[activeCategory];
	const modalContent = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		initial: { opacity: 0 },
		animate: { opacity: 1 },
		exit: { opacity: 0 },
		transition: { duration: prefersReducedMotion ? .08 : .12 },
		className: "fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#08246B]/55 dark:bg-black/75 p-0 sm:p-4 overscroll-contain",
		onClick: onClose,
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
			className: "w-full sm:max-w-2xl rounded-t-3xl sm:rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] flex flex-col h-[84dvh] sm:h-[640px] max-h-[90dvh] overflow-hidden shadow-xl",
			onClick: (e) => e.stopPropagation(),
			role: "dialog",
			"aria-modal": "true",
			"aria-label": "Notifications, Wishes, Follow-ups, and Reports",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "shrink-0 p-5 pb-3.5 border-b border-[#DDE4EA] dark:border-[var(--dark-border)] space-y-3.5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2.5 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-9 h-9 rounded-xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 flex items-center justify-center text-[#FF6A00] shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { size: 18 })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-base font-semibold text-[#08246B] dark:text-white",
									children: "Wishes & Alerts"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-words",
									children: activeMeta.description
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1.5 shrink-0",
							children: [(notificationPermission !== "granted" || !notificationsEnabled) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => void handleAlertAction(),
								className: "min-h-[38px] px-3 py-1.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] whitespace-nowrap shrink-0",
								children: "Allow alerts"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: onClose,
								"aria-label": "Close notifications",
								className: "min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 18 })
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap items-center justify-between gap-2",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: unreadAlertKeys.length === 0,
								onClick: () => markAllAlertsRead(allActiveAlertKeys),
								className: "min-h-[34px] px-2.5 py-1 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[11px] font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] disabled:opacity-45 flex items-center gap-1.5 whitespace-nowrap transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckCheck, {
									size: 13,
									className: "text-[#FF6A00]"
								}), unreadAlertKeys.length > 0 ? `Mark all as read (${unreadAlertKeys.length})` : "All read"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => isAlertsSnoozedToday ? resumeSnoozedAlertsToday() : snoozeAlertsForToday(),
								className: `min-h-[34px] px-2.5 py-1 rounded-xl border text-[11px] font-semibold flex items-center gap-1.5 whitespace-nowrap transition-colors ${isAlertsSnoozedToday ? "bg-[#FF6A00] border-[#FF6A00] text-white" : "border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#08246B] dark:text-white hover:border-[#FF6A00]"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellOff, { size: 13 }), isAlertsSnoozedToday ? "Snoozed today · Resume" : "Snooze for today"]
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryTabs, {
						items: categories,
						activeKey: activeCategory,
						onChange: setActiveCategory,
						ariaLabel: "Wishes and alerts categories",
						variant: "inset"
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				ref: bodyScrollRef,
				className: "flex-1 min-h-0 overflow-y-auto overscroll-contain p-5 pb-[calc(1.5rem+var(--ca-inset-bottom))] sm:pb-5",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CategoryPanel, {
					activeKey: activeCategory,
					label: activeMeta.title,
					transitionStyle: "fade",
					className: "space-y-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "pb-2 border-b border-[#DDE4EA]/70 dark:border-[var(--dark-border)]",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-sm font-bold text-[#08246B] dark:text-white",
								children: activeMeta.title
							})
						}),
						activeCategory === "wishes" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cake, {
									size: 15,
									className: "text-[#FF6A00]"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
									className: "text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
									children: [
										"Upcoming birthdays & events (",
										upcomingEvents.length,
										")"
									]
								})]
							}), upcomingEvents.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-[#8A93A0] dark:text-[var(--dark-text-muted)] py-3 border-y border-[#DDE4EA] dark:border-[var(--dark-border)]",
								children: "No upcoming birthdays or events in the next 45 days. Import phone contacts (.vcf) or tap any caller to add their birthday."
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "divide-y divide-[#DDE4EA] dark:divide-[var(--dark-border)] border-y border-[#DDE4EA] dark:border-[var(--dark-border)]",
								children: upcomingEvents.map((evt) => {
									const display = formatDisplayNameOrPhone(evt.name, evt.number);
									const wish = buildBirthdayWish(evt.name, evt.title, evt.tag, calendarPrefs.defaultLang);
									const openedThisYear = hasSentWishThisYear(evt.contactKey, evt.id);
									const profile = contacts[evt.contactKey];
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "py-3 flex flex-wrap items-center justify-between gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												onClose();
												onSelectContact(evt.number);
											},
											className: "min-w-0 text-left space-y-0.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-center gap-1.5",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-sm font-semibold text-[#08246B] dark:text-white leading-snug break-words",
														children: display
													}),
													evt.tag && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-xs font-medium text-[#FF6A00]",
														children: evt.tag
													}),
													openedThisYear && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "inline-flex items-center gap-0.5 rounded bg-emerald-500/12 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700 dark:text-emerald-300",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 10 }),
															"Opened · ",
															currentYear
														]
													})
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums",
												children: [
													evt.title,
													" ·",
													" ",
													evt.calendar === "ethiopian" ? `${getEthiopianMonthName(evt.month, "english")} ${evt.day} EC` : `${evt.month}/${evt.day} GC`,
													" ",
													"·",
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-semibold text-[#FF6A00]",
														children: evt.isToday ? "Today!" : `In ${evt.daysUntil} days`
													})
												]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1.5 shrink-0",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => void copyText(wish, `Copied wish for ${display}.`),
													"aria-label": `Copy wish for ${display}`,
													className: "min-h-[38px] px-2.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center gap-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { size: 13 }), "Copy"]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => openWishComposer({
														contactNumber: evt.number,
														contactName: display,
														contactKey: evt.contactKey,
														tag: evt.tag,
														occasionType: "birthday",
														occasionKey: evt.id,
														occasionName: evt.title,
														telegramUsername: profile?.telegramUsername,
														instagramUsername: profile?.instagramUsername
													}),
													className: "min-h-[38px] px-2.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center gap-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, {
														size: 13,
														className: "text-[#FF6A00]"
													}), "Wish"]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => onCallBack(evt.number),
													className: "min-h-[38px] px-2.5 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-white text-xs font-semibold flex items-center gap-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { size: 13 }), "Call"]
												})
											]
										})]
									}, evt.id);
								})
							})]
						}),
						activeCategory === "wishes" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlaticonIcon, {
											name: "fi-rr-calendar-star",
											className: "text-[15px] text-[#FF6A00]"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
											className: "text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
											children: [
												"Ethiopian holiday wishes (",
												filteredWishRecipients.length,
												")"
											]
										})]
									}), upcomingHolidays.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomSelect, {
										ariaLabel: "Choose Ethiopian holiday occasion",
										value: activeHoliday ? holidayUid(activeHoliday) : "",
										variant: "inset",
										compact: true,
										flaticon: "fi-rr-calendar-star",
										options: upcomingHolidays.map((h) => ({
											value: holidayUid(h),
											label: h.name,
											sublabel: h.isToday ? "Today!" : `In ${h.daysUntil}d`
										})),
										onChange: setSelectedHolidayId
									})]
								}),
								activeHoliday && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3 space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs font-semibold text-[#08246B] dark:text-white",
										children: [
											activeHoliday.name,
											" · ",
											getEthiopianMonthName(activeHoliday.ethiopian.month, "english"),
											" ",
											activeHoliday.ethiopian.day,
											", ",
											activeHoliday.ethiopian.year,
											" EC"
										]
									}), activeHoliday.description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
										children: activeHoliday.description
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-col sm:flex-row gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "relative flex-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
											size: 14,
											className: "absolute left-3 top-1/2 -translate-y-1/2 text-[#8A93A0] pointer-events-none"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "search",
											value: wishSearch,
											onChange: (e) => setWishSearch(e.target.value),
											placeholder: "Pick saved contact or caller...",
											className: "w-full rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] pl-8 pr-3 py-1.5 text-xs text-[#08246B] dark:text-white placeholder:text-[#8A93A0] focus:outline-none focus:border-[#FF6A00]"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex flex-wrap items-center gap-1.5",
										children: ["all", ...DEFAULT_RELATIONSHIP_TAGS].map((tagOpt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setRecipientFilter(tagOpt),
											className: `min-h-[34px] px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${recipientFilter === tagOpt ? "bg-[#FF6A00] text-white" : "bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] text-[#4B5563] dark:text-[var(--dark-text-secondary)]"}`,
											children: tagOpt === "all" ? "All tags" : tagOpt
										}, tagOpt))
									})]
								}),
								filteredWishRecipients.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-[#8A93A0] dark:text-[var(--dark-text-muted)] py-2",
									children: "No saved contacts or callers match this search or tag yet. Add contacts in Usage → Saved Contacts."
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "divide-y divide-[#DDE4EA] dark:divide-[var(--dark-border)] border-y border-[#DDE4EA] dark:border-[var(--dark-border)] max-h-64 overflow-y-auto",
									children: (wishSearch.trim() ? filteredWishRecipients : filteredWishRecipients.slice(0, 12)).map((caller) => {
										const holidayTitle = activeHoliday?.name ?? "Holiday";
										const holidayOccasionKey = activeHoliday?.key ?? "holiday";
										const display = formatDisplayNameOrPhone(caller.name, caller.number);
										const wishText = buildHolidayWish(holidayTitle, caller.name, caller.tag, calendarPrefs.defaultLang);
										const openedThisYear = hasSentWishThisYear(caller.key, holidayOccasionKey);
										const profile = contacts[caller.key];
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "py-2.5 flex flex-wrap items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => {
													onClose();
													onSelectContact(caller.number);
												},
												className: "min-w-0 text-left space-y-0.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex flex-wrap items-center gap-1.5",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, {
															size: 13,
															className: "text-[#FF6A00] shrink-0"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-sm font-semibold text-[#08246B] dark:text-white leading-snug break-words",
															children: display
														}),
														caller.tag && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-xs font-medium text-[#FF6A00] shrink-0",
															children: caller.tag
														}),
														openedThisYear && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "inline-flex items-center gap-0.5 rounded bg-emerald-500/12 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700 dark:text-emerald-300 shrink-0",
															children: [
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 10 }),
																"Opened · ",
																currentYear
															]
														})
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums",
													children: caller.subtitle
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-1.5 shrink-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => void copyText(wishText, `Copied ${holidayTitle} wish for ${display}.`),
													className: "min-h-[36px] px-2.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center gap-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { size: 12 }), "Copy"]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => openWishComposer({
														contactNumber: caller.number,
														contactName: display,
														contactKey: caller.key,
														tag: caller.tag,
														occasionType: "holiday",
														occasionKey: holidayOccasionKey,
														occasionName: holidayTitle,
														telegramUsername: profile?.telegramUsername,
														instagramUsername: profile?.instagramUsername
													}),
													className: "min-h-[36px] px-2.5 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-white text-xs font-semibold flex items-center gap-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { size: 12 }), "Send wish"]
												})]
											})]
										}, caller.key);
									})
								})
							]
						}),
						activeCategory === "action" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneIncoming, {
									size: 15,
									className: "text-[#10B981]"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
									className: "text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
									children: [
										"Back in touch after ",
										alertTypePrefs.longGapDays ?? 30,
										"+ days (",
										longGapReturnCalls.length,
										")"
									]
								})]
							}), longGapReturnCalls.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-[#8A93A0] dark:text-[var(--dark-text-muted)] py-3 border-y border-[#DDE4EA] dark:border-[var(--dark-border)]",
								children: [
									"No one has called after a ",
									alertTypePrefs.longGapDays ?? 30,
									"+ day gap in the last 7 days. You'll get an alert when a long-quiet contact reaches out."
								]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "divide-y divide-[#DDE4EA] dark:divide-[var(--dark-border)] border-y border-[#DDE4EA] dark:border-[var(--dark-border)]",
								children: longGapReturnCalls.map((item) => {
									const displayName = formatDisplayNameOrPhone(item.name || null, item.number);
									const profile = contacts[item.contactKey];
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "py-3 flex flex-wrap items-center justify-between gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												onClose();
												onSelectContact(item.number);
											},
											className: "min-w-0 text-left space-y-0.5 flex-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-sm font-semibold text-[#08246B] dark:text-white leading-snug flex flex-wrap items-center gap-1.5",
												children: [
													!readAlertSet.has(`longgap:${item.id}`) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "w-2 h-2 rounded-full bg-[#FF6A00] shrink-0",
														"aria-label": "Unread alert"
													}),
													item.direction === "missed" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneMissed, {
														size: 13,
														className: "text-[#FF6A00] shrink-0"
													}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneIncoming, {
														size: 13,
														className: "text-[#10B981] shrink-0"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "break-words",
														children: displayName
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "text-xs font-mono font-bold tabular-nums text-[#FF6A00] shrink-0",
														children: [
															"· ",
															item.gapDays,
															"d gap"
														]
													})
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums leading-snug break-words",
												children: [
													item.direction === "missed" ? "Missed call" : item.duration > 0 ? `Incoming · ${formatDuration(item.duration)}` : "Incoming",
													formatDateTime(item.timestamp),
													item.sim || null
												].filter(Boolean).join(" · ")
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "w-full sm:w-auto min-w-0 flex items-center gap-1.5 shrink-0",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => openWishComposer({
														contactNumber: item.number,
														contactName: displayName,
														contactKey: item.contactKey,
														tag: item.tag || profile?.tag || void 0,
														occasionType: "reconnect",
														occasionKey: `reconnect:${item.contactKey}`,
														occasionName: "Back in Touch",
														telegramUsername: profile?.telegramUsername,
														instagramUsername: profile?.instagramUsername
													}),
													className: "min-h-[38px] px-2.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#FF6A00] text-xs font-semibold text-[#08246B] dark:text-white flex items-center gap-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, {
														size: 13,
														className: "text-[#FF6A00]"
													}), "Say Hi"]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => dismissLongGapCall(item.id),
													"aria-label": `Mark ${displayName} handled`,
													className: "min-h-[38px] min-w-[38px] rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center justify-center",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 15 })
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => onCallBack(item.number),
													"aria-label": `Call ${displayName}`,
													className: "min-h-[38px] px-3 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-white text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { size: 14 }), "Call"]
												})
											]
										})]
									}, item.id);
								})
							})]
						}),
						activeCategory === "action" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {
											size: 15,
											className: "text-[#FF6A00]"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
											className: "text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
											children: [
												"Scheduled calls (",
												pendingScheduled.length,
												")"
											]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setNewSchedOpen((prev) => !prev),
										className: "min-h-[34px] px-3 py-1 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-white text-xs font-semibold flex items-center gap-1 whitespace-nowrap",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { size: 13 }), newSchedOpen ? "Close" : "Schedule call"]
									})]
								}),
								isNativeCapacitor() && (!notificationsEnabled || notificationPermission !== "granted" || nativeAlarmReliability.ready && (nativeAlarmReliability.exactAlarm !== "granted" || !nativeAlarmReliability.batteryOptimizationIgnored && nativeAlarmReliability.isAggressiveOem)) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl border border-[#FF6A00]/35 bg-[#FFF4EB] dark:bg-[#FF6A00]/12 px-3 py-2 flex items-center justify-between gap-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start gap-2 min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellRing, {
											size: 15,
											className: "text-[#FF6A00] shrink-0 mt-0.5",
											"aria-hidden": "true"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] font-medium text-[#08246B] dark:text-white leading-snug",
											children: !notificationsEnabled || notificationPermission !== "granted" ? "Notifications are off — scheduled reminders stay silent while the app is closed." : nativeAlarmReliability.exactAlarm !== "granted" ? "Closed-app reminders require Alarms & reminders permission." : `Allow Unrestricted battery on ${nativeAlarmReliability.oemFamily} so background alarms ring on time.`
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: async () => {
											if (!notificationsEnabled || notificationPermission !== "granted") {
												await handleAlertAction();
												refreshNativeAlarmReliability();
											} else if (nativeAlarmReliability.exactAlarm !== "granted") {
												await openExactAlarmSettings();
												window.setTimeout(() => void refreshNativeAlarmReliability(), 500);
											} else {
												await openBatteryOptimizationSettings();
												window.setTimeout(() => void refreshNativeAlarmReliability(), 600);
											}
										},
										className: "min-h-[36px] px-3 py-1 rounded-lg bg-[#FF6A00] hover:bg-[#E65F00] text-white text-[11px] font-semibold whitespace-nowrap shrink-0",
										children: !notificationsEnabled || notificationPermission !== "granted" ? "Allow alerts" : nativeAlarmReliability.exactAlarm !== "granted" ? "Allow Alarms" : "Battery"
									})]
								}),
								newSchedOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
									onSubmit: (e) => {
										e.preventDefault();
										const parsed = parseDateTimeLocalValue(schedAt);
										if (!schedNumber.trim() || Number.isNaN(parsed)) {
											showNotice("Enter a valid number and date/time.");
											return;
										}
										scheduleCall({
											number: schedNumber,
											name: schedName || null,
											scheduledFor: parsed,
											note: schedNote || null
										});
										setSchedNumber("");
										setSchedName("");
										setSchedNote("");
										setSchedContactQuery("");
										setNewSchedOpen(false);
									},
									className: "rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3.5 space-y-3",
									children: [
										Object.keys(contacts).length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-1.5",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "flex items-center justify-between gap-2",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
														children: [
															"Saved contact picker (",
															Object.keys(contacts).length,
															")"
														]
													})
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "relative",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
														size: 13,
														className: "absolute left-2.5 top-1/2 -translate-y-1/2 text-[#8A93A0] pointer-events-none"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "search",
														value: schedContactQuery,
														onChange: (e) => setSchedContactQuery(e.target.value),
														placeholder: "Search saved contacts by name, phone, or tag...",
														className: "w-full rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] pl-8 pr-3 py-1.5 text-xs text-[#08246B] dark:text-white placeholder:text-[#8A93A0]"
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "max-h-28 overflow-y-auto flex flex-wrap gap-1.5 pt-0.5",
													children: filteredScheduleContacts.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[11px] text-[#8A93A0]",
														children: "No saved contacts match."
													}) : filteredScheduleContacts.map((c) => {
														const selected = getContactKey(schedNumber) === c.key && schedNumber.trim() !== "";
														return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
															type: "button",
															onClick: () => {
																setSchedNumber(c.number);
																setSchedName(c.name);
															},
															className: `px-2.5 py-1 rounded-lg border text-[11px] font-medium transition-colors ${selected ? "bg-[#FF6A00] border-[#FF6A00] text-white" : "bg-white dark:bg-[var(--dark-surface)] border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#08246B] dark:text-white hover:border-[#FF6A00]"}`,
															children: [formatDisplayNameOrPhone(c.name, c.number), c.tag ? ` · ${c.tag}` : ""]
														}, c.key);
													})
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-1 sm:grid-cols-2 gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "tel",
												required: true,
												value: schedNumber,
												onChange: (e) => setSchedNumber(e.target.value),
												placeholder: "Phone number (+251...)",
												className: "min-h-[40px] rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-2 text-xs text-[#08246B] dark:text-white"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												value: schedName,
												onChange: (e) => setSchedName(e.target.value),
												placeholder: "Contact name (optional)",
												className: "min-h-[40px] rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-2 text-xs text-[#08246B] dark:text-white"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SimpleScheduleTimePicker, {
											value: schedAt,
											onChange: setSchedAt,
											variant: "surface",
											ariaLabel: "Scheduled date and time",
											resetKey: newSchedOpen
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-col sm:flex-row gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												value: schedNote,
												onChange: (e) => setSchedNote(e.target.value),
												placeholder: "Note or topic (optional)",
												className: "flex-1 min-h-[40px] rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-2 text-xs text-[#08246B] dark:text-white"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "submit",
												className: "min-h-[40px] px-4 py-2 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-white text-xs font-semibold whitespace-nowrap shrink-0",
												children: "Schedule Call"
											})]
										})
									]
								}),
								pendingScheduled.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-[#8A93A0] dark:text-[var(--dark-text-muted)] py-3 border-y border-[#DDE4EA] dark:border-[var(--dark-border)]",
									children: "No scheduled calls yet. Tap \"Schedule call\" above or use a missed-call callback preset."
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "divide-y divide-[#DDE4EA] dark:divide-[var(--dark-border)] border-y border-[#DDE4EA] dark:border-[var(--dark-border)]",
									children: pendingScheduled.map((item) => {
										const displayName = formatDisplayNameOrPhone(item.name, item.number);
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "py-3 flex flex-wrap items-center justify-between gap-2.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => {
													onClose();
													onSelectContact(item.number);
												},
												className: "min-w-0 text-left space-y-0.5",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-sm font-semibold text-[#08246B] dark:text-white leading-snug flex flex-wrap items-center gap-1.5",
														children: [!readAlertSet.has(`sched:${item.id}:${item.scheduledFor}`) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "w-2 h-2 rounded-full bg-[#FF6A00] shrink-0",
															"aria-label": "Unread alert"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "break-words",
															children: displayName
														})]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "font-semibold text-[#FF6A00]",
																children: formatScheduledCountdown(item.scheduledFor)
															}),
															" ",
															"· ",
															formatScheduledLabel(item)
														]
													}),
													item.note && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-[11px] leading-snug text-[#8A93A0] dark:text-[var(--dark-text-muted)] break-words",
														children: item.note
													})
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "w-full sm:w-auto min-w-0 flex flex-wrap items-center gap-1.5",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: () => snoozeScheduledCall(item.id, 15),
														className: "min-h-[36px] px-2.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white",
														children: "+15m"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: async () => {
															const delivery = await downloadTextFile(`call-${item.id}.ics`, buildScheduledCallIcs(item), "text/calendar;charset=utf-8", `Call Reminder (${displayName})`);
															showNotice(delivery === "native" ? "Calendar invite saved to Downloads & ready to open." : "Saved .ics calendar file.");
														},
														"aria-label": `Download calendar file for ${displayName}`,
														className: "min-h-[36px] min-w-[36px] rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#4B5563] dark:text-[var(--dark-text-secondary)] flex items-center justify-center",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 14 })
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: () => completeScheduledCall(item.id),
														"aria-label": `Mark ${displayName} call done`,
														className: "min-h-[36px] min-w-[36px] rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#4B5563] dark:text-[var(--dark-text-secondary)] flex items-center justify-center",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 14 })
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: () => removeScheduledCall(item.id),
														"aria-label": `Delete scheduled call with ${displayName}`,
														className: "min-h-[36px] min-w-[36px] rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#DC2626] dark:text-[#F28B82] flex items-center justify-center",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { size: 14 })
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => onCallBack(item.number),
														className: "min-h-[36px] px-3 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-white text-xs font-semibold flex items-center gap-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { size: 13 }), "Call"]
													})
												]
											})]
										}, item.id);
									})
								})
							]
						}),
						activeCategory === "action" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
									className: "text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums",
									children: [
										"Unreturned missed calls (",
										unreturnedTriaged.length,
										")"
									]
								}), unreturnedTriaged.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] text-[#8A93A0] dark:text-[var(--dark-text-muted)]",
									children: "Urgent repeats & VIPs first"
								})]
							}), unreturnedTriaged.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-[#8A93A0] dark:text-[var(--dark-text-muted)] py-3 border-y border-[#DDE4EA] dark:border-[var(--dark-border)]",
								children: "All caught up — no unreturned missed calls right now."
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "divide-y divide-[#DDE4EA] dark:divide-[var(--dark-border)] border-y border-[#DDE4EA] dark:border-[var(--dark-border)]",
								children: unreturnedTriaged.map((item) => {
									const missed = item.latest;
									const name = formatDisplayNameOrPhone(missed.name, missed.number);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "py-3 flex flex-wrap items-center justify-between gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												onClose();
												onSelectContact(missed.number);
											},
											className: "min-w-0 text-left",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-sm font-semibold text-[#08246B] dark:text-white leading-snug flex flex-wrap items-center gap-x-1.5 gap-y-0.5",
												children: [
													!readAlertSet.has(`missed:${missed.id}`) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "w-2 h-2 rounded-full bg-[#FF6A00] shrink-0",
														"aria-label": "Unread alert"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "break-words",
														children: name
													}),
													item.attemptCount >= 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "text-xs font-semibold text-[#DC2626] dark:text-[#F87171] tabular-nums",
														children: [
															"· ",
															item.attemptCount,
															"× missed · Urgent"
														]
													})
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums",
												children: [
													"Missed ",
													formatDateTime(missed.timestamp),
													missed.sim ? ` · ${missed.sim}` : "",
													` · ${item.patternLabel}`
												]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "w-full sm:w-auto min-w-0 flex flex-wrap items-center gap-1.5",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => scheduleCall({
														number: missed.number,
														name: missed.name,
														scheduledFor: Date.now() + 9e5,
														note: "Return missed call",
														sourceCallId: missed.id
													}),
													className: "min-h-[38px] px-2.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] active:scale-[0.97] transition-transform duration-150",
													children: "15m"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => scheduleCall({
														number: missed.number,
														name: missed.name,
														scheduledFor: Date.now() + 36e5,
														note: "Return missed call",
														sourceCallId: missed.id
													}),
													className: "min-h-[38px] px-2.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] active:scale-[0.97] transition-transform duration-150",
													children: "1h"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => setQuickReplyTarget({
														number: missed.number,
														name: missed.name
													}),
													"aria-label": `Quick reply to ${name}`,
													className: "min-h-[38px] px-2.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] flex items-center gap-1 whitespace-nowrap active:scale-[0.97] transition-transform duration-150",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, {
														size: 13,
														className: "text-[#FF6A00]"
													}), "Reply"]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => {
														item.attemptIds.forEach((id) => dismissMissedCall(id));
													},
													"aria-label": `Mark ${name} handled`,
													className: "min-h-[38px] min-w-[38px] rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center justify-center active:scale-[0.97] transition-transform duration-150",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 15 })
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => onCallBack(missed.number),
													"aria-label": `Call ${name}`,
													className: "min-h-[38px] px-3 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-white text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap active:scale-[0.97] transition-transform duration-150",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { size: 14 }), "Call"]
												})
											]
										})]
									}, item.contactKey);
								})
							})]
						}),
						activeCategory === "quiet" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl bg-gradient-to-br from-[#FFF4EB] via-[#FFF9F4] to-white dark:from-[#FF6A00]/14 dark:via-[#1B1D22] dark:to-[#16181D] border border-[#FF6A00]/30 p-4 space-y-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start justify-between gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-0.5 min-w-0",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[11px] font-semibold text-[#FF6A00]",
													children: "Weekly Reconnect Goal"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-lg font-bold text-[#08246B] dark:text-white font-mono tabular-nums leading-tight",
													children: [
														weeklyContactedCount,
														" of ",
														weeklyGoal,
														" ",
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-xs font-sans font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
															children: "reconnected"
														})
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
													children: "Swipe right to call · Swipe left to snooze 1 week"
												})
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-right shrink-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-lg font-bold font-mono tabular-nums text-[#08246B] dark:text-white leading-tight",
												children: filteredQuiet.length
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[10px] font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
												children: filteredQuiet.length === 1 ? "waiting" : "waiting"
											})]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "h-2 w-full rounded-full bg-[#DDE4EA]/70 dark:bg-[var(--dark-canvas)] overflow-hidden",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "h-full rounded-full bg-[#FF6A00] transition-[width] duration-300",
											style: { width: `${Math.min(100, Math.round(weeklyContactedCount / weeklyGoal * 100))}%` }
										})
									})]
								}),
								!alertTypePrefs.quietContacts && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] px-1",
									children: "Pop-up notifications for quiet contacts stay calm and off by default. Enable anytime in Settings → Reminders."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-4 gap-1 p-1 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)]",
									children: [
										{
											id: "all",
											label: "All",
											count: quietCategoryCounts.all
										},
										{
											id: "family",
											label: "Family",
											count: quietCategoryCounts.family
										},
										{
											id: "friends",
											label: "Friends",
											count: quietCategoryCounts.friends
										},
										{
											id: "business",
											label: "Work",
											count: quietCategoryCounts.business
										}
									].map((chip) => {
										const active = quietFilter === chip.id;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												setQuietFilter(chip.id);
												setShowAllQuiet(false);
											},
											className: `min-h-[36px] px-1.5 py-1 rounded-lg text-[11px] sm:text-xs font-semibold whitespace-nowrap flex items-center justify-center gap-1 transition-colors ${active ? "bg-[#FF6A00] text-white shadow-sm" : "text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white"}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: chip.label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `text-[10px] font-mono tabular-nums ${active ? "text-white/90" : "text-[#8A93A0] dark:text-[var(--dark-text-muted)]"}`,
												children: chip.count
											})]
										}, chip.id);
									})
								}),
								mutedUndo && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-[#08246B] dark:bg-[var(--dark-elevated)] text-white px-3.5 py-2.5 flex items-center justify-between gap-3 text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "min-w-0 leading-snug break-words",
										children: [
											"Muted reconnect reminders for ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: mutedUndo.label }),
											"."
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => {
											unmuteAlertKey(mutedUndo.key);
											setMutedUndo(null);
										},
										className: "px-2.5 py-1 rounded-lg bg-[#FF6A00] text-white font-semibold shrink-0",
										children: "Undo"
									})]
								}),
								filteredQuiet.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-4 py-6 text-center space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm font-semibold text-[#08246B] dark:text-white",
										children: "You're all caught up here"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
										children: "No overdue regular contacts in this filter right now."
									})]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "space-y-2.5 overflow-hidden",
									children: displayedQuiet.map((item) => {
										const display = formatDisplayNameOrPhone(item.name, item.number);
										const qMuteKey = `quiet:${item.contactKey}`;
										const profile = contacts[item.contactKey];
										const urgencyColor = item.overdueRatio >= 3 ? "text-[#EF4444]" : item.overdueRatio >= 2 ? "text-[#F59E0B]" : "text-[#10B981]";
										const barColor = item.overdueRatio >= 3 ? "bg-[#EF4444]" : item.overdueRatio >= 2 ? "bg-[#F59E0B]" : "bg-[#10B981]";
										const barWidth = Math.min(100, Math.max(24, Math.round(item.overdueRatio / 3.5 * 100)));
										const activeDx = swipeState?.key === item.contactKey ? swipeState.dx : 0;
										const triggerQuietCall = () => {
											const pts = recordQuietReconnect(item.contactKey, display).awardedPoints;
											if (pts > 0) showNotice(`+${pts} pts earned! Reconnect goal updated.`, "success");
											onCallBack(item.number);
										};
										const triggerSnooze = (days, label) => {
											snoozeQuietContact(item.contactKey, days * 864e5);
											setOpenSnoozeKey(null);
											showNotice(`Snoozed ${display} for ${label}.`);
										};
										const metaParts = [
											item.typicalIntervalDays !== null ? `Usually every ${item.typicalIntervalDays}d` : `${item.callCount} past calls`,
											item.tag || null,
											item.isFavorite ? "VIP" : null
										].filter(Boolean);
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											onTouchStart: (e) => {
												const t = e.touches[0];
												if (!t) return;
												swipeStartRef.current = {
													key: item.contactKey,
													x: t.clientX,
													y: t.clientY
												};
											},
											onTouchMove: (e) => {
												const start = swipeStartRef.current;
												const t = e.touches[0];
												if (!start || start.key !== item.contactKey || !t) return;
												const dx = t.clientX - start.x;
												const dy = t.clientY - start.y;
												if (Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy)) setSwipeState({
													key: item.contactKey,
													dx: Math.max(-96, Math.min(96, dx))
												});
											},
											onTouchEnd: () => {
												if (swipeState?.key === item.contactKey) {
													if (swipeState.dx >= 64) triggerQuietCall();
													else if (swipeState.dx <= -64) triggerSnooze(7, "1 week");
												}
												swipeStartRef.current = null;
												setSwipeState(null);
											},
											className: "rounded-2xl bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#FF6A00]/45 p-3.5 space-y-3 transition-colors",
											style: activeDx !== 0 ? { transform: `translateX(${activeDx * .45}px)` } : void 0,
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center justify-between gap-3",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => {
															onClose();
															onSelectContact(item.number);
														},
														className: "min-w-0 text-left flex items-center gap-3 flex-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactAvatar, {
															name: item.name,
															number: item.number,
															size: "lg",
															className: "shadow-sm"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "min-w-0 flex-1 space-y-0.5",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: "text-sm font-bold text-[#08246B] dark:text-white leading-snug break-words",
																children: display
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-words",
																children: metaParts.join(" · ")
															})]
														})]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "text-right shrink-0 space-y-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "leading-none",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: `text-sm font-mono font-bold tabular-nums ${urgencyColor}`,
																children: [item.daysSinceLast, "d"]
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "ml-1 text-[10px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
																children: "ago"
															})]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "w-12 h-1 rounded-full bg-[#DDE4EA] dark:bg-[var(--dark-surface)] overflow-hidden ml-auto",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																className: `h-full rounded-full ${barColor} transition-[width]`,
																style: { width: `${barWidth}%` }
															})
														})]
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-2",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
															type: "button",
															onClick: triggerQuietCall,
															"aria-label": `Call ${display}`,
															className: "flex-1 min-h-[40px] px-3 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-white text-xs font-semibold flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { size: 14 }), "Call"]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
															type: "button",
															onClick: () => openWishComposer({
																contactNumber: item.number,
																contactName: display,
																contactKey: item.contactKey,
																tag: item.tag,
																occasionType: "reconnect",
																occasionKey: `reconnect:${weekKey}`,
																occasionName: "Check-in",
																telegramUsername: profile?.telegramUsername,
																instagramUsername: profile?.instagramUsername
															}),
															className: "flex-1 min-h-[40px] px-3 rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#FF6A00] text-xs font-semibold text-[#08246B] dark:text-white flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, {
																size: 14,
																className: "text-[#FF6A00]"
															}), "Message"]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															onClick: () => setOpenSnoozeKey((prev) => prev === item.contactKey ? null : item.contactKey),
															title: "Snooze reminder",
															"aria-label": `Snooze reminder for ${display}`,
															className: `w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 transition-colors ${openSnoozeKey === item.contactKey ? "bg-[#FFF0E6] dark:bg-[#FF6A00]/15 border-[#FF6A00] text-[#FF6A00]" : "bg-white dark:bg-[var(--dark-surface)] border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#08246B] dark:text-white hover:border-[#FF6A00]"}`,
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { size: 15 })
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															onClick: () => {
																muteAlertKey(qMuteKey);
																setMutedUndo({
																	key: qMuteKey,
																	label: display
																});
															},
															title: "Do not remind",
															"aria-label": `Do not remind for ${display}`,
															className: "w-10 h-10 rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:border-[#DC2626]/60 hover:text-[#DC2626] flex items-center justify-center shrink-0 transition-colors",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellOff, { size: 15 })
														})
													]
												}),
												openSnoozeKey === item.contactKey && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex flex-wrap items-center gap-1.5 pt-1 border-t border-[#DDE4EA] dark:border-[var(--dark-border)]",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] mr-1",
														children: "Snooze for:"
													}), [
														{
															days: 1,
															label: "1 day"
														},
														{
															days: 7,
															label: "1 week"
														},
														{
															days: 30,
															label: "1 month"
														}
													].map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: () => triggerSnooze(opt.days, opt.label),
														className: "px-2.5 py-1 rounded-lg bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00]",
														children: opt.label
													}, opt.days))]
												})
											]
										}, item.contactKey);
									})
								}),
								filteredQuiet.length > 5 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setShowAllQuiet((prev) => !prev),
									className: "w-full min-h-[38px] rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00]",
									children: showAllQuiet ? "Show top 5" : `Show more (${filteredQuiet.length - 5} more)`
								}),
								quietAnalysis.dormant.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] overflow-hidden",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setDormantOpen((prev) => !prev),
										className: "w-full px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Dormant (90+ days)" }), dormantOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { size: 15 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { size: 15 })]
									}), dormantOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "divide-y divide-[#DDE4EA] dark:divide-[var(--dark-border)] border-t border-[#DDE4EA] dark:border-[var(--dark-border)] px-3.5",
										children: quietAnalysis.dormant.map((item) => {
											const display = formatDisplayNameOrPhone(item.name, item.number);
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "py-2.5 flex items-center justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => {
														onClose();
														onSelectContact(item.number);
													},
													className: "min-w-0 text-left",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-xs font-semibold text-[#08246B] dark:text-white leading-snug break-words",
														children: display
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
														children: [
															"Last call ",
															item.daysSinceLast,
															" days ago"
														]
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => onCallBack(item.number),
													className: "min-h-[32px] px-2.5 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-xs font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] flex items-center gap-1 shrink-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, {
														size: 12,
														className: "text-[#FF6A00]"
													}), "Call"]
												})]
											}, item.contactKey);
										})
									})]
								}),
								mutedAlertKeys.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3.5 space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex items-center justify-between gap-2",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-xs font-semibold text-[#08246B] dark:text-white flex items-center gap-1.5",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellOff, {
													size: 13,
													className: "text-[#FF6A00]"
												}),
												"Muted contact/event alerts (",
												mutedAlertKeys.length,
												")"
											]
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex flex-wrap gap-1.5",
										children: mutedAlertKeys.map((key) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => unmuteAlertKey(key),
											className: "min-h-[32px] px-2.5 py-1 rounded-lg bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[11px] font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] flex items-center gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "break-all text-left",
												children: key
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[#FF6A00] shrink-0",
												children: "Unmute"
											})]
										}, key))
									})]
								})
							]
						}),
						activeCategory === "reports" && weekly && monthly && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
								children: [weekly, monthly].map((rep) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-4 space-y-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-start justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs font-semibold text-[#08246B] dark:text-white",
												children: rep.title
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums",
												children: [
													rep.totalCalls,
													" total calls · ",
													formatEtb(rep.spendEtb)
												]
											})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => void copyText(formatReportClipboard(rep), `Copied ${rep.period} report to clipboard.`),
												"aria-label": `Copy ${rep.period} summary`,
												className: "min-h-[34px] min-w-[34px] flex items-center justify-center rounded-lg text-[#FF6A00] hover:bg-[#FF6A00]/10 shrink-0",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { size: 14 })
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-2 gap-2 pt-1 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs tabular-nums",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
													children: "Talk time"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "font-semibold text-[#08246B] dark:text-white",
													children: formatDuration(rep.totalDuration)
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
													children: "Missed"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "font-semibold text-[#08246B] dark:text-white",
													children: [rep.missedCount, " calls"]
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
													children: "Incoming"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "font-medium text-[#08246B] dark:text-white",
													children: [
														rep.incomingCount,
														" · ",
														formatDuration(rep.incomingDuration)
													]
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
													children: "Outgoing"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "font-medium text-[#08246B] dark:text-white",
													children: [
														rep.outgoingCount,
														" · ",
														formatDuration(rep.outgoingDuration)
													]
												})] })
											]
										}),
										rep.topContactName && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] pt-1 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] leading-snug break-words",
											children: ["Top caller: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-semibold text-[#08246B] dark:text-white",
												children: rep.topContactName
											})]
										})
									]
								}, rep.period))
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-4 flex flex-wrap items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-semibold text-[#08246B] dark:text-white",
										children: "Formatted Call Statement (PDF)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
										children: "Includes embedded charts, Dual-SIM spend breakdown, and full call ledger"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: calls.length === 0 || exportingPdf,
									onClick: async () => {
										setExportingPdf(true);
										try {
											await exportCallHistoryPdfReport({
												calls,
												tariffs,
												simLabels
											});
											showNotice("Formatted PDF report with charts downloaded.");
										} catch {
											showNotice("Could not generate PDF report.");
										} finally {
											setExportingPdf(false);
										}
									},
									className: "min-h-[40px] px-3.5 py-2 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] disabled:opacity-40 text-xs font-semibold text-white flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileDown, { size: 14 }), exportingPdf ? "Generating..." : "Download PDF Report"]
								})]
							})]
						})
					]
				})
			})]
		}, "reminders-dialog")
	}, "reminders-backdrop") });
	const rendered = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [modalContent, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuickReplyModal, {
		target: quickReplyTarget,
		onClose: () => setQuickReplyTarget(null)
	})] });
	if (typeof document === "undefined") return rendered;
	return (0, import_react_dom.createPortal)(rendered, document.body);
}
export { RemindersModal };
