import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { $t as Clock, An as require_react, At as HeartHandshake, Ct as LayoutGrid, F as ShieldCheck, Ft as FlaskConical, It as Flame, Lt as Fingerprint, M as SlidersHorizontal, Qt as Cloud, Rt as Film, Y as Phone, _ as Type, at as Package, bn as BellRing, dt as MessageSquare, j as Smartphone, ln as ChartColumn, m as UserCog, n as X, pt as Megaphone, rn as CircleCheck, u as Users, vt as LogIn } from "./vendor-icons-DkXSjauP.js";
import { n as require_react_dom } from "./vendor-react-DJT9Yrwq.js";
import { f as require_jsx_runtime, t as motion } from "./vendor-motion-TnwEVXu1.js";
import { n as AnimatePresence, t as useReducedMotion } from "./use-reduced-motion-CelCPAVA.js";
import { R as FlaticonIcon, V as BrandLogo } from "./index-6dL4IE0d.js";
import { a as ADMIN_RELEASE_NOTES, g as LATEST_RELEASE_NOTES, r as useBackHandler } from "./backNavigation-CCWT4frs.js";
import { t as useLockBodyScroll } from "./useLockBodyScroll-DsbGnCTG.js";
import { n as useCalls } from "./CallsContext-DgoWYCJ-.js";
// src/components/WhatsNewModal.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_react_dom = require_react_dom();
var import_jsx_runtime = require_jsx_runtime();
var NOTE_ICONS = {
	"quick-action-styles": LayoutGrid,
	"collapsible-clean-ui": SlidersHorizontal,
	"clearer-heatmap": ChartColumn,
	"promo-studio-scenes": Film,
	"offline-sync-reliability": ShieldCheck,
	"biometric-autolock": Fingerprint,
	"modern-fonts": Type,
	"interactive-faq-bot": MessageSquare,
	"broadcast-samples-edit": Megaphone,
	"startup-sync-reliability": ShieldCheck,
	"fingerprint-app-lock": Fingerprint,
	"broadcast-ticker": Megaphone,
	"fingerprint-auth": Fingerprint,
	"inbox-pops": MessageSquare,
	"live-broadcasts": Megaphone,
	"native-google-auth": LogIn,
	"no-zoom-polish": Smartphone,
	"exact-alarms-clean-header": null,
	"streak-counting": Flame,
	"mobile-modals": Smartphone,
	"brand-launcher": ShieldCheck,
	"clean-call-logs": Phone,
	"notification-actions": BellRing,
	"smart-rules": HeartHandshake,
	"profile-avatars": UserCog,
	"paginated-cloud-sync": Cloud,
	"reliable-voice-bundles": Package,
	"admin-test-lab": FlaskConical,
	"multi-number-contacts": Phone,
	"duplicate-contact-merger": Users,
	"best-time-and-savings": Clock,
	"spam-flash-guard": ShieldCheck
};
function WhatsNewModal({ open, onClose, onOpenGuide }) {
	useLockBodyScroll(open);
	const prefersReducedMotion = useReducedMotion();
	const { isAdmin } = useCalls();
	const visibleReleaseNotes = isAdmin ? [...LATEST_RELEASE_NOTES, ...ADMIN_RELEASE_NOTES] : [...LATEST_RELEASE_NOTES];
	(0, import_react.useEffect)(() => {
		if (!open) return;
		const onKey = (e) => {
			if (e.key === "Escape") onClose();
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [open, onClose]);
	useBackHandler({
		id: "whats-new-modal",
		active: open,
		priority: 70,
		onBack: onClose
	});
	const modalContent = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		initial: { opacity: 0 },
		animate: { opacity: 1 },
		exit: { opacity: 0 },
		transition: { duration: prefersReducedMotion ? .1 : .16 },
		onClick: onClose,
		className: "fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-3 pb-[calc(0.75rem+var(--ca-inset-bottom))] sm:p-4 overscroll-contain",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
			initial: prefersReducedMotion ? { opacity: 0 } : {
				opacity: 0,
				y: 14,
				scale: .98
			},
			animate: prefersReducedMotion ? { opacity: 1 } : {
				opacity: 1,
				y: 0,
				scale: 1
			},
			exit: prefersReducedMotion ? { opacity: 0 } : {
				opacity: 0,
				y: 10,
				scale: .98
			},
			transition: { duration: prefersReducedMotion ? .1 : .18 },
			onClick: (e) => e.stopPropagation(),
			role: "dialog",
			"aria-modal": "true",
			"aria-labelledby": "whats-new-title",
			className: "w-full max-w-lg rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] shadow-xl overflow-hidden flex flex-col max-h-[88dvh]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-4 py-3 border-b border-[#DDE4EA] dark:border-[var(--dark-border)] flex items-center justify-between gap-2.5 shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5 min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandLogo, { size: 34 }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5 flex-wrap",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									id: "whats-new-title",
									className: "text-sm font-bold text-[#08246B] dark:text-white leading-snug",
									children: "What's New"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] text-[10px] font-mono font-bold",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlaticonIcon, {
											name: "fi-rr-badge-check",
											className: "text-[10px]"
										}),
										"v",
										"1.0.10"
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[10px] leading-snug text-[#4B5563] dark:text-[var(--dark-text-secondary)] break-words",
								children: [
									"Call Analyzer - ETH",
									" · ",
									"Auto Dual-SIM, Multi-Number Contacts, Savings Advisor & Spam Guard"
								]
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						"aria-label": "Close What's New",
						className: "min-h-[36px] min-w-[36px] rounded-xl flex items-center justify-center text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] transition-colors shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 16 })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-4 overflow-y-auto overscroll-contain space-y-2 flex-1 min-h-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl bg-[#FFF0E6]/70 dark:bg-[#FF6A00]/10 border border-[#FF6A00]/25 px-3 py-2 flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
							size: 14,
							className: "text-[#FF6A00] shrink-0"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-[10.5px] font-medium text-[#08246B] dark:text-white leading-tight",
							children: ["Updated to ", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-mono font-bold",
								children: ["v", "1.0.10"]
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-1.5",
						children: visibleReleaseNotes.map((item) => {
							const Icon = NOTE_ICONS[item.id];
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-2.5 flex items-start gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-7 h-7 rounded-lg bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#FF6A00] flex items-center justify-center shrink-0",
									children: Icon ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { size: 14 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlaticonIcon, {
										name: "fi-rr-rocket-lunch",
										className: "text-[14px]"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 space-y-0.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-[11px] font-bold text-[#08246B] dark:text-white leading-tight",
										children: item.title
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[10px] leading-snug text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
										children: item.detail
									})]
								})]
							}, item.id);
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-5 py-3.5 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F5F7FA]/70 dark:bg-[var(--dark-canvas)]/50 flex flex-wrap items-center justify-between gap-2.5 shrink-0",
					children: [onOpenGuide ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							onClose();
							onOpenGuide();
						},
						className: "min-h-[42px] px-3.5 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-xs font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] whitespace-nowrap transition-colors",
						children: "Open App Guide"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						className: "min-h-[42px] px-5 py-2 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-xs font-semibold text-white whitespace-nowrap transition-colors ml-auto",
						children: "Got it"
					})]
				})
			]
		})
	}, "whats-new-modal") });
	if (typeof document === "undefined") return modalContent;
	return (0, import_react_dom.createPortal)(modalContent, document.body);
}
export { WhatsNewModal };
