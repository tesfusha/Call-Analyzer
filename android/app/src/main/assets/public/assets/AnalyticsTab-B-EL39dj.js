import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { En as require_react, Ft as FileText, Lt as FileDown, an as ChartColumn, nn as ChevronDown } from "./vendor-icons-B_cDp4zM.js";
import { b as CategoryTabs, y as CategoryPanel } from "./index-D-KudG69.js";
import { a as FrequencyBarChart, i as DurationTrendChart, n as CarrierUsageChart, o as HorizontalUsageBar, r as DirectionSplitChart, s as PeakHoursHeatmap, t as DateRangePicker } from "./DateRangePicker-LI0TdmQr.js";
import { $ as dailyBuckets, It as formatEtb, Q as contactStats, X as carrierStats, Y as busiestDay, Z as computeTotals, _ as formatDisplayNameOrPhone, at as totalSpendEtb, dt as formatDuration, et as durationTrends, it as topByDuration, n as useCalls, nt as heatmapBuckets, tt as filterByRange, yt as formatEthiopianShort } from "./CallsContext-BpYWuRBc.js";
import { i as downloadTextFile, r as callsToHtmlReport } from "./export-Duee0Ei0.js";
import { t as exportCallHistoryPdfReport } from "./pdfExport-CNnQkrFI.js";
import { r as useBackHandler } from "./backNavigation-ZpsNtuNU.js";
import { f as require_jsx_runtime } from "./vendor-motion-B5ZiYs55.js";
// src/components/AnalyticsTab.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var SUB_TAB_META = {
	overview: {
		title: "Overview & Charts",
		description: "Calls, spend, carriers & busy hours"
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
function AnalyticsTab({ onSelectContact }) {
	const { calls, tariffs, simLabels, showNotice } = useCalls();
	const [range, setRange] = (0, import_react.useState)("all");
	const [customRange, setCustomRange] = (0, import_react.useState)(null);
	const [subTab, setSubTab] = (0, import_react.useState)("overview");
	const [exportingPdf, setExportingPdf] = (0, import_react.useState)(false);
	const [exportMenuOpen, setExportMenuOpen] = (0, import_react.useState)(false);
	const exportMenuRef = (0, import_react.useRef)(null);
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
	const totals = (0, import_react.useMemo)(() => computeTotals(scoped), [scoped]);
	const buckets = (0, import_react.useMemo)(() => dailyBuckets(scoped), [scoped]);
	const heatmap = (0, import_react.useMemo)(() => heatmapBuckets(scoped), [scoped]);
	const contacts = (0, import_react.useMemo)(() => contactStats(scoped), [scoped]);
	const trends = (0, import_react.useMemo)(() => durationTrends(scoped), [scoped]);
	const busiest = (0, import_react.useMemo)(() => busiestDay(scoped), [scoped]);
	const topTalker = (0, import_react.useMemo)(() => topByDuration(scoped), [scoped]);
	const carriers = (0, import_react.useMemo)(() => carrierStats(scoped, tariffs), [scoped, tariffs]);
	const scopedSpend = (0, import_react.useMemo)(() => totalSpendEtb(scoped, tariffs), [scoped, tariffs]);
	const monthlySpend = (0, import_react.useMemo)(() => totalSpendEtb(filterByRange(calls, "30d"), tariffs), [calls, tariffs]);
	const topByCount = (0, import_react.useMemo)(() => [...contacts].sort((a, b) => b.count - a.count).slice(0, 8), [contacts]);
	const topByDur = (0, import_react.useMemo)(() => [...contacts].sort((a, b) => b.duration - a.duration).slice(0, 8), [contacts]);
	const categoryItems = (0, import_react.useMemo)(() => [
		{
			key: "overview",
			label: "Overview"
		},
		{
			key: "summary",
			label: "Trends"
		},
		{
			key: "contacts",
			label: "Top Callers",
			count: contacts.length
		}
	], [contacts.length]);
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
						children: "Analytics"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums",
						children: [
							activeMeta.description,
							" · ",
							scoped.length,
							" calls ·",
							" ",
							formatEthiopianShort(/* @__PURE__ */ new Date()),
							" EC"
						]
					})]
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
							exportingPdf ? "Generating..." : "Export",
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
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-2 lg:grid-cols-4 gap-3",
								children: [
									{
										label: "Total calls",
										value: String(totals.totalCalls)
									},
									{
										label: "Talk time",
										value: formatDuration(totals.totalDuration)
									},
									{
										label: "Est. spend",
										value: formatEtb(scopedSpend)
									},
									{
										label: "Missed calls",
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
										className: "h-full rounded-full transition-all duration-300",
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
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => onSelectContact(contact.number),
										className: "w-full text-left rounded-xl p-2 -mx-2 hover:bg-[#EEF2F6]/70 dark:hover:bg-[var(--dark-elevated-70)] transition-colors",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HorizontalUsageBar, {
											label: formatDisplayNameOrPhone(contact.name, contact.number),
											valueLabel: `${contact.count} calls`,
											subLabel: `${formatDuration(contact.duration)} total`,
											percent: contact.count / max * 100,
											color: "#4FA3F7"
										})
									}, contact.number);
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
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => onSelectContact(contact.number),
										className: "w-full text-left rounded-xl p-2 -mx-2 hover:bg-[#EEF2F6]/70 dark:hover:bg-[var(--dark-elevated-70)] transition-colors",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HorizontalUsageBar, {
											label: formatDisplayNameOrPhone(contact.name, contact.number),
											valueLabel: formatDuration(contact.duration),
											subLabel: `${contact.count} calls`,
											percent: contact.duration / max * 100,
											color: "#FF6A00"
										})
									}, contact.number);
								})
							})]
						})]
					})
				]
			})
		]
	});
}
export { AnalyticsTab };
