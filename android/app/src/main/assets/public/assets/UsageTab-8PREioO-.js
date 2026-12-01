import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { A as SlidersHorizontal, B as Search, En as require_react, F as ShieldAlert, G as Plus, H as RefreshCw, Sn as ArrowUpDown, V as RotateCcw, Yt as Clock, d as User, dn as Cake, en as ChevronRight, g as Upload, jt as GitMerge, k as Smartphone, kt as Hash, n as X, nn as ChevronDown, p as UserPlus, rn as Check, rt as Package, u as Users, w as Tag } from "./vendor-icons-B_cDp4zM.js";
import { f as require_jsx_runtime, t as motion } from "./vendor-motion-B5ZiYs55.js";
import { D as FlaticonIcon, S as ContactAvatar, _ as CustomSelect, b as CategoryTabs, p as QuickScheduleModal, u as SpecialEventsEditor, v as CarrierUssdModal, y as CategoryPanel } from "./index-o5O2ms2L.js";
import { n as AnimatePresence, t as useReducedMotion } from "./use-reduced-motion-DomjTKOp.js";
import { o as HorizontalUsageBar, t as DateRangePicker } from "./DateRangePicker-Cw4VoQHk.js";
import { p as require_react_dom } from "./vendor-recharts-B9g5bEKa.js";
import { F as cleanContactNote, Ft as estimateCallCostEtb, G as parseCsvContacts, H as isContactPickerSupported, I as countLinkedNumbersByName, It as formatEtb, J as readUploadedTextFile, K as parseVCardContacts, L as daysUntilAnnualDate, Mt as VOICE_BUNDLE_PRESETS, Nt as computeBundleStatus, P as canSyncAllPhoneContacts, Pt as detectCarrier, Q as contactStats, Rt as formatSimDisplay, Tt as getHolidaysInGregorianYearOrUpcoming, U as loadAllPhoneContacts, W as mergeTagOptions, _ as formatDisplayNameOrPhone, at as totalSpendEtb, dt as formatDuration, ln as triggerHaptic, mt as isPhoneLikeName, n as useCalls, q as pickPhoneContacts, rt as simStats, tt as filterByRange, ut as formatDateTime, v as sanitizeSocialUsername, wt as getEthiopianMonthName, yt as formatEthiopianShort, z as getContactKey } from "./CallsContext-BRF7J5yD.js";
import { r as useBackHandler } from "./backNavigation-ZpsNtuNU.js";
import { t as useLockBodyScroll } from "./useLockBodyScroll-DTQw-sNe.js";
// src/components/SavedContactFormModal.tsx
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
function SavedContactFormModal({ open, onClose, onSaved }) {
	const { contacts, availableTags, addCustomTag, upsertContactProfile, showNotice } = useCalls();
	useLockBodyScroll(open);
	const prefersReducedMotion = useReducedMotion();
	(0, import_react.useEffect)(() => {
		if (!open) return;
		const onKey = (e) => {
			if (e.key === "Escape") onClose();
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [open, onClose]);
	const [name, setName] = (0, import_react.useState)("");
	const [number, setNumber] = (0, import_react.useState)("");
	const [tag, setTag] = (0, import_react.useState)("");
	const [notes, setNotes] = (0, import_react.useState)("");
	const [hasBirthday, setHasBirthday] = (0, import_react.useState)(false);
	const [bdayCalendar, setBdayCalendar] = (0, import_react.useState)("ethiopian");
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
	const maxBdayMonth = bdayCalendar === "ethiopian" ? 13 : 12;
	const maxEvtMonth = newEvtCalendar === "ethiopian" ? 13 : 12;
	const resetForm = () => {
		setName("");
		setNumber("");
		setTag("");
		setNotes("");
		setHasBirthday(false);
		setBdayCalendar("ethiopian");
		setBdayMonth(1);
		setBdayDay(1);
		setBdayDayText("1");
		setBdayYear("");
		setEvents([]);
		setNewEvtTitle("");
		setTelegramUsername("");
		setInstagramUsername("");
	};
	useBackHandler({
		id: "saved-contact-form-modal",
		active: open,
		priority: 55,
		onBack: () => {
			resetForm();
			onClose();
		},
		hasUnsavedChanges: () => Boolean(name.trim() || number.trim() || tag.trim() || notes.trim() || telegramUsername.trim() || instagramUsername.trim() || hasBirthday || events.length > 0 || newEvtTitle.trim()),
		unsavedMessage: "Discard unsaved contact details?"
	});
	const handleAddEvent = () => {
		if (!newEvtTitle.trim()) return;
		setEvents((prev) => [...prev, {
			id: `evt-${Date.now()}-${prev.length + 1}`,
			title: newEvtTitle.trim(),
			calendar: newEvtCalendar,
			month: Math.max(1, Math.min(maxEvtMonth, newEvtMonth)),
			day: Math.max(1, Math.min(newEvtCalendar === "ethiopian" ? 30 : 31, newEvtDay))
		}]);
		setNewEvtTitle("");
	};
	const handleSubmit = (e) => {
		e.preventDefault();
		const cleanNumber = number.trim();
		if (!cleanNumber) {
			showNotice("Enter a phone number.");
			return;
		}
		const key = getContactKey(cleanNumber);
		const existing = contacts[key];
		const birthday = hasBirthday ? {
			calendar: bdayCalendar,
			month: Math.max(1, Math.min(maxBdayMonth, bdayMonth)),
			day: Math.max(1, Math.min(bdayCalendar === "ethiopian" ? 30 : 31, bdayDay)),
			year: bdayYear.trim() ? Number(bdayYear) || void 0 : void 0
		} : existing?.birthday ?? null;
		const pendingDraftEvent = newEvtTitle.trim() ? [{
			id: `evt-${Date.now()}-${events.length + 1}`,
			title: newEvtTitle.trim(),
			calendar: newEvtCalendar,
			month: Math.max(1, Math.min(maxEvtMonth, newEvtMonth)),
			day: Math.max(1, Math.min(newEvtCalendar === "ethiopian" ? 30 : 31, newEvtDay))
		}] : [];
		const combinedEvents = [...events, ...pendingDraftEvent];
		const mergedEvents = existing ? [...existing.events, ...combinedEvents.filter((evt) => !existing.events.some((old) => old.title === evt.title && old.month === evt.month && old.day === evt.day))] : combinedEvents;
		const cleanTag = tag.trim() || existing?.tag || "";
		if (cleanTag) addCustomTag(cleanTag);
		const cleanTg = sanitizeSocialUsername(telegramUsername);
		const cleanIg = sanitizeSocialUsername(instagramUsername);
		const profile = {
			key,
			number: cleanNumber,
			name: name.trim() || existing?.name || cleanNumber,
			tag: cleanTag,
			birthday,
			events: mergedEvents,
			notes: notes.trim() || existing?.notes || "",
			telegramUsername: cleanTg || existing?.telegramUsername,
			instagramUsername: cleanIg || existing?.instagramUsername,
			updatedAt: Date.now()
		};
		upsertContactProfile(profile);
		showNotice(`Saved ${profile.name} to contacts.`);
		onSaved?.(profile);
		resetForm();
		onClose();
	};
	const displayedTags = (0, import_react.useMemo)(() => mergeTagOptions(availableTags, tag.trim() ? [tag.trim()] : []), [availableTags, tag]);
	const modalContent = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		initial: { opacity: 0 },
		animate: { opacity: 1 },
		exit: { opacity: 0 },
		transition: { duration: prefersReducedMotion ? .1 : .18 },
		className: "fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#08246B]/55 dark:bg-black/75 p-0 sm:p-4 overscroll-contain",
		onClick: onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
			initial: prefersReducedMotion ? { opacity: 0 } : {
				opacity: 0,
				y: 18,
				scale: .985
			},
			animate: prefersReducedMotion ? { opacity: 1 } : {
				opacity: 1,
				y: 0,
				scale: 1
			},
			exit: prefersReducedMotion ? { opacity: 0 } : {
				opacity: 0,
				y: 12,
				scale: .985
			},
			transition: {
				duration: prefersReducedMotion ? .12 : .22,
				ease: [
					.22,
					1,
					.36,
					1
				]
			},
			className: "w-full sm:max-w-lg rounded-t-3xl sm:rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] sm:pb-5 space-y-4 max-h-[92dvh] overflow-y-auto overscroll-contain shadow-xl",
			onClick: (e) => e.stopPropagation(),
			role: "dialog",
			"aria-modal": "true",
			"aria-label": "Add saved contact",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-9 h-9 rounded-xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { size: 18 })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-base font-semibold text-[#08246B] dark:text-white",
						children: "Add saved contact"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
						children: "Save for call scheduling, birthdays, and Ethiopian holiday wishes"
					})] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onClose,
					"aria-label": "Close add contact form",
					className: "min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)]",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 18 })
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: handleSubmit,
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
								children: "Full name"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								autoFocus: true,
								value: name,
								onChange: (e) => setName(e.target.value),
								placeholder: "e.g. Selamawit Abebe",
								className: "w-full rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-2.5 text-sm text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
								children: "Phone number *"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "tel",
								required: true,
								value: number,
								onChange: (e) => setNumber(e.target.value),
								placeholder: "+251911...",
								className: "w-full rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-2.5 text-sm font-mono text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
									children: "Relationship / role tag"
								}), tag.trim() ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1 text-xs font-semibold text-[#FF6A00]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, {
										size: 12,
										className: "shrink-0"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Selected: ", tag.trim()] })]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] text-[#8A93A0] dark:text-[var(--dark-text-muted)]",
									children: "Optional"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap items-center gap-1.5",
								children: displayedTags.map((preset) => {
									const selected = tag.trim().toLowerCase() === preset.toLowerCase();
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setTag(selected ? "" : preset),
										className: `min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors ${selected ? "bg-[#FF6A00] text-white" : "bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#08246B] dark:text-white"}`,
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, {
												size: 11,
												className: "shrink-0"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: preset }),
											selected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
												size: 11,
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
									onChange: (e) => setTag(e.target.value),
									onKeyDown: (e) => {
										if (e.key === "Enter" && tag.trim()) {
											e.preventDefault();
											const saved = addCustomTag(tag);
											if (saved) setTag(saved);
										}
									},
									placeholder: "Type custom tag (e.g. Graphics Designer)...",
									className: "flex-1 min-w-0 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-2 text-xs text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: !tag.trim(),
									onClick: () => {
										const saved = addCustomTag(tag);
										if (saved) setTag(saved);
									},
									className: "min-h-[38px] px-3 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] disabled:opacity-45 text-xs font-semibold text-[#FF6A00] flex items-center gap-1 whitespace-nowrap shrink-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { size: 13 }), "Add tag"]
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2 pt-2 border-t border-[#DDE4EA] dark:border-[var(--dark-border)]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cake, {
									size: 15,
									className: "text-[#FF6A00]"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-semibold text-[#08246B] dark:text-white",
									children: "Birthday reminder"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setHasBirthday((prev) => !prev),
								className: "min-h-[36px] px-3 py-1 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] text-xs font-semibold text-[#08246B] dark:text-white whitespace-nowrap",
								children: hasBirthday ? "Remove" : "Set birthday"
							})]
						}), hasBirthday && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 sm:grid-cols-4 gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomSelect, {
									ariaLabel: "Birthday calendar system",
									value: bdayCalendar,
									variant: "inset",
									fullWidth: true,
									compact: true,
									options: [{
										value: "ethiopian",
										label: "Ethiopian"
									}, {
										value: "gregorian",
										label: "Gregorian"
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
									variant: "inset",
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
									className: "rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-2.5 py-2 text-xs font-mono tabular-nums text-[#08246B] dark:text-white"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "number",
									value: bdayYear,
									onChange: (e) => setBdayYear(e.target.value),
									"aria-label": "Birth year optional",
									placeholder: "Year (opt.)",
									className: "rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-2.5 py-2 text-xs font-mono tabular-nums text-[#08246B] dark:text-white"
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpecialEventsEditor, {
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
						variant: "inset"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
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
								className: "w-full rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-2 text-xs text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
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
								className: "w-full rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-2 text-xs text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block space-y-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
							children: "Notes"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							rows: 2,
							value: notes,
							onChange: (e) => setNotes(e.target.value),
							placeholder: "Context for wishes, callbacks, or work...",
							className: "w-full rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-2 text-xs text-[#08246B] dark:text-white resize-none focus:outline-none focus:border-[#FF6A00]"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex justify-end gap-2 pt-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: onClose,
							className: "min-h-[44px] px-4 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] whitespace-nowrap",
							children: "Cancel"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							className: "min-h-[44px] px-5 py-2 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-xs font-semibold text-white whitespace-nowrap",
							children: "Save contact"
						})]
					})
				]
			})]
		}, "saved-contact-dialog")
	}, "saved-contact-backdrop") });
	if (typeof document === "undefined") return modalContent;
	return (0, import_react_dom.createPortal)(modalContent, document.body);
}
// src/components/SavedContactsSection.tsx
var CONTACT_COLLATOR = new Intl.Collator(void 0, { sensitivity: "base" });
var CONTACTS_PAGE_SIZE = 40;
function SavedContactsSection({ onSelectContact }) {
	const { calls, contacts, availableTags, contactStatuses, authUser, isGuest, openAuthPrompt, calendarPrefs, savedContactsLayout, openWishComposer, importContactProfiles, showNotice } = useCalls();
	const [search, setSearch] = (0, import_react.useState)("");
	const [tagFilter, setTagFilter] = (0, import_react.useState)("all");
	const [tagsOpen, setTagsOpen] = (0, import_react.useState)(false);
	const [sortBy, setSortBy] = (0, import_react.useState)("name");
	const [visibleCount, setVisibleCount] = (0, import_react.useState)(CONTACTS_PAGE_SIZE);
	const [addOpen, setAddOpen] = (0, import_react.useState)(false);
	const [scheduleTarget, setScheduleTarget] = (0, import_react.useState)(null);
	const fileInputRef = (0, import_react.useRef)(null);
	const loadMoreRef = (0, import_react.useRef)(null);
	const prefersReducedMotion = useReducedMotion();
	const tagDrawerId = (0, import_react.useId)();
	const pickerAvailable = (0, import_react.useMemo)(() => isContactPickerSupported(), []);
	const bulkSyncAvailable = (0, import_react.useMemo)(() => canSyncAllPhoneContacts(), []);
	const [syncingPhoneContacts, setSyncingPhoneContacts] = (0, import_react.useState)(false);
	const upcomingHoliday = (0, import_react.useMemo)(() => getHolidaysInGregorianYearOrUpcoming(/* @__PURE__ */ new Date(), 366, calendarPrefs.defaultLang)[0] ?? null, [calendarPrefs.defaultLang]);
	const callSummaryByKey = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		calls.forEach((c) => {
			const k = getContactKey(c.number);
			const existing = map.get(k);
			if (!existing) map.set(k, {
				count: 1,
				duration: c.duration
			});
			else {
				existing.count += 1;
				existing.duration += c.duration;
			}
		});
		return map;
	}, [calls]);
	const allSaved = (0, import_react.useMemo)(() => {
		const list = Object.values(contacts);
		if (sortBy === "calls") return list.sort((a, b) => {
			const diff = (callSummaryByKey.get(b.key)?.count ?? 0) - (callSummaryByKey.get(a.key)?.count ?? 0);
			return diff !== 0 ? diff : CONTACT_COLLATOR.compare(a.name, b.name);
		});
		if (sortBy === "recent") return list.sort((a, b) => {
			const diff = (b.updatedAt || 0) - (a.updatedAt || 0);
			return diff !== 0 ? diff : CONTACT_COLLATOR.compare(a.name, b.name);
		});
		return list.sort((a, b) => CONTACT_COLLATOR.compare(a.name, b.name));
	}, [
		contacts,
		sortBy,
		callSummaryByKey
	]);
	const filteredContacts = (0, import_react.useMemo)(() => {
		const q = search.trim().toLowerCase();
		return allSaved.filter((p) => {
			if (tagFilter === "events") {
				if (!p.birthday && p.events.length === 0) return false;
			} else if (tagFilter !== "all") {
				if (p.tag.toLowerCase() !== tagFilter.toLowerCase()) return false;
			}
			if (!q) return true;
			return p.name.toLowerCase().includes(q) || p.number.toLowerCase().includes(q) || p.tag.toLowerCase().includes(q) || p.notes.toLowerCase().includes(q);
		});
	}, [
		allSaved,
		tagFilter,
		search
	]);
	(0, import_react.useEffect)(() => {
		setVisibleCount(CONTACTS_PAGE_SIZE);
	}, [
		search,
		tagFilter,
		sortBy
	]);
	const linkedNumbersByName = (0, import_react.useMemo)(() => countLinkedNumbersByName(allSaved), [allSaved]);
	const visibleContacts = (0, import_react.useMemo)(() => filteredContacts.slice(0, visibleCount), [filteredContacts, visibleCount]);
	const hasMoreContacts = visibleContacts.length < filteredContacts.length;
	const filterTags = (0, import_react.useMemo)(() => mergeTagOptions(availableTags, allSaved.map((p) => p.tag)), [allSaved, availableTags]);
	(0, import_react.useEffect)(() => {
		if (!hasMoreContacts) return;
		const target = loadMoreRef.current;
		if (!target || typeof IntersectionObserver === "undefined") return;
		const observer = new IntersectionObserver((entries) => {
			if (entries.some((entry) => entry.isIntersecting)) setVisibleCount((prev) => prev + CONTACTS_PAGE_SIZE);
		}, { rootMargin: "220px" });
		observer.observe(target);
		return () => observer.disconnect();
	}, [hasMoreContacts, visibleContacts.length]);
	const handleImportFile = async (e) => {
		const file = e.target.files?.[0];
		e.target.value = "";
		if (!file) return;
		try {
			const text = await readUploadedTextFile(file);
			const parsed = file.name.toLowerCase().endsWith(".csv") && !text.includes("BEGIN:VCARD") ? parseCsvContacts(text) : parseVCardContacts(text);
			if (parsed.length === 0) {
				showNotice("No valid contacts found in that file.");
				return;
			}
			const res = importContactProfiles(parsed);
			showNotice(`Imported ${res.added} new and updated ${res.updated} contacts.`);
		} catch {
			showNotice("Could not read that contact file.");
		}
	};
	const triggerContactFileImport = () => {
		if (isGuest || !authUser) {
			openAuthPrompt("signin", "Login or create an account to import phone contacts.");
			return;
		}
		fileInputRef.current?.click();
	};
	const handlePickFromPhone = async () => {
		if (isGuest || !authUser) {
			openAuthPrompt("signin", "Login or create an account to import phone contacts.");
			return;
		}
		const res = await pickPhoneContacts();
		if (!res.supported) {
			showNotice(res.error ?? "Use .vcf or CSV import on this browser.");
			return;
		}
		if (res.contacts.length === 0) {
			if (res.error) showNotice(res.error);
			return;
		}
		const counts = importContactProfiles(res.contacts);
		showNotice(`Added ${counts.added} and updated ${counts.updated} phone contacts.`);
	};
	const handleLoadAllFromPhone = async () => {
		if (isGuest || !authUser) {
			openAuthPrompt("signin", "Login or create an account to load phone contacts.");
			return;
		}
		triggerHaptic("tap");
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				ref: fileInputRef,
				type: "file",
				accept: ".vcf,.vcard,.csv,text/vcard,text/csv",
				onChange: (e) => void handleImportFile(e),
				className: "hidden"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-4 space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-sm font-semibold text-[#08246B] dark:text-white",
							children: "Saved contacts directory"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums",
							children: [
								allSaved.length,
								" saved contact",
								allSaved.length === 1 ? "" : "s",
								" for scheduling & wishes"
							]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [
								bulkSyncAvailable && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: syncingPhoneContacts,
									onClick: () => void handleLoadAllFromPhone(),
									className: "min-h-[42px] px-3.5 py-2 rounded-xl bg-[#08246B] hover:bg-[#0B308E] disabled:opacity-60 text-xs font-semibold text-white flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
										size: 14,
										className: syncingPhoneContacts ? "animate-spin" : ""
									}), syncingPhoneContacts ? "Loading contacts..." : "Load phone contacts"]
								}),
								pickerAvailable && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: syncingPhoneContacts,
									onClick: () => void handlePickFromPhone(),
									className: "min-h-[42px] px-3.5 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] disabled:opacity-60 flex items-center gap-1.5 whitespace-nowrap shrink-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, {
										size: 14,
										className: "text-[#FF6A00]"
									}), "Pick one contact"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: triggerContactFileImport,
									className: "min-h-[42px] px-3.5 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center gap-1.5 whitespace-nowrap shrink-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, {
										size: 14,
										className: "text-[#FF6A00]"
									}), "Import .vcf / CSV"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setAddOpen(true),
									className: "min-h-[42px] px-4 py-2 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-xs font-semibold text-white flex items-center gap-1.5 whitespace-nowrap shrink-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { size: 14 }), "Add contact"]
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col lg:flex-row gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative flex-1 min-w-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
									size: 15,
									className: "absolute left-3 top-1/2 -translate-y-1/2 text-[#8A93A0] pointer-events-none"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "search",
									value: search,
									onChange: (e) => setSearch(e.target.value),
									placeholder: "Search saved contacts by name, phone, tag, or note...",
									className: "w-full min-h-[42px] rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] pl-9 pr-9 py-2 text-xs text-[#08246B] dark:text-white placeholder:text-[#8A93A0] focus:outline-none focus:border-[#FF6A00]"
								}),
								search && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										triggerHaptic("tap");
										setSearch("");
									},
									"aria-label": "Clear saved contacts search",
									className: "absolute right-1.5 top-1/2 -translate-y-1/2 min-h-[32px] min-w-[32px] flex items-center justify-center text-[#8A93A0] hover:text-[#08246B] dark:hover:text-white",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 14 })
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 sm:flex sm:items-center gap-2 shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"aria-expanded": tagsOpen,
								"aria-controls": tagDrawerId,
								onClick: () => {
									triggerHaptic("tap");
									setTagsOpen((prev) => !prev);
								},
								className: `min-h-[40px] px-3 py-1.5 rounded-xl border text-xs font-semibold flex items-center justify-between gap-1.5 whitespace-nowrap transition-colors ${tagsOpen || tagFilter !== "all" ? "bg-[#FFF0E6] dark:bg-[#FF6A00]/15 border-[#FF6A00] text-[#08246B] dark:text-white" : "bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#FF6A00]/50 text-[#08246B] dark:text-white"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex items-center gap-1.5 min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, {
										size: 13,
										className: "text-[#FF6A00] shrink-0"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "truncate",
										children: [
											"Tag:",
											" ",
											tagFilter === "all" ? "All" : tagFilter === "events" ? "Birthdays" : tagFilter
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
									size: 14,
									className: `text-[#4B5563] dark:text-[var(--dark-text-secondary)] shrink-0 transition-transform duration-200 ${tagsOpen ? "rotate-180 text-[#FF6A00]" : ""}`
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomSelect, {
								value: sortBy,
								icon: ArrowUpDown,
								ariaLabel: "Sort saved contacts",
								variant: "inset",
								compact: true,
								fullWidth: true,
								className: "sm:w-auto shrink-0",
								activeHighlight: sortBy !== "name",
								options: [
									{
										value: "name",
										label: "Sort: A–Z"
									},
									{
										value: "calls",
										label: "Most Calls"
									},
									{
										value: "recent",
										label: "Recent"
									}
								],
								onChange: (val) => {
									triggerHaptic("tap");
									setSortBy(val);
								}
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
						initial: false,
						children: tagsOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
							id: tagDrawerId,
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
								className: "flex flex-wrap items-center gap-1 p-1.5 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)]",
								children: [
									{
										value: "all",
										label: "All"
									},
									...filterTags.map((t) => ({
										value: t,
										label: t
									})),
									{
										value: "events",
										label: "Birthdays"
									}
								].map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										triggerHaptic("tap");
										setTagFilter(opt.value);
									},
									className: `min-h-[34px] px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${tagFilter === opt.value ? "bg-[#FF6A00] text-white" : "text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white"}`,
									children: opt.label
								}, opt.value))
							})
						})
					})
				]
			}),
			allSaved.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-8 text-center space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-12 h-12 rounded-2xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center mx-auto",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { size: 22 })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1 max-w-md mx-auto",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-base font-semibold text-[#08246B] dark:text-white",
							children: "No saved contacts yet"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
							children: "Save contacts here with birthdays, tags, and notes so you can schedule calls or send Ethiopian holiday wishes anytime."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap items-center justify-center gap-2",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setAddOpen(true),
							className: "min-h-[44px] px-4 py-2 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-xs font-semibold text-white whitespace-nowrap",
							children: "Add first contact"
						})
					})
				]
			}) : filteredContacts.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-6 text-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-[#8A93A0] dark:text-[var(--dark-text-muted)]",
					children: "No saved contacts match your current search or filter."
				})
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "relative rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] overflow-hidden",
					children: visibleContacts.map((profile) => {
						const callStat = callSummaryByKey.get(profile.key);
						const bdayDays = profile.birthday ? daysUntilAnnualDate(profile.birthday.month, profile.birthday.day, profile.birthday.calendar) : null;
						const bdayLabel = profile.birthday ? profile.birthday.calendar === "ethiopian" ? `${getEthiopianMonthName(profile.birthday.month, "english")} ${profile.birthday.day} EC` : `${profile.birthday.month}/${profile.birthday.day} GC` : null;
						const contactStatus = contactStatuses[profile.key];
						const hasStatusMeta = contactStatus && (contactStatus.currentStreak > 0 || contactStatus.longestStreak >= 3 || contactStatus.contactScore > 0);
						const linkedCount = !isPhoneLikeName(profile.name, profile.number) ? linkedNumbersByName.get(profile.name.trim().toLowerCase()) ?? 1 : 1;
						const displayNote = cleanContactNote(profile.notes);
						const handleOpenWish = () => {
							triggerHaptic("tap");
							const isBirthdaySoon = bdayDays !== null && bdayDays <= 7;
							openWishComposer({
								contactKey: profile.key,
								contactName: profile.name || profile.number,
								contactNumber: profile.number,
								tag: profile.tag,
								telegramUsername: profile.telegramUsername,
								instagramUsername: profile.instagramUsername,
								occasionType: isBirthdaySoon ? "birthday" : upcomingHoliday ? "holiday" : "reconnect",
								occasionKey: isBirthdaySoon ? "birthday" : upcomingHoliday ? upcomingHoliday.key : "reconnect",
								occasionName: isBirthdaySoon ? "Birthday" : upcomingHoliday ? upcomingHoliday.name : "Check-in"
							});
						};
						const isCompactLayout = savedContactsLayout === "compact";
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: isCompactLayout ? "px-3.5 py-3 flex items-center justify-between gap-2.5 bg-white dark:bg-[var(--dark-surface)] border-b border-[#DDE4EA] dark:border-[var(--dark-border)] last:border-b-0" : "px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 bg-white dark:bg-[var(--dark-surface)] border-b border-[#DDE4EA] dark:border-[var(--dark-border)] last:border-b-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => onSelectContact(profile.number),
								className: "flex items-start gap-3 min-w-0 flex-1 text-left touch-manipulation",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactAvatar, {
									name: profile.name,
									number: profile.number,
									size: "md",
									className: "mt-0.5 shrink-0"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 flex-1 space-y-0.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center gap-x-2 gap-y-0.5",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-sm font-semibold text-[#08246B] dark:text-white break-words",
													children: formatDisplayNameOrPhone(profile.name, profile.number)
												}),
												linkedCount > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-[11px] font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums shrink-0",
													children: [
														"· ",
														linkedCount,
														" numbers"
													]
												}),
												profile.tag && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "inline-flex items-center gap-1 text-xs font-medium text-[#FF6A00] shrink-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, {
														size: 11,
														className: "shrink-0"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: profile.tag })]
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)] break-all",
											children: [
												profile.number,
												" · ",
												detectCarrier(profile.number)
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums",
											children: [
												bdayLabel && bdayDays !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "inline-flex items-center gap-1 text-[#FF6A00] font-medium",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cake, { size: 12 }),
														bdayLabel,
														" (",
														bdayDays === 0 ? "Today!" : `in ${bdayDays}d`,
														")"
													]
												}),
												profile.events.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
													bdayLabel ? "· " : "",
													profile.events.length,
													" event",
													profile.events.length === 1 ? "" : "s"
												] }),
												callStat ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
													bdayLabel || profile.events.length > 0 ? "· " : "",
													callStat.count,
													" call",
													callStat.count === 1 ? "" : "s",
													" (",
													formatDuration(callStat.duration),
													")"
												] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [bdayLabel || profile.events.length > 0 ? "· " : "", "No calls logged yet"] }),
												hasStatusMeta && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-[#FF6A00] font-semibold font-mono tabular-nums",
													children: [
														"·",
														" ",
														contactStatus.currentStreak > 0 ? `${contactStatus.currentStreak}d streak` : contactStatus.longestStreak >= 3 ? `Best ${contactStatus.longestStreak}d` : `${contactStatus.totalConnectedDays}d connected`,
														contactStatus.contactScore > 0 ? ` · ${contactStatus.contactScore} pts` : "",
														contactStatus.earnedBadgesCount > 0 ? ` · ${contactStatus.earnedBadgesCount} badge${contactStatus.earnedBadgesCount === 1 ? "" : "s"}` : ""
													]
												})
											]
										}),
										displayNote && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] leading-relaxed text-[#8A93A0] dark:text-[var(--dark-text-muted)] break-words",
											children: displayNote
										})
									]
								})]
							}), isCompactLayout ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "shrink-0 flex items-center gap-1.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: handleOpenWish,
										title: "Wish",
										"aria-label": `Send wish to ${profile.name || profile.number}`,
										className: "w-9 h-9 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] hover:border-[#FF6A00] hover:bg-[#FFF0E6] dark:hover:bg-[#FF6A00]/10 flex items-center justify-center transition-colors touch-manipulation",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlaticonIcon, {
											name: "fi-rr-gift",
											className: "text-[14px] text-[#FF6A00]"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => {
											triggerHaptic("tap");
											setScheduleTarget(profile);
										},
										title: "Schedule",
										"aria-label": `Schedule call with ${profile.name || profile.number}`,
										className: "w-9 h-9 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] hover:border-[#FF6A00] hover:bg-[#FFF0E6] dark:hover:bg-[#FF6A00]/10 flex items-center justify-center transition-colors touch-manipulation",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {
											size: 14,
											className: "text-[#FF6A00]"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => onSelectContact(profile.number),
										title: "Details",
										"aria-label": `View ${profile.name || profile.number} details`,
										className: "w-9 h-9 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#FF6A00] flex items-center justify-center transition-colors touch-manipulation",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, {
											size: 14,
											className: "text-[#FF6A00]"
										})
									})
								]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "w-full sm:w-auto min-w-0 flex flex-wrap items-center gap-1.5 sm:pl-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: handleOpenWish,
										className: "min-h-[36px] px-3 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center gap-1.5 whitespace-nowrap shrink-0 touch-manipulation",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlaticonIcon, {
											name: "fi-rr-gift",
											className: "text-[13px] text-[#FF6A00]"
										}), "Wish"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											triggerHaptic("tap");
											setScheduleTarget(profile);
										},
										className: "min-h-[36px] px-3 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center gap-1.5 whitespace-nowrap shrink-0 touch-manipulation",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {
											size: 13,
											className: "text-[#FF6A00]"
										}), "Schedule"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => onSelectContact(profile.number),
										"aria-label": `View ${profile.name || profile.number} details`,
										className: "min-h-[36px] px-3 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] flex items-center gap-1.5 whitespace-nowrap shrink-0 touch-manipulation",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, {
											size: 13,
											className: "text-[#FF6A00]"
										}), "Details"]
									})
								]
							})]
						}, profile.key);
					})
				}), hasMoreContacts && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					ref: loadMoreRef,
					className: "flex items-center justify-center pt-1",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							triggerHaptic("tap");
							setVisibleCount((prev) => prev + CONTACTS_PAGE_SIZE);
						},
						className: "min-h-[40px] px-4 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-xs font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] tabular-nums",
						children: [
							"Show more (",
							filteredContacts.length - visibleContacts.length,
							" remaining)"
						]
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SavedContactFormModal, {
				open: addOpen,
				onClose: () => setAddOpen(false)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuickScheduleModal, {
				contact: scheduleTarget,
				onClose: () => setScheduleTarget(null)
			})
		]
	});
}
// src/components/UsageTab.tsx
var USAGE_META = {
	sim: {
		title: "Dual-SIM Usage & Caller Breakdown",
		description: "SIM 1 vs SIM 2 talk time & spend"
	},
	bundles: {
		title: "Voice Bundles & Expiry Tracker",
		description: "Track voice minutes & expiry"
	},
	contacts: {
		title: "Saved Contacts",
		description: "Birthdays, tags & quick wishes"
	},
	tools: {
		title: "Carrier USSD & Contact Merge",
		description: "Carrier codes & duplicate cleanup"
	}
};
function UsageTab({ onSelectCall, onSelectContact }) {
	const { calls, contacts: contactProfiles, tariffs, simLabels, voiceBundles, setVoiceBundles, mergeContacts, showNotice } = useCalls();
	const prefersReducedMotion = useReducedMotion();
	const [activeCategory, setActiveCategory] = (0, import_react.useState)("sim");
	const [range, setRange] = (0, import_react.useState)("all");
	const [customRange, setCustomRange] = (0, import_react.useState)(null);
	const [simFilter, setSimFilter] = (0, import_react.useState)("all");
	const [dirFilter, setDirFilter] = (0, import_react.useState)("all");
	const [metric, setMetric] = (0, import_react.useState)("duration");
	const [expandedNumber, setExpandedNumber] = (0, import_react.useState)(null);
	const [mergeSource, setMergeSource] = (0, import_react.useState)("");
	const [mergeTarget, setMergeTarget] = (0, import_react.useState)("");
	const [mergeName, setMergeName] = (0, import_react.useState)("");
	const [ussdOpen, setUssdOpen] = (0, import_react.useState)(false);
	const [ussdInitialCategory, setUssdInitialCategory] = (0, import_react.useState)("all");
	const [editingBundleSlot, setEditingBundleSlot] = (0, import_react.useState)(null);
	const [bundlePresetsOpenSlot, setBundlePresetsOpenSlot] = (0, import_react.useState)(null);
	const [mergeOpen, setMergeOpen] = (0, import_react.useState)(false);
	const [visibleUsageContacts, setVisibleUsageContacts] = (0, import_react.useState)(6);
	useBackHandler({
		id: "usage-bundle-editor",
		active: Boolean(editingBundleSlot),
		priority: 25,
		onBack: () => setEditingBundleSlot(null)
	});
	useBackHandler({
		id: "usage-subtab",
		active: activeCategory !== "sim",
		priority: 15,
		onBack: () => setActiveCategory("sim")
	});
	const openUssd = (initialCategory = "all") => {
		setUssdInitialCategory(initialCategory);
		setUssdOpen(true);
	};
	const savedContactsCount = Object.keys(contactProfiles).length;
	const activeBundlesCount = (voiceBundles.sim1.enabled ? 1 : 0) + (voiceBundles.sim2.enabled ? 1 : 0);
	const ranged = (0, import_react.useMemo)(() => filterByRange(calls, range, /* @__PURE__ */ new Date(), customRange), [
		calls,
		range,
		customRange
	]);
	const sims = (0, import_react.useMemo)(() => simStats(ranged), [ranged]);
	const filtered = (0, import_react.useMemo)(() => ranged.filter((call) => {
		if (simFilter !== "all" && call.sim !== simFilter) return false;
		if (dirFilter !== "all" && call.direction !== dirFilter) return false;
		return true;
	}), [
		ranged,
		simFilter,
		dirFilter
	]);
	const contacts = (0, import_react.useMemo)(() => {
		return contactStats(filtered).sort((a, b) => metric === "duration" ? b.duration - a.duration : b.count - a.count);
	}, [filtered, metric]);
	const allCallContacts = (0, import_react.useMemo)(() => contactStats(calls).sort((a, b) => b.count - a.count), [calls]);
	const visibleUsageList = (0, import_react.useMemo)(() => contacts.slice(0, visibleUsageContacts), [contacts, visibleUsageContacts]);
	const maxContactVal = (0, import_react.useMemo)(() => {
		if (contacts.length === 0) return 1;
		return Math.max(1, ...contacts.map((c) => metric === "duration" ? c.duration : c.count));
	}, [contacts, metric]);
	const maxSimCount = (0, import_react.useMemo)(() => Math.max(1, ...sims.map((s) => metric === "duration" ? s.duration : s.count)), [sims, metric]);
	const categories = (0, import_react.useMemo)(() => [
		{
			key: "sim",
			label: "SIM Usage",
			count: filtered.length
		},
		{
			key: "bundles",
			label: "Bundles",
			count: activeBundlesCount
		},
		{
			key: "contacts",
			label: "Contacts",
			count: savedContactsCount
		},
		{
			key: "tools",
			label: "Carrier"
		}
	], [
		filtered.length,
		activeBundlesCount,
		savedContactsCount
	]);
	const activeMeta = USAGE_META[activeCategory];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap items-center justify-between gap-3",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-xl font-bold text-[#08246B] dark:text-white",
						children: "Usage & Contacts"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
						children: activeMeta.description
					})] })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryTabs, {
					items: categories,
					activeKey: activeCategory,
					onChange: setActiveCategory,
					ariaLabel: "Usage categories"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CategoryPanel, {
				activeKey: activeCategory,
				label: activeMeta.title,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center justify-between gap-2 px-1",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-sm font-bold text-[#08246B] dark:text-white",
							children: activeMeta.title
						})
					}),
					activeCategory === "sim" && (calls.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-8 text-center space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-12 h-12 rounded-2xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center mx-auto",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, { size: 22 })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1 max-w-md mx-auto",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-base font-semibold text-[#08246B] dark:text-white",
									children: "No usage data yet"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
									children: "Sync phone calls on Android or import a file in Calls to compare SIM 1 and SIM 2."
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setActiveCategory("contacts"),
									className: "min-h-[44px] px-4 py-2 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-xs font-semibold text-white whitespace-nowrap shrink-0",
									children: "Open Saved Contacts"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setActiveCategory("bundles"),
									className: "min-h-[44px] px-4 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] whitespace-nowrap shrink-0",
									children: "Open Voice Bundles"
								})]
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomSelect, {
										value: simFilter,
										options: [
											{
												value: "all",
												label: "All SIMs"
											},
											{
												value: "SIM 1",
												label: "SIM 1"
											},
											{
												value: "SIM 2",
												label: "SIM 2"
											}
										],
										onChange: (v) => {
											triggerHaptic("tap");
											setSimFilter(v);
										},
										ariaLabel: "Filter by SIM",
										activeHighlight: simFilter !== "all",
										compact: true
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomSelect, {
										value: dirFilter,
										options: [
											{
												value: "all",
												label: "All calls"
											},
											{
												value: "incoming",
												label: "Incoming"
											},
											{
												value: "outgoing",
												label: "Outgoing"
											},
											{
												value: "missed",
												label: "Missed"
											},
											{
												value: "rejected",
												label: "Rejected"
											},
											{
												value: "blocked",
												label: "Blocked"
											},
											{
												value: "voicemail",
												label: "Voicemail"
											}
										],
										onChange: (v) => {
											triggerHaptic("tap");
											setDirFilter(v);
										},
										ariaLabel: "Filter by call direction",
										activeHighlight: dirFilter !== "all",
										compact: true
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-2 items-center gap-1 p-1 rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] ml-auto",
									children: ["duration", "count"].map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => {
											triggerHaptic("tap");
											setMetric(m);
										},
										className: `min-h-[32px] px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${metric === m ? "bg-[#FF6A00] text-white" : "text-[#4B5563] dark:text-[var(--dark-text-secondary)]"}`,
										children: m === "duration" ? "Duration" : "Calls"
									}, m))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DateRangePicker, {
								range,
								customRange,
								onChangeRange: setRange,
								onChangeCustomRange: setCustomRange
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-5 space-y-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-sm font-semibold text-[#08246B] dark:text-white",
									children: "Dual-SIM breakdown"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-1 md:grid-cols-2 gap-4",
									children: sims.map((sim, idx) => {
										const val = metric === "duration" ? sim.duration : sim.count;
										const simCalls = ranged.filter((c) => (c.sim ?? "Unknown") === sim.sim);
										const spend = totalSpendEtb(simCalls, tariffs);
										const simTitle = sim.sim === "SIM 1" || sim.sim === "SIM 2" ? formatSimDisplay(sim.sim, simLabels) : sim.sim;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HorizontalUsageBar, {
											label: simTitle,
											valueLabel: metric === "duration" ? `${formatDuration(sim.duration)} · ${formatEtb(spend)}` : `${sim.count} calls · ${formatEtb(spend)}`,
											subLabel: `${sim.count} calls · ${sim.incoming} in / ${sim.outgoing} out / ${sim.missed} missed`,
											percent: val / maxSimCount * 100,
											color: idx === 0 ? "#FF6A00" : "#4FA3F7"
										}, sim.sim);
									})
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-3xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-5 space-y-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-sm font-semibold text-[#08246B] dark:text-white",
									children: "Per-contact usage (tap to expand timeline)"
								}), contacts.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-[#8A93A0] dark:text-[var(--dark-text-muted)]",
									children: "No calls match the selected SIM / direction filters."
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: visibleUsageList.map((contact) => {
										const isExpanded = expandedNumber === contact.number;
										const val = metric === "duration" ? contact.duration : contact.count;
										const pct = Math.max(4, Math.round(val / maxContactVal * 100));
										const contactSpend = contact.calls.reduce((sum, c) => sum + estimateCallCostEtb(c, tariffs), 0);
										const contactTag = contactProfiles[getContactKey(contact.number)]?.tag;
										const displayContactLabel = formatDisplayNameOrPhone(contact.name, contact.number);
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "py-3 first:pt-0 last:pb-0 bg-white dark:bg-[var(--dark-surface)] border-b border-[#DDE4EA] dark:border-[var(--dark-border)] last:border-b-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-start justify-between gap-2.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => {
														triggerHaptic("tap");
														setExpandedNumber(isExpanded ? null : contact.number);
													},
													className: "flex-1 min-w-0 text-left space-y-2 py-0.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-start gap-2 min-w-0",
														children: [isExpanded ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
															size: 16,
															className: "text-[#FF6A00] shrink-0 mt-0.5"
														}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
															size: 16,
															className: "text-[#8A93A0] shrink-0 mt-0.5"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "min-w-0 flex-1 space-y-0.5",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "flex flex-wrap items-center gap-x-2 gap-y-0.5",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "text-sm font-semibold text-[#08246B] dark:text-white break-words",
																	children: displayContactLabel
																}), contactTag && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																	className: "inline-flex items-center gap-1 text-xs font-medium text-[#FF6A00] shrink-0",
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, {
																		size: 11,
																		className: "shrink-0"
																	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: contactTag })]
																})]
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																className: "text-xs font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
																children: [
																	formatDuration(contact.duration),
																	" · ",
																	contact.count,
																	" calls",
																	contactSpend > 0 ? ` · ${formatEtb(contactSpend)}` : ""
																]
															})]
														})]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "pl-6",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "h-2 w-full rounded-full bg-[#E5E9F0] dark:bg-[var(--dark-canvas)] overflow-hidden",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																className: "h-full rounded-full bg-[#FF6A00] transition-all duration-200",
																style: { width: `${pct}%` }
															})
														})
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => onSelectContact(contact.number),
													"aria-label": `View ${contact.name} profile`,
													className: "min-h-[36px] px-2.5 rounded-lg text-xs font-semibold text-[#FF6A00] hover:bg-[#FFF0E6] dark:hover:bg-[#FF6A00]/15 whitespace-nowrap shrink-0 mt-0.5 transition-colors",
													children: "Profile"
												})]
											}), isExpanded && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "mt-3 ml-6 pl-3 border-l border-[#DDE4EA] dark:border-[var(--dark-border)] space-y-1.5",
												children: contact.calls.map((call) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => onSelectCall(call),
													className: "w-full py-1.5 px-2 rounded-lg hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center justify-between gap-2 text-left text-xs transition-colors",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "text-[#4B5563] dark:text-[var(--dark-text-secondary)] capitalize tabular-nums",
														children: [
															call.direction,
															" · ",
															formatDateTime(call.timestamp),
															call.sim ? ` · ${formatSimDisplay(call.sim, simLabels)}` : ""
														]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-mono tabular-nums text-[#08246B] dark:text-white shrink-0",
														children: formatDuration(call.duration)
													})]
												}, call.id))
											})]
										}, contact.number);
									}) }), (contacts.length > visibleUsageContacts || visibleUsageContacts > 6) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
										initial: prefersReducedMotion ? false : {
											opacity: .5,
											y: 10
										},
										whileInView: {
											opacity: 1,
											y: 0
										},
										viewport: {
											once: false,
											amount: .25
										},
										transition: {
											type: "spring",
											stiffness: 360,
											damping: 24
										},
										className: "flex flex-wrap items-center justify-center gap-2 pt-1",
										children: [contacts.length > visibleUsageContacts && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												triggerHaptic("tap");
												setVisibleUsageContacts((prev) => prev + 10);
											},
											className: "min-h-[38px] px-4 py-1.5 rounded-2xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] tabular-nums transition-colors",
											children: [
												"Show more (",
												contacts.length - visibleUsageContacts,
												" remaining)"
											]
										}), visibleUsageContacts > 6 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => {
												triggerHaptic("tap");
												setVisibleUsageContacts(6);
											},
											className: "min-h-[38px] px-3.5 py-1.5 rounded-2xl text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#FF6A00] transition-colors",
											children: "Show less"
										})]
									})]
								})]
							})
						]
					})),
					activeCategory === "bundles" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-5 space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2.5 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-9 h-9 rounded-xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Package, { size: 18 })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "text-sm font-semibold text-[#08246B] dark:text-white",
										children: "Voice Package & Bundle Tracker"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
										children: "Auto-tracks outgoing minutes per SIM"
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setUssdOpen(true),
								className: "min-h-[38px] px-3 py-1.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hash, {
									size: 13,
									className: "text-[#FF6A00]"
								}), "Check Carrier USSD"]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-1 md:grid-cols-2 gap-4",
							children: [{
								key: "sim1",
								sim: "SIM 1",
								accent: "#FF6A00"
							}, {
								key: "sim2",
								sim: "SIM 2",
								accent: "#4FA3F7"
							}].map(({ key, sim, accent }) => {
								const bundle = voiceBundles[key];
								const status = computeBundleStatus(sim, bundle, calls, tariffs.billingMode);
								const isEditing = editingBundleSlot === key;
								const currentDays = bundle.startedAt > 0 && bundle.expiresAt > bundle.startedAt ? Math.max(1, Math.round((bundle.expiresAt - bundle.startedAt) / 864e5)) : 7;
								const updateSlot = (patch) => {
									setVoiceBundles({
										...voiceBundles,
										[key]: {
											...bundle,
											...patch
										}
									});
								};
								const resetStartToToday = (daysOverride) => {
									const now = Date.now();
									updateSlot({
										enabled: true,
										startedAt: now,
										expiresAt: now + Math.max(1, daysOverride ?? currentDays) * 864e5
									});
									showNotice(`${formatSimDisplay(sim, simLabels)} bundle timer reset to today.`);
								};
								const barColor = status.isExpired || status.percentRemaining < 15 ? "#EF4444" : accent;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F7F9FB] dark:bg-[var(--dark-canvas)] p-4 space-y-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-start justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs font-semibold text-[#08246B] dark:text-white leading-snug break-words",
													children: formatSimDisplay(sim, simLabels)
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-words",
													children: bundle.enabled ? bundle.name : "No active voice bundle tracked"
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-1.5 shrink-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => setEditingBundleSlot(isEditing ? null : key),
													"aria-label": `Configure ${sim} bundle`,
													className: "min-h-[34px] px-2.5 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-xs font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] flex items-center gap-1 whitespace-nowrap",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, { size: 12 }), isEditing ? "Done" : "Setup"]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => {
														if (!bundle.enabled && bundle.startedAt === 0) {
															const now = Date.now();
															updateSlot({
																enabled: true,
																startedAt: now,
																expiresAt: now + currentDays * 864e5
															});
														} else updateSlot({ enabled: !bundle.enabled });
													},
													className: `min-h-[34px] px-2.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${bundle.enabled ? "bg-[#FF6A00] text-white" : "border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-[#4B5563] dark:text-[var(--dark-text-secondary)]"}`,
													children: bundle.enabled ? "Active" : "Enable"
												})]
											})]
										}),
										bundle.enabled && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-baseline justify-between gap-2 text-xs tabular-nums",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "font-bold text-[#08246B] dark:text-white",
														children: [
															status.remainingMinutes,
															" / ",
															bundle.totalMinutes,
															" min left"
														]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: `font-semibold ${status.isExpired || status.percentRemaining < 15 ? "text-[#EF4444]" : "text-[#4B5563] dark:text-[var(--dark-text-secondary)]"}`,
														children: [
															status.percentRemaining,
															"% ·",
															" ",
															status.isExpired ? "Expired" : `${status.daysLeft}d left`
														]
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "h-2.5 w-full rounded-full bg-[#E5E9F0] dark:bg-[var(--dark-surface)] overflow-hidden",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "h-full rounded-full transition-all duration-300",
														style: {
															width: `${status.percentRemaining}%`,
															backgroundColor: barColor
														}
													})
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
														status.usedMinutes,
														" min used · ",
														status.effectiveRatePerMin.toFixed(2),
														" ETB/min",
														bundle.startedAt > 0 ? ` · Started ${formatEthiopianShort(bundle.startedAt)} EC` : ""
													] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => resetStartToToday(),
														className: "text-[#FF6A00] font-semibold hover:underline flex items-center gap-1 whitespace-nowrap",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { size: 11 }), "Reset start to today"]
													})]
												})
											]
										}),
										(isEditing || !bundle.enabled) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "pt-2 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] space-y-2.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] overflow-hidden",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													"aria-expanded": bundlePresetsOpenSlot === key,
													onClick: () => {
														triggerHaptic("tap");
														setBundlePresetsOpenSlot((prev) => prev === key ? null : key);
													},
													className: "w-full min-h-[34px] px-2.5 py-1.5 flex items-center justify-between gap-2 text-left hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] transition-colors",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[11px] font-semibold text-[#08246B] dark:text-white",
														children: "Quick Carrier Presets"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "inline-flex items-center gap-1 text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: bundlePresetsOpenSlot === key ? "Hide" : "Pick" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
															size: 13,
															className: `transition-transform ${bundlePresetsOpenSlot === key ? "rotate-180" : ""}`
														})]
													})]
												}), bundlePresetsOpenSlot === key && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "p-2 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] grid grid-cols-2 gap-1.5",
													children: VOICE_BUNDLE_PRESETS.map((preset) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => {
															const now = Date.now();
															updateSlot({
																enabled: true,
																name: preset.name,
																totalMinutes: preset.totalMinutes,
																priceEtb: preset.priceEtb,
																startedAt: now,
																expiresAt: now + preset.days * 864e5
															});
															setEditingBundleSlot(null);
															setBundlePresetsOpenSlot(null);
															showNotice(`${preset.name} activated on ${sim}.`);
														},
														className: "min-h-[38px] px-2 py-1.5 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F7F9FB] dark:bg-[var(--dark-canvas)] text-[11px] font-medium text-[#08246B] dark:text-white hover:border-[#FF6A00] leading-snug break-words text-left transition-colors",
														children: [
															preset.name,
															" (",
															preset.priceEtb,
															" ETB)"
														]
													}, preset.id))
												})]
											}), isEditing && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "grid grid-cols-2 gap-2",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
															className: "col-span-2 text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] space-y-1",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Bundle name" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																type: "text",
																value: bundle.name,
																onChange: (e) => updateSlot({ name: e.target.value }),
																className: "w-full rounded-lg bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-2.5 py-1.5 text-xs text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
															})]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
															className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] space-y-1",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Minutes" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																type: "number",
																min: 1,
																value: bundle.totalMinutes,
																onChange: (e) => updateSlot({ totalMinutes: Math.max(1, Number(e.target.value) || 1) }),
																className: "w-full rounded-lg bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-2.5 py-1.5 text-xs font-mono tabular-nums text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
															})]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
															className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] space-y-1",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Price (ETB)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																type: "number",
																min: 0,
																step: "0.5",
																value: bundle.priceEtb,
																onChange: (e) => updateSlot({ priceEtb: Math.max(0, Number(e.target.value) || 0) }),
																className: "w-full rounded-lg bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-2.5 py-1.5 text-xs font-mono tabular-nums text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
															})]
														})
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "grid grid-cols-[1fr_auto] items-center gap-2 pt-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "grid grid-cols-3 gap-1",
														children: [
															1,
															7,
															30
														].map((days) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
															type: "button",
															onClick: () => resetStartToToday(days),
															className: `min-h-[32px] px-1 rounded-lg text-[10.5px] sm:text-[11px] font-semibold border whitespace-nowrap ${currentDays === days ? "border-[#FF6A00] bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00]" : "border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-[#4B5563] dark:text-[var(--dark-text-secondary)]"}`,
															children: [days, "d reset"]
														}, days))
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: () => setEditingBundleSlot(null),
														className: "min-h-[32px] px-3 rounded-lg bg-[#FF6A00] text-white text-[11px] font-semibold whitespace-nowrap",
														children: "Save"
													})]
												})]
											})]
										})
									]
								}, key);
							})
						})]
					}),
					activeCategory === "contacts" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SavedContactsSection, { onSelectContact }),
					activeCategory === "tools" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-5 flex flex-wrap items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-10 h-10 rounded-xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hash, { size: 18 })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "text-sm font-semibold text-[#08246B] dark:text-white",
										children: "Ethiopian Carrier USSD & Emergency Hotlines"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
										children: "Balance, packages & 991/939/907 hotlines"
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "w-full sm:w-auto grid grid-cols-2 sm:flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => openUssd("emergency"),
									className: "min-h-[42px] px-3 py-2 rounded-xl bg-[#EF4444] hover:bg-[#DC2626] text-xs font-semibold text-white flex items-center justify-center gap-1.5 whitespace-nowrap",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { size: 14 }), "Emergency"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => openUssd("all"),
									className: "min-h-[42px] px-3 py-2 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-xs font-semibold text-white flex items-center justify-center gap-1.5 whitespace-nowrap",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hash, { size: 14 }), "USSD Codes"]
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] overflow-hidden",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"aria-expanded": mergeOpen,
								onClick: () => {
									triggerHaptic("tap");
									setMergeOpen((v) => !v);
								},
								className: "w-full min-h-[60px] px-5 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-[#F8FAFC] dark:hover:bg-[var(--dark-elevated-60)] transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3 min-w-0 flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-9 h-9 rounded-xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GitMerge, { size: 17 })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0 flex-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "text-sm font-semibold text-[#08246B] dark:text-white leading-snug break-words",
											children: "Merge Two Numbers Into One Contact"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-words",
											children: "Combine two numbers under one name"
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
									size: 17,
									className: `text-[#4B5563] dark:text-[var(--dark-text-secondary)] shrink-0 transition-transform duration-200 ${mergeOpen ? "rotate-180 text-[#FF6A00]" : ""}`
								})]
							}), mergeOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "px-5 pb-5 pt-3 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] space-y-4",
								children: allCallContacts.length < 2 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-[#8A93A0] dark:text-[var(--dark-text-muted)]",
									children: "Need at least 2 callers in your history to merge."
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-1 sm:grid-cols-3 gap-2.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomSelect, {
											ariaLabel: "Source number to merge from",
											value: mergeSource || allCallContacts[0]?.number || "",
											variant: "inset",
											fullWidth: true,
											searchable: true,
											searchPlaceholder: "Search caller...",
											options: allCallContacts.map((c) => ({
												value: c.number,
												label: `From: ${formatDisplayNameOrPhone(c.name, c.number)}`,
												sublabel: c.number
											})),
											onChange: setMergeSource
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomSelect, {
											ariaLabel: "Target number to keep",
											value: mergeTarget || allCallContacts[1]?.number || "",
											variant: "inset",
											fullWidth: true,
											searchable: true,
											searchPlaceholder: "Search target...",
											options: allCallContacts.map((c) => ({
												value: c.number,
												label: `Into: ${formatDisplayNameOrPhone(c.name, c.number)}`,
												sublabel: c.number
											})),
											onChange: (val) => {
												setMergeTarget(val);
												const found = allCallContacts.find((c) => c.number === val);
												if (found && found.name !== found.number) setMergeName(found.name);
											}
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											value: mergeName,
											onChange: (e) => setMergeName(e.target.value),
											placeholder: "Unified contact name",
											className: "rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-2.5 text-xs text-[#08246B] dark:text-white placeholder:text-[#8A93A0]"
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex justify-end",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: (mergeSource || allCallContacts[0]?.number) === (mergeTarget || allCallContacts[1]?.number),
										onClick: () => {
											const src = mergeSource || allCallContacts[0]?.number || "";
											const tgt = mergeTarget || allCallContacts[1]?.number || "";
											if (!src || !tgt || src === tgt) return;
											mergeContacts(src, tgt, mergeName);
											setMergeSource("");
											setMergeTarget("");
											setMergeName("");
										},
										className: "min-h-[44px] px-4 py-2 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] disabled:opacity-40 text-xs font-semibold text-white whitespace-nowrap",
										children: "Merge contact history"
									})
								})] })
							})]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CarrierUssdModal, {
				open: ussdOpen,
				onClose: () => setUssdOpen(false),
				initialCategory: ussdInitialCategory
			})
		]
	});
}
export { UsageTab };
