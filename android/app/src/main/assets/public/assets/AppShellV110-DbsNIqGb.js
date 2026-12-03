import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { $ as PhoneIncoming, An as require_react, F as ShieldCheck, H as Search, M as SlidersHorizontal, Q as PhoneMissed, W as RefreshCw, X as PhoneOutgoing, Y as Phone, Z as PhoneOff, dn as Calendar, en as CircleQuestionMark, g as Upload, l as Voicemail, ln as ChartColumn, n as X, p as UserPlus, u as Users, vt as LogIn, yn as Bell, yt as Lock, z as Settings } from "./vendor-icons-DkXSjauP.js";
import { f as require_jsx_runtime, t as motion } from "./vendor-motion-TnwEVXu1.js";
import { n as AnimatePresence, t as useReducedMotion } from "./use-reduced-motion-CelCPAVA.js";
import { AdminTab } from "./AdminTab-CxeaB6VR.js";
import { A as ContactAvatar, F as BroadcastBanners, O as ImportPreviewModal, V as BrandLogo, x as DarkModeToggle } from "./index-6dL4IE0d.js";
import { EthiopianCalendarView } from "./EthiopianCalendarView-jCoVDUEb.js";
import { t as SettingsTab } from "./SettingsTab-Bf7CkpRU.js";
import { D as formatDisplayNameOrPhone, E as unreturnedMissedCalls, St as formatTime, _t as dayKey, c as parseBackupImport, ht as totalSpendEtb, n as useCalls, s as buildImportPreview, tt as readUploadedTextFile, un as hasNativeCallLogSyncPlugin, vt as dayLabel, xt as formatDuration, yt as firstGraphemes } from "./CallsContext-DgoWYCJ-.js";
import { n as InsightsViewV106, t as PeopleViewV106 } from "./PeopleViewV106-D7oMZ8S3.js";
// src/preview/v110/CallsCraftV110.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var PLURAL_RULES = new Intl.PluralRules("en-US");
function pluralize(count, singular, plural) {
	return `${count.toLocaleString()} ${PLURAL_RULES.select(count) === "one" ? singular : plural}`;
}
/**
* UI Cheatsheet rule: Switch from relative time to an absolute date after 7 days
* so timestamps never read "340 days ago".
*/
function formatCraftTimestamp(timestamp, nowMs) {
	const diffMs = Math.max(0, nowMs - timestamp);
	const diffMin = Math.floor(diffMs / 6e4);
	if (diffMin < 1) return "Just now";
	if (diffMin < 60) return `${diffMin}m ago`;
	const diffHr = Math.floor(diffMin / 60);
	if (diffHr < 24) return `${diffHr}h ago`;
	const diffDays = Math.floor(diffHr / 24);
	if (diffDays === 1) return `Yesterday, ${formatTime(timestamp)}`;
	if (diffDays < 7) return `${diffDays}d ago`;
	const d = new Date(timestamp);
	const sameYear = d.getFullYear() === new Date(nowMs).getFullYear();
	return d.toLocaleDateString("en-US", {
		month: "short",
		day: "numeric",
		...sameYear ? {} : { year: "numeric" }
	});
}
function DirectionIcon({ direction }) {
	if (direction === "incoming") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneIncoming, {
		size: 13,
		className: "text-[#2563EB] dark:text-[#60A5FA] shrink-0"
	});
	if (direction === "outgoing") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneOutgoing, {
		size: 13,
		className: "text-[#E45A0D] dark:text-[#F4762C] shrink-0"
	});
	if (direction === "missed") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneMissed, {
		size: 13,
		className: "text-[#DC2626] dark:text-[#F87171] shrink-0"
	});
	if (direction === "voicemail") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Voicemail, {
		size: 13,
		className: "text-[#7C3AED] dark:text-[#A78BFA] shrink-0"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneOff, {
		size: 13,
		className: "text-[#6B7280] dark:text-[#9CA3AF] shrink-0"
	});
}
function directionLabel(direction) {
	if (direction === "incoming") return "Incoming";
	if (direction === "outgoing") return "Outgoing";
	if (direction === "missed") return "Missed";
	if (direction === "rejected") return "Declined";
	if (direction === "blocked") return "Blocked";
	return "Voicemail";
}
var EASE_OUT$1 = [
	.22,
	1,
	.36,
	1
];
var SPRING_CONTROL = {
	type: "spring",
	stiffness: 520,
	damping: 38,
	mass: .8
};
function CallsCraftV110({ onSelectCall, onSelectContact, onCallBack, onOpenReminders }) {
	const { calls, contacts, availableTags, scheduledCalls, favorites, dismissedMissedIds, simLabels, tariffs, authUser, cachedSession, openAuthPrompt, syncPhoneCalls, importBackupPackage, showNotice } = useCalls();
	const activeAccount = authUser ?? (cachedSession?.emailVerified ? cachedSession : null);
	const prefersReducedMotion = useReducedMotion();
	const [query, setQuery] = (0, import_react.useState)("");
	const [quickFilter, setQuickFilter] = (0, import_react.useState)("all");
	const [simFilter, setSimFilter] = (0, import_react.useState)("all");
	const [directionFilter, setDirectionFilter] = (0, import_react.useState)("all");
	const [sortBy, setSortBy] = (0, import_react.useState)("newest");
	const [filterSheetOpen, setFilterSheetOpen] = (0, import_react.useState)(false);
	const [visibleCount, setVisibleCount] = (0, import_react.useState)(60);
	const [syncing, setSyncing] = (0, import_react.useState)(false);
	const [pendingImport, setPendingImport] = (0, import_react.useState)(null);
	const fileInputRef = (0, import_react.useRef)(null);
	const searchInputRef = (0, import_react.useRef)(null);
	const isNativeAndroid = hasNativeCallLogSyncPlugin();
	const nowMs = Date.now();
	(0, import_react.useEffect)(() => {
		const onKeyDown = (event) => {
			if (event.metaKey || event.ctrlKey || event.altKey) return;
			const target = event.target;
			const isTyping = target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.tagName === "SELECT" || target.isContentEditable);
			if (event.key === "/" && !isTyping) {
				event.preventDefault();
				searchInputRef.current?.focus();
			} else if (event.key === "Escape" && filterSheetOpen) setFilterSheetOpen(false);
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [filterSheetOpen]);
	const unreturnedMissed = (0, import_react.useMemo)(() => unreturnedMissedCalls(calls, dismissedMissedIds), [calls, dismissedMissedIds]);
	const todayStats = (0, import_react.useMemo)(() => {
		const today = dayKey(nowMs);
		let todayCount = 0;
		let totalDurationSec = 0;
		for (const call of calls) {
			if (dayKey(call.timestamp) === today) todayCount += 1;
			totalDurationSec += call.duration;
		}
		return {
			todayCount,
			totalDurationSec,
			estSpendEtb: totalSpendEtb(calls, tariffs)
		};
	}, [
		calls,
		nowMs,
		tariffs
	]);
	const activeAdvancedCount = (simFilter !== "all" ? 1 : 0) + (directionFilter !== "all" ? 1 : 0) + (sortBy !== "newest" ? 1 : 0);
	const filteredCalls = (0, import_react.useMemo)(() => {
		const q = query.trim().toLowerCase();
		const list = calls.filter((call) => {
			if (quickFilter === "missed" && call.direction !== "missed") return false;
			if (quickFilter === "vip" && !favorites.has(call.number)) return false;
			if (quickFilter === "outgoing" && call.direction !== "outgoing") return false;
			if (simFilter !== "all" && call.sim !== simFilter) return false;
			if (directionFilter !== "all" && call.direction !== directionFilter) return false;
			if (q) {
				if (!`${call.name ?? ""} ${call.number} ${call.note ?? ""} ${call.tag ?? ""}`.toLowerCase().includes(q)) return false;
			}
			return true;
		});
		if (sortBy === "longest") return [...list].sort((a, b) => b.duration - a.duration || b.timestamp - a.timestamp);
		return [...list].sort((a, b) => b.timestamp - a.timestamp);
	}, [
		calls,
		query,
		quickFilter,
		simFilter,
		directionFilter,
		sortBy,
		favorites
	]);
	const grouped = (0, import_react.useMemo)(() => {
		const slice = filteredCalls.slice(0, visibleCount);
		if (sortBy === "longest") return slice.length > 0 ? [{
			key: "longest",
			label: "Longest duration",
			items: slice
		}] : [];
		const buckets = [];
		const indexByKey = /* @__PURE__ */ new Map();
		for (const call of slice) {
			const k = dayKey(call.timestamp);
			const idx = indexByKey.get(k);
			if (idx === void 0) {
				indexByKey.set(k, buckets.length);
				buckets.push({
					key: k,
					label: dayLabel(call.timestamp),
					items: [call]
				});
			} else buckets[idx].items.push(call);
		}
		return buckets;
	}, [
		filteredCalls,
		visibleCount,
		sortBy
	]);
	const handleSync = async () => {
		if (syncing) return;
		setSyncing(true);
		try {
			await syncPhoneCalls({ fullResync: false });
		} finally {
			setSyncing(false);
		}
	};
	const handleFileSelected = async (file) => {
		if (!file) return;
		if (!activeAccount) {
			openAuthPrompt("signin", "Sign in to import your call history.");
			return;
		}
		try {
			const text = await readUploadedTextFile(file);
			const parsed = parseBackupImport(text, file.name);
			if (parsed.calls.length === 0 && parsed.contacts.length === 0) {
				showNotice("No valid calls found in that file.");
				return;
			}
			const preview = buildImportPreview(file.name, parsed, {
				calls,
				contacts,
				availableTags,
				scheduledCalls
			});
			setPendingImport({
				pkg: parsed,
				preview
			});
		} catch (err) {
			showNotice(err instanceof Error ? err.message : "Could not read that file.", "warning");
		}
	};
	const resetAllFilters = () => {
		setQuery("");
		setQuickFilter("all");
		setSimFilter("all");
		setDirectionFilter("all");
		setSortBy("newest");
	};
	const quickTabs = [
		{
			id: "all",
			label: "All"
		},
		{
			id: "missed",
			label: "Missed",
			count: unreturnedMissed.length > 0 ? unreturnedMissed.length : void 0
		},
		{
			id: "vip",
			label: "VIP"
		},
		{
			id: "outgoing",
			label: "Outgoing"
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-end justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-0.5 min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-[26px] sm:text-[30px] font-bold tracking-[-0.025em] text-[#111214] dark:text-[#F5F6F8] leading-tight",
						children: "Calls"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-[13px] text-[#5C616B] dark:text-[#969CA6] tabular-nums",
						children: [
							pluralize(filteredCalls.length, "call", "calls"),
							filteredCalls.length !== calls.length ? ` of ${calls.length.toLocaleString()}` : "",
							unreturnedMissed.length > 0 ? ` · ${unreturnedMissed.length} unreturned` : ""
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 shrink-0",
					children: [isNativeAndroid ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => void handleSync(),
						disabled: syncing,
						className: "v110-press min-h-[44px] px-4 rounded-[12px] bg-[#111214] dark:bg-[#F5F6F8] text-white dark:text-[#111214] text-[13px] font-semibold inline-flex items-center gap-2 whitespace-nowrap disabled:opacity-60",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
							size: 14,
							className: syncing ? "animate-spin" : ""
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: syncing ? "Syncing…" : "Sync" })]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => fileInputRef.current?.click(),
						className: "v110-press min-h-[44px] px-4 rounded-[12px] bg-[#111214] dark:bg-[#F5F6F8] text-white dark:text-[#111214] text-[13px] font-semibold inline-flex items-center gap-2 whitespace-nowrap",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { size: 14 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Import" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						ref: fileInputRef,
						type: "file",
						accept: ".csv,.json,.txt",
						className: "hidden",
						onChange: (e) => {
							const file = e.target.files?.[0] ?? null;
							handleFileSelected(file);
							e.target.value = "";
						}
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 sm:grid-cols-4 rounded-[16px] bg-white dark:bg-[#121316] border border-black/[0.07] dark:border-white/[0.08] divide-y sm:divide-y-0 sm:divide-x divide-black/[0.06] dark:divide-white/[0.07] shadow-[0_1px_2px_rgba(0,0,0,0.03)] overflow-hidden",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "px-4 py-3.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] font-medium text-[#6B7280] dark:text-[#8E95A0]",
							children: "Today"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-[20px] font-semibold tracking-[-0.02em] tabular-nums text-[#111214] dark:text-[#F5F6F8]",
							children: todayStats.todayCount.toLocaleString()
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "px-4 py-3.5 border-l sm:border-l-0 border-black/[0.06] dark:border-white/[0.07]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] font-medium text-[#6B7280] dark:text-[#8E95A0]",
							children: "Talk time"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-[20px] font-semibold tracking-[-0.02em] tabular-nums text-[#111214] dark:text-[#F5F6F8]",
							children: formatDuration(todayStats.totalDurationSec)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setQuickFilter(quickFilter === "missed" ? "all" : "missed"),
						className: "v110-press px-4 py-3.5 text-left transition-colors v110-hover-subtle",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] font-medium text-[#6B7280] dark:text-[#8E95A0]",
							children: "Unreturned"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: `mt-1 text-[20px] font-semibold tracking-[-0.02em] tabular-nums ${unreturnedMissed.length > 0 ? "text-[#E45A0D] dark:text-[#F4762C]" : "text-[#111214] dark:text-[#F5F6F8]"}`,
							children: unreturnedMissed.length.toLocaleString()
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "px-4 py-3.5 border-l sm:border-l-0 border-black/[0.06] dark:border-white/[0.07]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] font-medium text-[#6B7280] dark:text-[#8E95A0]",
							children: "Est. spend"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 text-[20px] font-semibold tracking-[-0.02em] tabular-nums text-[#111214] dark:text-[#F5F6F8]",
							children: [
								todayStats.estSpendEtb.toFixed(0),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[12px] font-medium text-[#6B7280] dark:text-[#8E95A0]",
									children: "ETB"
								})
							]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
				initial: false,
				children: unreturnedMissed.length > 0 && quickFilter !== "missed" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
					initial: prefersReducedMotion ? { opacity: 0 } : {
						opacity: 0,
						y: -4,
						scale: .99
					},
					animate: {
						opacity: 1,
						y: 0,
						scale: 1
					},
					exit: prefersReducedMotion ? { opacity: 0 } : {
						opacity: 0,
						y: -4,
						scale: .99
					},
					transition: {
						duration: .18,
						ease: EASE_OUT$1
					},
					className: "rounded-[14px] bg-white dark:bg-[#121316] border border-[#E45A0D]/25 dark:border-[#F4762C]/30 px-4 py-3 flex items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-[13px] font-semibold text-[#111214] dark:text-[#F5F6F8] truncate",
							children: [pluralize(unreturnedMissed.length, "missed call", "missed calls"), " waiting"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-[12px] text-[#5C616B] dark:text-[#969CA6] truncate",
							children: [
								"Latest: ",
								formatDisplayNameOrPhone(unreturnedMissed[0].name, unreturnedMissed[0].number),
								" ·",
								" ",
								formatCraftTimestamp(unreturnedMissed[0].timestamp, nowMs)
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1.5 shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setQuickFilter("missed"),
							className: "v110-press min-h-[38px] px-3 rounded-[10px] bg-[#E45A0D] text-white text-[12px] font-semibold whitespace-nowrap",
							children: "Review"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: onOpenReminders,
							"aria-label": "Open reminders",
							className: "v110-press w-[38px] h-[38px] rounded-[10px] border border-black/[0.08] dark:border-white/[0.1] text-[#5C616B] dark:text-[#969CA6] flex items-center justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { size: 15 })
						})]
					})]
				}, "unreturned-bar")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative flex-1 min-w-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
								size: 15,
								className: "pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8A909B]"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								ref: searchInputRef,
								type: "search",
								value: query,
								onChange: (e) => setQuery(e.target.value),
								placeholder: "Search name, number, note, or tag…",
								"aria-label": "Search calls",
								className: "w-full h-[44px] pl-10 pr-10 rounded-[12px] bg-white dark:bg-[#121316] border border-black/[0.08] dark:border-white/[0.09] text-[16px] sm:text-[14px] text-[#111214] dark:text-[#F5F6F8] placeholder:text-[#8A909B] outline-none focus:border-[#E45A0D] dark:focus:border-[#F4762C] transition-colors"
							}),
							query ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setQuery(""),
								"aria-label": "Clear search",
								className: "v110-press absolute right-1.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-[8px] text-[#6B7280] flex items-center justify-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 14 })
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("kbd", {
								className: "hidden sm:inline-flex pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 px-1.5 py-0.5 rounded-[5px] border border-black/[0.08] dark:border-white/[0.1] text-[10px] font-mono text-[#8A909B]",
								children: "/"
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setFilterSheetOpen(true),
						"aria-label": "Filter calls",
						className: `v110-press min-h-[44px] px-3.5 rounded-[12px] border text-[13px] font-medium inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors ${activeAdvancedCount > 0 ? "border-[#E45A0D] bg-[#E45A0D]/[0.08] text-[#E45A0D] dark:text-[#F4762C]" : "border-black/[0.08] dark:border-white/[0.09] bg-white dark:bg-[#121316] text-[#111214] dark:text-[#F5F6F8]"}`,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, { size: 15 }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "hidden sm:inline",
								children: "Filters"
							}),
							activeAdvancedCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono text-[11px] font-semibold tabular-nums",
								children: activeAdvancedCount
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-2 flex-wrap",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						role: "tablist",
						"aria-label": "Quick call filters",
						className: "inline-flex flex-wrap items-center gap-0.5 p-1 rounded-[14px] bg-black/[0.045] dark:bg-white/[0.06] border border-black/[0.04] dark:border-white/[0.05] max-w-full",
						children: quickTabs.map((tab) => {
							const active = quickFilter === tab.id;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								role: "tab",
								"aria-selected": active,
								onClick: () => setQuickFilter(tab.id),
								className: `relative min-h-[36px] px-3.5 rounded-[10px] text-[13px] font-medium whitespace-nowrap transition-colors ${active ? "text-[#111214] dark:text-[#F5F6F8]" : "text-[#5C616B] dark:text-[#969CA6] v110-hover-ink"}`,
								children: [active && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
									layoutId: "v110-calls-filter-thumb",
									transition: prefersReducedMotion ? { duration: .1 } : SPRING_CONTROL,
									className: "absolute inset-0 rounded-[10px] bg-white dark:bg-[#1E2026] shadow-[0_1px_2px_rgba(0,0,0,0.08),0_0_0_1px_rgba(0,0,0,0.04)] dark:shadow-[0_1px_2px_rgba(0,0,0,0.35),0_0_0_1px_rgba(255,255,255,0.08)]"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "relative z-10 inline-flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tab.label }), tab.count !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono text-[11px] font-semibold tabular-nums text-[#E45A0D] dark:text-[#F4762C]",
										children: tab.count
									})]
								})]
							}, tab.id);
						})
					}), (activeAdvancedCount > 0 || query || quickFilter !== "all") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: resetAllFilters,
						className: "v110-press min-h-[36px] px-2.5 rounded-[8px] text-[12px] font-medium text-[#5C616B] dark:text-[#969CA6] v110-hover-ink",
						children: "Reset"
					})]
				})]
			}),
			grouped.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-[16px] bg-white dark:bg-[#121316] border border-black/[0.07] dark:border-white/[0.08] px-6 py-12 text-center space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[15px] font-semibold text-[#111214] dark:text-[#F5F6F8]",
						children: "No calls match these filters"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[13px] text-[#5C616B] dark:text-[#969CA6] max-w-[40ch] mx-auto",
						children: "Try clearing your search or switching back to all calls."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: resetAllFilters,
						className: "v110-press min-h-[40px] px-4 rounded-[10px] bg-[#111214] dark:bg-[#F5F6F8] text-white dark:text-[#111214] text-[13px] font-semibold",
						children: "Show all calls"
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-5",
				children: [grouped.map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between px-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-[12px] font-semibold tracking-[-0.01em] text-[#5C616B] dark:text-[#8E95A0]",
							children: group.label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[11px] font-mono tabular-nums text-[#8A909B]",
							children: pluralize(group.items.length, "call", "calls")
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "rounded-[16px] bg-white dark:bg-[#121316] border border-black/[0.07] dark:border-white/[0.08] shadow-[0_1px_2px_rgba(0,0,0,0.03)] divide-y divide-black/[0.055] dark:divide-white/[0.06] overflow-hidden",
						children: group.items.map((call, index) => {
							const display = formatDisplayNameOrPhone(call.name, call.number);
							const isVip = favorites.has(call.number);
							const simText = call.sim === "SIM 2" ? simLabels.sim2Label || "SIM 2" : simLabels.sim1Label || "SIM 1";
							const rowDelay = prefersReducedMotion || index > 6 ? 0 : index * .022;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
								initial: prefersReducedMotion || index > 6 ? false : {
									opacity: 0,
									y: 4
								},
								animate: {
									opacity: 1,
									y: 0
								},
								transition: {
									duration: .18,
									delay: rowDelay,
									ease: EASE_OUT$1
								},
								className: "flex items-center gap-3 px-3.5 sm:px-4 min-h-[66px] py-2.5 transition-colors v110-hover-subtle",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => onSelectContact(call.number),
										"aria-label": `Open contact ${display}`,
										className: "v110-press rounded-full shrink-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactAvatar, {
											name: call.name,
											number: call.number,
											colorKey: display,
											size: "md"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => onSelectCall(call),
										className: "flex-1 min-w-0 text-left py-0.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-baseline justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-[14px] font-semibold text-[#111214] dark:text-[#F5F6F8] truncate",
												children: [display, isVip ? " ★" : ""]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[12px] font-mono tabular-nums text-[#6B7280] dark:text-[#8E95A0] whitespace-nowrap shrink-0",
												children: formatCraftTimestamp(call.timestamp, nowMs)
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-0.5 flex items-center gap-1.5 text-[12px] text-[#5C616B] dark:text-[#969CA6] min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DirectionIcon, { direction: call.direction }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "truncate",
												children: [
													directionLabel(call.direction),
													call.duration > 0 ? ` · ${formatDuration(call.duration)}` : "",
													` · ${simText}`,
													call.tag ? ` · ${call.tag}` : ""
												]
											})]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => onCallBack(call.number),
										"aria-label": `Call ${display}`,
										className: "v110-press w-11 h-11 rounded-[12px] shrink-0 text-[#5C616B] dark:text-[#969CA6] v110-hover-ink v110-hover-subtle flex items-center justify-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { size: 16 })
									})
								]
							}, call.id);
						})
					})]
				}, group.key)), filteredCalls.length > visibleCount && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex justify-center pt-1",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setVisibleCount((c) => c + 60),
						className: "v110-press min-h-[44px] px-5 rounded-[12px] bg-white dark:bg-[#121316] border border-black/[0.08] dark:border-white/[0.09] text-[13px] font-semibold text-[#111214] dark:text-[#F5F6F8] tabular-nums",
						children: [
							"Load more (",
							(filteredCalls.length - visibleCount).toLocaleString(),
							" remaining)"
						]
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: filterSheetOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				initial: { opacity: 0 },
				animate: { opacity: 1 },
				exit: { opacity: 0 },
				transition: {
					duration: .16,
					ease: EASE_OUT$1
				},
				onClick: () => setFilterSheetOpen(false),
				className: "fixed inset-0 z-50 bg-black/50 flex items-end sm:items-center justify-center sm:p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
					role: "dialog",
					"aria-modal": "true",
					"aria-label": "Filter calls",
					initial: prefersReducedMotion ? { opacity: 0 } : {
						opacity: 0,
						y: 28,
						scale: .98
					},
					animate: {
						opacity: 1,
						y: 0,
						scale: 1
					},
					exit: prefersReducedMotion ? { opacity: 0 } : {
						opacity: 0,
						y: 20,
						scale: .98
					},
					transition: {
						duration: .2,
						ease: EASE_OUT$1
					},
					onClick: (e) => e.stopPropagation(),
					className: "w-full sm:max-w-md rounded-t-[24px] sm:rounded-[20px] bg-white dark:bg-[#15171C] border-t sm:border border-black/[0.08] dark:border-white/[0.1] shadow-2xl px-5 pt-3 pb-[calc(1.25rem+var(--ca-inset-bottom))] sm:pb-5 max-h-[85dvh] overflow-y-auto overscroll-contain space-y-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sm:hidden w-9 h-1 rounded-full bg-black/[0.15] dark:bg-white/[0.18] mx-auto" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-[16px] font-semibold tracking-[-0.015em] text-[#111214] dark:text-[#F5F6F8]",
								children: "Filter & sort"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setFilterSheetOpen(false),
								"aria-label": "Close filters",
								className: "v110-press w-9 h-9 rounded-[10px] text-[#5C616B] dark:text-[#969CA6] v110-hover-subtle flex items-center justify-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 16 })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[12px] font-medium text-[#5C616B] dark:text-[#969CA6]",
								children: "SIM line"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-3 gap-1.5 p-1 rounded-[14px] bg-black/[0.045] dark:bg-white/[0.06]",
								children: [
									"all",
									"SIM 1",
									"SIM 2"
								].map((sim) => {
									const active = simFilter === sim;
									const label = sim === "all" ? "Both SIMs" : sim === "SIM 1" ? simLabels.sim1Label || "SIM 1" : simLabels.sim2Label || "SIM 2";
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setSimFilter(sim),
										className: `v110-press min-h-[38px] px-2 rounded-[10px] text-[12px] font-semibold truncate transition-colors ${active ? "bg-white dark:bg-[#22252C] text-[#111214] dark:text-[#F5F6F8] shadow-xs" : "text-[#5C616B] dark:text-[#969CA6]"}`,
										children: label
									}, sim);
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[12px] font-medium text-[#5C616B] dark:text-[#969CA6]",
								children: "Direction"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-3 gap-1.5",
								children: [
									["all", "Any"],
									["incoming", "Incoming"],
									["outgoing", "Outgoing"],
									["missed", "Missed"],
									["rejected", "Declined"],
									["blocked", "Blocked"]
								].map(([value, label]) => {
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setDirectionFilter(value),
										className: `v110-press min-h-[40px] px-2.5 rounded-[10px] border text-[12px] font-medium transition-colors ${directionFilter === value ? "border-[#E45A0D] bg-[#E45A0D]/[0.09] text-[#E45A0D] dark:text-[#F4762C]" : "border-black/[0.08] dark:border-white/[0.09] text-[#111214] dark:text-[#F5F6F8]"}`,
										children: label
									}, value);
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[12px] font-medium text-[#5C616B] dark:text-[#969CA6]",
								children: "Sort by"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-2 gap-1.5 p-1 rounded-[14px] bg-black/[0.045] dark:bg-white/[0.06]",
								children: [["newest", "Most recent"], ["longest", "Longest call"]].map(([value, label]) => {
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setSortBy(value),
										className: `v110-press min-h-[38px] px-3 rounded-[10px] text-[12px] font-semibold transition-colors ${sortBy === value ? "bg-white dark:bg-[#22252C] text-[#111214] dark:text-[#F5F6F8] shadow-xs" : "text-[#5C616B] dark:text-[#969CA6]"}`,
										children: label
									}, value);
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 pt-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									setSimFilter("all");
									setDirectionFilter("all");
									setSortBy("newest");
								},
								className: "v110-press flex-1 min-h-[44px] rounded-[12px] border border-black/[0.09] dark:border-white/[0.1] text-[13px] font-semibold text-[#111214] dark:text-[#F5F6F8]",
								children: "Clear"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setFilterSheetOpen(false),
								className: "v110-press flex-1 min-h-[44px] rounded-[12px] bg-[#111214] dark:bg-[#F5F6F8] text-white dark:text-[#111214] text-[13px] font-semibold",
								children: "Apply"
							})]
						})
					]
				})
			}, "v110-filter-backdrop") }),
			pendingImport && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImportPreviewModal, {
				pending: pendingImport,
				onClose: () => setPendingImport(null),
				onConfirm: () => {
					importBackupPackage(pendingImport.pkg);
					setPendingImport(null);
				}
			})
		]
	});
}
// src/preview/v110/AppShellV110.tsx
var BASE_TABS = [
	{
		key: "calls",
		label: "Calls",
		icon: Phone,
		shortcut: "1"
	},
	{
		key: "people",
		label: "People",
		icon: Users,
		shortcut: "2"
	},
	{
		key: "insights",
		label: "Insights",
		icon: ChartColumn,
		shortcut: "3"
	},
	{
		key: "calendar",
		label: "Calendar",
		icon: Calendar,
		shortcut: "4"
	},
	{
		key: "settings",
		label: "Settings",
		icon: Settings,
		shortcut: "5"
	}
];
var SPRING_NAV = {
	type: "spring",
	stiffness: 520,
	damping: 38,
	mass: .8
};
var EASE_OUT = [
	.22,
	1,
	.36,
	1
];
function AppShellV110({ headerDates, pendingFollowUps, onSelectCall, onSelectContact, onCallBack, onOpenReminders, onOpenWishes, onOpenGuide, onOpenWhatsNew, onOpenAndroidSetup, onCheckForUpdates }) {
	const { theme, themePreference, setThemeMode, toggleTheme, pinEnabled, biometricUnlockEnabled, lockApp, authUser, cachedSession, isGuest, profileName, userPhotoUrl, openAuthPrompt, exitGuestMode, isAdmin, pendingAdminChatThreadUid } = useCalls();
	const activeAccount = authUser ?? (cachedSession?.emailVerified ? cachedSession : null);
	const prefersReducedMotion = useReducedMotion();
	const [activeTab, setActiveTab] = (0, import_react.useState)("calls");
	const isDark = theme === "dark-gray";
	(0, import_react.useEffect)(() => {
		if (isAdmin && pendingAdminChatThreadUid) setActiveTab("admin");
	}, [isAdmin, pendingAdminChatThreadUid]);
	const tabs = isAdmin ? [...BASE_TABS, {
		key: "admin",
		label: "Admin",
		icon: ShieldCheck,
		shortcut: "6"
	}] : BASE_TABS;
	(0, import_react.useEffect)(() => {
		const onKeyDown = (event) => {
			if (event.metaKey || event.ctrlKey || event.altKey) return;
			const target = event.target;
			if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.tagName === "SELECT" || target.isContentEditable)) return;
			const match = tabs.find((t) => t.shortcut === event.key);
			if (match) setActiveTab(match.key);
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [tabs]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-[100dvh] bg-[#FAFAFA] dark:bg-[#0A0A0B] text-[#111214] dark:text-[#F5F6F8] flex flex-col md:flex-row",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "hidden md:sticky md:top-0 md:flex md:h-[100dvh] md:w-[244px] md:shrink-0 md:flex-col md:overflow-y-auto overscroll-contain border-r border-black/[0.07] dark:border-white/[0.08] bg-white dark:bg-[#111215] px-4 py-5 justify-between gap-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "px-1 space-y-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandLogo, { size: 30 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[15px] font-bold tracking-[-0.02em] text-[#111214] dark:text-[#F5F6F8] whitespace-nowrap truncate",
								children: "Call Analyzer"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "pl-[40px] text-[11px] font-mono tabular-nums text-[#6B7280] dark:text-[#8E95A0]",
							children: [headerDates.ec, headerDates.gc ? ` · ${headerDates.gc}` : ""]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
						className: "space-y-1",
						"aria-label": "Primary navigation",
						children: tabs.map((tab) => {
							const Icon = tab.icon;
							const active = activeTab === tab.key;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setActiveTab(tab.key),
								className: `v110-press relative w-full min-h-[40px] px-3 rounded-[10px] flex items-center justify-between gap-2 text-[13px] font-medium whitespace-nowrap transition-colors ${active ? "text-[#111214] dark:text-[#F5F6F8] font-semibold" : "text-[#5C616B] dark:text-[#969CA6] v110-hover-ink v110-hover-subtle"}`,
								children: [
									active && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
										layoutId: "v110-sidebar-active",
										transition: prefersReducedMotion ? { duration: .1 } : SPRING_NAV,
										className: "absolute inset-0 rounded-[10px] bg-black/[0.055] dark:bg-white/[0.08]"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "relative z-10 flex items-center gap-2.5 min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
											size: 16,
											className: active ? "text-[#E45A0D] dark:text-[#F4762C] shrink-0" : "shrink-0"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "truncate",
											children: tab.label
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("kbd", {
										className: "relative z-10 text-[10px] font-mono text-[#8A909B] opacity-70",
										children: tab.shortcut
									})
								]
							}, tab.key);
						})
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1 pt-4 border-t border-black/[0.06] dark:border-white/[0.07]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onOpenReminders,
							className: "v110-press w-full min-h-[38px] px-3 rounded-[10px] text-[12px] font-medium text-[#111214] dark:text-[#F5F6F8] v110-hover-subtle flex items-center justify-between gap-2 transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, {
									size: 14,
									className: "text-[#6B7280] dark:text-[#8E95A0]"
								}), "Reminders & Wishes"]
							}), pendingFollowUps > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono text-[11px] font-semibold tabular-nums text-[#E45A0D] dark:text-[#F4762C]",
								children: pendingFollowUps
							})]
						}),
						(pinEnabled || biometricUnlockEnabled) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: lockApp,
							className: "v110-press w-full min-h-[38px] px-3 rounded-[10px] text-[12px] font-medium text-[#5C616B] dark:text-[#969CA6] v110-hover-ink v110-hover-subtle flex items-center gap-2.5 transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { size: 14 }), "Lock screen"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onOpenGuide,
							className: "v110-press w-full min-h-[38px] px-3 rounded-[10px] text-[12px] font-medium text-[#5C616B] dark:text-[#969CA6] v110-hover-ink v110-hover-subtle flex items-center gap-2.5 transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, { size: 14 }), "Help & Guide"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "pt-1.5",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DarkModeToggle, {
								isDark,
								mode: themePreference,
								onToggle: toggleTheme,
								onSelectAuto: () => setThemeMode("system"),
								label: themePreference === "system" ? isDark ? "Auto · Dark" : "Auto · Light" : isDark ? "Dark" : "Light"
							})
						}),
						activeAccount ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setActiveTab("settings"),
							className: "v110-press w-full mt-2 px-2.5 py-2 rounded-[10px] v110-hover-subtle flex items-center gap-2.5 text-left transition-colors",
							children: [userPhotoUrl || activeAccount.photoURL ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: userPhotoUrl || activeAccount.photoURL || "",
								alt: profileName || activeAccount.displayName || "Account",
								referrerPolicy: "no-referrer",
								className: "w-7 h-7 rounded-full object-cover shrink-0"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "w-7 h-7 rounded-full bg-[#111214] dark:bg-[#F5F6F8] text-white dark:text-[#111214] text-xs font-bold flex items-center justify-center shrink-0",
								children: firstGraphemes(profileName || activeAccount.displayName || activeAccount.email || "U", 1).toLocaleUpperCase()
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[12px] font-semibold text-[#111214] dark:text-[#F5F6F8] truncate",
									children: profileName || activeAccount.displayName || activeAccount.email?.split("@")[0] || "Account"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[10px] text-[#6B7280] dark:text-[#8E95A0] truncate",
									children: activeAccount.email
								})]
							})]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pt-2 space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => openAuthPrompt("signin"),
								className: "v110-press w-full min-h-[40px] px-3 rounded-[10px] bg-[#E45A0D] text-[12px] font-semibold text-white flex items-center justify-center gap-2 whitespace-nowrap",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogIn, { size: 14 }), "Sign in"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: exitGuestMode,
								className: "v110-press w-full min-h-[34px] px-3 rounded-[10px] text-[11px] font-medium text-[#5C616B] dark:text-[#969CA6]",
								children: "Exit demo"
							})]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "md:hidden sticky top-0 z-30 ca-safe-pt bg-[#FAFAFA]/88 dark:bg-[#0A0A0B]/88 backdrop-blur-md border-b border-black/[0.06] dark:border-white/[0.07]",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "h-[52px] px-4 flex items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5 min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandLogo, { size: 26 }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-[14px] font-bold tracking-[-0.02em] text-[#111214] dark:text-[#F5F6F8] truncate leading-tight",
								children: "Call Analyzer"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-[10px] font-mono tabular-nums text-[#6B7280] dark:text-[#8E95A0] leading-tight truncate",
								children: headerDates.ec
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1 shrink-0",
						children: [(pinEnabled || biometricUnlockEnabled) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: lockApp,
							"aria-label": "Lock screen",
							className: "v110-press w-11 h-11 rounded-[12px] text-[#5C616B] dark:text-[#969CA6] flex items-center justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { size: 16 })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onOpenReminders,
							"aria-label": "Reminders and wishes",
							className: "v110-press min-w-[44px] h-11 px-2 rounded-[12px] text-[#111214] dark:text-[#F5F6F8] flex items-center justify-center gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { size: 18 }), pendingFollowUps > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[12px] font-mono font-bold tabular-nums text-[#E45A0D] dark:text-[#F4762C]",
								children: pendingFollowUps
							})]
						})]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				className: "flex-1 min-w-0 pb-[calc(5.5rem+var(--ca-inset-bottom))] md:pb-10 overflow-x-clip",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-7",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BroadcastBanners, {}),
						isGuest && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-5 rounded-[14px] bg-white dark:bg-[#121316] border border-black/[0.07] dark:border-white/[0.08] px-4 py-3 flex flex-wrap items-center justify-between gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[13px] font-semibold text-[#111214] dark:text-[#F5F6F8]",
									children: "Guest demo mode"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[12px] text-[#5C616B] dark:text-[#969CA6]",
									children: "Sample calls clear automatically when you sign in."
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => openAuthPrompt("signin"),
									className: "v110-press min-h-[38px] px-3.5 rounded-[10px] bg-[#E45A0D] text-[12px] font-semibold text-white flex items-center gap-1.5 whitespace-nowrap",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogIn, { size: 13 }), "Sign in"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => openAuthPrompt("signup"),
									className: "v110-press min-h-[38px] px-3 rounded-[10px] border border-black/[0.09] dark:border-white/[0.1] text-[12px] font-semibold text-[#111214] dark:text-[#F5F6F8] flex items-center gap-1.5 whitespace-nowrap",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { size: 13 }), "Sign up"]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
							initial: prefersReducedMotion ? false : { opacity: 0 },
							animate: { opacity: 1 },
							transition: {
								duration: .14,
								ease: EASE_OUT
							},
							children: [
								activeTab === "calls" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CallsCraftV110, {
									onSelectCall,
									onSelectContact,
									onCallBack,
									onOpenReminders
								}),
								activeTab === "people" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PeopleViewV106, {
									onSelectContact,
									onCallBack
								}),
								activeTab === "insights" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InsightsViewV106, { onSelectContact }),
								activeTab === "calendar" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EthiopianCalendarView, {
									onSelectContact,
									onOpenWishes
								}),
								activeTab === "settings" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsTab, {
									onOpenReminders,
									onOpenGuide,
									onOpenWhatsNew,
									onOpenAndroidSetup,
									onSelectContact,
									onCheckForUpdates
								}),
								isAdmin && activeTab === "admin" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminTab, {})
							]
						}, activeTab)
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				"aria-label": "Mobile navigation",
				className: "md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/92 dark:bg-[#111215]/92 backdrop-blur-md border-t border-black/[0.06] dark:border-white/[0.08] ca-safe-pb",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: `h-[60px] grid items-center px-1.5 ${tabs.length === 6 ? "grid-cols-6" : "grid-cols-5"}`,
					children: tabs.map((tab) => {
						const Icon = tab.icon;
						const active = activeTab === tab.key;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setActiveTab(tab.key),
							className: `v110-press relative h-12 flex flex-col items-center justify-center gap-1 rounded-[12px] transition-colors ${active ? "text-[#E45A0D] dark:text-[#F4762C]" : "text-[#6B7280] dark:text-[#8E95A0]"}`,
							children: [
								active && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
									layoutId: "v110-mobile-tab-active",
									transition: prefersReducedMotion ? { duration: .1 } : SPRING_NAV,
									className: "absolute inset-x-1 inset-y-0.5 rounded-[10px] bg-[#E45A0D]/[0.09] dark:bg-[#F4762C]/[0.14]"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
									size: 19,
									className: "relative z-10 shrink-0"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "relative z-10 text-[10px] font-semibold leading-none whitespace-nowrap",
									children: tab.label
								})
							]
						}, tab.key);
					})
				})
			})
		]
	});
}
export { AppShellV110 };
