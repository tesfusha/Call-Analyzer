import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { D as Star, Ft as Flame, J as Phone, Jt as Copy, K as Plus, L as Share2, Q as PhoneIncoming, Qt as Clock, Sn as Award, T as Tag, Wt as Download, Y as PhoneOutgoing, Z as PhoneMissed, an as ChevronDown, d as User, fn as CalendarHeart, kn as require_react, mn as Cake, n as X, on as Check, ut as MessageSquare, v as Trophy, vt as Lock, x as Trash2 } from "./vendor-icons-At451lDK.js";
import { n as require_react_dom } from "./vendor-react-B3nnVqPt.js";
import { f as require_jsx_runtime, t as motion } from "./vendor-motion-CBtZrsnJ.js";
import { n as AnimatePresence, t as useReducedMotion } from "./use-reduced-motion-CezKle_Y.js";
import { A as ContactAvatar, E as SimpleScheduleTimePicker, M as CategoryPanel, N as CategoryTabs, f as downloadTextFile, k as CustomSelect, m as shareContactVcard } from "./index-BC-gUHvR.js";
import { t as SpecialEventsEditor } from "./SpecialEventsEditor-eGPmGXcz.js";
import { $ as resolveLinkedContactPhones, B as daysUntilAnnualDate, D as sanitizeSocialUsername, E as formatDisplayNameOrPhone, Et as buildHolidayWish, Gt as estimateCallCostEtb, H as getContactKey, J as mergeTagOptions, Jt as formatSimDisplay, Kt as formatEtb, Nt as getEthiopianMonthName, O as buildEmptyContactStatus, Ot as formatEthiopianShort, Pt as getHolidaysInGregorianYearOrUpcoming, Tt as buildBirthdayWish, Wt as detectCarrier, _t as formatDateTime, b as getEatWeekKey, et as summarizeLinkedPhoneCalls, k as computeContactStatuses, n as useCalls, v as findLongGapReturnCalls, vt as formatDuration, z as cleanContactNote } from "./CallsContext-DBms2Fzq.js";
import { t as buildContactMilestoneShareRecord } from "./milestoneShare-DovYDQRY.js";
import { i as formatScheduledLabel, o as parseDateTimeLocalValue, r as formatScheduledCountdown, s as toDateTimeLocalValue, t as buildScheduledCallIcs } from "./schedule-ieuP1mzc.js";
import { r as useBackHandler } from "./backNavigation-BjfGU8pn.js";
import { t as useLockBodyScroll } from "./useLockBodyScroll-IPRZoXCu.js";
// src/components/ContactDetailModal.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_react_dom = require_react_dom();
var import_jsx_runtime = require_jsx_runtime();
var GREGORIAN_MONTHS = [
	"January",
	"February",
	"March",
	"April",
	"May",
	"June",
	"July",
	"August",
	"September",
	"October",
	"November",
	"December"
];
function DirectionIcon({ direction }) {
	if (direction === "incoming") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneIncoming, {
		size: 13,
		className: "text-[#4FA3F7] shrink-0"
	});
	if (direction === "outgoing") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneOutgoing, {
		size: 13,
		className: "text-[#FF6A00] shrink-0"
	});
	if (direction === "missed") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneMissed, {
		size: 13,
		className: "text-[#EF4444] shrink-0"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneMissed, {
		size: 13,
		className: "text-[#8A93A0] shrink-0"
	});
}
function formatCallDirectionLabel(direction) {
	switch (direction) {
		case "incoming": return "Incoming";
		case "outgoing": return "Outgoing";
		case "rejected": return "Rejected";
		case "blocked": return "Blocked";
		case "voicemail": return "Voicemail";
		default: return "Missed";
	}
}
var ContactDetailModal = (0, import_react.memo)(function ContactDetailModal({ contactNumber, onClose, onSelectCall, onCallBack, onOpenContact, onShareMilestone }) {
	const { calls, contacts, scheduledCalls, favorites, tariffs, simLabels, calendarPrefs, availableTags, addCustomTag, toggleFavorite, upsertContactProfile, removeContactProfile, scheduleCall, completeScheduledCall, snoozeScheduledCall, contactStatuses, contactMilestones, sentWishes, alertTypePrefs, reminderPrefs, dismissedMissedIds, dismissLongGapCall, openWishComposer, showNotice } = useCalls();
	const contactKey = contactNumber ? getContactKey(contactNumber) : "";
	const profile = contactKey ? contacts[contactKey] : void 0;
	useLockBodyScroll(Boolean(contactNumber));
	const prefersReducedMotion = useReducedMotion();
	const bodyScrollRef = (0, import_react.useRef)(null);
	const [numberFilter, setNumberFilter] = (0, import_react.useState)("all");
	const resolvedNameHint = (0, import_react.useMemo)(() => {
		if (!contactNumber) return "";
		if (profile?.name?.trim()) return profile.name.trim();
		return calls.find((c) => getContactKey(c.number) === contactKey && c.name?.trim())?.name?.trim() || "";
	}, [
		contactNumber,
		contactKey,
		profile?.name,
		calls
	]);
	const linkedPhones = (0, import_react.useMemo)(() => {
		if (!contactNumber) return [];
		return resolveLinkedContactPhones(contactNumber, contacts, calls, resolvedNameHint);
	}, [
		contactNumber,
		contacts,
		calls,
		resolvedNameHint
	]);
	const linkedKeySet = (0, import_react.useMemo)(() => new Set(linkedPhones.map((p) => p.key)), [linkedPhones]);
	const phoneSummaries = (0, import_react.useMemo)(() => summarizeLinkedPhoneCalls(linkedPhones, calls, tariffs), [
		linkedPhones,
		calls,
		tariffs
	]);
	const combinedCalls = (0, import_react.useMemo)(() => {
		if (!contactNumber) return [];
		return calls.filter((c) => linkedKeySet.has(getContactKey(c.number))).sort((a, b) => b.timestamp - a.timestamp);
	}, [
		calls,
		contactNumber,
		linkedKeySet
	]);
	const contactScheduled = (0, import_react.useMemo)(() => {
		if (!contactNumber) return [];
		return scheduledCalls.filter((s) => {
			if (s.status !== "pending") return false;
			const k = getContactKey(s.number);
			return numberFilter === "all" ? linkedKeySet.has(k) : k === numberFilter;
		}).sort((a, b) => a.scheduledFor - b.scheduledFor);
	}, [
		scheduledCalls,
		contactNumber,
		linkedKeySet,
		numberFilter
	]);
	const contactCalls = (0, import_react.useMemo)(() => {
		if (numberFilter === "all") return combinedCalls;
		return combinedCalls.filter((c) => getContactKey(c.number) === numberFilter);
	}, [combinedCalls, numberFilter]);
	const longGapReturn = (0, import_react.useMemo)(() => {
		if (!contactNumber || alertTypePrefs.longGapCalls === false) return null;
		const minGapDays = alertTypePrefs.longGapDays ?? 30;
		const match = findLongGapReturnCalls(contactCalls, {
			contacts,
			favorites: Array.from(favorites),
			minGapDays,
			maxAgeDays: 14
		})[0];
		if (!match || dismissedMissedIds.has(`longgap:${match.id}`)) return null;
		return match;
	}, [
		contactNumber,
		contactCalls,
		contacts,
		favorites,
		alertTypePrefs.longGapCalls,
		alertTypePrefs.longGapDays,
		dismissedMissedIds
	]);
	const stats = (0, import_react.useMemo)(() => {
		let totalDuration = 0;
		let incoming = 0;
		let outgoing = 0;
		let missed = 0;
		let spendEtb = 0;
		const sims = /* @__PURE__ */ new Set();
		contactCalls.forEach((c) => {
			totalDuration += c.duration;
			if (c.direction === "incoming") incoming += 1;
			else if (c.direction === "outgoing") outgoing += 1;
			else if (c.direction === "missed") missed += 1;
			spendEtb += estimateCallCostEtb(c, tariffs);
			if (c.sim) sims.add(c.sim);
		});
		const answered = incoming + outgoing;
		return {
			totalCalls: contactCalls.length,
			totalDuration,
			avgDuration: answered > 0 ? Math.round(totalDuration / answered) : 0,
			incoming,
			outgoing,
			missed,
			spendEtb: Number(spendEtb.toFixed(2)),
			sims: [...sims]
		};
	}, [contactCalls, tariffs]);
	const initialName = (0, import_react.useMemo)(() => {
		if (profile?.name?.trim()) return profile.name.trim();
		const linkedNamed = linkedPhones.find((p) => p.profile?.name?.trim())?.profile?.name?.trim();
		if (linkedNamed) return linkedNamed;
		return combinedCalls.find((c) => c.name?.trim())?.name?.trim() || contactNumber || "";
	}, [
		profile,
		linkedPhones,
		combinedCalls,
		contactNumber
	]);
	const initialTag = (0, import_react.useMemo)(() => {
		if (profile?.tag?.trim()) return profile.tag.trim();
		const linkedTagged = linkedPhones.find((p) => p.profile?.tag?.trim())?.profile?.tag?.trim();
		if (linkedTagged) return linkedTagged;
		return combinedCalls.find((c) => c.tag?.trim())?.tag?.trim() || "";
	}, [
		profile,
		linkedPhones,
		combinedCalls
	]);
	const [activeCategory, setActiveCategory] = (0, import_react.useState)("overview");
	const [name, setName] = (0, import_react.useState)("");
	const [tag, setTag] = (0, import_react.useState)("");
	const [notes, setNotes] = (0, import_react.useState)("");
	const [hasBirthday, setHasBirthday] = (0, import_react.useState)(false);
	const [bdayCalendar, setBdayCalendar] = (0, import_react.useState)("gregorian");
	const [bdayMonth, setBdayMonth] = (0, import_react.useState)(1);
	const [bdayDay, setBdayDay] = (0, import_react.useState)(1);
	const [bdayDayText, setBdayDayText] = (0, import_react.useState)("1");
	const [bdayYear, setBdayYear] = (0, import_react.useState)("");
	const [events, setEvents] = (0, import_react.useState)([]);
	const [newEvtTitle, setNewEvtTitle] = (0, import_react.useState)("");
	const [newEvtCalendar, setNewEvtCalendar] = (0, import_react.useState)("ethiopian");
	const [newEvtMonth, setNewEvtMonth] = (0, import_react.useState)(1);
	const [newEvtDay, setNewEvtDay] = (0, import_react.useState)(1);
	const [telegramUsername, setTelegramUsername] = (0, import_react.useState)("");
	const [instagramUsername, setInstagramUsername] = (0, import_react.useState)("");
	const [scheduleOpen, setScheduleOpen] = (0, import_react.useState)(false);
	const [scheduleAt, setScheduleAt] = (0, import_react.useState)(() => toDateTimeLocalValue(Date.now() + 36e5));
	const [scheduleNote, setScheduleNote] = (0, import_react.useState)("");
	const [confirmDelete, setConfirmDelete] = (0, import_react.useState)(false);
	const [statusCardOpen, setStatusCardOpen] = (0, import_react.useState)(false);
	const [historyLimit, setHistoryLimit] = (0, import_react.useState)(50);
	const [profileSectionsOpen, setProfileSectionsOpen] = (0, import_react.useState)({
		profile: false,
		birthday: false,
		events: false,
		social: false
	});
	(0, import_react.useEffect)(() => {
		if (!contactNumber) return;
		setNumberFilter("all");
		setStatusCardOpen(false);
		setHistoryLimit(50);
		setProfileSectionsOpen({
			profile: false,
			birthday: false,
			events: false,
			social: false
		});
	}, [contactNumber]);
	(0, import_react.useEffect)(() => {
		if (!contactNumber) return;
		setActiveCategory("overview");
		setName(initialName);
		setTag(initialTag);
		setNotes(cleanContactNote(profile?.notes));
		if (profile?.birthday) {
			setHasBirthday(true);
			setBdayCalendar(profile.birthday.calendar);
			setBdayMonth(profile.birthday.month);
			setBdayDay(profile.birthday.day);
			setBdayDayText(String(profile.birthday.day));
			setBdayYear(profile.birthday.year ? String(profile.birthday.year) : "");
		} else {
			setHasBirthday(false);
			setBdayCalendar("gregorian");
			setBdayMonth(1);
			setBdayDay(1);
			setBdayDayText("1");
			setBdayYear("");
		}
		setEvents(profile?.events ?? []);
		setNewEvtTitle("");
		setTelegramUsername(profile?.telegramUsername ?? "");
		setInstagramUsername(profile?.instagramUsername ?? "");
		setScheduleOpen(false);
		setScheduleAt(toDateTimeLocalValue(Date.now() + 36e5));
		setScheduleNote("");
		setConfirmDelete(false);
	}, [
		contactNumber,
		initialName,
		initialTag,
		profile
	]);
	(0, import_react.useEffect)(() => {
		if (!contactNumber) return;
		const onKey = (e) => {
			if (e.key === "Escape") onClose();
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [contactNumber, onClose]);
	useBackHandler({
		id: "contact-detail-modal",
		active: Boolean(contactNumber),
		priority: 50,
		onBack: onClose,
		hasUnsavedChanges: () => Boolean(contactNumber && (name !== initialName || tag !== initialTag || notes !== cleanContactNote(profile?.notes) || hasBirthday !== Boolean(profile?.birthday) || hasBirthday && (bdayCalendar !== (profile?.birthday?.calendar ?? "gregorian") || bdayMonth !== (profile?.birthday?.month ?? 1) || bdayDay !== (profile?.birthday?.day ?? 1) || bdayYear !== (profile?.birthday?.year ? String(profile.birthday.year) : "")) || JSON.stringify(events) !== JSON.stringify(profile?.events ?? []) || telegramUsername !== (profile?.telegramUsername ?? "") || instagramUsername !== (profile?.instagramUsername ?? "") || Boolean(newEvtTitle.trim()) || Boolean(scheduleNote.trim()))),
		unsavedMessage: "Discard unsaved contact profile edits?"
	});
	(0, import_react.useEffect)(() => {
		if (bodyScrollRef.current) bodyScrollRef.current.scrollTop = 0;
	}, [activeCategory, contactNumber]);
	const todaysHoliday = (0, import_react.useMemo)(() => {
		if (!contactNumber) return null;
		return getHolidaysInGregorianYearOrUpcoming(/* @__PURE__ */ new Date(), 0, calendarPrefs.defaultLang).find((h) => h.isToday) ?? null;
	}, [contactNumber, calendarPrefs.defaultLang]);
	const safeNumber = contactNumber ?? "";
	const selectedPhoneSummary = numberFilter !== "all" ? phoneSummaries.find((p) => p.key === numberFilter) : void 0;
	const activeNumber = selectedPhoneSummary?.number || contactCalls[0]?.number || profile?.number || safeNumber;
	const activeKey = selectedPhoneSummary?.key || contactKey;
	const displayName = formatDisplayNameOrPhone(name, safeNumber);
	const isFav = Boolean(contactNumber) && (favorites.has(safeNumber) || favorites.has(contactKey));
	const bdayCountdown = hasBirthday ? daysUntilAnnualDate(bdayMonth, bdayDay, bdayCalendar) : null;
	const isContactBirthdayToday = hasBirthday && bdayCountdown === 0;
	const canShowWishToday = isContactBirthdayToday || todaysHoliday !== null;
	const contactStatus = (0, import_react.useMemo)(() => {
		if (!contactKey) return buildEmptyContactStatus("", "", displayName, tag);
		if (numberFilter === "all" && linkedPhones.length > 1 && combinedCalls.length > 0) {
			const normalizedCalls = combinedCalls.map((c) => ({
				...c,
				number: safeNumber
			}));
			const syntheticProfile = profile ? {
				...profile,
				name: displayName,
				tag
			} : {
				key: contactKey,
				number: safeNumber,
				name: displayName,
				tag,
				birthday: null,
				events: [],
				notes: "",
				updatedAt: Date.now()
			};
			return computeContactStatuses(normalizedCalls, { [contactKey]: syntheticProfile }, reminderPrefs?.missedCallReminderDelayMinutes ?? 10)[contactKey] ?? buildEmptyContactStatus(contactKey, safeNumber, displayName, tag);
		}
		return contactStatuses[activeKey] ?? buildEmptyContactStatus(activeKey, activeNumber, displayName, tag);
	}, [
		contactKey,
		numberFilter,
		linkedPhones.length,
		combinedCalls,
		safeNumber,
		profile,
		displayName,
		tag,
		reminderPrefs?.missedCallReminderDelayMinutes,
		contactStatuses,
		activeKey,
		activeNumber
	]);
	const handleSaveProfile = () => {
		if (!contactNumber) return;
		const cleanTag = tag.trim();
		if (cleanTag) addCustomTag(cleanTag);
		const birthday = hasBirthday ? {
			calendar: bdayCalendar,
			month: Math.max(1, Math.min(bdayCalendar === "ethiopian" ? 13 : 12, bdayMonth)),
			day: Math.max(1, Math.min(bdayCalendar === "ethiopian" ? 30 : 31, bdayDay)),
			year: bdayYear.trim() ? Number(bdayYear) || void 0 : void 0
		} : null;
		const pendingDraftEvent = newEvtTitle.trim() ? [{
			id: `evt-${Date.now()}`,
			title: newEvtTitle.trim(),
			calendar: newEvtCalendar,
			month: Math.max(1, Math.min(newEvtCalendar === "ethiopian" ? 13 : 12, newEvtMonth)),
			day: Math.max(1, Math.min(newEvtCalendar === "ethiopian" ? 30 : 31, newEvtDay))
		}] : [];
		const cleanTg = sanitizeSocialUsername(telegramUsername);
		const cleanIg = sanitizeSocialUsername(instagramUsername);
		const nextProfile = {
			key: contactKey,
			number: profile?.number || contactCalls[0]?.number || contactNumber,
			name: name.trim() || contactNumber,
			tag: cleanTag,
			birthday,
			events: [...events, ...pendingDraftEvent],
			notes: notes.trim(),
			telegramUsername: cleanTg || void 0,
			instagramUsername: cleanIg || void 0,
			updatedAt: Date.now()
		};
		upsertContactProfile(nextProfile);
		showNotice(cleanTag ? `Saved ${nextProfile.name} (${cleanTag}).` : `Saved ${nextProfile.name}'s profile.`);
		onClose();
	};
	const displayedTagChips = (0, import_react.useMemo)(() => mergeTagOptions(availableTags, tag.trim() ? [tag.trim()] : []), [availableTags, tag]);
	const handleAddEvent = () => {
		if (!newEvtTitle.trim()) return;
		const maxD = newEvtCalendar === "ethiopian" ? newEvtMonth === 13 ? 6 : 30 : 31;
		const item = {
			id: `evt-${Date.now()}`,
			title: newEvtTitle.trim(),
			calendar: newEvtCalendar,
			month: Math.max(1, Math.min(newEvtCalendar === "ethiopian" ? 13 : 12, newEvtMonth)),
			day: Math.max(1, Math.min(maxD, newEvtDay))
		};
		setEvents((prev) => [...prev, item]);
		setNewEvtTitle("");
	};
	const suggestedWish = isContactBirthdayToday ? buildBirthdayWish(displayName, "Birthday", tag) : todaysHoliday ? buildHolidayWish(todaysHoliday.name, displayName, tag) : "";
	const handleCopyWish = async () => {
		if (!suggestedWish) return;
		try {
			await navigator.clipboard.writeText(suggestedWish);
			showNotice("Wish message copied.");
		} catch {
			showNotice("Clipboard unavailable in this browser.");
		}
	};
	const handleShareContact = async () => {
		if (!contactNumber) return;
		const mode = await shareContactVcard({
			name: displayName,
			number: contactCalls[0]?.number || contactNumber,
			tag: tag.trim() || null,
			note: notes.trim() || null
		});
		if (mode === "copied") showNotice("Contact copied to clipboard.", "success");
		else if (mode === "native") showNotice("Contact card saved & ready to share.", "success");
		else showNotice(`Shared ${displayName}.`, "success");
	};
	const maxBdayMonth = bdayCalendar === "ethiopian" ? 13 : 12;
	const categories = [
		{
			key: "overview",
			label: "Overview",
			icon: User
		},
		{
			key: "profile",
			label: "Profile & Events",
			icon: Cake
		},
		{
			key: "history",
			label: "Call History",
			icon: Phone,
			count: combinedCalls.length
		}
	];
	const activeHeading = activeCategory === "overview" ? "Contact Overview & Actions" : activeCategory === "profile" ? "Profile, Birthday & Special Events" : "Call History with Contact";
	const modalContent = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: contactNumber && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		initial: { opacity: 0 },
		animate: { opacity: 1 },
		exit: { opacity: 0 },
		transition: { duration: prefersReducedMotion ? .08 : .14 },
		className: "fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#08246B]/55 dark:bg-black/75 p-0 sm:p-4 overscroll-contain",
		onClick: onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
			initial: prefersReducedMotion ? { opacity: 0 } : {
				opacity: 0,
				y: 12,
				scale: .99
			},
			animate: prefersReducedMotion ? { opacity: 1 } : {
				opacity: 1,
				y: 0,
				scale: 1
			},
			exit: prefersReducedMotion ? { opacity: 0 } : {
				opacity: 0,
				y: 10,
				scale: .99
			},
			transition: {
				duration: prefersReducedMotion ? .1 : .15,
				ease: [
					.16,
					1,
					.3,
					1
				]
			},
			className: "w-full sm:max-w-2xl rounded-t-3xl sm:rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] flex flex-col h-[85vh] h-[85dvh] sm:h-[650px] max-h-[90vh] max-h-[90dvh] overflow-hidden shadow-xl will-change-transform",
			onClick: (e) => e.stopPropagation(),
			role: "dialog",
			"aria-modal": "true",
			"aria-label": `Contact details for ${formatDisplayNameOrPhone(displayName, contactNumber)}`,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shrink-0 p-5 pb-3.5 border-b border-[#DDE4EA] dark:border-[var(--dark-border)] space-y-3.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3.5 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactAvatar, {
									name: displayName,
									number: contactNumber,
									size: "xl"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 space-y-0.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-2 min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "text-lg font-bold text-[#08246B] dark:text-white leading-snug break-words",
											children: formatDisplayNameOrPhone(displayName, contactNumber)
										}), tag.trim() && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1 text-xs font-semibold text-[#FF6A00] break-words",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, {
												size: 12,
												className: "shrink-0"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tag.trim() })]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] font-mono tabular-nums leading-snug break-words",
										children: [linkedPhones.length > 1 && numberFilter === "all" ? `${linkedPhones.length} saved numbers combined` : `${activeNumber} · ${detectCarrier(activeNumber)}`, stats.sims.length > 0 ? ` · ${stats.sims.map((s) => s === "SIM 1" || s === "SIM 2" ? formatSimDisplay(s, simLabels) : s).join(", ")}` : ""]
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1 shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => toggleFavorite(contactNumber),
									"aria-label": isFav ? "Remove from favourites" : "Add to favourites",
									className: "min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)]",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, {
										size: 18,
										className: isFav ? "text-[#FF6A00] fill-[#FF6A00]" : "text-[#8A93A0] dark:text-[var(--dark-text-secondary)]"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: onClose,
									"aria-label": "Close contact details",
									className: "min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)]",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 18 })
								})]
							})]
						}),
						linkedPhones.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1.5 overflow-x-auto pb-0.5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setNumberFilter("all"),
								className: `min-h-[30px] px-2.5 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap shrink-0 transition-colors ${numberFilter === "all" ? "bg-[#FF6A00] text-white" : "bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#08246B] dark:text-white hover:border-[#FF6A00]"}`,
								children: [
									"All ",
									linkedPhones.length,
									" numbers (",
									combinedCalls.length,
									")"
								]
							}), phoneSummaries.map((phone) => {
								const selected = numberFilter === phone.key;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: `inline-flex items-center rounded-lg border shrink-0 transition-colors ${selected ? "bg-[#FFF0E6] dark:bg-[#FF6A00]/20 border-[#FF6A00] text-[#08246B] dark:text-white" : "bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#08246B] dark:text-white"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setNumberFilter(selected ? "all" : phone.key),
										className: "min-h-[30px] pl-2.5 pr-1.5 py-1 text-[11px] font-mono tabular-nums font-semibold whitespace-nowrap",
										title: `Filter stats to ${phone.number}`,
										children: [
											phone.number,
											" (",
											phone.totalCalls,
											")"
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => onCallBack(phone.number),
										"aria-label": `Call ${phone.number}`,
										className: "w-6 h-6 mr-1 rounded-md bg-[#FF6A00]/12 text-[#FF6A00] hover:bg-[#FF6A00] hover:text-white flex items-center justify-center transition-colors",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { size: 11 })
									})]
								}, phone.key);
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryTabs, {
							items: categories,
							activeKey: activeCategory,
							onChange: setActiveCategory,
							ariaLabel: "Contact profile categories",
							variant: "inset"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					ref: bodyScrollRef,
					className: "flex-1 min-h-0 overflow-y-auto overscroll-contain touch-pan-y [-webkit-overflow-scrolling:touch] p-5 pb-[calc(4.5rem+var(--ca-inset-bottom))] sm:pb-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CategoryPanel, {
						activeKey: activeCategory,
						label: activeHeading,
						transitionStyle: "fade",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "pb-2 border-b border-[#DDE4EA]/70 dark:border-[var(--dark-border)]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-sm font-bold text-[#08246B] dark:text-white",
									children: activeHeading
								})
							}),
							activeCategory === "overview" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-4",
								children: [
									longGapReturn && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl border border-emerald-500/30 bg-emerald-500/8 px-3 py-2 flex items-center justify-between gap-2.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2 min-w-0",
											children: [longGapReturn.direction === "missed" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneMissed, {
												size: 14,
												className: "text-[#FF6A00] shrink-0"
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneIncoming, {
												size: 14,
												className: "text-[#10B981] shrink-0"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-xs font-semibold text-[#08246B] dark:text-white leading-snug break-words",
													children: [
														"Back in touch ·",
														" ",
														longGapReturn.direction === "missed" ? "Missed call" : "Called you"
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-words tabular-nums",
													children: [formatDateTime(longGapReturn.timestamp), longGapReturn.duration > 0 ? ` · ${formatDuration(longGapReturn.duration)}` : ""]
												})]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1 shrink-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												title: "Send a reconnect message",
												"aria-label": `Called after ${longGapReturn.gapDays} ${longGapReturn.gapDays === 1 ? "Day" : "Days"} — send a reconnect message`,
												onClick: () => openWishComposer({
													contactNumber: contactCalls[0]?.number || contactNumber,
													contactName: formatDisplayNameOrPhone(displayName, contactNumber),
													contactKey,
													tag: tag.trim() || void 0,
													occasionType: "reconnect",
													occasionKey: `reconnect:${contactKey}`,
													occasionName: "Back in Touch",
													telegramUsername: profile?.telegramUsername,
													instagramUsername: profile?.instagramUsername
												}),
												className: "min-h-[32px] px-2.5 py-1 rounded-lg bg-[#FF6A00] hover:bg-[#E65F00] text-white text-[11px] font-semibold tabular-nums whitespace-nowrap transition-colors",
												children: [
													longGapReturn.gapDays,
													" ",
													longGapReturn.gapDays === 1 ? "Day" : "Days"
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => dismissLongGapCall(longGapReturn.id),
												"aria-label": "Dismiss back in touch notice",
												className: "min-h-[32px] min-w-[32px] flex items-center justify-center rounded-lg text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-black/5 dark:hover:bg-white/10 transition-colors",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 13 })
											})]
										})]
									}),
									(() => {
										const currentYear = (/* @__PURE__ */ new Date()).getFullYear();
										const occType = isContactBirthdayToday ? "birthday" : todaysHoliday ? "holiday" : "reconnect";
										const occKey = isContactBirthdayToday ? `bday-${contactKey}` : todaysHoliday ? todaysHoliday.key : `reconnect:${getEatWeekKey()}`;
										const occName = isContactBirthdayToday ? "Birthday" : todaysHoliday ? todaysHoliday.name : "Check-in";
										const wishOpened = sentWishes.some((w) => w.contactKey === contactKey && w.occasionKey === occKey && w.year === currentYear);
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "grid grid-cols-4 gap-1.5 sm:flex sm:flex-wrap sm:items-center sm:gap-2",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => onCallBack(activeNumber),
														className: "min-h-[54px] sm:min-h-[42px] px-1.5 sm:px-4 py-2 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-white text-[11px] sm:text-xs font-semibold flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-1.5 whitespace-nowrap",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, {
															size: 15,
															className: "shrink-0"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Call" })]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => setScheduleOpen((prev) => !prev),
														"aria-label": "Schedule call",
														className: `min-h-[54px] sm:min-h-[42px] px-1.5 sm:px-3.5 py-2 rounded-xl border text-[11px] sm:text-xs font-semibold flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-1.5 whitespace-nowrap transition-colors ${scheduleOpen ? "border-[#FF6A00] bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00]" : "border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)]"}`,
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {
																size: 15,
																className: "text-[#FF6A00] shrink-0"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "sm:hidden",
																children: "Schedule"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "hidden sm:inline",
																children: "Schedule call"
															})
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => void handleShareContact(),
														className: "min-h-[54px] sm:min-h-[42px] px-1.5 sm:px-3.5 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[11px] sm:text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-1.5 whitespace-nowrap",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, {
															size: 15,
															className: "text-[#FF6A00] shrink-0"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Share" })]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => openWishComposer({
															contactNumber: contactCalls[0]?.number || contactNumber,
															contactName: displayName,
															contactKey,
															tag: tag.trim() || void 0,
															occasionType: occType,
															occasionKey: occKey,
															occasionName: occName,
															telegramUsername: sanitizeSocialUsername(telegramUsername) || void 0,
															instagramUsername: sanitizeSocialUsername(instagramUsername) || void 0
														}),
														"aria-label": isContactBirthdayToday ? "Send Birthday Wish" : todaysHoliday ? `Send ${todaysHoliday.name} Wish` : "Send Wish",
														className: `min-h-[54px] sm:min-h-[42px] px-1.5 sm:px-3.5 py-2 rounded-xl border text-[11px] sm:text-xs font-semibold flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-1.5 whitespace-nowrap ${canShowWishToday ? "border-[#FF6A00]/40 bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#08246B] dark:text-white hover:border-[#FF6A00]" : "border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)]"}`,
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, {
																size: 15,
																className: "text-[#FF6A00] shrink-0"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Send Wish" }),
															wishOpened && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
																size: 12,
																className: "hidden sm:inline text-emerald-600 dark:text-emerald-400 shrink-0"
															})
														]
													})
												]
											}), canShowWishToday && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => void handleCopyWish(),
												className: "min-h-[38px] px-3 py-1.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] inline-flex items-center gap-1.5 whitespace-nowrap",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { size: 13 }), isContactBirthdayToday ? "Copy Birthday Wish" : todaysHoliday ? `Copy ${todaysHoliday.name} Wish` : "Copy Wish"]
											})]
										});
									})(),
									scheduleOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-2xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-4 space-y-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-xs font-semibold text-[#08246B] dark:text-white",
													children: ["Schedule a call with ", displayName]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => setScheduleOpen(false),
													className: "text-xs font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white",
													children: "Cancel"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SimpleScheduleTimePicker, {
												value: scheduleAt,
												onChange: setScheduleAt,
												variant: "surface",
												ariaLabel: "Scheduled call date and time",
												resetKey: scheduleOpen
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-col sm:flex-row gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "text",
													value: scheduleNote,
													onChange: (e) => setScheduleNote(e.target.value),
													placeholder: "Note / topic (optional)",
													className: "flex-1 min-h-[40px] rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-2 text-xs text-[#08246B] dark:text-white"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => {
														const parsed = parseDateTimeLocalValue(scheduleAt);
														if (Number.isNaN(parsed)) return;
														scheduleCall({
															number: contactCalls[0]?.number || contactNumber,
															name: displayName,
															scheduledFor: parsed,
															note: scheduleNote.trim() || null
														});
														setScheduleNote("");
														setScheduleOpen(false);
													},
													className: "min-h-[40px] px-4 py-2 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-white text-xs font-semibold whitespace-nowrap shrink-0",
													children: "Schedule Call"
												})]
											})
										]
									}),
									contactScheduled.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-2xl bg-[#FFF0E6]/70 dark:bg-[#FF6A00]/10 border border-[#FF6A00]/30 p-3.5 space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs font-semibold text-[#FF6A00]",
											children: [
												"Scheduled calls (",
												contactScheduled.length,
												")"
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "divide-y divide-[#FF6A00]/20",
											children: contactScheduled.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "py-2 first:pt-0 last:pb-0 flex flex-wrap items-center justify-between gap-2 text-xs",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "min-w-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "font-semibold text-[#08246B] dark:text-white tabular-nums",
														children: [
															formatScheduledCountdown(item.scheduledFor),
															" · ",
															formatScheduledLabel(item)
														]
													}), item.note && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-words",
														children: item.note
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-1.5 shrink-0",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															onClick: () => snoozeScheduledCall(item.id, 15),
															className: "min-h-[32px] px-2 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-[11px] font-semibold text-[#08246B] dark:text-white",
															children: "+15m"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															onClick: async () => {
																const delivery = await downloadTextFile(`call-${item.id}.ics`, buildScheduledCallIcs(item), "text/calendar;charset=utf-8", `Call Reminder (${displayName})`);
																showNotice(delivery === "native" ? "Calendar file saved to Downloads & ready to open." : "Saved .ics calendar file.");
															},
															"aria-label": "Download calendar invite",
															className: "min-h-[32px] px-2 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-[#08246B] dark:text-white flex items-center",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 12 })
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
															type: "button",
															onClick: () => completeScheduledCall(item.id),
															"aria-label": "Mark scheduled call done",
															className: "min-h-[32px] px-2 rounded-lg bg-[#FF6A00] text-white text-[11px] font-semibold flex items-center gap-1",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 12 }), "Done"]
														})
													]
												})]
											}, item.id))
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-2 sm:grid-cols-4 gap-2.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3 space-y-0.5",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
														children: linkedPhones.length > 1 && numberFilter === "all" ? "All numbers calls" : "Total calls"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-lg font-bold tabular-nums text-[#08246B] dark:text-white",
														children: stats.totalCalls
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-[11px] text-[#8A93A0] dark:text-[var(--dark-text-muted)] tabular-nums",
														children: [
															stats.incoming,
															" in · ",
															stats.outgoing,
															" out · ",
															stats.missed,
															" missed"
														]
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3 space-y-0.5",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
														children: "Talk time"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-lg font-bold tabular-nums text-[#08246B] dark:text-white",
														children: formatDuration(stats.totalDuration)
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-[11px] text-[#8A93A0] dark:text-[var(--dark-text-muted)] tabular-nums",
														children: ["Avg ", formatDuration(stats.avgDuration)]
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3 space-y-0.5",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
														children: "Est. spend"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-lg font-bold tabular-nums text-[#FF6A00]",
														children: formatEtb(stats.spendEtb)
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-[11px] text-[#8A93A0] dark:text-[var(--dark-text-muted)]",
														children: "Outgoing airtime"
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3 space-y-0.5",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
														children: "Last call"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-sm font-bold tabular-nums text-[#08246B] dark:text-white leading-snug break-words",
														children: contactCalls[0] ? formatDateTime(contactCalls[0].timestamp) : "No calls"
													}),
													contactCalls[0] && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-[11px] text-[#8A93A0] dark:text-[var(--dark-text-muted)] leading-snug break-words",
														children: [formatEthiopianShort(contactCalls[0].timestamp), " EC"]
													})
												]
											})
										]
									}),
									phoneSummaries.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-2xl bg-[#EEF2F6]/80 dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3.5 space-y-2.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2 min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, {
													size: 14,
													className: "text-[#FF6A00] shrink-0"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-xs font-bold text-[#08246B] dark:text-white leading-snug",
													children: [
														"All Saved Numbers & Stats (",
														phoneSummaries.length,
														")"
													]
												})]
											}), numberFilter !== "all" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setNumberFilter("all"),
												className: "text-[11px] font-semibold text-[#FF6A00] hover:underline whitespace-nowrap shrink-0",
												children: "Show all combined"
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "divide-y divide-[#DDE4EA] dark:divide-[var(--dark-border)] rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] overflow-hidden",
											children: phoneSummaries.map((item) => {
												const isSelected = numberFilter === item.key;
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: `px-3 py-2.5 flex items-center justify-between gap-2.5 transition-colors ${isSelected ? "bg-[#FFF0E6]/60 dark:bg-[#FF6A00]/10" : ""}`,
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => setNumberFilter(isSelected ? "all" : item.key),
														className: "min-w-0 flex-1 text-left space-y-0.5",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "flex flex-wrap items-center gap-x-2 gap-y-0.5",
																children: [
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																		className: "text-xs font-mono font-bold tabular-nums text-[#08246B] dark:text-white",
																		children: item.number
																	}),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																		className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
																		children: item.carrier
																	}),
																	item.key === contactKey && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																		className: "text-[10px] font-semibold text-[#FF6A00]",
																		children: "Primary"
																	})
																]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums",
																children: [
																	item.totalCalls,
																	" ",
																	item.totalCalls === 1 ? "call" : "calls",
																	" (",
																	item.incoming,
																	" in · ",
																	item.outgoing,
																	" out · ",
																	item.missed,
																	" missed) · ",
																	formatDuration(item.totalDuration),
																	item.spendEtb > 0 ? ` · ${formatEtb(item.spendEtb)}` : ""
																]
															}),
															item.lastTimestamp > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																className: "text-[10px] text-[#8A93A0] dark:text-[var(--dark-text-muted)] tabular-nums",
																children: ["Last call: ", formatDateTime(item.lastTimestamp)]
															})
														]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center gap-1.5 shrink-0",
														children: [item.key !== contactKey && onOpenContact && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															onClick: () => onOpenContact(item.number),
															className: "min-h-[30px] px-2 py-1 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[11px] font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] whitespace-nowrap",
															title: `Edit profile for ${item.number}`,
															children: "Edit"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
															type: "button",
															onClick: () => onCallBack(item.number),
															"aria-label": `Call ${item.number}`,
															className: "min-h-[30px] px-2.5 py-1 rounded-lg bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] hover:bg-[#FF6A00] hover:text-white text-[11px] font-semibold flex items-center gap-1 whitespace-nowrap transition-colors",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { size: 11 }), "Call"]
														})]
													})]
												}, item.key);
											})
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-2xl bg-[#EEF2F6]/80 dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] overflow-hidden",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											"aria-expanded": statusCardOpen,
											onClick: () => setStatusCardOpen((prev) => !prev),
											className: "w-full p-4 flex items-center justify-between gap-2.5 text-left hover:bg-[#DDE4EA]/40 dark:hover:bg-[var(--dark-elevated)]/40 transition-colors",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2.5 min-w-0 flex-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: `w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${contactStatus.currentStreak >= 3 ? "bg-[#FFF0E6] dark:bg-[#FF6A00]/20 text-[#FF6A00]" : "bg-white dark:bg-[var(--dark-surface)] text-[#08246B] dark:text-[#FF6A00] border border-[#DDE4EA] dark:border-[var(--dark-border)]"}`,
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { size: 17 })
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "min-w-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-xs font-bold text-[#08246B] dark:text-white leading-snug break-words",
														children: [
															"Status with ",
															displayName,
															": ",
															contactStatus.statusHeadline
														]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-words",
														children: statusCardOpen ? contactStatus.statusSubtext : `${contactStatus.currentStreak}d streak · Best ${contactStatus.longestStreak}d · ${contactStatus.totalConnectedDays}d connected`
													})]
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2.5 shrink-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-right",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-sm font-mono font-bold tabular-nums text-[#FF6A00] flex items-center justify-end gap-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { size: 13 }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [contactStatus.contactScore, " pts"] })]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-[10px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
														children: [
															contactStatus.earnedBadgesCount,
															"/",
															contactStatus.badges.length,
															" badges"
														]
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
													size: 16,
													className: `text-[#8A93A0] dark:text-[var(--dark-text-muted)] shrink-0 transition-transform duration-200 ${statusCardOpen ? "rotate-180" : ""}`
												})]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
											initial: false,
											children: statusCardOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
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
												transition: { duration: prefersReducedMotion ? .1 : .2 },
												className: "overflow-hidden",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "px-4 pb-4 pt-3 border-t border-[#DDE4EA]/80 dark:border-[var(--dark-border)] space-y-3.5",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "grid grid-cols-3 gap-2 text-center",
															children: [
																/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																	className: "py-1.5",
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																		className: "text-sm font-mono font-bold tabular-nums text-[#08246B] dark:text-white",
																		children: [contactStatus.currentStreak, "d"]
																	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																		className: "text-[10px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
																		children: "Current Streak"
																	})]
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																	className: "py-1.5 border-x border-[#DDE4EA]/80 dark:border-[var(--dark-border)]",
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																		className: "text-sm font-mono font-bold tabular-nums text-[#08246B] dark:text-white",
																		children: [contactStatus.longestStreak, "d"]
																	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																		className: "text-[10px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
																		children: "Best Streak"
																	})]
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																	className: "py-1.5",
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																		className: "text-sm font-mono font-bold tabular-nums text-[#08246B] dark:text-white",
																		children: [contactStatus.totalConnectedDays, "d"]
																	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																		className: "text-[10px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
																		children: "Connected Days"
																	})]
																})
															]
														}),
														contactStatus.nextMilestoneDays !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "space-y-1.5",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "flex items-center justify-between text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
																	"Next goal: ",
																	contactStatus.nextMilestoneDays,
																	"-Day Badge"
																] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																	className: "font-mono font-semibold text-[#08246B] dark:text-white",
																	children: [
																		Math.min(contactStatus.currentStreak, contactStatus.nextMilestoneDays),
																		"/",
																		contactStatus.nextMilestoneDays,
																		"d"
																	]
																})]
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																className: "h-1.5 w-full rounded-full bg-white dark:bg-[var(--dark-surface)] overflow-hidden",
																children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																	className: "h-full rounded-full bg-[#FF6A00] transition-[width] duration-200",
																	style: { width: `${Math.min(100, Math.round(contactStatus.currentStreak / contactStatus.nextMilestoneDays * 100))}%` }
																})
															})]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "space-y-2 pt-1",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "flex items-center justify-between gap-2",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																	className: "text-[11px] font-semibold text-[#08246B] dark:text-white flex items-center gap-1.5",
																	children: [
																		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, {
																			size: 13,
																			className: "text-[#FF6A00]"
																		}),
																		"Contact Badges (",
																		contactStatus.earnedBadgesCount,
																		"/",
																		contactStatus.badges.length,
																		")"
																	]
																}), onShareMilestone && (contactStatus.earnedBadgesCount > 0 || contactStatus.currentStreak > 0 || contactStatus.longestStreak > 0) && (() => {
																	const shareRecord = buildContactMilestoneShareRecord(contactStatus, contactMilestones);
																	if (!shareRecord) return null;
																	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																		type: "button",
																		onClick: () => onShareMilestone(shareRecord),
																		className: "min-h-[30px] px-2.5 py-1 rounded-lg bg-[#FF6A00] hover:bg-[#E65F00] text-[11px] font-semibold text-white flex items-center gap-1 whitespace-nowrap transition-colors",
																		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { size: 11 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: contactStatus.earnedBadgesCount > 0 ? "Share Milestone" : "Share Streak" })]
																	});
																})()]
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																className: "grid grid-cols-2 sm:grid-cols-4 gap-2",
																children: contactStatus.badges.map((badge) => {
																	const handleBadgeClick = () => {
																		if (!badge.earned || !onShareMilestone) return;
																		const record = buildContactMilestoneShareRecord(contactStatus, contactMilestones, badge);
																		if (record) onShareMilestone(record);
																	};
																	const isInteractive = badge.earned && Boolean(onShareMilestone);
																	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																		type: "button",
																		disabled: !isInteractive,
																		onClick: handleBadgeClick,
																		className: `text-left rounded-xl border px-2.5 py-2 space-y-0.5 transition-colors ${badge.earned ? "bg-white dark:bg-[var(--dark-surface)] border-[#FF6A00]/45 hover:border-[#FF6A00]" : "bg-white/50 dark:bg-[var(--dark-surface)]/50 border-[#DDE4EA] dark:border-[var(--dark-border)] opacity-70 cursor-default"}`,
																		children: [
																			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																				className: "flex items-center justify-between gap-1",
																				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																					className: "text-xs font-mono font-bold tabular-nums text-[#08246B] dark:text-white",
																					children: [badge.days, "d"]
																				}), badge.earned ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
																					size: 12,
																					className: "text-[#10B981] shrink-0"
																				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
																					size: 11,
																					className: "text-[#8A93A0] shrink-0"
																				})]
																			}),
																			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																				className: "text-[11px] font-semibold text-[#08246B] dark:text-white leading-tight break-words",
																				children: badge.title
																			}),
																			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																				className: "text-[10px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-tight break-words",
																				children: badge.earned ? `+${badge.points} pts${badge.unlockedEatDate ? ` · ${badge.unlockedEatDate}` : ""}` : `+${badge.points} pts goal`
																			})
																		]
																	}, badge.id);
																})
															})]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
															className: "text-[10px] text-[#8A93A0] dark:text-[var(--dark-text-muted)] tabular-nums",
															children: [
																"Score breakdown: ",
																contactStatus.totalConnectedDays,
																" connected day",
																contactStatus.totalConnectedDays === 1 ? "" : "s",
																" · ",
																contactStatus.quickCallbacksCount,
																" quick callback",
																contactStatus.quickCallbacksCount === 1 ? "" : "s",
																" · ",
																contactStatus.taggedOrNotedCallsCount,
																" tagged/noted call",
																contactStatus.taggedOrNotedCallsCount === 1 ? "" : "s",
																" · EAT (UTC+3)"
															]
														})
													]
												})
											})
										})]
									})
								]
							}),
							activeCategory === "profile" && (() => {
								const allProfileOpen = profileSectionsOpen.profile && profileSectionsOpen.birthday && profileSectionsOpen.events && profileSectionsOpen.social;
								const toggleProfileSection = (key) => setProfileSectionsOpen((prev) => ({
									...prev,
									[key]: !prev[key]
								}));
								const bdaySummary = hasBirthday ? `${bdayCalendar === "ethiopian" ? getEthiopianMonthName(bdayMonth, "english") : GREGORIAN_MONTHS[bdayMonth - 1]} ${bdayDay}${bdayCountdown !== null ? bdayCountdown === 0 ? " · Today!" : ` · In ${bdayCountdown}d` : ""}` : "Not set";
								const socialParts = [
									sanitizeSocialUsername(telegramUsername) ? `@${sanitizeSocialUsername(telegramUsername)}` : "",
									sanitizeSocialUsername(instagramUsername) ? `IG @${sanitizeSocialUsername(instagramUsername)}` : "",
									notes.trim() ? "Notes added" : ""
								].filter(Boolean);
								const socialSummary = socialParts.length > 0 ? socialParts.join(" · ") : "Optional";
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-2 px-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[11px] font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
												children: "Tap any section below to expand or collapse"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setProfileSectionsOpen({
													profile: !allProfileOpen,
													birthday: !allProfileOpen,
													events: !allProfileOpen,
													social: !allProfileOpen
												}),
												className: "min-h-[28px] px-2.5 py-1 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-[11px] font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] transition-colors shrink-0",
												children: allProfileOpen ? "Collapse all" : "Expand all"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-2xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] overflow-hidden",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												"aria-expanded": profileSectionsOpen.profile,
												onClick: () => toggleProfileSection("profile"),
												className: "w-full px-4 py-3 flex items-center justify-between gap-2.5 text-left hover:bg-[#DDE4EA]/45 dark:hover:bg-[var(--dark-elevated)]/40 transition-colors",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-2.5 min-w-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, {
														size: 15,
														className: "text-[#FF6A00] shrink-0"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "min-w-0",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-xs font-bold text-[#08246B] dark:text-white leading-snug break-words",
															children: "Profile & Relationship Tag"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
															className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-words",
															children: [displayName, tag.trim() ? ` · ${tag.trim()}` : " · No tag"]
														})]
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
													size: 16,
													className: `text-[#8A93A0] dark:text-[var(--dark-text-muted)] shrink-0 transition-transform duration-200 ${profileSectionsOpen.profile ? "rotate-180" : ""}`
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
												initial: false,
												children: profileSectionsOpen.profile && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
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
													transition: { duration: prefersReducedMotion ? .1 : .18 },
													className: "overflow-hidden",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "px-4 pb-4 pt-3 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] grid grid-cols-1 sm:grid-cols-2 gap-3",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
															className: "block space-y-1",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "text-xs font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
																children: "Display name"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																type: "text",
																value: name,
																onChange: (e) => setName(e.target.value),
																placeholder: "Contact name",
																className: "w-full rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-2 text-sm text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
															})]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "space-y-2 sm:col-span-2",
															children: [
																/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																	className: "flex flex-wrap items-center justify-between gap-2",
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																		className: "text-xs font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
																		children: "Relationship / role tag"
																	}), tag.trim() ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																		className: "inline-flex items-center gap-1 text-xs font-semibold text-[#FF6A00]",
																		children: [
																			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, {
																				size: 12,
																				className: "shrink-0"
																			}),
																			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Selected: ", tag.trim()] }),
																			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																				type: "button",
																				onClick: () => setTag(""),
																				"aria-label": "Clear selected tag",
																				className: "ml-0.5 p-0.5 rounded hover:bg-[#FF6A00]/15",
																				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 12 })
																			})
																		]
																	}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																		className: "text-[11px] text-[#8A93A0] dark:text-[var(--dark-text-muted)]",
																		children: "No tag selected"
																	})]
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																	className: "flex flex-wrap items-center gap-1.5",
																	children: displayedTagChips.map((preset) => {
																		const selected = tag.trim().toLowerCase() === preset.toLowerCase();
																		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																			type: "button",
																			onClick: () => setTag(selected ? "" : preset),
																			className: `min-h-[36px] px-3 py-1 rounded-lg text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors ${selected ? "bg-[#FF6A00] text-white" : "bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#08246B] dark:text-white hover:border-[#FF6A00]"}`,
																			children: [
																				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, {
																					size: 11,
																					className: "shrink-0"
																				}),
																				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: preset }),
																				selected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
																					size: 12,
																					className: "shrink-0"
																				})
																			]
																		}, preset);
																	})
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																	className: "flex items-center gap-2",
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																		type: "text",
																		value: tag,
																		"aria-label": "Custom tag name",
																		onChange: (e) => setTag(e.target.value),
																		onKeyDown: (e) => {
																			if (e.key === "Enter" && tag.trim()) {
																				e.preventDefault();
																				const saved = addCustomTag(tag);
																				if (saved) setTag(saved);
																			}
																		},
																		placeholder: "Type custom tag (e.g. Graphics Designer)...",
																		className: "flex-1 min-w-0 rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-2 text-xs text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
																	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																		type: "button",
																		disabled: !tag.trim(),
																		onClick: () => {
																			const saved = addCustomTag(tag);
																			if (saved) {
																				setTag(saved);
																				showNotice(`Tag "${saved}" added. Tap Save to apply.`);
																			}
																		},
																		className: "min-h-[38px] px-3 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] disabled:opacity-45 text-xs font-semibold text-[#FF6A00] hover:border-[#FF6A00] flex items-center gap-1 whitespace-nowrap shrink-0",
																		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { size: 13 }), "Add tag"]
																	})]
																})
															]
														})]
													})
												})
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-2xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] overflow-hidden",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												"aria-expanded": profileSectionsOpen.birthday,
												onClick: () => toggleProfileSection("birthday"),
												className: "w-full px-4 py-3 flex items-center justify-between gap-2.5 text-left hover:bg-[#DDE4EA]/45 dark:hover:bg-[var(--dark-elevated)]/40 transition-colors",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-2.5 min-w-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cake, {
														size: 15,
														className: "text-[#FF6A00] shrink-0"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "min-w-0",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-xs font-bold text-[#08246B] dark:text-white leading-snug break-words",
															children: "Birthday"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-words tabular-nums",
															children: bdaySummary
														})]
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
													size: 16,
													className: `text-[#8A93A0] dark:text-[var(--dark-text-muted)] shrink-0 transition-transform duration-200 ${profileSectionsOpen.birthday ? "rotate-180" : ""}`
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
												initial: false,
												children: profileSectionsOpen.birthday && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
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
													transition: { duration: prefersReducedMotion ? .1 : .18 },
													className: "overflow-hidden",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "px-4 pb-4 pt-3 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] space-y-2.5",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex flex-wrap items-center justify-between gap-2",
															children: [bdayCountdown !== null ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "text-xs font-medium text-[#FF6A00] tabular-nums",
																children: bdayCountdown === 0 ? "Today!" : `In ${bdayCountdown} days`
															}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
																children: "No birthday saved yet"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																onClick: () => setHasBirthday((prev) => !prev),
																className: "min-h-[34px] px-3 py-1 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-xs font-semibold text-[#08246B] dark:text-white",
																children: hasBirthday ? "Remove birthday" : "Set birthday"
															})]
														}), hasBirthday && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "grid grid-cols-2 sm:grid-cols-4 gap-2",
															children: [
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomSelect, {
																	ariaLabel: "Birthday calendar system",
																	value: bdayCalendar,
																	variant: "surface",
																	fullWidth: true,
																	compact: true,
																	options: [{
																		value: "gregorian",
																		label: "Gregorian"
																	}, {
																		value: "ethiopian",
																		label: "Ethiopian"
																	}],
																	onChange: (val) => {
																		const nextCal = val;
																		setBdayCalendar(nextCal);
																		if (nextCal === "gregorian" && bdayMonth > 12) setBdayMonth(12);
																		const nextMax = nextCal === "ethiopian" ? 30 : 31;
																		if (bdayDay > nextMax) {
																			setBdayDay(nextMax);
																			setBdayDayText(String(nextMax));
																		}
																	}
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomSelect, {
																	ariaLabel: "Birthday month",
																	value: String(bdayMonth),
																	variant: "surface",
																	fullWidth: true,
																	compact: true,
																	options: Array.from({ length: maxBdayMonth }, (_, idx) => idx + 1).map((m) => ({
																		value: String(m),
																		label: bdayCalendar === "ethiopian" ? getEthiopianMonthName(m, "english") : GREGORIAN_MONTHS[m - 1]
																	})),
																	onChange: (val) => setBdayMonth(Number(val))
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																	type: "text",
																	inputMode: "numeric",
																	pattern: "[0-9]*",
																	maxLength: 2,
																	value: bdayDayText,
																	onChange: (e) => {
																		const digits = e.target.value.replace(/\D/g, "").slice(0, 2);
																		setBdayDayText(digits);
																		if (digits !== "") {
																			const clamped = Math.max(1, Math.min(bdayCalendar === "ethiopian" ? bdayMonth === 13 ? 6 : 30 : 31, Number(digits)));
																			setBdayDay(clamped);
																		}
																	},
																	onBlur: () => {
																		const maxD = bdayCalendar === "ethiopian" ? bdayMonth === 13 ? 6 : 30 : 31;
																		const parsed = Number(bdayDayText);
																		const safe = parsed >= 1 ? Math.min(maxD, parsed) : Math.max(1, Math.min(maxD, bdayDay));
																		setBdayDay(safe);
																		setBdayDayText(String(safe));
																	},
																	"aria-label": "Birthday day",
																	placeholder: "Day",
																	className: "rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-2.5 py-2 text-xs font-mono tabular-nums text-[#08246B] dark:text-white"
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																	type: "number",
																	value: bdayYear,
																	onChange: (e) => setBdayYear(e.target.value),
																	"aria-label": "Birth year optional",
																	placeholder: "Year (opt.)",
																	className: "rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-2.5 py-2 text-xs font-mono tabular-nums text-[#08246B] dark:text-white"
																})
															]
														})]
													})
												})
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-2xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] overflow-hidden",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												"aria-expanded": profileSectionsOpen.events,
												onClick: () => toggleProfileSection("events"),
												className: "w-full px-4 py-3 flex items-center justify-between gap-2.5 text-left hover:bg-[#DDE4EA]/45 dark:hover:bg-[var(--dark-elevated)]/40 transition-colors",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-2.5 min-w-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarHeart, {
														size: 15,
														className: "text-[#FF6A00] shrink-0"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "min-w-0",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-xs font-bold text-[#08246B] dark:text-white leading-snug break-words",
															children: "Special Events & Anniversaries"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-words tabular-nums",
															children: events.length === 0 ? "No special events yet" : `${events.length} event${events.length === 1 ? "" : "s"} saved`
														})]
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
													size: 16,
													className: `text-[#8A93A0] dark:text-[var(--dark-text-muted)] shrink-0 transition-transform duration-200 ${profileSectionsOpen.events ? "rotate-180" : ""}`
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
												initial: false,
												children: profileSectionsOpen.events && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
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
													transition: { duration: prefersReducedMotion ? .1 : .18 },
													className: "overflow-hidden",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "px-4 pb-4 pt-3 border-t border-[#DDE4EA] dark:border-[var(--dark-border)]",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpecialEventsEditor, {
															events,
															onRemoveEvent: (id) => setEvents((prev) => prev.filter((item) => item.id !== id)),
															newTitle: newEvtTitle,
															onNewTitleChange: setNewEvtTitle,
															newCalendar: newEvtCalendar,
															onNewCalendarChange: setNewEvtCalendar,
															newMonth: newEvtMonth,
															onNewMonthChange: setNewEvtMonth,
															newDay: newEvtDay,
															onNewDayChange: setNewEvtDay,
															onAddEvent: handleAddEvent,
															variant: "surface",
															hideHeader: true
														})
													})
												})
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-2xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] overflow-hidden",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												"aria-expanded": profileSectionsOpen.social,
												onClick: () => toggleProfileSection("social"),
												className: "w-full px-4 py-3 flex items-center justify-between gap-2.5 text-left hover:bg-[#DDE4EA]/45 dark:hover:bg-[var(--dark-elevated)]/40 transition-colors",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-2.5 min-w-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, {
														size: 15,
														className: "text-[#FF6A00] shrink-0"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "min-w-0",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-xs font-bold text-[#08246B] dark:text-white leading-snug break-words",
															children: "Social & Contact Notes"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-words",
															children: socialSummary
														})]
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
													size: 16,
													className: `text-[#8A93A0] dark:text-[var(--dark-text-muted)] shrink-0 transition-transform duration-200 ${profileSectionsOpen.social ? "rotate-180" : ""}`
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
												initial: false,
												children: profileSectionsOpen.social && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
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
													transition: { duration: prefersReducedMotion ? .1 : .18 },
													className: "overflow-hidden",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "px-4 pb-4 pt-3 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] space-y-3",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
																className: "block space-y-1",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "text-xs font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
																	children: "Telegram username (optional)"
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																	type: "text",
																	value: telegramUsername,
																	onChange: (e) => setTelegramUsername(e.target.value),
																	placeholder: "@username",
																	className: "w-full rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-2 text-xs text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
																})]
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
																className: "block space-y-1",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "text-xs font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
																	children: "Instagram username (optional)"
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																	type: "text",
																	value: instagramUsername,
																	onChange: (e) => setInstagramUsername(e.target.value),
																	placeholder: "@username",
																	className: "w-full rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-2 text-xs text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
																})]
															})]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
															className: "block space-y-1",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "text-xs font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
																children: "Contact notes"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
																rows: 2,
																value: notes,
																onChange: (e) => setNotes(e.target.value),
																placeholder: "Personal or work context...",
																className: "w-full rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-2 text-xs text-[#08246B] dark:text-white resize-none focus:outline-none focus:border-[#FF6A00]"
															})]
														})]
													})
												})
											})]
										})
									]
								});
							})(),
							activeCategory === "history" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
										className: "text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
										children: [
											"All calls with ",
											displayName,
											" (",
											contactCalls.length,
											")"
										]
									}), linkedPhones.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[11px] text-[#8A93A0] dark:text-[var(--dark-text-muted)] tabular-nums",
										children: numberFilter === "all" ? `Showing all ${linkedPhones.length} numbers` : `Filtered: ${activeNumber}`
									})]
								}), contactCalls.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-[#8A93A0] dark:text-[var(--dark-text-muted)] py-3 border-y border-[#DDE4EA] dark:border-[var(--dark-border)]",
									children: "No calls logged with this number yet."
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] divide-y divide-[#DDE4EA] dark:divide-[var(--dark-border)] overflow-hidden",
										children: contactCalls.slice(0, historyLimit).map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => onSelectCall(c),
											className: "w-full px-3.5 py-2.5 flex items-center justify-between gap-3 text-left hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] transition-colors",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0 space-y-0.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#08246B] dark:text-white tabular-nums",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DirectionIcon, { direction: c.direction }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatCallDirectionLabel(c.direction) }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															"aria-hidden": "true",
															children: "·"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatDateTime(c.timestamp) }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															"aria-hidden": "true",
															children: "·"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "text-[#8A93A0] dark:text-[var(--dark-text-muted)]",
															children: [formatEthiopianShort(c.timestamp), " EC"]
														})
													]
												}), (linkedPhones.length > 1 || c.note || c.sim) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[11px] leading-snug text-[#4B5563] dark:text-[var(--dark-text-secondary)] break-words",
													children: [
														linkedPhones.length > 1 && numberFilter === "all" ? c.number : "",
														c.sim ? formatSimDisplay(c.sim, simLabels) : "",
														c.note ? c.note : ""
													].filter(Boolean).join(" · ")
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-right shrink-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs font-mono tabular-nums text-[#08246B] dark:text-white",
													children: c.duration > 0 ? formatDuration(c.duration) : "0s"
												}), c.direction === "outgoing" && c.duration > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[11px] font-mono tabular-nums text-[#FF6A00]",
													children: formatEtb(estimateCallCostEtb(c, tariffs))
												})]
											})]
										}, c.id))
									}), contactCalls.length > historyLimit && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setHistoryLimit((n) => n + 100),
										className: "w-full min-h-[40px] rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-xs font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] transition-colors",
										children: [
											"Show more calls (",
											contactCalls.length - historyLimit,
											" remaining)"
										]
									})]
								})]
							})
						]
					})
				}),
				activeCategory === "profile" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shrink-0 flex flex-wrap items-center justify-between gap-2 px-5 pt-3.5 pb-[calc(0.875rem+var(--ca-inset-bottom))] sm:pb-3.5 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F5F7FA]/90 dark:bg-[var(--dark-canvas)]/90",
					children: [profile ? confirmDelete ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								removeContactProfile(profile.key);
								setConfirmDelete(false);
								onClose();
							},
							className: "min-h-[42px] px-3.5 py-2 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-xs font-semibold text-white whitespace-nowrap",
							children: "Confirm delete"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setConfirmDelete(false),
							className: "min-h-[42px] px-3 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] whitespace-nowrap",
							children: "Cancel"
						})]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setConfirmDelete(true),
						className: "min-h-[42px] px-3.5 py-2 rounded-xl border border-[#FCA5A5] dark:border-[#EF4444]/40 text-xs font-semibold text-[#DC2626] dark:text-[#F28B82] hover:bg-[#FEE2E2]/40 dark:hover:bg-[#EF4444]/10 flex items-center gap-1.5 whitespace-nowrap",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { size: 14 }), "Delete"]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 ml-auto",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: onClose,
							className: "min-h-[42px] px-4 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] whitespace-nowrap",
							children: "Cancel"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: handleSaveProfile,
							className: "min-h-[42px] px-5 py-2 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-xs font-semibold text-white flex items-center gap-1.5 whitespace-nowrap",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 14 }), "Save"]
						})]
					})]
				})
			]
		}, "contact-detail-dialog")
	}, "contact-detail-backdrop") });
	if (typeof document === "undefined") return modalContent;
	return (0, import_react_dom.createPortal)(modalContent, document.body);
});
export { ContactDetailModal };
