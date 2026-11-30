import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { En as require_react, N as ShieldCheck, Yt as Clock, _t as Lock, an as ChartColumn, en as ChevronRight, k as Smartphone, kt as Hash, n as X, q as Phone, sn as Calendar, tn as ChevronLeft } from "./vendor-icons-B_cDp4zM.js";
import { p as require_react_dom } from "./vendor-recharts-B9g5bEKa.js";
import { f as require_jsx_runtime, t as motion } from "./vendor-motion-B5ZiYs55.js";
import { n as AnimatePresence, t as useReducedMotion } from "./use-reduced-motion-DomjTKOp.js";
import { E as FlaticonIcon, k as BrandLogo } from "./index-C5sGIgXL.js";
import { l as APP_PRIVACY_NOTE, r as useBackHandler } from "./backNavigation-ChKrJuNw.js";
import { t as useLockBodyScroll } from "./useLockBodyScroll-D-HkyQl0.js";
// src/components/AppGuideModal.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_react_dom = require_react_dom();
var import_jsx_runtime = require_jsx_runtime();
var GUIDE_STEPS = [
	{
		id: "calls",
		eyebrow: "Step 1 of 4 · Calls",
		title: "Dual-SIM call timeline",
		description: "Auto-sync calls with EC/GC dates, ETB cost, and missed-callback filters.",
		highlights: [
			"Instant search by name, number, or tag",
			"1-tap callback alerts & VIPs",
			"CSV / JSON / vCard import preview"
		],
		icon: Phone
	},
	{
		id: "sim-ussd",
		eyebrow: "Step 2 of 4 · SIM & USSD",
		title: "Voice bundles & carrier USSD",
		description: "Compare ETC vs SFC talk-time, bundle balance, and dial shortcodes in 1 tap.",
		highlights: [
			"SIM 1 vs SIM 2 duration & ETB spend",
			"Bundle countdown & expiry alerts",
			"Quick USSD balance & bundle dialer"
		],
		icon: Smartphone
	},
	{
		id: "analytics",
		eyebrow: "Step 3 of 4 · Analytics",
		title: "Charts & PDF reports",
		description: "Tap charts for daily duration & ETB totals, or export PDF statements.",
		highlights: [
			"Interactive volume & carrier charts",
			"Weekly & monthly airtime summaries",
			"Printable PDF & HTML statements"
		],
		icon: ChartColumn
	},
	{
		id: "calendar-privacy",
		eyebrow: "Step 4 of 4 · Calendar & Lock",
		title: "Ethiopian holidays & local privacy",
		description: "Send holiday & birthday wishes while keeping data private on your phone.",
		highlights: [
			"Ethiopian & Gregorian dual calendar",
			"Quiet-contact & birthday reminders",
			"Fingerprint / 4-digit PIN app lock"
		],
		icon: Calendar
	}
];
function StepPreview({ stepIndex }) {
	const prefersReducedMotion = useReducedMotion();
	if (stepIndex === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-2.5 space-y-1.5",
		children: [[{
			name: "Abebe Bikila",
			sim: "SIM 1 · ETC",
			meta: "Outgoing · 4m 12s · 2.15 ETB",
			accent: "#FF6A00"
		}, {
			name: "Sara Tadesse",
			sim: "SIM 2 · SFC",
			meta: "Missed · Follow-up 15m",
			accent: "#EF4444"
		}].map((row, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
			initial: prefersReducedMotion ? false : {
				opacity: 0,
				x: -6
			},
			animate: {
				opacity: 1,
				x: 0
			},
			transition: {
				duration: .14,
				delay: idx * .04
			},
			className: "rounded-lg bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-2.5 py-2 flex items-center justify-between gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[11px] font-semibold text-[#08246B] dark:text-white leading-snug break-words",
					children: row.name
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[10px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums leading-snug",
					children: row.meta
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-[9.5px] font-semibold px-1.5 py-0.5 rounded bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] whitespace-nowrap shrink-0",
				style: { color: row.accent },
				children: row.sim
			})]
		}, row.name)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center justify-between px-1 pt-0.5 text-[10px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "flex items-center gap-1 text-[#FF6A00] font-semibold",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { size: 11 }), "Auto call log sync"]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "EC & GC" })]
		})]
	});
	if (stepIndex === 1) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-2.5 space-y-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "rounded-lg bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-2.5 space-y-1.5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between text-[11px] font-semibold",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-[#08246B] dark:text-white",
					children: "SIM 1 Monthly Bundle"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-mono tabular-nums text-[#FF6A00]",
					children: "136 / 200 min"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "h-1.5 rounded-full bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] overflow-hidden",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
					initial: prefersReducedMotion ? { width: "68%" } : { width: "12%" },
					animate: { width: "68%" },
					transition: {
						duration: .35,
						ease: [
							.22,
							1,
							.36,
							1
						]
					},
					className: "h-full rounded-full bg-[#FF6A00]"
				})
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid grid-cols-3 gap-1.5",
			children: [
				{
					code: "*804#",
					label: "ETC Balance"
				},
				{
					code: "*999#",
					label: "ETC Bundles"
				},
				{
					code: "*707#",
					label: "SFC"
				}
			].map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
				initial: prefersReducedMotion ? false : {
					opacity: 0,
					y: 6
				},
				animate: {
					opacity: 1,
					y: 0
				},
				transition: {
					duration: .14,
					delay: idx * .03
				},
				className: "rounded-lg bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-2 py-1.5 text-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-[11px] font-mono font-bold text-[#08246B] dark:text-white flex items-center justify-center gap-0.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hash, {
							size: 10,
							className: "text-[#FF6A00]"
						}),
						item.code.replace("#", ""),
						"#"
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[9.5px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
					children: item.label
				})]
			}, item.code))
		})]
	});
	if (stepIndex === 2) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-2.5 space-y-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center justify-between text-[11px]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-semibold text-[#08246B] dark:text-white",
				children: "Weekly Volume"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-mono text-[10px] font-semibold text-[#FF6A00] tabular-nums",
				children: "Tap bars for ETB & mins"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "rounded-lg bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-2.5 pt-3 pb-2",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "h-14 flex items-end justify-between gap-2",
				children: [
					{
						day: "Mon",
						h: 34
					},
					{
						day: "Tue",
						h: 52
					},
					{
						day: "Wed",
						h: 42
					},
					{
						day: "Thu",
						h: 68
					},
					{
						day: "Fri",
						h: 58
					},
					{
						day: "Sat",
						h: 28
					},
					{
						day: "Sun",
						h: 46
					}
				].map((bar, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex-1 flex flex-col items-center gap-1 h-full justify-end",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
						initial: prefersReducedMotion ? { height: `${bar.h}%` } : { height: "8%" },
						animate: { height: `${bar.h}%` },
						transition: {
							duration: .45,
							delay: idx * .04,
							ease: [
								.22,
								1,
								.36,
								1
							]
						},
						className: `w-full max-w-[20px] rounded-t ${idx === 3 ? "bg-[#FF6A00]" : "bg-[#08246B] dark:bg-[#4FA3F7]"}`
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[9.5px] font-mono text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
						children: bar.day
					})]
				}, bar.day))
			})
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-2.5 space-y-1.5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
			initial: prefersReducedMotion ? false : {
				opacity: 0,
				y: 6
			},
			animate: {
				opacity: 1,
				y: 0
			},
			transition: { duration: .24 },
			className: "rounded-lg bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-2.5 flex items-center justify-between gap-2",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2 min-w-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "w-7 h-7 rounded-lg bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlaticonIcon, {
						name: "fi-rr-book-open-cover",
						className: "text-[14px]"
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] font-semibold text-[#08246B] dark:text-white leading-snug",
						children: "Ethiopian Calendar & Wishes"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[10px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug",
						children: "Birthdays & Amharic/English greetings"
					})]
				})]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
			initial: prefersReducedMotion ? false : {
				opacity: 0,
				y: 6
			},
			animate: {
				opacity: 1,
				y: 0
			},
			transition: {
				duration: .24,
				delay: .08
			},
			className: "rounded-lg bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-2.5 flex items-center gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "w-7 h-7 rounded-lg bg-[#10B981]/12 text-[#059669] dark:text-[#34D399] flex items-center justify-center shrink-0",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { size: 13 })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-[10px] leading-snug text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
				children: APP_PRIVACY_NOTE
			})]
		})]
	});
}
function AppGuideModal({ open, onClose }) {
	useLockBodyScroll(open);
	useBackHandler({
		id: "app-guide-modal",
		active: open,
		priority: 65,
		onBack: onClose
	});
	const prefersReducedMotion = useReducedMotion();
	const [stepIndex, setStepIndex] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		if (open) setStepIndex(0);
	}, [open]);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		const onKeyDown = (e) => {
			if (e.key === "Escape") onClose();
			else if (e.key === "ArrowRight") setStepIndex((prev) => Math.min(GUIDE_STEPS.length - 1, prev + 1));
			else if (e.key === "ArrowLeft") setStepIndex((prev) => Math.max(0, prev - 1));
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [open, onClose]);
	const step = GUIDE_STEPS[stepIndex];
	const StepIcon = step.icon;
	const isLast = stepIndex === GUIDE_STEPS.length - 1;
	const modalContent = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		initial: { opacity: 0 },
		animate: { opacity: 1 },
		exit: { opacity: 0 },
		transition: { duration: prefersReducedMotion ? .1 : .18 },
		onClick: onClose,
		className: "fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#08246B]/50 dark:bg-black/75 backdrop-blur-sm p-0 sm:p-4 overscroll-contain",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
			initial: prefersReducedMotion ? { opacity: 0 } : {
				opacity: 0,
				y: 18,
				scale: .98
			},
			animate: prefersReducedMotion ? { opacity: 1 } : {
				opacity: 1,
				y: 0,
				scale: 1
			},
			exit: prefersReducedMotion ? { opacity: 0 } : {
				opacity: 0,
				y: 14,
				scale: .98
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
			onClick: (e) => e.stopPropagation(),
			role: "dialog",
			"aria-modal": "true",
			"aria-label": `Call Analyzer - ETH Interactive Guide`,
			className: "w-full sm:max-w-lg rounded-t-3xl sm:rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] flex flex-col max-h-[90dvh] overflow-hidden shadow-xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-4 pt-3.5 pb-3 border-b border-[#DDE4EA] dark:border-[var(--dark-border)] flex items-center justify-between gap-2.5 shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandLogo, { size: 30 }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5 flex-wrap",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-sm font-bold text-[#08246B] dark:text-white leading-snug",
									children: "Call Analyzer - ETH"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] shrink-0",
									children: ["v", "1.0.8"]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[10px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug",
								children: "Quick walkthrough"
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						"aria-label": "Close app guide",
						className: "min-h-[36px] min-w-[36px] rounded-xl text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center justify-center shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 16 })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex-1 min-h-0 overflow-y-auto overscroll-contain p-3.5 sm:p-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
						initial: prefersReducedMotion ? { opacity: .7 } : {
							opacity: .65,
							x: 8
						},
						animate: {
							opacity: 1,
							x: 0
						},
						transition: {
							duration: prefersReducedMotion ? .06 : .12,
							ease: [
								.22,
								1,
								.36,
								1
							]
						},
						className: "space-y-2.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-8 h-8 rounded-lg bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StepIcon, { size: 16 })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 space-y-0.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[10px] font-semibold uppercase tracking-wide text-[#FF6A00]",
										children: step.eyebrow
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-sm font-bold text-[#08246B] dark:text-white leading-snug",
										children: step.title
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[10.5px] leading-snug text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
								children: step.description
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StepPreview, { stepIndex }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "space-y-1 pt-0.5",
								children: step.highlights.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-start gap-1.5 text-[10.5px] leading-snug text-[#08246B] dark:text-white",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {
										size: 12,
										className: "text-[#FF6A00] mt-0.5 shrink-0"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item })]
								}, item))
							})
						]
					}, step.id)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-5 pt-3.5 pb-[calc(0.875rem+env(safe-area-inset-bottom))] sm:pb-3.5 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F5F7FA]/80 dark:bg-[var(--dark-canvas)]/70 flex items-center justify-between gap-3 shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center gap-1.5",
						role: "tablist",
						"aria-label": "Guide steps",
						children: GUIDE_STEPS.map((s, idx) => {
							const active = idx === stepIndex;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								role: "tab",
								"aria-selected": active,
								"aria-label": `Go to step ${idx + 1}`,
								onClick: () => setStepIndex(idx),
								className: `h-2 rounded-full transition-all ${active ? "w-6 bg-[#FF6A00]" : "w-2 bg-[#DDE4EA] dark:bg-[var(--dark-border)] hover:bg-[#8A93A0]"}`
							}, s.id);
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 shrink-0",
						children: [stepIndex === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: onClose,
							className: "min-h-[40px] px-3 py-1.5 rounded-xl text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white",
							children: "Skip"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setStepIndex((prev) => Math.max(0, prev - 1)),
							className: "min-h-[40px] px-3 py-1.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-xs font-semibold text-[#08246B] dark:text-white flex items-center gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { size: 14 }), "Back"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								if (isLast) onClose();
								else setStepIndex((prev) => Math.min(GUIDE_STEPS.length - 1, prev + 1));
							},
							className: "min-h-[40px] px-4 py-1.5 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-xs font-semibold text-white flex items-center gap-1 whitespace-nowrap transition-colors",
							children: [isLast ? "Get Started" : "Next", !isLast && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { size: 14 })]
						})]
					})]
				})
			]
		}, "app-guide-dialog")
	}, "app-guide-backdrop") });
	if (typeof document === "undefined") return modalContent;
	return (0, import_react_dom.createPortal)(modalContent, document.body);
}
export { AppGuideModal };
