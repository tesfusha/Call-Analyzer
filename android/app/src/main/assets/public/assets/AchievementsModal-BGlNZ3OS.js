const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/ContactMilestoneModal-DW2a1gIU.js","assets/rolldown-runtime-DQp2zzRu.js","assets/vendor-icons-DkXSjauP.js","assets/vendor-react-DJT9Yrwq.js","assets/vendor-motion-TnwEVXu1.js","assets/use-reduced-motion-CelCPAVA.js","assets/CallsContext-DgoWYCJ-.js","assets/vendor-firebase-QkE8cfqz.js","assets/backNavigation-CCWT4frs.js","assets/milestoneShare-3j2BPIJG.js","assets/index-6dL4IE0d.js","assets/useLockBodyScroll-DsbGnCTG.js","assets/DateTimePicker-D0UZ3GQW.js","assets/schedule-DSIY470d.js","assets/index-Bf9_80zQ.css","assets/esm-DG3vrzQj.js"])))=>i.map(i=>d[i]);
import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { An as require_react, Cn as Award, E as Tag, It as Flame, Jt as Crown, R as Share2, W as RefreshCw, et as PhoneCall, in as ChevronRight, n as X, on as ChevronDown, rn as CircleCheck, u as Users, v as Trophy, yt as Lock } from "./vendor-icons-DkXSjauP.js";
import { n as require_react_dom } from "./vendor-react-DJT9Yrwq.js";
import { f as require_jsx_runtime, t as motion } from "./vendor-motion-TnwEVXu1.js";
import { n as AnimatePresence, t as useReducedMotion } from "./use-reduced-motion-CelCPAVA.js";
import { A as ContactAvatar, R as FlaticonIcon, S as __vitePreload } from "./index-6dL4IE0d.js";
import { D as formatDisplayNameOrPhone, Dn as triggerHaptic, F as CONTACT_POINTS_CONFIG, I as POINTS_CONFIG, L as STREAK_BONUS_DAYS, N as BADGE_DEFINITIONS, P as CONTACT_BADGE_DEFINITIONS, jt as formatEthiopianShort, n as useCalls } from "./CallsContext-DgoWYCJ-.js";
import { t as buildContactMilestoneShareRecord } from "./milestoneShare-3j2BPIJG.js";
import { r as useBackHandler } from "./backNavigation-CCWT4frs.js";
import { t as useLockBodyScroll } from "./useLockBodyScroll-DsbGnCTG.js";
// src/components/AchievementsModal.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_react_dom = require_react_dom();
var import_jsx_runtime = require_jsx_runtime();
var ContactMilestoneModal = (0, import_react.lazy)(() => __vitePreload(() => import("./ContactMilestoneModal-DW2a1gIU.js").then((m) => ({ default: m.ContactMilestoneModal })), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15])));
function BadgeIcon({ icon, earned }) {
	const cls = earned ? "text-[#FF6A00] shrink-0" : "text-[#8A93A0] dark:text-[var(--dark-text-muted)] shrink-0";
	if (icon === "sparkles") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlaticonIcon, {
		name: "fi-rr-badge-check",
		className: `text-[18px] ${cls}`
	});
	if (icon === "flame") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, {
		size: 18,
		className: cls
	});
	if (icon === "trophy") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, {
		size: 18,
		className: cls
	});
	if (icon === "crown") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, {
		size: 18,
		className: cls
	});
	if (icon === "phone") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneCall, {
		size: 18,
		className: cls
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, {
		size: 18,
		className: cls
	});
}
function AchievementsModal({ open, onClose, onSelectContact, initialTab = "general" }) {
	useLockBodyScroll(open);
	useBackHandler({
		id: "achievements-modal",
		active: open,
		priority: 55,
		onBack: onClose
	});
	const prefersReducedMotion = useReducedMotion();
	const { effectiveStreaks, score, badges, pointsHistory, topContactStatuses, contactMilestones, rebuildScore, calendarPrefs, reminderPrefs, showNotice } = useCalls();
	const INITIAL_LIST_LIMIT = 8;
	const LIST_PAGE_STEP = 12;
	const [tab, setTab] = (0, import_react.useState)(initialTab);
	const [pointsLimit, setPointsLimit] = (0, import_react.useState)(INITIAL_LIST_LIMIT);
	const [contactsLimit, setContactsLimit] = (0, import_react.useState)(INITIAL_LIST_LIMIT);
	const [howItWorksOpen, setHowItWorksOpen] = (0, import_react.useState)(false);
	const [expandedContacts, setExpandedContacts] = (0, import_react.useState)({});
	const [shareMilestone, setShareMilestone] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (open) {
			setTab(initialTab);
			setPointsLimit(INITIAL_LIST_LIMIT);
			setContactsLimit(INITIAL_LIST_LIMIT);
			setHowItWorksOpen(false);
			setExpandedContacts({});
			setShareMilestone(null);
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
	const earnedMap = (0, import_react.useMemo)(() => open ? new Map(badges.map((b) => [b.id, b])) : /* @__PURE__ */ new Map(), [open, badges]);
	const earnedCount = open ? BADGE_DEFINITIONS.filter((def) => earnedMap.has(def.id)).length : 0;
	const sortedHistory = (0, import_react.useMemo)(() => open ? [...pointsHistory].sort((a, b) => b.timestamp - a.timestamp) : [], [open, pointsHistory]);
	const contactSummary = (0, import_react.useMemo)(() => {
		if (!open) return {
			activeStreaks: 0,
			reached3Plus: 0,
			totalContactBadges: 0
		};
		let activeStreaks = 0;
		let reached3Plus = 0;
		let totalContactBadges = 0;
		topContactStatuses.forEach((s) => {
			if (s.currentStreak > 0) activeStreaks += 1;
			if (s.longestStreak >= 3) reached3Plus += 1;
			totalContactBadges += s.earnedBadgesCount;
		});
		return {
			activeStreaks,
			reached3Plus,
			totalContactBadges
		};
	}, [open, topContactStatuses]);
	const formatHistoryLabel = (entry) => entry.label;
	const modalContent = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		initial: { opacity: 0 },
		animate: { opacity: 1 },
		exit: { opacity: 0 },
		transition: { duration: prefersReducedMotion ? .08 : .12 },
		onClick: onClose,
		className: "fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#08246B]/55 dark:bg-black/75 p-0 sm:p-4 overscroll-contain",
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
			"aria-label": "Streaks, Score and Achievements",
			className: "w-full sm:max-w-2xl rounded-t-3xl sm:rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] flex flex-col max-h-[88dvh] overflow-hidden shadow-xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-5 pt-4 pb-3 border-b border-[#DDE4EA] dark:border-[var(--dark-border)] space-y-3 shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-10 h-10 rounded-xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { size: 20 })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-sm sm:text-base font-bold text-[#08246B] dark:text-white leading-snug break-words",
									children: "Score, Streaks & Badges"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-words",
									children: "General & per-contact status · East Africa Time (UTC+3)"
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: onClose,
							"aria-label": "Close achievements",
							className: "min-h-[40px] min-w-[40px] rounded-xl text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center justify-center shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 18 })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						role: "tablist",
						"aria-label": "Achievements view",
						className: "grid grid-cols-2 gap-1 p-1 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							role: "tab",
							"aria-selected": tab === "general",
							onClick: () => {
								triggerHaptic("tap");
								setTab("general");
							},
							className: `min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors ${tab === "general" ? "bg-white dark:bg-[var(--dark-surface)] text-[#08246B] dark:text-white shadow-sm" : "text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, {
								size: 13,
								className: tab === "general" ? "text-[#FF6A00]" : ""
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "General Score & Badges" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							role: "tab",
							"aria-selected": tab === "contacts",
							onClick: () => {
								triggerHaptic("tap");
								setTab("contacts");
							},
							className: `min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors ${tab === "contacts" ? "bg-white dark:bg-[var(--dark-surface)] text-[#08246B] dark:text-white shadow-sm" : "text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, {
								size: 13,
								className: tab === "contacts" ? "text-[#FF6A00]" : ""
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								"Contact Streaks (",
								topContactStatuses.length,
								")"
							] })]
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "p-5 overflow-y-auto overscroll-contain space-y-5 flex-1 min-h-0",
					children: tab === "general" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 sm:grid-cols-4 gap-2.5",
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
										className: "text-lg font-mono font-bold tabular-nums text-[#08246B] dark:text-white",
										children: [effectiveStreaks.currentStreak, "d"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
										children: "Daily Streak"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3 text-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-lg font-mono font-bold tabular-nums text-[#08246B] dark:text-white",
										children: [effectiveStreaks.longestStreak, "d"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
										children: "Longest Streak"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3 text-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-lg font-mono font-bold tabular-nums text-[#10B981]",
										children: [
											earnedCount,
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
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-4 space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-xs font-bold text-[#08246B] dark:text-white",
									children: "How General Points Are Earned"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
									children: ["Days follow East Africa Time (UTC+3)", effectiveStreaks.lastActiveDate ? ` · Last active ${effectiveStreaks.lastActiveDate}` : ""]
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										triggerHaptic("tap");
										const rebuilt = rebuildScore();
										showNotice(`Score rebuilt from local history: ${rebuilt} pts.`, "success");
									},
									className: "min-h-[36px] px-3 py-1.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-xs font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
										size: 13,
										className: "text-[#FF6A00]"
									}), "Rebuild Score"]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-2 flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
											children: "First app open each day"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-mono font-bold text-[#FF6A00] shrink-0",
											children: ["+", POINTS_CONFIG.DAILY_FIRST_OPEN]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-2 flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
											children: [
												"Missed call returned (≤",
												reminderPrefs.missedCallReminderDelayMinutes,
												"m)"
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-mono font-bold text-[#FF6A00] shrink-0",
											children: ["+", POINTS_CONFIG.QUICK_MISSED_CALLBACK]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-2 flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
											children: "Adding a tag or note to a call"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-mono font-bold text-[#FF6A00] shrink-0",
											children: ["+", POINTS_CONFIG.CALL_TAG_OR_NOTE]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-2 flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
											children: [
												"Usage milestones (",
												STREAK_BONUS_DAYS.join("/"),
												"d) & contact 3d+"
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-mono font-bold text-[#FF6A00] shrink-0",
											children: [
												"+",
												POINTS_CONFIG.STREAK_MILESTONE_BONUS,
												" / +",
												CONTACT_POINTS_CONFIG.MILESTONE_BONUS[3],
												"+"
											]
										})]
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex items-center justify-between gap-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
									className: "text-xs font-bold text-[#08246B] dark:text-white flex items-center gap-1.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, {
											size: 14,
											className: "text-[#FF6A00]"
										}),
										"General Badges (",
										earnedCount,
										" earned · ",
										BADGE_DEFINITIONS.length - earnedCount,
										" locked)"
									]
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5",
								children: BADGE_DEFINITIONS.map((def) => {
									const unlocked = earnedMap.get(def.id);
									const isEarned = Boolean(unlocked);
									const unlockedDate = unlocked ? new Date(unlocked.unlockedAt) : null;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: `rounded-xl border p-3.5 flex items-start gap-3 transition-colors ${isEarned ? "bg-[#FFF0E6]/55 dark:bg-[#FF6A00]/10 border-[#FF6A00]/45" : "bg-[#EEF2F6]/65 dark:bg-[var(--dark-canvas)] border-[#DDE4EA] dark:border-[var(--dark-border)] opacity-80"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: `w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${isEarned ? "bg-white dark:bg-[var(--dark-surface)] border border-[#FF6A00]/30" : "bg-white/70 dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)]"}`,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BadgeIcon, {
												icon: def.icon,
												earned: isEarned
											})
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0 flex-1 space-y-1",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center justify-between gap-1.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-xs font-bold text-[#08246B] dark:text-white leading-snug break-words",
														children: def.title
													}), isEarned ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "inline-flex items-center gap-1 text-[10px] font-semibold text-[#10B981] shrink-0",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { size: 12 }), "Earned"]
													}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "inline-flex items-center gap-1 text-[10px] font-semibold text-[#8A93A0] dark:text-[var(--dark-text-muted)] shrink-0",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { size: 11 }), "Locked"]
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[11px] leading-relaxed text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
													children: def.description
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[10px] font-mono tabular-nums text-[#8A93A0] dark:text-[var(--dark-text-muted)]",
													children: unlockedDate ? `Unlocked ${formatEthiopianShort(unlockedDate, calendarPrefs.defaultLang)} EC` : `Goal: ${def.requirementLabel}`
												})
											]
										})]
									}, def.id);
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
									className: "text-xs font-bold text-[#08246B] dark:text-white",
									children: [
										"Points History (",
										sortedHistory.length,
										")"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[11px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
									children: [
										"Total: ",
										score,
										" pts"
									]
								})]
							}), sortedHistory.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl bg-[#EEF2F6]/70 dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-4 text-center text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
								children: [
									"No points recorded yet. Open the app daily, connect across consecutive days with contacts, tag or note calls, and return missed calls within ",
									reminderPrefs.missedCallReminderDelayMinutes,
									" minutes."
								]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "rounded-2xl border border-[#DDE4EA] dark:border-[var(--dark-border)] divide-y divide-[#DDE4EA] dark:divide-[var(--dark-border)] overflow-hidden bg-white dark:bg-[var(--dark-canvas)]",
									children: sortedHistory.slice(0, pointsLimit).map((entry) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "px-3.5 py-2.5 flex items-center justify-between gap-3 text-xs",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "font-medium text-[#08246B] dark:text-white leading-snug break-words",
												children: formatHistoryLabel(entry)
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-[11px] font-mono tabular-nums text-[#8A93A0] dark:text-[var(--dark-text-muted)]",
												children: [
													entry.eatDate,
													" EAT · ",
													formatEthiopianShort(new Date(entry.timestamp), calendarPrefs.defaultLang),
													" EC"
												]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-mono font-bold tabular-nums text-[#FF6A00] shrink-0",
											children: ["+", entry.points]
										})]
									}, entry.id))
								}), sortedHistory.length > INITIAL_LIST_LIMIT && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-2 px-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[11px] font-mono tabular-nums text-[#8A93A0] dark:text-[var(--dark-text-muted)]",
										children: [
											"Showing ",
											Math.min(pointsLimit, sortedHistory.length),
											" of ",
											sortedHistory.length
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5",
										children: [pointsLimit < sortedHistory.length && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												triggerHaptic("tap");
												setPointsLimit((prev) => Math.min(sortedHistory.length, prev + LIST_PAGE_STEP));
											},
											className: "min-h-[34px] px-3 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-xs font-semibold text-[#FF6A00] hover:border-[#FF6A00] transition-colors",
											children: [
												"Show more (+",
												Math.min(LIST_PAGE_STEP, sortedHistory.length - pointsLimit),
												")"
											]
										}), sortedHistory.length - pointsLimit > LIST_PAGE_STEP && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => {
												triggerHaptic("tap");
												setPointsLimit(sortedHistory.length);
											},
											className: "min-h-[34px] px-3 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] transition-colors",
											children: "Show all"
										})] }), pointsLimit > INITIAL_LIST_LIMIT && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => {
												triggerHaptic("tap");
												setPointsLimit(INITIAL_LIST_LIMIT);
											},
											className: "min-h-[34px] px-2.5 rounded-xl text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#FF6A00] transition-colors",
											children: "Show less"
										})]
									})]
								})]
							})]
						})
					] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-3 gap-2.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3 text-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-lg font-mono font-bold tabular-nums text-[#FF6A00]",
										children: contactSummary.activeStreaks
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] font-semibold text-[#08246B] dark:text-white",
										children: "Active Streaks"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3 text-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-lg font-mono font-bold tabular-nums text-[#08246B] dark:text-white",
										children: contactSummary.reached3Plus
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
										children: "3+ Day Contacts"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3 text-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-lg font-mono font-bold tabular-nums text-[#10B981]",
										children: contactSummary.totalContactBadges
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
										children: "Contact Badges"
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] overflow-hidden",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"aria-expanded": howItWorksOpen,
								onClick: () => {
									triggerHaptic("tap");
									setHowItWorksOpen((prev) => !prev);
								},
								className: "w-full px-4 py-3 flex items-center justify-between gap-2 text-left hover:bg-[#EEF2F6]/70 dark:hover:bg-[var(--dark-elevated)]/40 transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-xs font-bold text-[#08246B] dark:text-white",
										children: "How Per-Contact Streaks & Badges Work"
									}), !howItWorksOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-words",
										children: ["Daily EAT calls · Milestones: ", CONTACT_BADGE_DEFINITIONS.map((b) => `${b.days}d`).join(" · ")]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
									size: 15,
									className: `text-[#8A93A0] dark:text-[var(--dark-text-muted)] shrink-0 transition-transform duration-200 ${howItWorksOpen ? "rotate-180" : ""}`
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
								initial: false,
								children: howItWorksOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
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
										className: "px-4 pb-3.5 pt-1 border-t border-[#DDE4EA]/70 dark:border-[var(--dark-border)]",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] leading-relaxed text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
											children: [
												"A day counts with a contact when you have at least one incoming or outgoing call (East Africa Time UTC+3). Milestones unlock at",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-mono font-semibold text-[#08246B] dark:text-white",
													children: CONTACT_BADGE_DEFINITIONS.map((b) => `${b.days}d`).join(" · ")
												}),
												"."
											]
										})
									})
								})
							})]
						}),
						topContactStatuses.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "rounded-xl bg-[#EEF2F6]/70 dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-5 text-center text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
							children: "No contact streaks yet. Incoming or outgoing calls will start building streaks, scores, and badges for each contact."
						}) : (() => {
							const visibleStatuses = topContactStatuses.slice(0, contactsLimit);
							const allVisibleExpanded = visibleStatuses.length > 0 && visibleStatuses.every((s) => Boolean(expandedContacts[s.contactKey]));
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2 px-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
											className: "text-xs font-bold text-[#08246B] dark:text-white",
											children: [
												"Individual Contact Status (",
												topContactStatuses.length,
												")"
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => {
												triggerHaptic("tap");
												if (allVisibleExpanded) setExpandedContacts({});
												else {
													const next = {};
													visibleStatuses.forEach((s) => {
														next[s.contactKey] = true;
													});
													setExpandedContacts(next);
												}
											},
											className: "min-h-[28px] px-2.5 py-1 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-[11px] font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] transition-colors",
											children: allVisibleExpanded ? "Collapse all" : "Expand all"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "rounded-2xl border border-[#DDE4EA] dark:border-[var(--dark-border)] divide-y divide-[#DDE4EA] dark:divide-[var(--dark-border)] overflow-hidden bg-white dark:bg-[var(--dark-canvas)]",
										children: visibleStatuses.map((status) => {
											const shownName = formatDisplayNameOrPhone(status.displayName, status.number);
											const shownNumber = status.number;
											const earnedBadges = status.badges.filter((b) => b.earned);
											const canOpen = Boolean(onSelectContact);
											const isExpanded = Boolean(expandedContacts[status.contactKey]);
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "bg-white dark:bg-[var(--dark-canvas)]",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													"aria-expanded": isExpanded,
													onClick: () => {
														triggerHaptic("tap");
														setExpandedContacts((prev) => ({
															...prev,
															[status.contactKey]: !prev[status.contactKey]
														}));
													},
													className: "w-full px-4 py-3 flex items-center justify-between gap-3 text-left hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] transition-colors",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center gap-3 min-w-0 flex-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactAvatar, {
															name: shownName,
															number: status.number,
															size: "md"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "min-w-0 flex-1 space-y-0.5",
															children: [
																/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																	className: "flex flex-wrap items-center gap-x-1.5 gap-y-0.5 min-w-0",
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																		className: "text-xs font-bold text-[#08246B] dark:text-white leading-snug break-words",
																		children: shownName
																	}), status.tag && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																		className: "text-[10px] font-semibold text-[#FF6A00] break-words",
																		children: ["· ", status.tag]
																	})]
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																	className: "text-[11px] font-medium text-[#FF6A00] leading-snug break-words",
																	children: status.statusHeadline
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																	className: "text-[10px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-words",
																	children: [
																		earnedBadges.length,
																		"/",
																		status.badges.length,
																		" badges · ",
																		status.totalConnectedDays,
																		" connected day",
																		status.totalConnectedDays === 1 ? "" : "s"
																	]
																})
															]
														})]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center gap-2 shrink-0",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "text-right",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																className: "text-xs font-mono font-bold tabular-nums text-[#08246B] dark:text-white flex items-center justify-end gap-1",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, {
																	size: 12,
																	className: status.currentStreak >= 3 ? "text-[#FF6A00]" : "text-[#8A93A0]"
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [status.currentStreak, "d"] })]
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																className: "text-[11px] font-mono font-semibold tabular-nums text-[#FF6A00]",
																children: [status.contactScore, " pts"]
															})]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
															size: 15,
															className: `text-[#8A93A0] dark:text-[var(--dark-text-muted)] shrink-0 transition-transform duration-200 ${isExpanded ? "rotate-180" : ""}`
														})]
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
													initial: false,
													children: isExpanded && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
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
															className: "px-4 pb-3.5 pt-2.5 border-t border-[#DDE4EA]/70 dark:border-[var(--dark-border)] bg-[#F5F7FA]/65 dark:bg-[var(--dark-surface)]/45 space-y-3",
															children: [
																/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																	className: "flex flex-wrap items-center justify-between gap-2 text-[11px]",
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																		className: "font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
																		children: shownNumber
																	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																		className: "text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-words",
																		children: status.statusSubtext
																	})]
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																	className: "grid grid-cols-3 gap-2 rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] py-2 text-center",
																	children: [
																		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																			className: "text-xs font-mono font-bold tabular-nums text-[#08246B] dark:text-white",
																			children: [status.currentStreak, "d"]
																		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																			className: "text-[10px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
																			children: "Current Streak"
																		})] }),
																		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																			className: "border-x border-[#DDE4EA] dark:border-[var(--dark-border)]",
																			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																				className: "text-xs font-mono font-bold tabular-nums text-[#08246B] dark:text-white",
																				children: [status.longestStreak, "d"]
																			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																				className: "text-[10px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
																				children: "Best Streak"
																			})]
																		}),
																		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																			className: "text-xs font-mono font-bold tabular-nums text-[#08246B] dark:text-white",
																			children: [status.totalConnectedDays, "d"]
																		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																			className: "text-[10px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
																			children: "Connected Days"
																		})] })
																	]
																}),
																status.nextMilestoneDays !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																	className: "space-y-1",
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																		className: "flex items-center justify-between text-[10px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums",
																		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
																			"Next goal: ",
																			status.nextMilestoneDays,
																			"-Day Badge"
																		] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																			className: "font-mono font-semibold text-[#08246B] dark:text-white",
																			children: [
																				Math.min(status.currentStreak, status.nextMilestoneDays),
																				"/",
																				status.nextMilestoneDays,
																				"d"
																			]
																		})]
																	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																		className: "h-1.5 w-full rounded-full bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA]/60 dark:border-[var(--dark-border)] overflow-hidden",
																		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																			className: "h-full rounded-full bg-[#FF6A00] transition-[width] duration-200",
																			style: { width: `${Math.min(100, Math.round(status.currentStreak / status.nextMilestoneDays * 100))}%` }
																		})
																	})]
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																	className: "grid grid-cols-4 gap-1.5",
																	children: status.badges.map((badge) => {
																		const badgeShareRecord = badge.earned ? buildContactMilestoneShareRecord(status, contactMilestones, badge) : null;
																		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																			type: "button",
																			disabled: !badgeShareRecord,
																			onClick: () => {
																				if (!badgeShareRecord) return;
																				triggerHaptic("tap");
																				setShareMilestone(badgeShareRecord);
																			},
																			className: `rounded-lg border px-2 py-1.5 text-center transition-colors ${badge.earned ? "bg-white dark:bg-[var(--dark-surface)] border-[#FF6A00]/45 hover:border-[#FF6A00]" : "bg-white/50 dark:bg-[var(--dark-surface)]/40 border-[#DDE4EA] dark:border-[var(--dark-border)] opacity-65 cursor-default"}`,
																			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																				className: "flex items-center justify-center gap-1",
																				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																					className: "text-[11px] font-mono font-bold tabular-nums text-[#08246B] dark:text-white",
																					children: [badge.days, "d"]
																				}), badge.earned ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
																					size: 10,
																					className: "text-[#10B981] shrink-0"
																				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
																					size: 9,
																					className: "text-[#8A93A0] shrink-0"
																				})]
																			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																				className: "text-[9px] font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-tight break-words",
																				children: badge.title
																			})]
																		}, badge.id);
																	})
																}),
																(() => {
																	const shareRecord = buildContactMilestoneShareRecord(status, contactMilestones);
																	if (!shareRecord && !canOpen) return null;
																	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																		className: "flex flex-wrap items-center justify-end gap-2 pt-0.5",
																		children: [shareRecord && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																			type: "button",
																			onClick: () => {
																				triggerHaptic("tap");
																				setShareMilestone(shareRecord);
																			},
																			className: "min-h-[36px] px-3 py-1.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] hover:border-[#FF6A00] text-[#08246B] dark:text-white text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap transition-colors",
																			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, {
																				size: 13,
																				className: "text-[#FF6A00] shrink-0"
																			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Share Card" })]
																		}), canOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																			type: "button",
																			onClick: () => {
																				if (!onSelectContact) return;
																				triggerHaptic("tap");
																				onClose();
																				onSelectContact(status.number);
																			},
																			className: "min-h-[36px] px-3 py-1.5 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-white text-xs font-semibold inline-flex items-center gap-1 whitespace-nowrap transition-colors",
																			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Open Contact" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { size: 14 })]
																		})]
																	});
																})()
															]
														})
													})
												})]
											}, status.contactKey);
										})
									}),
									topContactStatuses.length > INITIAL_LIST_LIMIT && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center justify-between gap-2 px-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-[11px] font-mono tabular-nums text-[#8A93A0] dark:text-[var(--dark-text-muted)]",
											children: [
												"Showing ",
												Math.min(contactsLimit, topContactStatuses.length),
												" of ",
												topContactStatuses.length
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1.5",
											children: [contactsLimit < topContactStatuses.length && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => {
													triggerHaptic("tap");
													setContactsLimit((prev) => Math.min(topContactStatuses.length, prev + LIST_PAGE_STEP));
												},
												className: "min-h-[34px] px-3 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-xs font-semibold text-[#FF6A00] hover:border-[#FF6A00] transition-colors",
												children: [
													"Show more (+",
													Math.min(LIST_PAGE_STEP, topContactStatuses.length - contactsLimit),
													")"
												]
											}), topContactStatuses.length - contactsLimit > LIST_PAGE_STEP && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => {
													triggerHaptic("tap");
													setContactsLimit(topContactStatuses.length);
												},
												className: "min-h-[34px] px-3 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] transition-colors",
												children: "Show all"
											})] }), contactsLimit > INITIAL_LIST_LIMIT && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => {
													triggerHaptic("tap");
													setContactsLimit(INITIAL_LIST_LIMIT);
												},
												className: "min-h-[34px] px-2.5 rounded-xl text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#FF6A00] transition-colors",
												children: "Show less"
											})]
										})]
									})
								]
							});
						})()
					] })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "px-5 pt-3.5 pb-[calc(0.875rem+var(--ca-inset-bottom))] sm:pb-3.5 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F5F7FA]/80 dark:bg-[var(--dark-canvas)]/70 flex items-center justify-end shrink-0",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						className: "min-h-[40px] px-4 py-2 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-xs font-semibold text-white transition-colors",
						children: "Done"
					})
				})
			]
		}, "achievements-dialog")
	}, "achievements-backdrop") });
	const milestonePortal = shareMilestone ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
		fallback: null,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactMilestoneModal, {
			milestone: shareMilestone,
			onClose: () => setShareMilestone(null)
		})
	}) : null;
	if (typeof document === "undefined") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [modalContent, milestonePortal] });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [(0, import_react_dom.createPortal)(modalContent, document.body), milestonePortal] });
}
export { AchievementsModal };
