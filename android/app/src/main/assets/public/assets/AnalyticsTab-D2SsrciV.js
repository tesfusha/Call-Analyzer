const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/CallWrappedModal-e4I62BOW.js","assets/rolldown-runtime-DQp2zzRu.js","assets/vendor-icons-DkXSjauP.js","assets/vendor-react-DJT9Yrwq.js","assets/vendor-motion-TnwEVXu1.js","assets/use-reduced-motion-CelCPAVA.js","assets/backNavigation-CCWT4frs.js","assets/CallsContext-DgoWYCJ-.js","assets/vendor-firebase-QkE8cfqz.js","assets/milestoneShare-3j2BPIJG.js","assets/index-6dL4IE0d.js","assets/useLockBodyScroll-DsbGnCTG.js","assets/DateTimePicker-D0UZ3GQW.js","assets/schedule-DSIY470d.js","assets/index-Bf9_80zQ.css","assets/esm-DG3vrzQj.js"])))=>i.map(i=>d[i]);
import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { $t as Clock, A as Sparkles, An as require_react, C as Timer, Q as PhoneMissed, Vt as FileDown, Y as Phone, et as PhoneCall, gn as Briefcase, in as ChevronRight, ln as ChartColumn, on as ChevronDown, rn as CircleCheck, u as Users, zt as FileText } from "./vendor-icons-DkXSjauP.js";
import { M as CategoryPanel, N as CategoryTabs, S as __vitePreload, d as callsToHtmlReport, f as downloadTextFile } from "./index-6dL4IE0d.js";
import { a as CarrierUsageChart, c as FrequencyBarChart, i as DateRangePicker, l as HorizontalUsageBar, n as loadWorkModeConfig, o as DirectionSplitChart, r as saveWorkModeConfig, s as DurationTrendChart, t as computeWorkReport, u as PeakHoursHeatmap } from "./workMode-DWNy799T.js";
import { D as formatDisplayNameOrPhone, Dn as triggerHaptic, Qt as formatSimDisplay, St as formatTime, Xt as formatEtb, Zt as formatSimCompact, at as carrierStats, bt as formatDateTime, ct as contactStats, dt as filterByRange, en as isHiddenCallerNumber, ft as heatmapBuckets, ht as totalSpendEtb, it as busiestDay, jt as formatEthiopianShort, lt as dailyBuckets, mt as topByDuration, n as useCalls, ot as computePeriodBreakdown, st as computeTotals, ut as durationTrends, xt as formatDuration } from "./CallsContext-DgoWYCJ-.js";
import { t as exportCallHistoryPdfReport } from "./pdfExport-BuVY1lja.js";
import { r as useBackHandler } from "./backNavigation-CCWT4frs.js";
import { f as require_jsx_runtime } from "./vendor-motion-TnwEVXu1.js";
// src/components/AnalyticsTab.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var CallWrappedModal = (0, import_react.lazy)(() => __vitePreload(() => import("./CallWrappedModal-e4I62BOW.js").then((m) => ({ default: m.CallWrappedModal })), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15])));
var SUB_TAB_META = {
	overview: {
		title: "Overview & Breakdown",
		description: "Calls, top callers, longest call & missed"
	},
	summary: {
		title: "Talk-Time Trends",
		description: "Daily averages & longest calls"
	},
	contacts: {
		title: "Top Callers",
		description: "People you call and talk with most"
	}
};
function AnalyticsTab({ onSelectContact, onSelectCall, onCallBack, launchRequest }) {
	const { calls, contacts: contactProfiles, dismissedMissedIds, favorites, tariffs, simLabels, uiLang, t, showNotice } = useCalls();
	const [range, setRange] = (0, import_react.useState)("all");
	const [customRange, setCustomRange] = (0, import_react.useState)(null);
	const [subTab, setSubTab] = (0, import_react.useState)("overview");
	const [mostCallersOpen, setMostCallersOpen] = (0, import_react.useState)(false);
	const [showAllMostCallers, setShowAllMostCallers] = (0, import_react.useState)(false);
	const [missedCallsOpen, setMissedCallsOpen] = (0, import_react.useState)(false);
	const [workReportOpen, setWorkReportOpen] = (0, import_react.useState)(false);
	const [workConfig, setWorkConfig] = (0, import_react.useState)(() => loadWorkModeConfig());
	const [wrappedOpen, setWrappedOpen] = (0, import_react.useState)(false);
	const [exportingPdf, setExportingPdf] = (0, import_react.useState)(false);
	const [exportMenuOpen, setExportMenuOpen] = (0, import_react.useState)(false);
	const exportMenuRef = (0, import_react.useRef)(null);
	const updateWorkRole = (slot, role) => {
		triggerHaptic("tap");
		const next = {
			...workConfig,
			[slot]: role
		};
		setWorkConfig(next);
		saveWorkModeConfig(next);
	};
	(0, import_react.useEffect)(() => {
		if (!launchRequest) return;
		setRange(launchRequest.range);
		setSubTab("overview");
		setShowAllMostCallers(false);
		if (launchRequest.highlight) {
			setMostCallersOpen(true);
			setMissedCallsOpen(true);
		}
	}, [launchRequest?.nonce]);
	useBackHandler({
		id: "analytics-export-menu",
		active: exportMenuOpen,
		priority: 35,
		onBack: () => setExportMenuOpen(false)
	});
	useBackHandler({
		id: "analytics-subtab",
		active: subTab !== "overview",
		priority: 15,
		onBack: () => setSubTab("overview")
	});
	(0, import_react.useEffect)(() => {
		if (!exportMenuOpen) return;
		const onDown = (e) => {
			if (!exportMenuRef.current?.contains(e.target)) setExportMenuOpen(false);
		};
		const onKey = (e) => {
			if (e.key === "Escape") setExportMenuOpen(false);
		};
		document.addEventListener("mousedown", onDown);
		document.addEventListener("touchstart", onDown, { passive: true });
		window.addEventListener("keydown", onKey);
		return () => {
			document.removeEventListener("mousedown", onDown);
			document.removeEventListener("touchstart", onDown);
			window.removeEventListener("keydown", onKey);
		};
	}, [exportMenuOpen]);
	const scoped = (0, import_react.useMemo)(() => filterByRange(calls, range, /* @__PURE__ */ new Date(), customRange), [
		calls,
		range,
		customRange
	]);
	const breakdown = (0, import_react.useMemo)(() => computePeriodBreakdown(scoped, calls, contactProfiles), [
		scoped,
		calls,
		contactProfiles
	]);
	const totals = (0, import_react.useMemo)(() => computeTotals(scoped), [scoped]);
	const buckets = (0, import_react.useMemo)(() => dailyBuckets(scoped), [scoped]);
	const heatmap = (0, import_react.useMemo)(() => heatmapBuckets(scoped), [scoped]);
	const contacts = (0, import_react.useMemo)(() => contactStats(scoped, contactProfiles), [scoped, contactProfiles]);
	const trends = (0, import_react.useMemo)(() => durationTrends(scoped), [scoped]);
	const busiest = (0, import_react.useMemo)(() => busiestDay(scoped), [scoped]);
	const topTalker = (0, import_react.useMemo)(() => topByDuration(scoped, contactProfiles), [scoped, contactProfiles]);
	const carriers = (0, import_react.useMemo)(() => carrierStats(scoped, tariffs), [scoped, tariffs]);
	const scopedSpend = (0, import_react.useMemo)(() => totalSpendEtb(scoped, tariffs), [scoped, tariffs]);
	const monthlySpend = (0, import_react.useMemo)(() => totalSpendEtb(filterByRange(calls, "30d"), tariffs), [calls, tariffs]);
	const workReport = (0, import_react.useMemo)(() => computeWorkReport(scoped, calls, contactProfiles, tariffs, workConfig, dismissedMissedIds, favorites), [
		scoped,
		calls,
		contactProfiles,
		tariffs,
		workConfig,
		dismissedMissedIds,
		favorites
	]);
	const periodContextLabel = (0, import_react.useMemo)(() => {
		const now = /* @__PURE__ */ new Date();
		if (range === "today") return `Today · ${now.toLocaleDateString([], {
			weekday: "short",
			month: "short",
			day: "numeric"
		})} (${formatEthiopianShort(now)} EC)`;
		if (range === "yesterday") {
			const yest = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
			return `Yesterday · ${yest.toLocaleDateString([], {
				weekday: "short",
				month: "short",
				day: "numeric"
			})} (${formatEthiopianShort(yest)} EC)`;
		}
		return null;
	}, [range]);
	const visibleMostCallers = showAllMostCallers ? breakdown.mostCallers : breakdown.mostCallers.slice(0, 6);
	const maxMostCallerCount = Math.max(1, breakdown.mostCallers[0]?.count ?? 1);
	const topByCount = (0, import_react.useMemo)(() => [...contacts].sort((a, b) => b.count - a.count).slice(0, 8), [contacts]);
	const topByDur = (0, import_react.useMemo)(() => [...contacts].sort((a, b) => b.duration - a.duration).slice(0, 8), [contacts]);
	const categoryItems = (0, import_react.useMemo)(() => [
		{
			key: "overview",
			label: t("analytics.tabOverview")
		},
		{
			key: "summary",
			label: uiLang === "am" ? t("analytics.tabInsights") : "Trends"
		},
		{
			key: "contacts",
			label: uiLang === "am" ? t("analytics.tabContacts") : "Top Callers",
			count: contacts.length
		}
	], [
		contacts.length,
		t,
		uiLang
	]);
	const activeMeta = SUB_TAB_META[subTab];
	if (calls.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-8 text-center space-y-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "w-12 h-12 rounded-2xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center mx-auto",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartColumn, { size: 22 })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-1 max-w-md mx-auto",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-base font-semibold text-[#08246B] dark:text-white",
				children: "Nothing to analyse yet"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
				children: "Sync calls on Android or import a file in Calls to see your charts and busy hours."
			})]
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-xl font-bold text-[#08246B] dark:text-white",
						children: t("analytics.title")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums",
						children: [
							uiLang === "am" ? t("analytics.subtitle") : activeMeta.description,
							" ·",
							" ",
							t("welcome.callsLabel", { count: scoped.length }),
							" ·",
							" ",
							formatEthiopianShort(/* @__PURE__ */ new Date(), uiLang === "am" ? "amharic" : "english"),
							" ",
							uiLang === "am" ? "ዓ.ም" : "EC"
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1.5 shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						disabled: calls.length === 0,
						onClick: () => {
							triggerHaptic("tap");
							setWrappedOpen(true);
						},
						className: "min-h-[40px] px-3 py-1.5 rounded-xl border border-[#FF6A00]/45 bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#08246B] dark:text-white hover:border-[#FF6A00] disabled:opacity-40 text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap active:scale-[0.97] transition-transform duration-150",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {
							size: 14,
							className: "text-[#FF6A00]"
						}), t("analytics.wrapped")]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						ref: exportMenuRef,
						className: "relative shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: scoped.length === 0 || exportingPdf,
							onClick: () => setExportMenuOpen((prev) => !prev),
							"aria-expanded": exportMenuOpen,
							"aria-haspopup": "menu",
							className: "min-h-[40px] px-3 py-1.5 rounded-xl bg-[#08246B] hover:bg-[#0D328E] dark:bg-[#FF6A00] dark:hover:bg-[#E65F00] disabled:opacity-40 text-xs font-semibold text-white flex items-center gap-1.5 whitespace-nowrap transition-colors",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileDown, { size: 14 }),
								exportingPdf ? "Generating..." : t("common.export"),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
									size: 13,
									className: `transition-transform ${exportMenuOpen ? "rotate-180" : ""}`
								})
							]
						}), exportMenuOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							role: "menu",
							"aria-label": "Export report options",
							className: "absolute right-0 mt-1.5 w-52 rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] shadow-xl p-1.5 space-y-0.5 z-40",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								role: "menuitem",
								disabled: exportingPdf,
								onClick: async () => {
									setExportMenuOpen(false);
									setExportingPdf(true);
									try {
										await exportCallHistoryPdfReport({
											calls: scoped,
											tariffs,
											simLabels,
											title: `Call History & Analytics Report (${range.toUpperCase()})`,
											filename: `call-report-${range}.pdf`
										});
										showNotice("Formatted PDF report with charts downloaded.");
									} catch {
										showNotice("Could not generate PDF report.");
									} finally {
										setExportingPdf(false);
									}
								},
								className: "w-full min-h-[40px] px-3 py-2 rounded-xl flex items-center gap-2.5 text-left text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileDown, {
									size: 14,
									className: "text-[#FF6A00] shrink-0"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "PDF Report (charts)" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								role: "menuitem",
								onClick: async () => {
									setExportMenuOpen(false);
									const html = callsToHtmlReport(scoped, tariffs, simLabels, `Call Analyzer - ETH Statement (${range})`);
									const delivery = await downloadTextFile("call-statement.html", html, "text/html;charset=utf-8", "Call Statement (.html)");
									showNotice(delivery === "native" ? "Statement saved to Downloads & ready to share." : "Printable statement (.html) exported.");
								},
								className: "w-full min-h-[40px] px-3 py-2 rounded-xl flex items-center gap-2.5 text-left text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, {
									size: 14,
									className: "text-[#4FA3F7] shrink-0"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "HTML Statement" })]
							})]
						})]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DateRangePicker, {
				range,
				customRange,
				onChangeRange: setRange,
				onChangeCustomRange: setCustomRange
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryTabs, {
				items: categoryItems,
				activeKey: subTab,
				onChange: setSubTab,
				ariaLabel: "Analytics categories"
			}),
			scoped.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-8 text-center space-y-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-base font-semibold text-[#08246B] dark:text-white",
					children: "No calls in this timeframe"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
					children: "Expand the start/end date range or switch back to All to inspect your full call log."
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CategoryPanel, {
				activeKey: subTab,
				label: activeMeta.title,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center justify-between gap-2 px-1",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-sm font-bold text-[#08246B] dark:text-white",
							children: activeMeta.title
						})
					}),
					subTab === "overview" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [
							periodContextLabel && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl bg-[#FFF0E6] dark:bg-[#FF6A00]/12 border border-[#FF6A00]/25 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {
										size: 14,
										className: "text-[#FF6A00] shrink-0"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-semibold text-[#08246B] dark:text-white truncate",
										children: periodContextLabel
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[11px] font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums",
									children: [
										totals.incomingCount,
										" in · ",
										totals.outgoingCount,
										" out · ",
										totals.missedCount,
										" missed"
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-2 lg:grid-cols-4 gap-3",
								children: [
									{
										label: t("analytics.totalCalls"),
										value: String(totals.totalCalls)
									},
									{
										label: t("analytics.talkTime"),
										value: formatDuration(totals.totalDuration)
									},
									{
										label: t("analytics.estCost"),
										value: formatEtb(scopedSpend)
									},
									{
										label: t("calls.filterMissed"),
										value: String(totals.missedCount)
									}
								].map((stat) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-4 space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
										children: stat.label
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-lg sm:text-2xl font-bold tabular-nums text-[#08246B] dark:text-white leading-tight break-words",
										children: stat.value
									})]
								}, stat.label))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: !breakdown.topCaller || isHiddenCallerNumber(breakdown.topCaller.number),
									onClick: () => {
										if (breakdown.topCaller && !isHiddenCallerNumber(breakdown.topCaller.number)) onSelectContact(breakdown.topCaller.number);
									},
									className: "w-full text-left rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#FF6A00]/60 disabled:hover:border-[#DDE4EA] dark:disabled:hover:border-[var(--dark-border)] p-4 space-y-2 transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2 min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "w-7 h-7 rounded-lg bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneCall, { size: 14 })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
												children: "Top Caller (talk time)"
											})]
										}), breakdown.topCaller && !isHiddenCallerNumber(breakdown.topCaller.number) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
											size: 14,
											className: "text-[#8A93A0] shrink-0"
										})]
									}), breakdown.topCaller ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-0.5 min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-sm font-bold text-[#08246B] dark:text-white truncate",
											children: [formatDisplayNameOrPhone(breakdown.topCaller.name, breakdown.topCaller.number), (breakdown.topCaller.numbers?.length ?? 1) > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "ml-1.5 text-[11px] font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
												children: [
													"· ",
													breakdown.topCaller.numbers.length,
													" numbers"
												]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs font-medium text-[#FF6A00] tabular-nums",
											children: [
												formatDuration(breakdown.topCaller.duration),
												" · ",
												breakdown.topCaller.count,
												" ",
												breakdown.topCaller.count === 1 ? "call" : "calls"
											]
										})]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-[#8A93A0] dark:text-[var(--dark-text-muted)]",
										children: "No answered talk time in this range"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: !breakdown.longestCall,
									onClick: () => {
										if (!breakdown.longestCall) return;
										if (onSelectCall) onSelectCall(breakdown.longestCall);
										else if (!isHiddenCallerNumber(breakdown.longestCall.number)) onSelectContact(breakdown.longestCall.number);
									},
									className: "w-full text-left rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#4FA3F7]/70 disabled:hover:border-[#DDE4EA] dark:disabled:hover:border-[var(--dark-border)] p-4 space-y-2 transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2 min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "w-7 h-7 rounded-lg bg-[#EFF6FF] dark:bg-[#4FA3F7]/15 text-[#2563EB] dark:text-[#4FA3F7] flex items-center justify-center shrink-0",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Timer, { size: 14 })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
												children: "Longest Call (single call)"
											})]
										}), breakdown.longestCall && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
											size: 14,
											className: "text-[#8A93A0] shrink-0"
										})]
									}), breakdown.longestCall ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-0.5 min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm font-bold text-[#08246B] dark:text-white truncate",
											children: formatDisplayNameOrPhone(breakdown.longestCall.name, breakdown.longestCall.number)
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs font-medium text-[#2563EB] dark:text-[#4FA3F7] tabular-nums",
											children: [
												formatDuration(breakdown.longestCall.duration),
												" ·",
												" ",
												range === "today" || range === "yesterday" ? formatTime(breakdown.longestCall.timestamp) : formatDateTime(breakdown.longestCall.timestamp),
												breakdown.longestCall.sim ? ` · ${formatSimCompact(breakdown.longestCall.sim, simLabels)}` : ""
											]
										})]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-[#8A93A0] dark:text-[var(--dark-text-muted)]",
										children: "No connected calls in this range"
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] overflow-hidden",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									"aria-expanded": mostCallersOpen,
									onClick: () => setMostCallersOpen((prev) => !prev),
									className: "w-full min-h-[56px] px-4 py-3 flex items-center justify-between gap-3 text-left hover:bg-[#F8FAFC] dark:hover:bg-[var(--dark-elevated-60)] transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-3 min-w-0 flex-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-9 h-9 rounded-xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { size: 17 })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0 flex-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
												className: "text-sm font-semibold text-[#08246B] dark:text-white leading-snug",
												children: "Most Callers"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] truncate tabular-nums",
												children: breakdown.mostCallers.length > 0 ? `#1 ${formatDisplayNameOrPhone(breakdown.mostCallers[0].name, breakdown.mostCallers[0].number)} (${breakdown.mostCallers[0].count} calls) · ${breakdown.mostCallers.length} contacts` : "No callers in this range"
											})]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
										size: 17,
										className: `text-[#4B5563] dark:text-[var(--dark-text-secondary)] shrink-0 transition-transform duration-200 ${mostCallersOpen ? "rotate-180 text-[#FF6A00]" : ""}`
									})]
								}), mostCallersOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "px-4 pb-4 pt-2 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] space-y-2.5",
									children: breakdown.mostCallers.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-[#8A93A0] dark:text-[var(--dark-text-muted)] py-2",
										children: "No caller activity recorded in this period."
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "space-y-2",
										children: visibleMostCallers.map((caller, index) => {
											const pct = Math.max(8, Math.round(caller.count / maxMostCallerCount * 100));
											const hidden = isHiddenCallerNumber(caller.number);
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												disabled: hidden,
												onClick: () => {
													if (!hidden) onSelectContact(caller.number);
												},
												className: "w-full text-left rounded-xl p-2 -mx-1 hover:bg-[#EEF2F6]/70 dark:hover:bg-[var(--dark-elevated-70)] disabled:hover:bg-transparent transition-colors space-y-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center justify-between gap-2 text-xs",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center gap-2 min-w-0",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "w-5 text-[11px] font-bold text-[#8A93A0] dark:text-[var(--dark-text-muted)] tabular-nums shrink-0",
															children: ["#", index + 1]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "font-semibold text-[#08246B] dark:text-white truncate",
															children: [formatDisplayNameOrPhone(caller.name, caller.number), (caller.numbers?.length ?? 1) > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "ml-1.5 text-[11px] font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
																children: [
																	"· ",
																	caller.numbers.length,
																	" numbers"
																]
															})]
														})]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "font-mono tabular-nums text-[#08246B] dark:text-white font-semibold shrink-0",
														children: [
															caller.count,
															" ",
															caller.count === 1 ? "call" : "calls",
															" ·",
															" ",
															formatDuration(caller.duration)
														]
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "pl-7",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "h-1.5 w-full rounded-full bg-[#E5E9F0] dark:bg-[var(--dark-canvas)] overflow-hidden",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "h-full rounded-full transition-[width] duration-200",
															style: {
																width: `${pct}%`,
																backgroundColor: index === 0 ? "#FF6A00" : "#4FA3F7"
															}
														})
													})
												})]
											}, caller.key);
										})
									}), breakdown.mostCallers.length > 6 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setShowAllMostCallers((prev) => !prev),
										className: "w-full min-h-[36px] rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] transition-colors",
										children: showAllMostCallers ? "Show fewer" : `Show all (${breakdown.mostCallers.length}) callers`
									})] })
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] overflow-hidden",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									"aria-expanded": missedCallsOpen,
									onClick: () => setMissedCallsOpen((prev) => !prev),
									className: "w-full min-h-[56px] px-4 py-3 flex items-center justify-between gap-3 text-left hover:bg-[#F8FAFC] dark:hover:bg-[var(--dark-elevated-60)] transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-3 min-w-0 flex-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: `w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${breakdown.unreturnedMissedCount > 0 ? "bg-[#FFE4E6] dark:bg-[#E11D48]/15 text-[#E11D48]" : "bg-[#ECFDF5] dark:bg-[#10B981]/15 text-[#10B981]"}`,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneMissed, { size: 17 })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0 flex-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
												className: "text-sm font-semibold text-[#08246B] dark:text-white leading-snug",
												children: "Missed Calls"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] truncate tabular-nums",
												children: breakdown.missedCalls.length === 0 ? "No missed calls in this range" : breakdown.unreturnedMissedCount > 0 ? `${breakdown.missedCalls.length} missed · ${breakdown.unreturnedMissedCount} still unreturned` : `${breakdown.missedCalls.length} missed · all returned`
											})]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
										size: 17,
										className: `text-[#4B5563] dark:text-[var(--dark-text-secondary)] shrink-0 transition-transform duration-200 ${missedCallsOpen ? "rotate-180 text-[#E11D48]" : ""}`
									})]
								}), missedCallsOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "px-4 pb-4 pt-2 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] space-y-2",
									children: breakdown.missedCalls.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-[#10B981] font-medium py-2",
										children: "Great! Zero missed calls in this period."
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "divide-y divide-[#DDE4EA] dark:divide-[var(--dark-border)]",
										children: breakdown.missedCalls.map(({ call, returned }) => {
											const hidden = isHiddenCallerNumber(call.number);
											const label = formatDisplayNameOrPhone(call.name, call.number);
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "py-2.5 first:pt-1 last:pb-1 flex items-center justify-between gap-2.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => {
														if (onSelectCall) onSelectCall(call);
														else if (!hidden) onSelectContact(call.number);
													},
													className: "min-w-0 flex-1 text-left space-y-0.5 hover:opacity-85 transition-opacity",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center gap-2 min-w-0",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-xs font-semibold text-[#08246B] dark:text-white truncate",
															children: label
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: `inline-flex items-center gap-1 text-[11px] font-semibold shrink-0 ${returned ? "text-[#10B981]" : "text-[#E11D48]"}`,
															children: [returned && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
																size: 11,
																className: "shrink-0"
															}), returned ? "Returned" : "Not returned"]
														})]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums",
														children: [range === "today" || range === "yesterday" ? formatTime(call.timestamp) : formatDateTime(call.timestamp), call.sim ? ` · ${formatSimCompact(call.sim, simLabels)}` : ""]
													})]
												}), onCallBack && !hidden && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => onCallBack(call.number),
													"aria-label": `Call back ${label}`,
													className: "min-h-[34px] px-2.5 py-1 rounded-lg bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] hover:bg-[#FF6A00] hover:text-white text-xs font-semibold inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { size: 12 }), "Call"]
												})]
											}, call.id);
										})
									})
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] overflow-hidden",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									"aria-expanded": workReportOpen,
									onClick: () => {
										triggerHaptic("tap");
										setWorkReportOpen((prev) => !prev);
									},
									className: "w-full min-h-[56px] px-4 py-3 flex items-center justify-between gap-3 text-left hover:bg-[#F8FAFC] dark:hover:bg-[var(--dark-elevated-60)] transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-3 min-w-0 flex-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-9 h-9 rounded-xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Briefcase, { size: 17 })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0 flex-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
												className: "text-sm font-semibold text-[#08246B] dark:text-white leading-snug",
												children: t("analytics.workReportTitle")
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] truncate tabular-nums",
												children: [
													workReport.totalWorkCalls,
													" work calls · ",
													workReport.businessHoursAnswerRate,
													"% biz-hours answered · ",
													formatEtb(workReport.workSpendEtb)
												]
											})]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
										size: 17,
										className: `text-[#4B5563] dark:text-[var(--dark-text-secondary)] shrink-0 transition-transform duration-150 ${workReportOpen ? "rotate-180 text-[#FF6A00]" : ""}`
									})]
								}), workReportOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "px-4 pb-4 pt-3 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] space-y-3.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5",
											children: [{
												key: "sim1Role",
												sim: "SIM 1"
											}, {
												key: "sim2Role",
												sim: "SIM 2"
											}].map(({ key, sim }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "rounded-xl bg-[#F7F9FB] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-2.5 flex items-center justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-xs font-semibold text-[#08246B] dark:text-white truncate",
													children: formatSimDisplay(sim, simLabels)
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "flex items-center gap-1 shrink-0",
													children: [
														"personal",
														"work",
														"mixed"
													].map((role) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: () => updateWorkRole(key, role),
														className: `min-h-[30px] px-2 rounded-md text-[11px] font-semibold capitalize transition-colors ${workConfig[key] === role ? "bg-[#FF6A00] text-white" : "bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#4B5563] dark:text-[var(--dark-text-secondary)]"}`,
														children: role
													}, role))
												})]
											}, key))
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-2 sm:grid-cols-4 gap-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "rounded-xl bg-[#F7F9FB] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3 space-y-0.5",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
															children: "Biz-hours answer"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
															className: "text-base font-bold text-[#08246B] dark:text-white tabular-nums",
															children: [workReport.businessHoursAnswerRate, "%"]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
															className: "text-[10.5px] text-[#8A93A0] dark:text-[var(--dark-text-muted)] tabular-nums",
															children: [
																workConfig.businessStartHour,
																":00–",
																workConfig.businessEndHour,
																":00"
															]
														})
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "rounded-xl bg-[#F7F9FB] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3 space-y-0.5",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
															children: "Work spend"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-base font-bold text-[#FF6A00] tabular-nums",
															children: formatEtb(workReport.workSpendEtb)
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
															className: "text-[10.5px] text-[#8A93A0] dark:text-[var(--dark-text-muted)] tabular-nums",
															children: ["Personal ", formatEtb(workReport.personalSpendEtb)]
														})
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "rounded-xl bg-[#F7F9FB] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3 space-y-0.5",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
															children: "Work talk time"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-base font-bold text-[#08246B] dark:text-white tabular-nums",
															children: formatDuration(workReport.totalWorkDuration)
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
															className: "text-[10.5px] text-[#8A93A0] dark:text-[var(--dark-text-muted)] tabular-nums",
															children: [workReport.afterHoursWorkCalls, " after-hours"]
														})
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "rounded-xl bg-[#F7F9FB] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3 space-y-0.5",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
															children: "Missed work leads"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: `text-base font-bold tabular-nums ${workReport.missedWorkLeads.length > 0 ? "text-[#DC2626] dark:text-[#F87171]" : "text-[#10B981]"}`,
															children: workReport.missedWorkLeads.length
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-[10.5px] text-[#8A93A0] dark:text-[var(--dark-text-muted)]",
															children: "Unreturned (14d)"
														})
													]
												})
											]
										}),
										workReport.missedWorkLeads.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
												children: "Unreturned work leads"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "divide-y divide-[#DDE4EA] dark:divide-[var(--dark-border)] rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3",
												children: workReport.missedWorkLeads.slice(0, 5).map((lead) => {
													const label = formatDisplayNameOrPhone(lead.latest.name, lead.latest.number);
													return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "py-2 flex items-center justify-between gap-2",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
															type: "button",
															onClick: () => onSelectContact(lead.latest.number),
															className: "min-w-0 text-left flex-1",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																className: "text-xs font-semibold text-[#08246B] dark:text-white truncate",
																children: [label, lead.attemptCount >= 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																	className: "ml-1.5 text-[11px] text-[#DC2626] dark:text-[#F87171] tabular-nums",
																	children: [
																		"· ",
																		lead.attemptCount,
																		"× missed"
																	]
																})]
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums",
																children: [
																	formatDateTime(lead.latest.timestamp),
																	" · ",
																	lead.patternLabel
																]
															})]
														}), onCallBack && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
															type: "button",
															onClick: () => onCallBack(lead.latest.number),
															className: "min-h-[34px] px-2.5 rounded-lg bg-[#FF6A00] hover:bg-[#E65F00] text-white text-xs font-semibold inline-flex items-center gap-1 whitespace-nowrap shrink-0",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { size: 12 }), "Call"]
														})]
													}, lead.contactKey);
												})
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center justify-between gap-2 pt-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
												children: "Includes Work SIM calls and Client / Coworkers / Business tags"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												disabled: workReport.workCalls.length === 0 || exportingPdf,
												onClick: async () => {
													setExportingPdf(true);
													try {
														await exportCallHistoryPdfReport({
															calls: workReport.workCalls,
															tariffs,
															simLabels,
															title: `Work Call Expense Report (${range.toUpperCase()})`,
															filename: `work-expense-report-${range}.pdf`
														});
														showNotice("Work Call Expense PDF downloaded.", "success");
													} catch {
														showNotice("Could not generate Work Expense PDF.");
													} finally {
														setExportingPdf(false);
													}
												},
												className: "min-h-[38px] px-3 rounded-xl bg-[#08246B] hover:bg-[#0D328E] dark:bg-[#FF6A00] dark:hover:bg-[#E65F00] disabled:opacity-40 text-xs font-semibold text-white inline-flex items-center gap-1.5 whitespace-nowrap active:scale-[0.97] transition-transform duration-150",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileDown, { size: 13 }),
													t("analytics.workPdf"),
													" (",
													workReport.workCalls.length,
													")"
												]
											})]
										})
									]
								})]
							}),
							tariffs.monthlyBudgetEtb > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-4 space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2 text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold text-[#08246B] dark:text-white",
										children: "30-day airtime budget"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
										children: [
											formatEtb(monthlySpend),
											" / ",
											formatEtb(tariffs.monthlyBudgetEtb)
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-2 w-full rounded-full bg-[#E5E9F0] dark:bg-[var(--dark-canvas)] overflow-hidden",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "h-full rounded-full transition-[width] duration-300",
										style: {
											width: `${Math.min(100, Math.round(monthlySpend / tariffs.monthlyBudgetEtb * 100))}%`,
											backgroundColor: monthlySpend > tariffs.monthlyBudgetEtb ? "#EF4444" : "#FF6A00"
										}
									})
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 lg:grid-cols-2 gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-5 space-y-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "text-sm font-semibold text-[#08246B] dark:text-white",
										children: "Direction split"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DirectionSplitChart, {
										incoming: totals.incomingCount,
										outgoing: totals.outgoingCount,
										missed: totals.missedCount,
										incomingDuration: totals.incomingDuration,
										outgoingDuration: totals.outgoingDuration
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-5 space-y-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "text-sm font-semibold text-[#08246B] dark:text-white",
										children: "Call frequency (recent days)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FrequencyBarChart, { buckets })]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 lg:grid-cols-2 gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-5 space-y-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "text-sm font-semibold text-[#08246B] dark:text-white",
										children: "Network / carrier split"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CarrierUsageChart, {
										carriers,
										formatCurrency: formatEtb
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-5 space-y-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "text-sm font-semibold text-[#08246B] dark:text-white",
										children: "Peak hours heatmap"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PeakHoursHeatmap, { cells: heatmap })]
								})]
							})
						]
					}),
					subTab === "summary" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [buckets.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-5 space-y-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-sm font-semibold text-[#08246B] dark:text-white",
								children: "Daily talk-time trend"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DurationTrendChart, { buckets })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 md:grid-cols-2 gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-5 space-y-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-sm font-semibold text-[#08246B] dark:text-white",
									children: "Highlights"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "divide-y divide-[#DDE4EA] dark:divide-[var(--dark-border)] text-sm",
									children: [
										{
											label: "Unique contacts",
											value: String(totals.uniqueContacts)
										},
										{
											label: "Incoming talk time",
											value: formatDuration(totals.incomingDuration)
										},
										{
											label: "Outgoing talk time",
											value: formatDuration(totals.outgoingDuration)
										},
										{
											label: "Busiest day",
											value: busiest ? `${busiest.label} (${busiest.count} calls)` : "–"
										},
										{
											label: "Top talker",
											value: topTalker ? `${formatDisplayNameOrPhone(topTalker.name, topTalker.number)} (${formatDuration(topTalker.duration)})` : "–"
										}
									].map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "py-2.5 flex items-center justify-between gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
											children: row.label
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-semibold tabular-nums text-[#08246B] dark:text-white text-right",
											children: row.value
										})]
									}, row.label))
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-5 space-y-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-sm font-semibold text-[#08246B] dark:text-white",
									children: "Duration trends"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "divide-y divide-[#DDE4EA] dark:divide-[var(--dark-border)] text-sm",
									children: [
										{
											label: "Overall average",
											value: formatDuration(trends.avgAll)
										},
										{
											label: "Last 7 days average",
											value: formatDuration(trends.avg7d)
										},
										{
											label: "Last 30 days average",
											value: formatDuration(trends.avg30d)
										},
										{
											label: "Longest single call",
											value: trends.longest ? `${formatDisplayNameOrPhone(trends.longest.name, trends.longest.number)} (${formatDuration(trends.longest.duration)})` : "–"
										}
									].map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "py-2.5 flex items-center justify-between gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
											children: row.label
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-semibold tabular-nums text-[#08246B] dark:text-white text-right",
											children: row.value
										})]
									}, row.label))
								})]
							})]
						})]
					}),
					subTab === "contacts" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 lg:grid-cols-2 gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-5 space-y-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-sm font-semibold text-[#08246B] dark:text-white",
									children: "Most called (by count)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] text-[#8A93A0] dark:text-[var(--dark-text-muted)]",
									children: "Tap contact for details"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-3",
								children: topByCount.map((contact) => {
									const max = Math.max(1, topByCount[0]?.count ?? 1);
									const multiCount = contact.numbers?.length ?? 1;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => onSelectContact(contact.number),
										className: "w-full text-left rounded-xl p-2 -mx-2 hover:bg-[#EEF2F6]/70 dark:hover:bg-[var(--dark-elevated-70)] transition-colors",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HorizontalUsageBar, {
											label: formatDisplayNameOrPhone(contact.name, contact.number),
											valueLabel: `${contact.count} calls`,
											subLabel: `${multiCount > 1 ? `${multiCount} numbers · ` : ""}${formatDuration(contact.duration)} total`,
											percent: contact.count / max * 100,
											color: "#4FA3F7"
										})
									}, multiCount > 1 ? `person:${contact.name.toLowerCase()}` : contact.number);
								})
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-5 space-y-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-sm font-semibold text-[#08246B] dark:text-white",
									children: "Longest talkers (by duration)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] text-[#8A93A0] dark:text-[var(--dark-text-muted)]",
									children: "Tap contact for details"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-3",
								children: topByDur.map((contact) => {
									const max = Math.max(1, topByDur[0]?.duration ?? 1);
									const multiCount = contact.numbers?.length ?? 1;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => onSelectContact(contact.number),
										className: "w-full text-left rounded-xl p-2 -mx-2 hover:bg-[#EEF2F6]/70 dark:hover:bg-[var(--dark-elevated-70)] transition-colors",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HorizontalUsageBar, {
											label: formatDisplayNameOrPhone(contact.name, contact.number),
											valueLabel: formatDuration(contact.duration),
											subLabel: `${multiCount > 1 ? `${multiCount} numbers · ` : ""}${contact.count} calls`,
											percent: contact.duration / max * 100,
											color: "#FF6A00"
										})
									}, multiCount > 1 ? `person:${contact.name.toLowerCase()}` : contact.number);
								})
							})]
						})]
					})
				]
			}),
			wrappedOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
				fallback: null,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CallWrappedModal, {
					open: wrappedOpen,
					onClose: () => setWrappedOpen(false)
				})
			})
		]
	});
}
export { AnalyticsTab };
