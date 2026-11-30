import { f as require_jsx_runtime, t as motion } from "./vendor-motion-BtyuvUW3.js";
import { t as useReducedMotion } from "./use-reduced-motion-9GL6vV_D.js";
import { D as AuthForm } from "./index-UgSayHX4.js";
import { mt as formatEthiopianShort } from "./CallsContext-Dad2WdPs.js";
// src/preview/LandingHeroV105.tsx
var import_jsx_runtime = require_jsx_runtime();
var LEDGER_PILLARS = [
	{
		index: "01",
		title: "Dual-SIM airtime & Birr ledger",
		detail: "Break down Ethio Telecom and Safaricom call time, per-caller totals, and monthly voice spend."
	},
	{
		index: "02",
		title: "Ethiopian calendar & callbacks",
		detail: "Track 13-month holidays, contact birthdays, missed callbacks, and long-gap return calls."
	},
	{
		index: "03",
		title: "Private by architecture",
		detail: "Call logs and saved contacts stay on your device, with optional PIN lock and local backup."
	}
];
function LandingHeroV105({ onOpenGuide: _onOpenGuide }) {
	const prefersReducedMotion = useReducedMotion();
	const now = /* @__PURE__ */ new Date();
	const todayEc = formatEthiopianShort(now);
	const todayGc = now.toLocaleDateString("en-US", {
		month: "short",
		day: "numeric",
		year: "numeric"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "w-full max-w-6xl mx-auto px-5 sm:px-8 py-4 sm:py-10",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.section, {
				initial: prefersReducedMotion ? false : {
					opacity: 0,
					y: 6
				},
				animate: {
					opacity: 1,
					y: 0
				},
				transition: {
					duration: .18,
					ease: [
						.16,
						1,
						.3,
						1
					]
				},
				className: "lg:col-span-6 space-y-6 text-left",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono tabular-nums text-[#5D626E] dark:text-[#989DA8]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-semibold text-[#D95B16] dark:text-[#F0742B]",
								children: [todayEc, " EC"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"aria-hidden": "true",
								children: "·"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: todayGc }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"aria-hidden": "true",
								children: "·"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Ethiopian Call Ledger" })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-3.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "v105-display text-3xl sm:text-4xl lg:text-[2.85rem] font-bold tracking-[-0.03em] leading-[1.08] text-[#16181D] dark:text-[#F3F2EE] [text-wrap:balance]",
							children: "Every call and Birr spent, accounted for privately."
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm sm:text-[15px] text-[#5D626E] dark:text-[#989DA8] max-w-lg leading-relaxed",
							children: "A quiet personal ledger for dual-SIM call analytics, Ethiopian calendar wishes, and missed-call follow-ups—kept strictly on your device."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "lg:hidden text-xs font-medium text-[#5D626E] dark:text-[#989DA8] pt-1 border-t border-[#E6E3DC] dark:border-white/[0.08]",
						children: [
							"Ethio Telecom & Safaricom",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"aria-hidden": "true",
								className: "mx-1.5 opacity-50",
								children: "·"
							}),
							"13-Month EC Calendar",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"aria-hidden": "true",
								className: "mx-1.5 opacity-50",
								children: "·"
							}),
							"On-Device Privacy"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
						className: "hidden lg:block pt-2 border-t border-[#E6E3DC] dark:border-white/[0.08] divide-y divide-[#E6E3DC] dark:divide-white/[0.08] max-w-lg",
						children: LEDGER_PILLARS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "py-3.5 first:pt-4 last:pb-0 grid grid-cols-[2rem_1fr] gap-3 items-baseline",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono text-xs font-semibold tabular-nums text-[#8B8F99] dark:text-[#6E7480]",
								children: item.index
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-0.5 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-semibold text-[#16181D] dark:text-[#F3F2EE] leading-snug",
									children: item.title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[13px] text-[#5D626E] dark:text-[#989DA8] leading-relaxed",
									children: item.detail
								})]
							})]
						}, item.index))
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				id: "hero-auth-card",
				initial: prefersReducedMotion ? false : {
					opacity: 0,
					y: 8
				},
				animate: {
					opacity: 1,
					y: 0
				},
				transition: {
					duration: .2,
					delay: .03,
					ease: [
						.16,
						1,
						.3,
						1
					]
				},
				className: "lg:col-span-6 flex justify-center lg:justify-end",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthForm, { allowGuest: true })
			})]
		})
	});
}
export { LandingHeroV105 };
