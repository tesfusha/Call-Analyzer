import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { An as require_react, H as Search, O as Star, Y as Phone, hn as Cake, jt as Hash, n as X } from "./vendor-icons-DkXSjauP.js";
import { f as require_jsx_runtime } from "./vendor-motion-TnwEVXu1.js";
import { D as formatDisplayNameOrPhone, G as getContactKey, Kt as computeBundleStatus, Qt as formatSimDisplay, S as quietContacts, Xt as formatEtb, ct as contactStats, ht as totalSpendEtb, mt as topByDuration, n as useCalls, pt as simStats, q as getUpcomingContactEvents, st as computeTotals, w as quietMessage, xt as formatDuration } from "./CallsContext-DgoWYCJ-.js";
import { A as ContactAvatar, j as CarrierUssdModal } from "./index-6dL4IE0d.js";
import { n as filterCallsForInsightsRange, t as TrendChartV106 } from "./TrendChartV106-DYLudcpX.js";
// src/preview/v106/InsightsViewV106.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var RANGES = [
	{
		key: "7d",
		label: "7D"
	},
	{
		key: "14d",
		label: "14D"
	},
	{
		key: "30d",
		label: "30D"
	},
	{
		key: "90d",
		label: "90D"
	},
	{
		key: "all",
		label: "All"
	}
];
function InsightsViewV106({ onSelectContact }) {
	const { calls, tariffs, simLabels, voiceBundles } = useCalls();
	const [range, setRange] = (0, import_react.useState)("30d");
	const [callerSort, setCallerSort] = (0, import_react.useState)("duration");
	const [ussdOpen, setUssdOpen] = (0, import_react.useState)(false);
	const scoped = (0, import_react.useMemo)(() => filterCallsForInsightsRange(calls, range), [calls, range]);
	const totals = (0, import_react.useMemo)(() => computeTotals(scoped), [scoped]);
	const scopedSpend = (0, import_react.useMemo)(() => totalSpendEtb(scoped, tariffs), [scoped, tariffs]);
	const monthlyCalls = (0, import_react.useMemo)(() => filterCallsForInsightsRange(calls, "30d"), [calls]);
	const monthlySpend = (0, import_react.useMemo)(() => totalSpendEtb(monthlyCalls, tariffs), [monthlyCalls, tariffs]);
	const topPerson = (0, import_react.useMemo)(() => topByDuration(scoped), [scoped]);
	const sims = (0, import_react.useMemo)(() => simStats(scoped), [scoped]);
	const topCallers = (0, import_react.useMemo)(() => {
		return contactStats(scoped).sort((a, b) => callerSort === "duration" ? b.duration - a.duration : b.count - a.count).slice(0, 6);
	}, [scoped, callerSort]);
	const maxCallerMetric = (0, import_react.useMemo)(() => {
		if (topCallers.length === 0) return 1;
		return Math.max(1, ...topCallers.map((c) => callerSort === "duration" ? c.duration : c.count));
	}, [topCallers, callerSort]);
	const sim1Bundle = (0, import_react.useMemo)(() => voiceBundles.sim1.enabled ? computeBundleStatus("SIM 1", voiceBundles.sim1, calls, tariffs.billingMode) : null, [
		voiceBundles.sim1,
		calls,
		tariffs.billingMode
	]);
	const sim2Bundle = (0, import_react.useMemo)(() => voiceBundles.sim2.enabled ? computeBundleStatus("SIM 2", voiceBundles.sim2, calls, tariffs.billingMode) : null, [
		voiceBundles.sim2,
		calls,
		tariffs.billingMode
	]);
	const budgetPct = tariffs.monthlyBudgetEtb > 0 ? Math.min(100, Math.round(monthlySpend / tariffs.monthlyBudgetEtb * 100)) : 0;
	const avgSeconds = totals.avgDuration;
	if (calls.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "text-2xl font-bold tracking-tight text-[#14161A] dark:text-[#F4F4F1]",
			style: { fontFamily: "\"Bricolage Grotesque\", \"Plus Jakarta Sans\", sans-serif" },
			children: "Insights"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "rounded-2xl bg-white dark:bg-[#15181D] border border-[#E5E2DC] dark:border-white/[0.08] p-10 text-center space-y-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-base font-semibold text-[#14161A] dark:text-[#F4F4F1]",
				children: "No call insights yet"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-[#626874] dark:text-[#989EA9] max-w-sm mx-auto",
				children: "Sync your phone or import a call file on the Calls tab to see your spending, SIM split, and talk-time trends."
			})]
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-2xl font-bold tracking-tight text-[#14161A] dark:text-[#F4F4F1]",
					style: { fontFamily: "\"Bricolage Grotesque\", \"Plus Jakarta Sans\", sans-serif" },
					children: "Insights"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs text-[#626874] dark:text-[#989EA9] tabular-nums",
					children: [
						scoped.length.toLocaleString(),
						" calls · ",
						totals.uniqueContacts,
						" people"
					]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					role: "group",
					"aria-label": "Time range",
					className: "inline-flex items-center gap-1 p-1 rounded-xl bg-[#EDEBE6] dark:bg-[#15181D] self-start",
					children: RANGES.map((item) => {
						const active = range === item.key;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setRange(item.key),
							className: `min-h-[34px] px-3 rounded-lg text-xs font-mono font-semibold whitespace-nowrap transition-colors ${active ? "bg-white dark:bg-[#232730] text-[#14161A] dark:text-[#F4F4F1] shadow-xs" : "text-[#626874] dark:text-[#989EA9] hover:text-[#14161A] dark:hover:text-[#F4F4F1]"}`,
							children: item.label
						}, item.key);
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 md:grid-cols-3 gap-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl bg-white dark:bg-[#15181D] border border-[#E5E2DC] dark:border-white/[0.08] p-5 space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs font-medium text-[#626874] dark:text-[#989EA9]",
								children: [
									"Estimated spend (",
									range === "all" ? "All time" : range.toUpperCase(),
									")"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-2xl font-bold tracking-tight font-mono tabular-nums text-[#14161A] dark:text-[#F4F4F1]",
								children: formatEtb(scopedSpend)
							}),
							tariffs.monthlyBudgetEtb > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-1.5 w-full rounded-full bg-[#EDEBE6] dark:bg-white/[0.08] overflow-hidden",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: `h-full rounded-full transition-[width] ${budgetPct >= 90 ? "bg-[#DC2626]" : "bg-[#E45A0D]"}`,
										style: { width: `${budgetPct}%` }
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] text-[#626874] dark:text-[#989EA9] tabular-nums",
									children: [
										budgetPct,
										"% of ",
										formatEtb(tariffs.monthlyBudgetEtb),
										" monthly budget"
									]
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl bg-white dark:bg-[#15181D] border border-[#E5E2DC] dark:border-white/[0.08] p-5 space-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-medium text-[#626874] dark:text-[#989EA9]",
								children: "Total talk time"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-2xl font-bold tracking-tight font-mono tabular-nums text-[#14161A] dark:text-[#F4F4F1]",
								children: formatDuration(totals.totalDuration)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-[#626874] dark:text-[#989EA9] tabular-nums",
								children: [
									"Avg ",
									formatDuration(avgSeconds),
									" per answered call · ",
									totals.missedCount,
									" missed"
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl bg-white dark:bg-[#15181D] border border-[#E5E2DC] dark:border-white/[0.08] p-5 space-y-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-medium text-[#626874] dark:text-[#989EA9]",
							children: "Most talked-to person"
						}), topPerson ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => onSelectContact(topPerson.number),
							className: "w-full flex items-center gap-3 text-left group",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactAvatar, {
								name: topPerson.name,
								number: topPerson.number,
								size: "md"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-bold text-[#14161A] dark:text-[#F4F4F1] group-hover:text-[#E45A0D] truncate transition-colors",
									children: formatDisplayNameOrPhone(topPerson.name, topPerson.number)
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-[#626874] dark:text-[#989EA9] font-mono tabular-nums",
									children: [
										formatDuration(topPerson.duration),
										" · ",
										topPerson.count,
										" calls"
									]
								})]
							})]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-[#626874] dark:text-[#989EA9]",
							children: "No answered calls yet"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendChartV106, {
				allCalls: calls,
				scopedCalls: scoped,
				range,
				tariffs
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 lg:grid-cols-2 gap-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-2xl bg-white dark:bg-[#15181D] border border-[#E5E2DC] dark:border-white/[0.08] p-5 space-y-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-sm font-semibold text-[#14161A] dark:text-[#F4F4F1]",
							children: "Top people"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "inline-flex items-center gap-1 p-0.5 rounded-lg bg-[#F2F0EC] dark:bg-[#0E1013]",
							children: [{
								key: "duration",
								label: "Talk time"
							}, {
								key: "count",
								label: "Calls"
							}].map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setCallerSort(opt.key),
								className: `px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors ${callerSort === opt.key ? "bg-white dark:bg-[#232730] text-[#14161A] dark:text-[#F4F4F1] shadow-xs" : "text-[#626874] dark:text-[#989EA9]"}`,
								children: opt.label
							}, opt.key))
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-3",
						children: topCallers.map((person) => {
							const val = callerSort === "duration" ? person.duration : person.count;
							const pct = Math.max(6, Math.round(val / maxCallerMetric * 100));
							const displayName = formatDisplayNameOrPhone(person.name, person.number);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => onSelectContact(person.number),
								className: "w-full text-left space-y-1.5 group",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2 text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-medium text-[#14161A] dark:text-[#F4F4F1] group-hover:text-[#E45A0D] truncate transition-colors",
										children: displayName
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono tabular-nums text-[#626874] dark:text-[#989EA9] shrink-0",
										children: callerSort === "duration" ? formatDuration(person.duration) : `${person.count} calls`
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-1.5 w-full rounded-full bg-[#F2F0EC] dark:bg-white/[0.06] overflow-hidden",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "h-full rounded-full bg-[#E45A0D]",
										style: { width: `${pct}%` }
									})
								})]
							}, person.number);
						})
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-2xl bg-white dark:bg-[#15181D] border border-[#E5E2DC] dark:border-white/[0.08] p-5 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-sm font-semibold text-[#14161A] dark:text-[#F4F4F1]",
								children: "SIM cards & bundles"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setUssdOpen(true),
								className: "min-h-[34px] px-3 rounded-lg border border-[#E5E2DC] dark:border-white/[0.1] text-xs font-medium text-[#14161A] dark:text-[#F4F4F1] hover:border-[#E45A0D] flex items-center gap-1.5 whitespace-nowrap transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hash, { size: 13 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "USSD codes" })]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "divide-y divide-[#F0EEE9] dark:divide-white/[0.06]",
							children: sims.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "py-3 first:pt-0 flex items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm font-semibold text-[#14161A] dark:text-[#F4F4F1] truncate",
										children: s.sim === "SIM 1" || s.sim === "SIM 2" ? formatSimDisplay(s.sim, simLabels) : s.sim
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-[#626874] dark:text-[#989EA9] tabular-nums",
										children: [
											s.count,
											" calls · ",
											formatDuration(s.duration)
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-mono tabular-nums text-[#626874] dark:text-[#989EA9]",
									children: scoped.length > 0 ? `${Math.round(s.count / scoped.length * 100)}%` : "0%"
								})]
							}, s.sim))
						}),
						(sim1Bundle || sim2Bundle) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "pt-2 border-t border-[#F0EEE9] dark:divide-white/[0.06] space-y-3",
							children: [{
								label: voiceBundles.sim1.name,
								slot: "SIM 1",
								status: sim1Bundle
							}, {
								label: voiceBundles.sim2.name,
								slot: "SIM 2",
								status: sim2Bundle
							}].filter((b) => b.status !== null).map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-medium text-[#14161A] dark:text-[#F4F4F1] truncate",
										children: b.label
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-mono tabular-nums text-[#626874] dark:text-[#989EA9] shrink-0",
										children: [b.status.remainingMinutes, "m left"]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-1.5 w-full rounded-full bg-[#F2F0EC] dark:bg-white/[0.06] overflow-hidden",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "h-full rounded-full bg-[#16A34A]",
										style: { width: `${b.status.percentRemaining}%` }
									})
								})]
							}, b.slot))
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CarrierUssdModal, {
				open: ussdOpen,
				onClose: () => setUssdOpen(false)
			})
		]
	});
}
// src/preview/v106/PeopleViewV106.tsx
function PeopleViewV106({ onSelectContact, onCallBack }) {
	const { calls, contacts: savedProfiles, favorites, toggleFavorite, reminderPrefs } = useCalls();
	const [segment, setSegment] = (0, import_react.useState)("all");
	const [query, setQuery] = (0, import_react.useState)("");
	const allStats = (0, import_react.useMemo)(() => contactStats(calls), [calls]);
	const unifiedPeople = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		for (const stat of allStats) {
			const k = getContactKey(stat.number);
			const prof = savedProfiles[k];
			map.set(k, {
				key: k,
				number: stat.number,
				name: prof?.name?.trim() || formatDisplayNameOrPhone(stat.name, stat.number),
				count: stat.count,
				duration: stat.duration,
				lastTimestamp: stat.lastTimestamp,
				isVip: favorites.has(stat.number) || favorites.has(k),
				tag: prof?.tag
			});
		}
		for (const prof of Object.values(savedProfiles)) {
			const k = getContactKey(prof.number);
			if (map.has(k)) continue;
			map.set(k, {
				key: k,
				number: prof.number,
				name: prof.name?.trim() || formatDisplayNameOrPhone(null, prof.number),
				count: 0,
				duration: 0,
				lastTimestamp: 0,
				isVip: favorites.has(prof.number) || favorites.has(k),
				tag: prof.tag
			});
		}
		return [...map.values()].sort((a, b) => Number(b.isVip) - Number(a.isVip) || b.count - a.count || a.name.localeCompare(b.name));
	}, [
		allStats,
		savedProfiles,
		favorites
	]);
	const quietList = (0, import_react.useMemo)(() => quietContacts(calls, /* @__PURE__ */ new Date(), reminderPrefs.quietContactDays || 30), [calls, reminderPrefs.quietContactDays]);
	const upcomingEvents = (0, import_react.useMemo)(() => getUpcomingContactEvents(savedProfiles, calls, 60), [savedProfiles, calls]);
	const q = query.trim().toLowerCase();
	const filteredPeople = (0, import_react.useMemo)(() => {
		const base = segment === "vip" ? unifiedPeople.filter((p) => p.isVip) : unifiedPeople;
		if (!q) return base;
		return base.filter((p) => p.name.toLowerCase().includes(q) || p.number.toLowerCase().includes(q) || (p.tag ?? "").toLowerCase().includes(q));
	}, [
		unifiedPeople,
		segment,
		q
	]);
	const filteredQuiet = (0, import_react.useMemo)(() => {
		if (!q) return quietList;
		return quietList.filter((c) => c.name.toLowerCase().includes(q) || c.number.toLowerCase().includes(q));
	}, [quietList, q]);
	const filteredEvents = (0, import_react.useMemo)(() => {
		if (!q) return upcomingEvents;
		return upcomingEvents.filter((e) => e.name.toLowerCase().includes(q) || e.number.toLowerCase().includes(q) || e.title.toLowerCase().includes(q));
	}, [upcomingEvents, q]);
	const vipCount = (0, import_react.useMemo)(() => unifiedPeople.filter((p) => p.isVip).length, [unifiedPeople]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-2xl font-bold tracking-tight text-[#14161A] dark:text-[#F4F4F1]",
				style: { fontFamily: "\"Bricolage Grotesque\", \"Plus Jakarta Sans\", sans-serif" },
				children: "People"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-[#626874] dark:text-[#989EA9]",
				children: "Contacts, VIPs, quiet friends, and upcoming birthdays in one place"
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
						size: 16,
						className: "pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8B92A0]"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "search",
						value: query,
						onChange: (e) => setQuery(e.target.value),
						placeholder: "Search people by name or number…",
						"aria-label": "Search people",
						className: "w-full h-11 pl-10 pr-9 rounded-xl bg-white dark:bg-[#15181D] border border-[#E5E2DC] dark:border-white/[0.08] text-sm text-[#14161A] dark:text-[#F4F4F1] placeholder:text-[#8B92A0] focus:outline-none focus:border-[#E45A0D]"
					}),
					query && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setQuery(""),
						"aria-label": "Clear search",
						className: "absolute right-2.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-lg text-[#8B92A0] flex items-center justify-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 14 })
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				role: "group",
				"aria-label": "People category",
				className: "inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#EDEBE6] dark:bg-[#15181D]",
				children: [
					{
						key: "all",
						label: `All (${unifiedPeople.length})`
					},
					{
						key: "vip",
						label: `VIP (${vipCount})`
					},
					{
						key: "quiet",
						label: `Quiet (${quietList.length})`
					},
					{
						key: "birthdays",
						label: `Birthdays (${upcomingEvents.length})`
					}
				].map((tab) => {
					const active = segment === tab.key;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setSegment(tab.key),
						className: `min-h-[34px] px-3 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${active ? "bg-white dark:bg-[#232730] text-[#14161A] dark:text-[#F4F4F1] shadow-xs" : "text-[#626874] dark:text-[#989EA9] hover:text-[#14161A] dark:hover:text-[#F4F4F1]"}`,
						children: tab.label
					}, tab.key);
				})
			}),
			segment === "quiet" ? filteredQuiet.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl bg-white dark:bg-[#15181D] border border-[#E5E2DC] dark:border-white/[0.08] p-8 text-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-medium text-[#14161A] dark:text-[#F4F4F1]",
					children: "You are caught up with everyone"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-xs text-[#626874] dark:text-[#989EA9]",
					children: "People you normally call who have gone quiet will show up here."
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-2xl bg-white dark:bg-[#15181D] border border-[#E5E2DC] dark:border-white/[0.08] divide-y divide-[#F0EEE9] dark:divide-white/[0.06] overflow-hidden",
				children: filteredQuiet.map((person) => {
					const displayName = formatDisplayNameOrPhone(person.name, person.number);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3 px-4 py-3.5 hover:bg-[#FAF9F6] dark:hover:bg-white/[0.02]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => onSelectContact(person.number),
								className: "rounded-full shrink-0",
								"aria-label": `Open contact ${displayName}`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactAvatar, {
									name: person.name,
									number: person.number,
									size: "md"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => onSelectContact(person.number),
								className: "flex-1 min-w-0 text-left",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-semibold text-[#14161A] dark:text-[#F4F4F1] truncate",
									children: displayName
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-[#626874] dark:text-[#989EA9] truncate",
									children: quietMessage(person)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => onCallBack(person.number),
								"aria-label": `Call ${displayName}`,
								className: "min-h-[38px] px-3.5 rounded-xl bg-[#E45A0D] hover:bg-[#C94D09] text-white text-xs font-semibold whitespace-nowrap",
								children: "Call"
							})
						]
					}, person.number);
				})
			}) : segment === "birthdays" ? filteredEvents.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl bg-white dark:bg-[#15181D] border border-[#E5E2DC] dark:border-white/[0.08] p-8 text-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-medium text-[#14161A] dark:text-[#F4F4F1]",
					children: "No birthdays in the next 60 days"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-xs text-[#626874] dark:text-[#989EA9]",
					children: "Tap any contact to add their Ethiopian or Gregorian birthday."
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-2xl bg-white dark:bg-[#15181D] border border-[#E5E2DC] dark:border-white/[0.08] divide-y divide-[#F0EEE9] dark:divide-white/[0.06] overflow-hidden",
				children: filteredEvents.map((ev) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3 px-4 py-3.5 hover:bg-[#FAF9F6] dark:hover:bg-white/[0.02]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-10 h-10 rounded-full bg-[#FFF5EE] dark:bg-[#E45A0D]/15 text-[#E45A0D] dark:text-[#F4762C] flex items-center justify-center shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cake, { size: 17 })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => onSelectContact(ev.number),
							className: "flex-1 min-w-0 text-left",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-semibold text-[#14161A] dark:text-[#F4F4F1] truncate",
								children: ev.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-[#626874] dark:text-[#989EA9] truncate",
								children: [
									ev.title,
									" · ",
									ev.isToday ? "Today" : `In ${ev.daysUntil} days`
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => onCallBack(ev.number),
							"aria-label": `Call ${ev.name}`,
							className: "w-11 h-11 rounded-full text-[#626874] dark:text-[#989EA9] hover:text-[#E45A0D] flex items-center justify-center shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { size: 17 })
						})
					]
				}, ev.id))
			}) : filteredPeople.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl bg-white dark:bg-[#15181D] border border-[#E5E2DC] dark:border-white/[0.08] p-8 text-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-medium text-[#14161A] dark:text-[#F4F4F1]",
					children: segment === "vip" ? "No VIP contacts starred yet" : "No people found"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-xs text-[#626874] dark:text-[#989EA9]",
					children: segment === "vip" ? "Tap the star next to any contact to pin them here." : "Your callers and saved phone contacts appear here."
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-2xl bg-white dark:bg-[#15181D] border border-[#E5E2DC] dark:border-white/[0.08] divide-y divide-[#F0EEE9] dark:divide-white/[0.06] overflow-hidden",
				children: filteredPeople.slice(0, 80).map((person) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3 px-4 py-3 hover:bg-[#FAF9F6] dark:hover:bg-white/[0.02]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => onSelectContact(person.number),
							className: "rounded-full shrink-0",
							"aria-label": `Open contact ${person.name}`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactAvatar, {
								name: person.name,
								number: person.number,
								size: "md"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => onSelectContact(person.number),
							className: "flex-1 min-w-0 text-left",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-semibold text-[#14161A] dark:text-[#F4F4F1] truncate",
								children: person.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-[#626874] dark:text-[#989EA9] truncate tabular-nums",
								children: [person.count > 0 ? `${person.count} calls · ${formatDuration(person.duration)}` : person.number, person.tag ? ` · ${person.tag}` : ""]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => toggleFavorite(person.number),
							"aria-label": person.isVip ? `Remove ${person.name} from VIP` : `Star ${person.name} as VIP`,
							className: `w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-colors ${person.isVip ? "text-[#E45A0D] dark:text-[#F4762C]" : "text-[#B0B6C2] dark:text-[#555C69] hover:text-[#E45A0D]"}`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, {
								size: 16,
								fill: person.isVip ? "currentColor" : "none"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => onCallBack(person.number),
							"aria-label": `Call ${person.name}`,
							className: "w-11 h-11 rounded-full text-[#626874] dark:text-[#989EA9] hover:text-[#E45A0D] dark:hover:text-[#F4762C] hover:bg-[#FFF5EE] dark:hover:bg-[#E45A0D]/12 flex items-center justify-center shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { size: 17 })
						})
					]
				}, person.key))
			})
		]
	});
}
export { InsightsViewV106 as n, PeopleViewV106 as t };
