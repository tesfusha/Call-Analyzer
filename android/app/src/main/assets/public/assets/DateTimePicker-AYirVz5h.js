import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { $t as ChevronRight, Tn as require_react, en as ChevronLeft, on as Calendar, tn as ChevronDown } from "./vendor-icons-dSct8ypf.js";
import { p as require_react_dom } from "./vendor-recharts-Uz1CFaEJ.js";
import { f as require_jsx_runtime, t as motion } from "./vendor-motion-BtyuvUW3.js";
import { n as AnimatePresence, t as useReducedMotion } from "./use-reduced-motion-9GL6vV_D.js";
import { r as useBackHandler } from "./backNavigation-Bp31JS_-.js";
// src/components/DateTimePicker.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_react_dom = require_react_dom();
var import_jsx_runtime = require_jsx_runtime();
var WEEKDAYS = [
	"Su",
	"Mo",
	"Tu",
	"We",
	"Th",
	"Fr",
	"Sa"
];
var MONTHS = [
	"January",
	"February",
	"March",
	"April",
	"May",
	"June",
	"July",
	"August",
	"September",
	"October",
	"November",
	"December"
];
function pad2(n) {
	return String(n).padStart(2, "0");
}
function parseYmd(value) {
	const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());
	if (!m) return null;
	const year = Number(m[1]);
	const month = Number(m[2]);
	const day = Number(m[3]);
	if (month < 1 || month > 12 || day < 1 || day > 31) return null;
	return {
		year,
		month,
		day
	};
}
function toYmd(year, monthIndex0, day) {
	return `${year}-${pad2(monthIndex0 + 1)}-${pad2(day)}`;
}
function formatTriggerDate(ymd) {
	const parsed = parseYmd(ymd);
	if (!parsed) return "Pick date";
	return new Date(parsed.year, parsed.month - 1, parsed.day).toLocaleDateString("en-US", {
		month: "short",
		day: "numeric",
		year: "numeric"
	});
}
function buildCalendarCells(viewYear, viewMonth) {
	const firstDay = new Date(viewYear, viewMonth, 1).getDay();
	const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
	const cells = [];
	for (let i = 0; i < firstDay; i += 1) cells.push(null);
	for (let d = 1; d <= daysInMonth; d += 1) cells.push(d);
	while (cells.length % 7 !== 0) cells.push(null);
	return cells;
}
function useAnchoredPopover(open, onClose, desiredMinWidth, desiredHeight) {
	const containerRef = (0, import_react.useRef)(null);
	const triggerRef = (0, import_react.useRef)(null);
	const menuRef = (0, import_react.useRef)(null);
	const [coords, setCoords] = (0, import_react.useState)(null);
	const popoverBackId = (0, import_react.useId)();
	useBackHandler({
		id: `anchored-popover-${popoverBackId}`,
		active: open,
		priority: 80,
		onBack: onClose
	});
	const updateCoords = (0, import_react.useCallback)(() => {
		const rect = triggerRef.current?.getBoundingClientRect();
		if (!rect) return;
		const viewportW = window.innerWidth;
		const viewportH = window.innerHeight;
		const margin = 12;
		const spaceBelow = viewportH - rect.bottom - margin;
		const spaceAbove = rect.top - margin;
		if (viewportW < 640 || spaceBelow < Math.min(340, desiredHeight) && spaceAbove < Math.min(340, desiredHeight)) {
			setCoords({
				centered: true,
				left: margin,
				width: Math.min(340, viewportW - 24),
				maxHeight: Math.max(260, viewportH - 24),
				openUpward: false
			});
			return;
		}
		const width = Math.min(Math.max(rect.width, desiredMinWidth), viewportW - 24);
		const left = Math.min(Math.max(margin, rect.left), Math.max(margin, viewportW - width - margin));
		if (spaceBelow < Math.min(320, desiredHeight) && spaceAbove > spaceBelow) setCoords({
			centered: false,
			bottom: viewportH - rect.top + 6,
			left,
			width,
			maxHeight: Math.max(240, Math.min(desiredHeight, spaceAbove - 6)),
			openUpward: true
		});
		else setCoords({
			centered: false,
			top: rect.bottom + 6,
			left,
			width,
			maxHeight: Math.max(240, Math.min(desiredHeight, spaceBelow - 6)),
			openUpward: false
		});
	}, [desiredMinWidth, desiredHeight]);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		updateCoords();
		const handlePointerDown = (e) => {
			const target = e.target;
			if (containerRef.current?.contains(target) || menuRef.current?.contains(target)) return;
			onClose();
		};
		const handleKeyDown = (e) => {
			if (e.key === "Escape") {
				e.stopPropagation();
				onClose();
				triggerRef.current?.focus();
			}
		};
		const handleScrollOrResize = (e) => {
			if (e.type === "scroll" && menuRef.current?.contains(e.target)) return;
			updateCoords();
		};
		document.addEventListener("mousedown", handlePointerDown);
		document.addEventListener("touchstart", handlePointerDown, { passive: true });
		window.addEventListener("keydown", handleKeyDown);
		window.addEventListener("resize", handleScrollOrResize);
		window.addEventListener("scroll", handleScrollOrResize, true);
		return () => {
			document.removeEventListener("mousedown", handlePointerDown);
			document.removeEventListener("touchstart", handlePointerDown);
			window.removeEventListener("keydown", handleKeyDown);
			window.removeEventListener("resize", handleScrollOrResize);
			window.removeEventListener("scroll", handleScrollOrResize, true);
		};
	}, [
		open,
		onClose,
		updateCoords
	]);
	return {
		containerRef,
		triggerRef,
		menuRef,
		coords
	};
}
function DatePickerField({ value, onChange, minDate, maxDate, ariaLabel, variant = "inset", className = "" }) {
	const [open, setOpen] = (0, import_react.useState)(false);
	const prefersReducedMotion = useReducedMotion();
	const dialogId = (0, import_react.useId)();
	const closePopover = (0, import_react.useCallback)(() => setOpen(false), []);
	const parsedValue = (0, import_react.useMemo)(() => {
		const p = parseYmd(value);
		if (p) return p;
		const now = /* @__PURE__ */ new Date();
		return {
			year: now.getFullYear(),
			month: now.getMonth() + 1,
			day: now.getDate()
		};
	}, [value]);
	const [viewYear, setViewYear] = (0, import_react.useState)(() => parsedValue.year);
	const [viewMonth, setViewMonth] = (0, import_react.useState)(() => parsedValue.month - 1);
	(0, import_react.useEffect)(() => {
		if (open) {
			setViewYear(parsedValue.year);
			setViewMonth(parsedValue.month - 1);
		}
	}, [open, parsedValue]);
	const { containerRef, triggerRef, menuRef, coords } = useAnchoredPopover(open, closePopover, 276, 330);
	const cells = (0, import_react.useMemo)(() => buildCalendarCells(viewYear, viewMonth), [viewYear, viewMonth]);
	const today = /* @__PURE__ */ new Date();
	const todayY = today.getFullYear();
	const todayM = today.getMonth();
	const todayD = today.getDate();
	const goPrevMonth = () => {
		if (viewMonth === 0) {
			setViewYear((y) => y - 1);
			setViewMonth(11);
		} else setViewMonth((m) => m - 1);
	};
	const goNextMonth = () => {
		if (viewMonth === 11) {
			setViewYear((y) => y + 1);
			setViewMonth(0);
		} else setViewMonth((m) => m + 1);
	};
	const inactiveSurface = variant === "inset" ? "bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#FF6A00]/60" : "bg-white dark:bg-[var(--dark-surface)] border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#FF6A00]/60";
	const dateDialog = open && coords ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
		ref: menuRef,
		id: dialogId,
		role: "dialog",
		"aria-label": ariaLabel,
		onClick: (e) => e.stopPropagation(),
		onMouseDown: (e) => e.stopPropagation(),
		initial: prefersReducedMotion ? { opacity: 0 } : coords.centered ? {
			opacity: 0,
			scale: .96,
			y: 8
		} : {
			opacity: 0,
			y: coords.openUpward ? 4 : -4,
			scale: .98
		},
		animate: {
			opacity: 1,
			y: 0,
			scale: 1
		},
		exit: prefersReducedMotion ? { opacity: 0 } : coords.centered ? {
			opacity: 0,
			scale: .96,
			y: 8
		} : {
			opacity: 0,
			y: coords.openUpward ? 4 : -4,
			scale: .98
		},
		transition: {
			duration: prefersReducedMotion ? .08 : .14,
			ease: [
				.22,
				1,
				.36,
				1
			]
		},
		style: coords.centered ? {
			width: coords.width,
			maxHeight: coords.maxHeight
		} : {
			position: "fixed",
			top: coords.top,
			bottom: coords.bottom,
			left: coords.left,
			width: coords.width,
			maxHeight: coords.maxHeight
		},
		className: `z-[95] overflow-y-auto overflow-x-hidden rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] shadow-2xl p-3.5 space-y-2.5 ${coords.centered ? "origin-center" : coords.openUpward ? "origin-bottom" : "origin-top"}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: goPrevMonth,
						"aria-label": "Previous month",
						className: "w-9 h-9 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center justify-center shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, {
							size: 16,
							className: "shrink-0"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-center min-w-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs font-bold text-[#08246B] dark:text-white leading-snug",
							children: [
								MONTHS[viewMonth],
								" ",
								viewYear
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: goNextMonth,
						"aria-label": "Next month",
						className: "w-9 h-9 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center justify-center shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
							size: 16,
							className: "shrink-0"
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-7 gap-1 text-center",
					children: WEEKDAYS.map((wd) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[10px] font-semibold text-[#8A93A0] dark:text-[var(--dark-text-muted)] py-0.5",
						children: wd
					}, wd))
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-7 gap-1",
					children: cells.map((day, idx) => {
						if (day === null) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-8" }, `empty-${idx}`);
						const candidate = toYmd(viewYear, viewMonth, day);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: Boolean(minDate) && candidate < (minDate ?? "") || Boolean(maxDate) && candidate > (maxDate ?? ""),
							onClick: () => {
								onChange(candidate);
								setOpen(false);
							},
							className: `h-8 rounded-lg text-xs font-semibold tabular-nums transition-colors disabled:opacity-30 ${candidate === value ? "bg-[#FF6A00] text-white" : viewYear === todayY && viewMonth === todayM && day === todayD ? "bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] border border-[#FF6A00]/40" : "text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)]"}`,
							children: day
						}, day);
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pt-2 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] flex items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => {
						const ymd = toYmd(todayY, todayM, todayD);
						if ((!minDate || ymd >= minDate) && (!maxDate || ymd <= maxDate)) {
							onChange(ymd);
							setOpen(false);
						} else {
							setViewYear(todayY);
							setViewMonth(todayM);
						}
					},
					className: "px-3 py-1.5 rounded-lg bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] text-xs font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00]",
					children: "Today"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setOpen(false),
					className: "px-3.5 py-1.5 rounded-lg bg-[#FF6A00] hover:bg-[#E65F00] text-white text-xs font-semibold",
					children: "Close"
				})]
			})
		]
	}) : null;
	const popover = typeof document !== "undefined" ? (0, import_react_dom.createPortal)(/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: open && coords && (coords.centered ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		initial: { opacity: 0 },
		animate: { opacity: 1 },
		exit: { opacity: 0 },
		transition: { duration: prefersReducedMotion ? .08 : .14 },
		onClick: (e) => {
			e.stopPropagation();
			setOpen(false);
		},
		className: "fixed inset-0 z-[94] flex items-center justify-center bg-[#08246B]/45 dark:bg-black/65 backdrop-blur-[2px] p-3",
		children: dateDialog
	}, "date-centered-backdrop") : dateDialog) }), document.body) : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref: containerRef,
		className: `relative w-full ${className}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			ref: triggerRef,
			type: "button",
			"aria-label": ariaLabel,
			"aria-haspopup": "dialog",
			"aria-expanded": open,
			"aria-controls": dialogId,
			onClick: () => setOpen((prev) => !prev),
			className: `w-full min-h-[42px] px-3 py-2 rounded-xl border text-xs font-semibold flex items-center justify-between gap-2 transition-colors ${open ? "bg-[#FFF0E6] dark:bg-[#FF6A00]/15 border-[#FF6A00] text-[#08246B] dark:text-white" : `${inactiveSurface} text-[#08246B] dark:text-white`}`,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "flex items-center gap-2 min-w-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, {
					size: 14,
					className: "text-[#FF6A00] shrink-0"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-mono tabular-nums leading-snug break-words text-left",
					children: formatTriggerDate(value)
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
				size: 14,
				className: `text-[#4B5563] dark:text-[var(--dark-text-secondary)] shrink-0 transition-transform duration-100 ${open ? "rotate-180 text-[#FF6A00]" : ""}`
			})]
		}), popover]
	});
}
export { DatePickerField as t };
