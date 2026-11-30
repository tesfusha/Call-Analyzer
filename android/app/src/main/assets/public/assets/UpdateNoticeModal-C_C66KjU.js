import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { Bt as ExternalLink, En as require_react, F as ShieldAlert, Tt as Info, Vt as Download, n as X } from "./vendor-icons-B_cDp4zM.js";
import { p as require_react_dom } from "./vendor-recharts-B9g5bEKa.js";
import { f as require_jsx_runtime, t as motion } from "./vendor-motion-B5ZiYs55.js";
import { n as AnimatePresence, t as useReducedMotion } from "./use-reduced-motion-DomjTKOp.js";
import { r as useBackHandler } from "./backNavigation-ZpsNtuNU.js";
import { t as useLockBodyScroll } from "./useLockBodyScroll-DTQw-sNe.js";
// src/components/UpdateNoticeModal.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_react_dom = require_react_dom();
var import_jsx_runtime = require_jsx_runtime();
function UpdateNoticeModal({ update, onDismiss }) {
	const prefersReducedMotion = useReducedMotion();
	const open = Boolean(update);
	const mandatory = Boolean(update?.mandatory);
	useLockBodyScroll(open);
	(0, import_react.useEffect)(() => {
		if (!open || mandatory) return;
		const onKeyDown = (e) => {
			if (e.key === "Escape") onDismiss();
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [
		open,
		mandatory,
		onDismiss
	]);
	useBackHandler({
		id: "update-notice-modal",
		active: open,
		priority: 90,
		onBack: () => {
			if (!mandatory) onDismiss();
		}
	});
	const modalContent = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: update && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		initial: { opacity: 0 },
		animate: { opacity: 1 },
		exit: { opacity: 0 },
		transition: { duration: prefersReducedMotion ? .1 : .18 },
		onClick: () => {
			if (!mandatory) onDismiss();
		},
		className: "fixed inset-0 z-[70] flex items-end sm:items-center justify-center bg-[#08246B]/60 dark:bg-black/80 p-0 sm:p-4 overscroll-contain",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
			role: "dialog",
			"aria-modal": "true",
			"aria-labelledby": "update-notice-title",
			initial: prefersReducedMotion ? { opacity: 0 } : {
				opacity: 0,
				y: 16,
				scale: .985
			},
			animate: prefersReducedMotion ? { opacity: 1 } : {
				opacity: 1,
				y: 0,
				scale: 1
			},
			exit: prefersReducedMotion ? { opacity: 0 } : {
				opacity: 0,
				y: 12,
				scale: .985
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
			onClick: (e) => e.stopPropagation(),
			className: "w-full sm:max-w-md rounded-t-3xl sm:rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-5 sm:p-6 pb-[calc(1.25rem+env(safe-area-inset-bottom))] sm:pb-6 max-h-[90dvh] overflow-y-auto overscroll-contain shadow-xl space-y-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3 min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: `w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${mandatory ? "bg-[#EF4444]/15 text-[#EF4444]" : "bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00]"}`,
							children: mandatory ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { size: 22 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 22 })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								id: "update-notice-title",
								className: "text-base font-bold text-[#08246B] dark:text-white leading-tight",
								children: mandatory ? "Required Update Available" : "New Update Available"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)] mt-0.5",
								children: update.fromBroadcast ? update.broadcastTitle || `Current version: v1.0.9 (19)` : `v1.0.9 (19) → v${update.versionName} (${update.versionCode})`
							})]
						})]
					}), !mandatory && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onDismiss,
						"aria-label": "Dismiss update notice",
						className: "min-h-[44px] min-w-[44px] -mr-2 -mt-2 rounded-xl flex items-center justify-center text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] transition-colors shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 18 })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3.5 space-y-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] font-semibold uppercase tracking-wider text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
						children: "What's new"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs leading-relaxed text-[#08246B] dark:text-white whitespace-pre-line",
						children: update.notes
					})]
				}),
				(!update.fromBroadcast || update.apkUrl.toLowerCase().includes(".apk")) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl bg-[#FFF0E6] dark:bg-[#FF6A00]/10 border border-[#FF6A00]/30 p-3 flex items-start gap-2.5 text-xs text-[#08246B] dark:text-white",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
						size: 16,
						className: "text-[#FF6A00] shrink-0 mt-0.5"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "leading-relaxed",
						children: "Tapping below opens the download link in your browser. When installing the APK, Android will ask you to allow installs from this source."
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col sm:flex-row gap-2.5 pt-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: update.apkUrl,
						target: "_blank",
						rel: "noopener noreferrer",
						className: "flex-1 min-h-[46px] px-4 py-2.5 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-sm font-semibold text-white flex items-center justify-center gap-2 transition-colors",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 16 }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: update.actionLabel || "Download Update" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, {
								size: 14,
								className: "opacity-80"
							})
						]
					}), !mandatory && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onDismiss,
						className: "min-h-[46px] px-4 py-2.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-sm font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] transition-colors",
						children: "Later"
					})]
				})
			]
		}, "update-notice-dialog")
	}, "update-notice-backdrop") });
	if (typeof document === "undefined") return modalContent;
	return (0, import_react_dom.createPortal)(modalContent, document.body);
}
export { UpdateNoticeModal };
