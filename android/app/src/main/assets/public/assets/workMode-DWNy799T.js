import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { An as require_react, n as X } from "./vendor-icons-DkXSjauP.js";
import { f as require_jsx_runtime, t as motion } from "./vendor-motion-TnwEVXu1.js";
import { n as AnimatePresence, t as useReducedMotion } from "./use-reduced-motion-CelCPAVA.js";
import { Bt as toIsoYmd, Ft as getEthiopianMonthGregorianBounds, G as getContactKey, Mt as formatIsoDateDual, T as triageUnreturnedMissedCalls, Yt as estimateCallCostEtb, en as isHiddenCallerNumber, n as useCalls, xt as formatDuration, zt as toEthiopianDate } from "./CallsContext-DgoWYCJ-.js";
import { t as DatePickerField } from "./DateTimePicker-D0UZ3GQW.js";
import { a as XAxis, c as CartesianGrid, d as Tooltip, f as ResponsiveContainer, i as YAxis, l as Pie, n as PieChart, o as Bar, r as BarChart, s as Area, t as AreaChart, u as Cell } from "./vendor-recharts-D7ErcoiD.js";
// src/components/Charts.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function DirectionTooltip({ active, payload }) {
	if (!active || !payload?.length) return null;
	const item = payload[0]?.payload;
	if (!item) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-2 shadow-lg text-xs space-y-1 pointer-events-none",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2 font-semibold text-[#08246B] dark:text-white",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "w-2.5 h-2.5 rounded-full shrink-0",
					style: { backgroundColor: item.color }
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.label })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
				children: [
					item.value,
					" ",
					item.value === 1 ? "call" : "calls",
					" (",
					item.percent,
					"%)"
				]
			}),
			item.duration !== void 0 && item.duration > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "font-mono tabular-nums text-[#FF6A00] font-semibold",
				children: [formatDuration(item.duration), " talk time"]
			})
		]
	});
}
function DirectionSplitChart({ incoming, outgoing, missed, incomingDuration, outgoingDuration }) {
	const [selectedLabel, setSelectedLabel] = (0, import_react.useState)(null);
	const prefersReducedMotion = useReducedMotion();
	const total = incoming + outgoing + missed;
	if (total === 0) return null;
	const segments = [
		{
			label: "Incoming",
			value: incoming,
			color: "#4FA3F7",
			duration: incomingDuration,
			percent: Math.round(incoming / total * 100)
		},
		{
			label: "Outgoing",
			value: outgoing,
			color: "#FF6A00",
			duration: outgoingDuration,
			percent: Math.round(outgoing / total * 100)
		},
		{
			label: "Missed",
			value: missed,
			color: "#EF4444",
			duration: void 0,
			percent: Math.round(missed / total * 100)
		}
	];
	const pieData = segments.filter((s) => s.value > 0);
	const activeSeg = segments.find((s) => s.label === selectedLabel) ?? null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col sm:flex-row items-center gap-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative shrink-0 w-[164px] h-[164px] outline-none select-none [&_*]:outline-none",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
					width: "100%",
					height: "100%",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PieChart, {
						accessibilityLayer: false,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pie, {
							data: pieData,
							dataKey: "value",
							nameKey: "label",
							cx: "50%",
							cy: "50%",
							innerRadius: 48,
							outerRadius: 70,
							paddingAngle: pieData.length > 1 ? 2 : 0,
							stroke: "none",
							isAnimationActive: !prefersReducedMotion,
							onClick: (_, idx) => {
								const seg = pieData[idx];
								if (seg) setSelectedLabel((prev) => prev === seg.label ? null : seg.label);
							},
							children: pieData.map((seg) => {
								const isSelected = selectedLabel === seg.label;
								const isDimmed = selectedLabel !== null && !isSelected;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, {
									fill: seg.color,
									opacity: isDimmed ? .35 : 1,
									className: "cursor-pointer focus:outline-none"
								}, seg.label);
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
							wrapperStyle: {
								zIndex: 30,
								outline: "none"
							},
							content: (props) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DirectionTooltip, { ...props })
						})]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-4 text-center",
					children: activeSeg ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
						initial: prefersReducedMotion ? false : {
							opacity: .6,
							scale: .94
						},
						animate: {
							opacity: 1,
							scale: 1
						},
						transition: { duration: prefersReducedMotion ? .05 : .1 },
						className: "flex flex-col items-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px] font-semibold uppercase tracking-wide",
								style: { color: activeSeg.color },
								children: activeSeg.label
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-2xl font-bold tabular-nums text-[#08246B] dark:text-white leading-tight",
								children: activeSeg.value
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-[11px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
								children: [activeSeg.percent, "%"]
							})
						]
					}, activeSeg.label) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
						initial: prefersReducedMotion ? false : {
							opacity: .6,
							scale: .96
						},
						animate: {
							opacity: 1,
							scale: 1
						},
						transition: { duration: prefersReducedMotion ? .05 : .1 },
						className: "flex flex-col items-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-2xl font-bold tabular-nums text-[#08246B] dark:text-white leading-tight",
							children: total
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
							children: "calls"
						})]
					}, "total")
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex-1 w-full space-y-2",
				children: segments.map((seg) => {
					const isSelected = selectedLabel === seg.label;
					const isDimmed = selectedLabel !== null && !isSelected;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.button, {
						type: "button",
						onClick: () => setSelectedLabel((prev) => prev === seg.label ? null : seg.label),
						whileTap: prefersReducedMotion ? void 0 : { scale: .985 },
						animate: { opacity: isDimmed ? .55 : 1 },
						transition: { duration: .18 },
						"aria-pressed": isSelected,
						className: `w-full text-left rounded-xl px-2.5 py-2 transition-colors border ${isSelected ? "bg-[#EEF2F6] dark:bg-[var(--dark-elevated)] border-[#FF6A00]/60" : "border-transparent hover:bg-[#EEF2F6]/60 dark:hover:bg-[var(--dark-elevated-60)]"}`,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex items-center gap-2 font-medium text-[#08246B] dark:text-white",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "inline-block w-2.5 h-2.5 rounded-sm shrink-0",
										style: { backgroundColor: seg.color }
									}), seg.label]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-mono text-xs tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
									children: [
										seg.value,
										" · ",
										seg.percent,
										"%"
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-1.5 w-full rounded-full bg-[#E5E9F0] dark:bg-[var(--dark-canvas)] overflow-hidden",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
									className: "h-full rounded-full",
									initial: prefersReducedMotion ? { width: `${seg.percent}%` } : { width: 0 },
									animate: { width: `${seg.percent}%` },
									transition: {
										duration: prefersReducedMotion ? .1 : .45,
										ease: [
											.22,
											1,
											.36,
											1
										]
									},
									style: { backgroundColor: seg.color }
								})
							})]
						})
					}, seg.label);
				})
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
			initial: false,
			children: activeSeg ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				initial: prefersReducedMotion ? { opacity: 0 } : {
					opacity: 0,
					y: -4,
					height: 0
				},
				animate: {
					opacity: 1,
					y: 0,
					height: "auto"
				},
				exit: prefersReducedMotion ? { opacity: 0 } : {
					opacity: 0,
					y: -4,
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
					className: "rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2 min-w-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "inline-block w-2.5 h-2.5 rounded-full shrink-0",
								style: { backgroundColor: activeSeg.color }
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-semibold text-[#08246B] dark:text-white",
								children: [activeSeg.label, " status:"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
								children: [
									activeSeg.value,
									" of ",
									total,
									" calls (",
									activeSeg.percent,
									"%)",
									activeSeg.duration !== void 0 && activeSeg.duration > 0 ? ` · ${formatDuration(activeSeg.duration)} talk time` : ""
								]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setSelectedLabel(null),
						"aria-label": "Clear slice selection",
						className: "p-1 rounded-lg text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 14 })
					})]
				})
			}, `status-${activeSeg.label}`) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-[11px] text-[#8A93A0] dark:text-[var(--dark-text-muted)]",
				children: "Hover or tap any slice to inspect call details"
			})
		})]
	});
}
function FrequencyTooltip({ active, payload }) {
	if (!active || !payload?.length) return null;
	const bucket = payload[0]?.payload;
	if (!bucket) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-2.5 shadow-lg text-xs space-y-1.5 pointer-events-none min-w-[160px]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-semibold text-[#08246B] dark:text-white",
					children: bucket.label
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "font-mono tabular-nums font-semibold text-[#FF6A00]",
					children: [
						bucket.count,
						" ",
						bucket.count === 1 ? "call" : "calls"
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "font-mono tabular-nums text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
				children: ["Talk time: ", formatDuration(bucket.duration)]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pt-1 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] grid grid-cols-3 gap-2 text-[11px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "inline-flex items-center gap-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2 h-2 rounded-full bg-[#4FA3F7] shrink-0" }), bucket.incoming]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "inline-flex items-center gap-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2 h-2 rounded-full bg-[#FF6A00] shrink-0" }), bucket.outgoing]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "inline-flex items-center gap-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2 h-2 rounded-full bg-[#EF4444] shrink-0" }), bucket.missed]
					})
				]
			})
		]
	});
}
function FrequencyBarChart({ buckets }) {
	const [selectedKey, setSelectedKey] = (0, import_react.useState)(null);
	const prefersReducedMotion = useReducedMotion();
	if (buckets.length === 0) return null;
	const selectedBucket = buckets.find((b) => b.key === selectedKey) ?? null;
	const handleBarSelect = (bucket) => {
		if (!bucket) return;
		setSelectedKey((prev) => prev === bucket.key ? null : bucket.key);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "w-full h-52 outline-none select-none [&_*]:outline-none",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
					width: "100%",
					height: "100%",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
						accessibilityLayer: false,
						data: buckets,
						margin: {
							top: 10,
							right: 20,
							left: 2,
							bottom: 4
						},
						onClick: (state) => {
							const label = state?.activeLabel;
							if (label !== void 0) {
								const match = buckets.find((b) => b.label === String(label));
								handleBarSelect(match);
							}
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
								strokeDasharray: "3 3",
								vertical: false,
								stroke: "rgba(138, 147, 160, 0.22)"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
								dataKey: "label",
								tick: {
									fontSize: 10,
									fill: "#8A93A0"
								},
								axisLine: { stroke: "rgba(138, 147, 160, 0.3)" },
								tickLine: false,
								tickMargin: 8,
								minTickGap: 34,
								padding: {
									left: 14,
									right: 14
								},
								interval: "preserveStart"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
								allowDecimals: false,
								tick: {
									fontSize: 10,
									fill: "#8A93A0"
								},
								axisLine: false,
								tickLine: false,
								width: 36
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
								cursor: { fill: "rgba(255, 106, 0, 0.08)" },
								wrapperStyle: {
									zIndex: 30,
									outline: "none"
								},
								content: (props) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FrequencyTooltip, { ...props })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
								dataKey: "incoming",
								name: "Incoming",
								stackId: "calls",
								fill: "#4FA3F7",
								isAnimationActive: !prefersReducedMotion,
								maxBarSize: 28
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
								dataKey: "outgoing",
								name: "Outgoing",
								stackId: "calls",
								fill: "#FF6A00",
								isAnimationActive: !prefersReducedMotion,
								maxBarSize: 28
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
								dataKey: "missed",
								name: "Missed",
								stackId: "calls",
								fill: "#EF4444",
								radius: [
									5,
									5,
									0,
									0
								],
								isAnimationActive: !prefersReducedMotion,
								maxBarSize: 28
							})
						]
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-3 text-[11px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "inline-flex items-center gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2.5 h-2.5 rounded-sm bg-[#4FA3F7]" }), "Incoming"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "inline-flex items-center gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2.5 h-2.5 rounded-sm bg-[#FF6A00]" }), "Outgoing"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "inline-flex items-center gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2.5 h-2.5 rounded-sm bg-[#EF4444]" }), "Missed"]
					})
				]
			}),
			selectedBucket ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
				initial: prefersReducedMotion ? false : {
					opacity: .6,
					y: -3
				},
				animate: {
					opacity: 1,
					y: 0
				},
				transition: {
					duration: prefersReducedMotion ? .05 : .1,
					ease: [
						.22,
						1,
						.36,
						1
					]
				},
				className: "rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1 min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-[#08246B] dark:text-white",
							children: selectedBucket.label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-mono tabular-nums text-[#FF6A00] font-semibold",
							children: [
								selectedBucket.count,
								" ",
								selectedBucket.count === 1 ? "call" : "calls",
								" ·",
								" ",
								formatDuration(selectedBucket.duration)
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-3 text-[11px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2 h-2 rounded-full bg-[#4FA3F7]" }),
									"In: ",
									selectedBucket.incoming
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2 h-2 rounded-full bg-[#FF6A00]" }),
									"Out: ",
									selectedBucket.outgoing
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2 h-2 rounded-full bg-[#EF4444]" }),
									"Missed: ",
									selectedBucket.missed
								]
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setSelectedKey(null),
					"aria-label": "Clear day selection",
					className: "p-1 rounded-lg text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white shrink-0",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 14 })
				})]
			}, selectedBucket.key) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-[11px] text-[#8A93A0] dark:text-[var(--dark-text-muted)]",
				children: "Hover or tap any day bar to inspect breakdown"
			})
		]
	});
}
function DurationTrendTooltip({ active, payload }) {
	if (!active || !payload?.length) return null;
	const point = payload[0]?.payload;
	if (!point) return null;
	const answered = point.incoming + point.outgoing;
	const avgSec = answered > 0 ? Math.round(point.duration / answered) : 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-2.5 shadow-lg text-xs space-y-1 pointer-events-none min-w-[165px]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-semibold text-[#08246B] dark:text-white",
					children: point.label
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-mono tabular-nums font-semibold text-[#FF6A00]",
					children: formatDuration(point.duration)
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "font-mono tabular-nums text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
				children: [
					point.count,
					" ",
					point.count === 1 ? "call" : "calls",
					avgSec > 0 ? ` · Avg ${formatDuration(avgSec)}` : ""
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "font-mono tabular-nums text-[11px] text-[#8A93A0] dark:text-[var(--dark-text-muted)]",
				children: [
					"In ",
					point.incoming,
					" · Out ",
					point.outgoing,
					" · Missed ",
					point.missed
				]
			})
		]
	});
}
function DurationTrendChart({ buckets }) {
	const prefersReducedMotion = useReducedMotion();
	const gradientId = (0, import_react.useId)();
	if (buckets.length === 0) return null;
	const data = buckets.map((b) => ({
		...b,
		minutes: Number((b.duration / 60).toFixed(1))
	}));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "w-full h-52 outline-none select-none [&_*]:outline-none",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
				width: "100%",
				height: "100%",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AreaChart, {
					accessibilityLayer: false,
					data,
					margin: {
						top: 12,
						right: 22,
						left: 4,
						bottom: 4
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
							id: gradientId,
							x1: "0",
							y1: "0",
							x2: "0",
							y2: "1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "5%",
								stopColor: "#FF6A00",
								stopOpacity: .28
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "95%",
								stopColor: "#FF6A00",
								stopOpacity: .02
							})]
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
							strokeDasharray: "3 3",
							vertical: false,
							stroke: "rgba(138, 147, 160, 0.22)"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
							dataKey: "label",
							tick: {
								fontSize: 10,
								fill: "#8A93A0"
							},
							axisLine: { stroke: "rgba(138, 147, 160, 0.3)" },
							tickLine: false,
							tickMargin: 8,
							minTickGap: 38,
							padding: {
								left: 16,
								right: 16
							},
							interval: "preserveStart"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
							allowDecimals: false,
							tick: {
								fontSize: 10,
								fill: "#8A93A0"
							},
							axisLine: false,
							tickLine: false,
							width: 46,
							tickMargin: 4,
							tickFormatter: (val) => `${val}m`
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
							wrapperStyle: {
								zIndex: 30,
								outline: "none"
							},
							content: (props) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DurationTrendTooltip, { ...props })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Area, {
							type: "monotone",
							dataKey: "minutes",
							name: "Talk time",
							stroke: "#FF6A00",
							strokeWidth: 2.2,
							fillOpacity: 1,
							fill: `url(#${gradientId})`,
							dot: {
								r: 3.5,
								fill: "#FF6A00",
								stroke: "#FFFFFF",
								strokeWidth: 1.5
							},
							activeDot: {
								r: 6,
								fill: "#FF6A00",
								stroke: "#FFFFFF",
								strokeWidth: 2
							},
							isAnimationActive: !prefersReducedMotion
						})
					]
				})
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-[11px] text-[#8A93A0] dark:text-[var(--dark-text-muted)]",
			children: "Hover or tap any data point to inspect daily talk time"
		})]
	});
}
var CARRIER_COLORS = [
	"#FF6A00",
	"#4FA3F7",
	"#5BC6B6",
	"#8B5CF6"
];
function CarrierTooltip({ active, payload, formatCurrency }) {
	if (!active || !payload?.length) return null;
	const item = payload[0]?.payload;
	if (!item) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-2.5 shadow-lg text-xs space-y-1 pointer-events-none",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-semibold text-[#08246B] dark:text-white",
				children: item.carrier
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "font-mono tabular-nums text-[#FF6A00] font-semibold",
				children: [
					item.count,
					" ",
					item.count === 1 ? "call" : "calls",
					" · ",
					formatCurrency(item.spendEtb)
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "font-mono tabular-nums text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
				children: [formatDuration(item.duration), " talk time"]
			})
		]
	});
}
function CarrierUsageChart({ carriers, formatCurrency }) {
	const prefersReducedMotion = useReducedMotion();
	if (carriers.length === 0) return null;
	const chartHeight = Math.max(132, carriers.length * 46);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "w-full outline-none select-none [&_*]:outline-none",
			style: { height: chartHeight },
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
				width: "100%",
				height: "100%",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
					accessibilityLayer: false,
					layout: "vertical",
					data: carriers,
					margin: {
						top: 4,
						right: 16,
						left: 4,
						bottom: 0
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
							strokeDasharray: "3 3",
							horizontal: false,
							stroke: "rgba(138, 147, 160, 0.22)"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
							type: "number",
							allowDecimals: false,
							tick: {
								fontSize: 10,
								fill: "#8A93A0"
							},
							axisLine: { stroke: "rgba(138, 147, 160, 0.3)" },
							tickLine: false
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
							type: "category",
							dataKey: "carrier",
							width: 112,
							tick: {
								fontSize: 11,
								fill: "#8A93A0"
							},
							axisLine: false,
							tickLine: false
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
							cursor: { fill: "rgba(255, 106, 0, 0.08)" },
							wrapperStyle: {
								zIndex: 30,
								outline: "none"
							},
							content: (props) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CarrierTooltip, {
								...props,
								formatCurrency
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
							dataKey: "count",
							name: "Calls",
							radius: [
								0,
								6,
								6,
								0
							],
							maxBarSize: 24,
							isAnimationActive: !prefersReducedMotion,
							children: carriers.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { fill: CARRIER_COLORS[idx % CARRIER_COLORS.length] }, item.carrier))
						})
					]
				})
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
			children: carriers.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "inline-flex items-center gap-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "w-2.5 h-2.5 rounded-sm shrink-0",
					style: { backgroundColor: CARRIER_COLORS[idx % CARRIER_COLORS.length] }
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
					item.carrier,
					": ",
					item.count,
					" (",
					formatCurrency(item.spendEtb),
					")"
				] })]
			}, item.carrier))
		})]
	});
}
var DAYS = [
	"Sun",
	"Mon",
	"Tue",
	"Wed",
	"Thu",
	"Fri",
	"Sat"
];
var TIME_WINDOWS = [
	{
		label: "Night",
		hours: "12a–6a"
	},
	{
		label: "Morning",
		hours: "6a–12p"
	},
	{
		label: "Afternoon",
		hours: "12p–6p"
	},
	{
		label: "Evening",
		hours: "6p–12a"
	}
];
function formatCompactMinutes(seconds) {
	if (seconds <= 0) return "·";
	const mins = Math.round(seconds / 60);
	if (mins === 0) return "<1m";
	if (mins >= 60) {
		const hrs = Math.floor(mins / 60);
		const rem = mins % 60;
		return rem > 0 ? `${hrs}h${rem}m` : `${hrs}h`;
	}
	return `${mins}m`;
}
function PeakHoursHeatmap({ cells }) {
	const [selectedCell, setSelectedCell] = (0, import_react.useState)(null);
	const [mode, setMode] = (0, import_react.useState)("count");
	const prefersReducedMotion = useReducedMotion();
	const totalCalls = cells.reduce((sum, c) => sum + c.count, 0);
	const totalDuration = cells.reduce((sum, c) => sum + (c.duration ?? 0), 0);
	const maxVal = Math.max(1, ...cells.map((c) => mode === "count" ? c.count : c.duration ?? 0));
	const peakCell = cells.reduce((best, cell) => {
		if ((mode === "count" ? cell.count : cell.duration ?? 0) > (best ? mode === "count" ? best.count : best.duration ?? 0 : 0)) return cell;
		return best;
	}, null);
	const activeCell = selectedCell ? cells.find((c) => c.day === selectedCell.day && c.block === selectedCell.block) ?? null : null;
	const activeSharePct = activeCell && (mode === "count" ? totalCalls > 0 : totalDuration > 0) ? Math.round((mode === "count" ? activeCell.count : activeCell.duration ?? 0) / (mode === "count" ? totalCalls : totalDuration) * 100) : 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "min-w-0",
					children: peakCell && (mode === "count" ? peakCell.count > 0 : (peakCell.duration ?? 0) > 0) ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-words",
						children: [
							"Busiest:",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-semibold text-[#08246B] dark:text-white",
								children: [
									DAYS[peakCell.day],
									" ",
									TIME_WINDOWS[peakCell.block].label
								]
							}),
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-mono tabular-nums text-[#FF6A00] font-semibold",
								children: ["· ", mode === "count" ? `${peakCell.count} calls` : formatDuration(peakCell.duration ?? 0)]
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-[#8A93A0] dark:text-[var(--dark-text-muted)]",
						children: "No call activity in this range"
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-2 gap-1 p-0.5 rounded-lg bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] shrink-0",
					children: [{
						id: "count",
						label: "Calls"
					}, {
						id: "duration",
						label: "Talk Time"
					}].map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setMode(opt.id),
						className: `min-h-[28px] px-2 py-0.5 rounded-md text-[11px] font-semibold whitespace-nowrap transition-colors ${mode === opt.id ? "bg-[#FF6A00] text-white" : "text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white"}`,
						children: opt.label
					}, opt.id))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-[34px_repeat(4,minmax(0,1fr))] gap-1.5 items-end",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {}), TIME_WINDOWS.map((win) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-center leading-tight min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-[10px] sm:text-[11px] font-semibold text-[#08246B] dark:text-white whitespace-nowrap",
							children: win.label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-[9.5px] font-mono tabular-nums text-[#8A93A0] dark:text-[var(--dark-text-muted)]",
							children: win.hours
						})]
					}, win.label))]
				}), DAYS.map((dayName, dayIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-[34px_repeat(4,minmax(0,1fr))] gap-1.5 items-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
						children: dayName
					}), [
						0,
						1,
						2,
						3
					].map((blockIdx) => {
						const cell = cells.find((c) => c.day === dayIdx && c.block === blockIdx);
						const count = cell?.count ?? 0;
						const duration = cell?.duration ?? 0;
						const val = mode === "count" ? count : duration;
						const ratio = val / maxVal;
						const opacity = val === 0 ? 0 : .22 + ratio * .78;
						const isSelected = selectedCell?.day === dayIdx && selectedCell?.block === blockIdx;
						const isPeak = peakCell && val > 0 && peakCell.day === dayIdx && peakCell.block === blockIdx;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.button, {
							type: "button",
							whileTap: prefersReducedMotion ? void 0 : { scale: .94 },
							animate: isSelected && !prefersReducedMotion ? { scale: 1.03 } : { scale: 1 },
							transition: { duration: .15 },
							onClick: () => setSelectedCell((prev) => prev?.day === dayIdx && prev?.block === blockIdx ? null : {
								day: dayIdx,
								block: blockIdx
							}),
							className: `h-8 rounded-lg flex items-center justify-center text-[11px] font-mono tabular-nums transition-shadow ${isSelected ? "ring-2 ring-[#08246B] dark:ring-white" : isPeak ? "ring-1 ring-[#FF6A00]" : ""} ${val === 0 ? "border border-dashed border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#8A93A0] dark:text-[var(--dark-text-muted)]" : ratio > .55 ? "text-white font-semibold" : "text-[#08246B] dark:text-white font-medium"}`,
							style: val > 0 ? { backgroundColor: `rgba(255, 106, 0, ${opacity})` } : void 0,
							title: `${dayName} ${TIME_WINDOWS[blockIdx].label} (${TIME_WINDOWS[blockIdx].hours}): ${count} calls, ${formatDuration(duration)}`,
							"aria-pressed": isSelected,
							children: mode === "count" ? count > 0 ? count : "·" : formatCompactMinutes(duration)
						}, blockIdx);
					})]
				}, dayName))]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-2 pt-0.5 text-[10.5px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Tap any box for details" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1 shrink-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Low" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-3 h-3 rounded border border-dashed border-[#DDE4EA] dark:border-[var(--dark-border)]" }),
						[
							.25,
							.5,
							.75,
							1
						].map((op) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "w-3 h-3 rounded",
							style: { backgroundColor: `rgba(255, 106, 0, ${op})` }
						}, op)),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Peak" })
					]
				})]
			}),
			selectedCell && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
				initial: prefersReducedMotion ? false : {
					opacity: .6,
					y: -3
				},
				animate: {
					opacity: 1,
					y: 0
				},
				transition: { duration: prefersReducedMotion ? .05 : .1 },
				className: "rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3.5 py-2 flex items-center justify-between gap-2 text-xs",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 text-[#08246B] dark:text-white",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-semibold",
							children: [
								DAYS[selectedCell.day],
								" ",
								TIME_WINDOWS[selectedCell.block].label
							]
						}),
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-[#4B5563] dark:text-[var(--dark-text-secondary)] font-mono tabular-nums text-[11px]",
							children: [
								"(",
								TIME_WINDOWS[selectedCell.block].hours,
								")"
							]
						}),
						" ",
						"·",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-mono tabular-nums text-[#FF6A00] font-semibold",
							children: [
								activeCell?.count ?? 0,
								" ",
								(activeCell?.count ?? 0) === 1 ? "call" : "calls"
							]
						}),
						(activeCell?.count ?? 0) > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-[#4B5563] dark:text-[var(--dark-text-secondary)] font-mono tabular-nums",
							children: [
								" ",
								"· ",
								activeSharePct,
								"% · ",
								formatDuration(activeCell?.duration ?? 0)
							]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setSelectedCell(null),
					"aria-label": "Clear heatmap selection",
					className: "p-1 rounded-lg text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white shrink-0",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 14 })
				})]
			}, `${selectedCell.day}-${selectedCell.block}`)
		]
	});
}
function HorizontalUsageBar({ label, valueLabel, subLabel, percent, color = "#FF6A00" }) {
	const prefersReducedMotion = useReducedMotion();
	const clamped = Math.max(0, Math.min(100, percent));
	const targetWidth = `${Math.max(clamped, clamped > 0 ? 4 : 0)}%`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-1.5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-sm font-medium text-[#08246B] dark:text-white break-words",
					children: label
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-xs font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)] whitespace-nowrap shrink-0",
					children: valueLabel
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "h-2 w-full rounded-full bg-[#E5E9F0] dark:bg-[var(--dark-canvas)] overflow-hidden",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
					className: "h-full rounded-full",
					initial: prefersReducedMotion ? { width: targetWidth } : { width: 0 },
					animate: { width: targetWidth },
					transition: {
						duration: prefersReducedMotion ? .1 : .4,
						ease: [
							.22,
							1,
							.36,
							1
						]
					},
					style: { backgroundColor: color }
				})
			}),
			subLabel && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-[#8A93A0] dark:text-[var(--dark-text-muted)] tabular-nums",
				children: subLabel
			})
		]
	});
}
// src/components/DateRangePicker.tsx
var PRESETS = [
	{
		value: "all",
		labelEn: "All",
		labelAm: "ሁሉም"
	},
	{
		value: "today",
		labelEn: "Today",
		labelAm: "ዛሬ"
	},
	{
		value: "yesterday",
		labelEn: "Yesterday",
		labelAm: "ትናንት"
	},
	{
		value: "7d",
		labelEn: "7d",
		labelAm: "7 ቀን"
	},
	{
		value: "30d",
		labelEn: "30d",
		labelAm: "30 ቀን"
	},
	{
		value: "90d",
		labelEn: "90d",
		labelAm: "90 ቀን"
	},
	{
		value: "year",
		labelEn: "1y",
		labelAm: "1 ዓመት"
	},
	{
		value: "custom",
		labelEn: "Custom",
		labelAm: "ብጁ"
	}
];
function DateRangePicker({ range, customRange, onChangeRange, onChangeCustomRange }) {
	const { uiLang } = useCalls();
	const isAm = uiLang === "am";
	const today = /* @__PURE__ */ new Date();
	const ecToday = toEthiopianDate(today);
	const thisEcMonth = getEthiopianMonthGregorianBounds(ecToday.year, ecToday.month);
	const prevEcMonth = ecToday.month === 1 ? getEthiopianMonthGregorianBounds(ecToday.year - 1, 13) : getEthiopianMonthGregorianBounds(ecToday.year, ecToday.month - 1);
	const startValue = customRange?.start ?? toIsoYmd(/* @__PURE__ */ new Date(today.getTime() - 12096e5));
	const endValue = customRange?.end ?? toIsoYmd(today);
	const selectPreset = (nextRange) => {
		if (nextRange === "custom" && !customRange) onChangeCustomRange({
			start: startValue,
			end: endValue
		});
		onChangeRange(nextRange);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-2.5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid grid-cols-4 sm:grid-cols-8 items-center gap-1 p-1 rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)]",
			children: PRESETS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => selectPreset(item.value),
				className: `min-h-[38px] px-1.5 sm:px-2.5 py-1 rounded-lg text-[11px] sm:text-xs font-semibold flex items-center justify-center whitespace-nowrap transition-colors ${range === item.value ? "bg-[#FF6A00] text-white" : "text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white"}`,
				children: isAm ? item.labelAm : item.labelEn
			}, item.value))
		}), range === "custom" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-4 space-y-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-xs font-semibold text-[#08246B] dark:text-white",
					children: isAm ? "ብጁ የቀን ክልል" : "Custom date window"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => onChangeCustomRange({
							start: thisEcMonth.start,
							end: thisEcMonth.end
						}),
						className: "min-h-[38px] px-2.5 py-1 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-medium text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] whitespace-nowrap shrink-0",
						children: thisEcMonth.label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => onChangeCustomRange({
							start: prevEcMonth.start,
							end: prevEcMonth.end
						}),
						className: "min-h-[38px] px-2.5 py-1 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-medium text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] whitespace-nowrap shrink-0",
						children: prevEcMonth.label
					})]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
							children: isAm ? "ከቀን" : "From date"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DatePickerField, {
							value: startValue,
							maxDate: endValue || void 0,
							onChange: (nextStart) => onChangeCustomRange({
								start: nextStart,
								end: endValue
							}),
							ariaLabel: isAm ? "ከቀን" : "From date",
							variant: "inset"
						}),
						startValue && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-[11px] text-[#8A93A0] dark:text-[var(--dark-text-muted)] tabular-nums",
							children: formatIsoDateDual(startValue)
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
							children: isAm ? "እስከ ቀን" : "To date"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DatePickerField, {
							value: endValue,
							minDate: startValue || void 0,
							onChange: (nextEnd) => onChangeCustomRange({
								start: startValue,
								end: nextEnd
							}),
							ariaLabel: "To date",
							variant: "inset"
						}),
						endValue && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-[11px] text-[#8A93A0] dark:text-[var(--dark-text-muted)] tabular-nums",
							children: formatIsoDateDual(endValue)
						})
					]
				})]
			})]
		})]
	});
}
// src/lib/workMode.ts
var WORK_MODE_STORAGE_KEY = "ca_eth_work_mode_v1";
var DEFAULT_WORK_MODE_CONFIG = {
	sim1Role: "personal",
	sim2Role: "work",
	workTags: [
		"Client",
		"Coworkers",
		"Work",
		"Business",
		"Delivery"
	],
	businessStartHour: 8,
	businessEndHour: 18
};
function loadWorkModeConfig() {
	if (typeof window === "undefined") return DEFAULT_WORK_MODE_CONFIG;
	try {
		const raw = window.localStorage.getItem(WORK_MODE_STORAGE_KEY);
		if (!raw) return DEFAULT_WORK_MODE_CONFIG;
		const parsed = JSON.parse(raw);
		const validRole = (val, fallback) => val === "personal" || val === "work" || val === "mixed" ? val : fallback;
		const startH = typeof parsed.businessStartHour === "number" && parsed.businessStartHour >= 0 && parsed.businessStartHour <= 23 ? Math.round(parsed.businessStartHour) : DEFAULT_WORK_MODE_CONFIG.businessStartHour;
		const endH = typeof parsed.businessEndHour === "number" && parsed.businessEndHour > startH && parsed.businessEndHour <= 24 ? Math.round(parsed.businessEndHour) : DEFAULT_WORK_MODE_CONFIG.businessEndHour;
		const tags = Array.isArray(parsed.workTags) ? parsed.workTags.filter((t) => typeof t === "string" && t.trim().length > 0).map((t) => t.trim()) : DEFAULT_WORK_MODE_CONFIG.workTags;
		return {
			sim1Role: validRole(parsed.sim1Role, DEFAULT_WORK_MODE_CONFIG.sim1Role),
			sim2Role: validRole(parsed.sim2Role, DEFAULT_WORK_MODE_CONFIG.sim2Role),
			workTags: tags.length > 0 ? tags : DEFAULT_WORK_MODE_CONFIG.workTags,
			businessStartHour: startH,
			businessEndHour: endH
		};
	} catch {
		return DEFAULT_WORK_MODE_CONFIG;
	}
}
function saveWorkModeConfig(config) {
	if (typeof window === "undefined") return;
	try {
		window.localStorage.setItem(WORK_MODE_STORAGE_KEY, JSON.stringify(config));
	} catch {}
}
function isWorkCall(call, contacts, config) {
	if (call.sim === "SIM 1" && config.sim1Role === "work") return true;
	if (call.sim === "SIM 2" && config.sim2Role === "work") return true;
	const workTagSet = new Set(config.workTags.map((t) => t.toLowerCase()));
	if (call.tag && workTagSet.has(call.tag.trim().toLowerCase())) return true;
	if (!isHiddenCallerNumber(call.number)) {
		const profile = contacts[getContactKey(call.number)];
		if (profile?.tag && workTagSet.has(profile.tag.trim().toLowerCase())) return true;
	}
	return false;
}
function computeWorkReport(scopedCalls, allCalls, contacts, tariffs, config, dismissedMissedIds = /* @__PURE__ */ new Set(), favorites = /* @__PURE__ */ new Set(), now = /* @__PURE__ */ new Date()) {
	const workCalls = [];
	const personalCalls = [];
	let totalWorkDuration = 0;
	let workSpend = 0;
	let personalSpend = 0;
	let businessHoursIncoming = 0;
	let businessHoursAnswered = 0;
	let businessHoursMissed = 0;
	let afterHoursWorkCalls = 0;
	scopedCalls.forEach((call) => {
		const cost = estimateCallCostEtb(call, tariffs);
		if (isWorkCall(call, contacts, config)) {
			workCalls.push(call);
			totalWorkDuration += call.duration;
			workSpend += cost;
			const hr = new Date(call.timestamp).getHours();
			if (hr >= config.businessStartHour && hr < config.businessEndHour) {
				if (call.direction === "incoming") {
					businessHoursIncoming += 1;
					if (call.duration > 0) businessHoursAnswered += 1;
				} else if (call.direction === "missed") {
					businessHoursIncoming += 1;
					businessHoursMissed += 1;
				}
			} else afterHoursWorkCalls += 1;
		} else {
			personalCalls.push(call);
			personalSpend += cost;
		}
	});
	const businessHoursAnswerRate = businessHoursIncoming > 0 ? Math.round(businessHoursAnswered / businessHoursIncoming * 100) : workCalls.length > 0 ? 100 : 0;
	const missedWorkLeads = triageUnreturnedMissedCalls([...allCalls], dismissedMissedIds, favorites, now, 14, contacts).filter((item) => isWorkCall(item.latest, contacts, config));
	return {
		workCalls,
		personalCalls,
		totalWorkCalls: workCalls.length,
		totalWorkDuration,
		workSpendEtb: Number(workSpend.toFixed(2)),
		personalSpendEtb: Number(personalSpend.toFixed(2)),
		businessHoursIncoming,
		businessHoursAnswered,
		businessHoursMissed,
		businessHoursAnswerRate,
		afterHoursWorkCalls,
		missedWorkLeads
	};
}
export { CarrierUsageChart as a, FrequencyBarChart as c, DateRangePicker as i, HorizontalUsageBar as l, loadWorkModeConfig as n, DirectionSplitChart as o, saveWorkModeConfig as r, DurationTrendChart as s, computeWorkReport as t, PeakHoursHeatmap as u };
