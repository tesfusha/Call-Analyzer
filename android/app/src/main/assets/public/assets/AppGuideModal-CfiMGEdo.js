import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { $t as Clock, An as require_react, F as ShieldCheck, Y as Phone, an as ChevronLeft, dn as Calendar, in as ChevronRight, j as Smartphone, jt as Hash, ln as ChartColumn, n as X, yt as Lock } from "./vendor-icons-DkXSjauP.js";
import { n as require_react_dom } from "./vendor-react-DJT9Yrwq.js";
import { f as require_jsx_runtime, t as motion } from "./vendor-motion-TnwEVXu1.js";
import { n as AnimatePresence, t as useReducedMotion } from "./use-reduced-motion-CelCPAVA.js";
import { R as FlaticonIcon, V as BrandLogo } from "./index-6dL4IE0d.js";
import { l as APP_PRIVACY_NOTE, r as useBackHandler } from "./backNavigation-CCWT4frs.js";
import { t as useLockBodyScroll } from "./useLockBodyScroll-DsbGnCTG.js";
import { n as useCalls } from "./CallsContext-DgoWYCJ-.js";
// src/components/AppGuideModal.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_react_dom = require_react_dom();
var import_jsx_runtime = require_jsx_runtime();
var GUIDE_STEPS = [
	{
		id: "calls",
		eyebrow: "Step 1 of 4 · Calls",
		eyebrowAm: "ደረጃ 1 ከ 4 · ጥሪዎች",
		title: "Dual-SIM call timeline",
		titleAm: "ባለሁለት SIM የጥሪ ታሪክ",
		description: "Auto-sync calls with EC/GC dates, ETB cost, and missed-callback filters.",
		descriptionAm: "ጥሪዎችን በኢትዮጵያ/ፈረንጅ ቀን፣ በብር ወጪ እና ያልተመለሱ ጥሪዎችን በማጣሪያ ይከታተሉ።",
		highlights: [
			"Instant search by name, number, or tag",
			"1-tap callback alerts & VIPs",
			"CSV / JSON / vCard import preview"
		],
		highlightsAm: [
			"በስም፣ በቁጥር ወይም በመለያ ፈጣን ፍለጋ",
			"በ1 ንክኪ የመልሶ መደወያ ማንቂያ እና VIP",
			"CSV / JSON / vCard ፋይል ማስገቢያ"
		],
		icon: Phone
	},
	{
		id: "sim-ussd",
		eyebrow: "Step 2 of 4 · SIM & USSD",
		eyebrowAm: "ደረጃ 2 ከ 4 · SIM እና USSD",
		title: "Voice bundles & carrier USSD",
		titleAm: "የድምጽ ጥቅሎች እና የኦፕሬተር USSD",
		description: "Compare ETC vs SFC talk-time, bundle balance, and dial shortcodes in 1 tap.",
		descriptionAm: "የኢትዮ ቴሌኮም እና ሳፋሪኮም የንግግር ጊዜን፣ የጥቅል ቀሪን ያወዳድሩ እና USSD በ1 ንክኪ ይደውሉ።",
		highlights: [
			"SIM 1 vs SIM 2 duration & ETB spend",
			"Bundle countdown & expiry alerts",
			"Quick USSD balance & bundle dialer"
		],
		highlightsAm: [
			"SIM 1 እና SIM 2 የንግግር ጊዜ እና የብር ወጪ",
			"የጥቅል ቀሪ ቆጠራ እና የማብቂያ ማንቂያ",
			"ፈጣን የUSSD ቀሪ እና ጥቅል መደወያ"
		],
		icon: Smartphone
	},
	{
		id: "analytics",
		eyebrow: "Step 3 of 4 · Analytics",
		eyebrowAm: "ደረጃ 3 ከ 4 · ትንታኔ",
		title: "Charts & PDF reports",
		titleAm: "ግራፎች እና የPDF ሪፖርቶች",
		description: "Tap charts for daily duration & ETB totals, or export PDF statements.",
		descriptionAm: "ዕለታዊ የንግግር ጊዜ እና የብር ድምርን በግራፍ ይመልከቱ ወይም የPDF ሪፖርት ያውርዱ።",
		highlights: [
			"Interactive volume & carrier charts",
			"Weekly & monthly airtime summaries",
			"Printable PDF & HTML statements"
		],
		highlightsAm: [
			"በይነተገናኝ የጥሪ መጠን እና የኦፕሬተር ግራፎች",
			"ሳምንታዊ እና ወርሃዊ የንግግር ማጠቃለያዎች",
			"ሊታተሙ የሚችሉ የPDF እና HTML ሪፖርቶች"
		],
		icon: ChartColumn
	},
	{
		id: "calendar-privacy",
		eyebrow: "Step 4 of 4 · Calendar & Lock",
		eyebrowAm: "ደረጃ 4 ከ 4 · ቀን መቁጠሪያ እና ቁልፍ",
		title: "Ethiopian holidays & local privacy",
		titleAm: "የኢትዮጵያ በዓላት እና የስልክ ግላዊነት",
		description: "Send holiday & birthday wishes while keeping data private on your phone.",
		descriptionAm: "መረጃዎ በስልክዎ ላይ በግል እየተጠበቀ የበዓል እና የልደት መልካም ምኞቶችን ይላኩ።",
		highlights: [
			"Ethiopian & Gregorian dual calendar",
			"Quiet-contact & birthday reminders",
			"Fingerprint / 4-digit PIN app lock"
		],
		highlightsAm: [
			"የኢትዮጵያ እና የፈረንጅ ጥምር ቀን መቁጠሪያ",
			"የረሳኋቸው እውቂያዎች እና የልደት ማስታወሻዎች",
			"በጣት አሻራ / 4-አሃዝ PIN መቆለፊያ"
		],
		icon: Calendar
	}
];
function StepPreview({ stepIndex, isAm }) {
	const prefersReducedMotion = useReducedMotion();
	if (stepIndex === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-2.5 space-y-1.5",
		children: [[{
			name: "Abebe Bikila",
			sim: "SIM 1 · ETC",
			meta: isAm ? "ወጪ · 4m 12s · 2.15 ብር" : "Outgoing · 4m 12s · 2.15 ETB",
			accent: "#FF6A00"
		}, {
			name: "Sara Tadesse",
			sim: "SIM 2 · SFC",
			meta: isAm ? "ያልተነሳ · ክትትል 15 ደቂቃ" : "Missed · Follow-up 15m",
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
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { size: 11 }), isAm ? "ራስ-ሰር የጥሪ ማስመር" : "Auto call log sync"]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isAm ? "ዓ.ም እና ፈረንጅ" : "EC & GC" })]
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
					children: isAm ? "SIM 1 ወርሃዊ ጥቅል" : "SIM 1 Monthly Bundle"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-mono tabular-nums text-[#FF6A00]",
					children: isAm ? "136 / 200 ደቂቃ" : "136 / 200 min"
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
					label: isAm ? "ETC ቀሪ" : "ETC Balance"
				},
				{
					code: "*999#",
					label: isAm ? "ETC ጥቅሎች" : "ETC Bundles"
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
				children: isAm ? "ሳምንታዊ መጠን" : "Weekly Volume"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-mono text-[10px] font-semibold text-[#FF6A00] tabular-nums",
				children: isAm ? "ብር እና ደቂቃ ለማየት ይንኩ" : "Tap bars for ETB & mins"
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
						children: isAm ? "የኢትዮጵያ ቀን መቁጠሪያ እና ምኞቶች" : "Ethiopian Calendar & Wishes"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[10px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug",
						children: isAm ? "ልደቶች እና የአማርኛ/እንግሊዝኛ ሰላምታዎች" : "Birthdays & Amharic/English greetings"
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
				children: isAm ? "የጥሪ ታሪክዎ እና እውቂያዎችዎ በስልክዎ ላይ በግል ይቀመጣሉ።" : APP_PRIVACY_NOTE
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
	const { uiLang } = useCalls();
	const isAm = uiLang === "am";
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
									children: ["v", "1.0.10"]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[10px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug",
								children: isAm ? "ፈጣን መመሪያ" : "Quick walkthrough"
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						"aria-label": isAm ? "መመሪያውን ዝጋ" : "Close app guide",
						className: "min-h-[38px] min-w-[38px] rounded-xl text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center justify-center shrink-0",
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
										children: isAm ? step.eyebrowAm : step.eyebrow
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-sm font-bold text-[#08246B] dark:text-white leading-snug",
										children: isAm ? step.titleAm : step.title
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[10.5px] leading-snug text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
								children: isAm ? step.descriptionAm : step.description
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StepPreview, {
								stepIndex,
								isAm
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "space-y-1 pt-0.5",
								children: (isAm ? step.highlightsAm : step.highlights).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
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
					className: "px-4 sm:px-5 pt-3 pb-[calc(0.875rem+var(--ca-inset-bottom))] sm:pb-3.5 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F5F7FA]/80 dark:bg-[var(--dark-canvas)]/70 flex items-center justify-between gap-2 shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center gap-0.5",
						role: "tablist",
						"aria-label": isAm ? "የመመሪያ ደረጃዎች" : "Guide steps",
						children: GUIDE_STEPS.map((s, idx) => {
							const active = idx === stepIndex;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								role: "tab",
								"aria-selected": active,
								"aria-label": isAm ? `ወደ ደረጃ ${idx + 1} ሂድ` : `Go to step ${idx + 1}`,
								onClick: () => setStepIndex(idx),
								className: "min-h-[36px] min-w-[28px] px-1 flex items-center justify-center rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A00]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"aria-hidden": "true",
									className: `block h-2 rounded-full transition-[width,background-color] ${active ? "w-6 bg-[#FF6A00]" : "w-2 bg-[#DDE4EA] dark:bg-[var(--dark-border)] hover:bg-[#8A93A0]"}`
								})
							}, s.id);
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 shrink-0",
						children: [stepIndex === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: onClose,
							className: "min-h-[40px] px-3 py-1.5 rounded-xl text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white",
							children: isAm ? "ዝለል" : "Skip"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setStepIndex((prev) => Math.max(0, prev - 1)),
							className: "min-h-[40px] px-3 py-1.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-xs font-semibold text-[#08246B] dark:text-white flex items-center gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { size: 14 }), isAm ? "ተመለስ" : "Back"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								if (isLast) onClose();
								else setStepIndex((prev) => Math.min(GUIDE_STEPS.length - 1, prev + 1));
							},
							className: "min-h-[40px] px-4 py-1.5 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-xs font-semibold text-white flex items-center gap-1 whitespace-nowrap transition-colors",
							children: [isLast ? isAm ? "ጀምር" : "Get Started" : isAm ? "ቀጣይ" : "Next", !isLast && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { size: 14 })]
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
