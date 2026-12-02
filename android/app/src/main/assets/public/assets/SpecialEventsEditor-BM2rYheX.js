import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { Dt as Heart, K as Plus, dn as CalendarPlus, kn as require_react, x as Trash2 } from "./vendor-icons-At451lDK.js";
import { R as FlaticonIcon, k as CustomSelect } from "./index-CSdmESXg.js";
import { At as getEthiopianMonthName, z as daysUntilAnnualDate } from "./CallsContext-UF-rIQMN.js";
import { f as require_jsx_runtime } from "./vendor-motion-CBtZrsnJ.js";
// src/components/SpecialEventsEditor.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var GREGORIAN_MONTHS = [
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
var EVENT_PRESETS = [
	"Anniversary",
	"Wedding Anniversary",
	"Work Anniversary",
	"Graduation",
	"Name Day"
];
function formatSpecialEventDate(month, day, calendar, year) {
	const monthLabel = calendar === "ethiopian" ? getEthiopianMonthName(month, "english") : GREGORIAN_MONTHS[month - 1] ?? `Month ${month}`;
	const suffix = calendar === "ethiopian" ? " EC" : "";
	return `${monthLabel} ${day}${year ? `, ${year}` : ""}${suffix}`;
}
function SpecialEventsEditor({ events, onRemoveEvent, newTitle, onNewTitleChange, newCalendar, onNewCalendarChange, newMonth, onNewMonthChange, newDay, onNewDayChange, onAddEvent, variant = "surface", hideHeader = false }) {
	const maxMonth = newCalendar === "ethiopian" ? 13 : 12;
	const maxDay = newCalendar === "ethiopian" ? newMonth === 13 ? 6 : 30 : 31;
	const clampedDay = Math.max(1, Math.min(maxDay, newDay));
	const monthOptions = (0, import_react.useMemo)(() => Array.from({ length: maxMonth }, (_, idx) => idx + 1).map((m) => ({
		value: String(m),
		label: newCalendar === "ethiopian" ? getEthiopianMonthName(m, "english") : GREGORIAN_MONTHS[m - 1]
	})), [maxMonth, newCalendar]);
	const dayOptions = (0, import_react.useMemo)(() => Array.from({ length: maxDay }, (_, idx) => idx + 1).map((d) => ({
		value: String(d),
		label: `Day ${d}`
	})), [maxDay]);
	const cardSurface = variant === "inset" ? "bg-[#EEF2F6] dark:bg-[var(--dark-canvas)]" : "bg-white dark:bg-[var(--dark-surface)]";
	const inputSurface = variant === "inset" ? "bg-white dark:bg-[var(--dark-surface)]" : "bg-[#EEF2F6] dark:bg-[var(--dark-canvas)]";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: hideHeader ? "space-y-3" : "space-y-3 pt-2 border-t border-[#DDE4EA] dark:border-[var(--dark-border)]",
		children: [
			!hideHeader && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-7 h-7 rounded-lg bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarPlus, { size: 14 })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block text-xs font-bold text-[#08246B] dark:text-white",
						children: "Special Events & Anniversaries"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
						children: "Tap a preset or pick any Ethiopian / Gregorian annual date"
					})] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-[11px] font-mono font-semibold px-2 py-0.5 rounded-md bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] tabular-nums shrink-0",
					children: events.length
				})]
			}),
			events.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-2",
				children: events.map((evt) => {
					const days = daysUntilAnnualDate(evt.month, evt.day, evt.calendar);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `rounded-xl ${cardSurface} border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3.5 py-2.5 flex items-center justify-between gap-2.5`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2.5 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, {
								size: 14,
								className: "text-[#FF6A00] shrink-0"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-semibold text-[#08246B] dark:text-white leading-snug break-words",
									children: evt.title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums",
									children: [
										formatSpecialEventDate(evt.month, evt.day, evt.calendar, evt.year),
										" · ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-semibold text-[#FF6A00]",
											children: days === 0 ? "Today!" : `in ${days}d`
										})
									]
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => onRemoveEvent(evt.id),
							"aria-label": `Remove ${evt.title}`,
							className: "min-h-[34px] min-w-[34px] rounded-lg flex items-center justify-center text-[#DC2626] dark:text-[#F28B82] hover:bg-[#DC2626]/10 shrink-0 transition-colors",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { size: 14 })
						})]
					}, evt.id);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `rounded-2xl ${cardSurface} border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3.5 space-y-3`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] flex items-center gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlaticonIcon, {
								name: "fi-rr-party-horn",
								className: "text-[11px] text-[#FF6A00]"
							}), "Quick presets"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap gap-1.5",
							children: EVENT_PRESETS.map((preset) => {
								const active = newTitle.trim().toLowerCase() === preset.toLowerCase();
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => onNewTitleChange(preset),
									className: `min-h-[32px] px-2.5 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap transition-colors ${active ? "bg-[#FF6A00] text-white" : `${inputSurface} border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#08246B] dark:text-white hover:border-[#FF6A00]`}`,
									children: preset
								}, preset);
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: newTitle,
							onChange: (e) => onNewTitleChange(e.target.value),
							placeholder: "Event or anniversary title...",
							className: `w-full min-h-[42px] rounded-xl ${inputSurface} border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-2 text-xs text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]`
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: `grid grid-cols-2 gap-1 p-1 rounded-xl ${inputSurface} border border-[#DDE4EA] dark:border-[var(--dark-border)]`,
							children: ["ethiopian", "gregorian"].map((cal) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									onNewCalendarChange(cal);
									if (cal === "gregorian" && newMonth > 12) onNewMonthChange(12);
								},
								className: `min-h-[34px] px-2.5 rounded-lg text-[11px] font-semibold whitespace-nowrap transition-colors ${newCalendar === cal ? "bg-[#FF6A00] text-white" : "text-[#4B5563] dark:text-[var(--dark-text-secondary)]"}`,
								children: cal === "ethiopian" ? "Ethiopian" : "Gregorian"
							}, cal))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 sm:grid-cols-[1fr_110px_auto] gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomSelect, {
								ariaLabel: "Event month",
								value: String(Math.min(maxMonth, newMonth)),
								variant: variant === "inset" ? "surface" : "inset",
								fullWidth: true,
								compact: true,
								options: monthOptions,
								onChange: (val) => onNewMonthChange(Number(val))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomSelect, {
								ariaLabel: "Event day",
								value: String(clampedDay),
								variant: variant === "inset" ? "surface" : "inset",
								fullWidth: true,
								compact: true,
								options: dayOptions,
								onChange: (val) => onNewDayChange(Number(val))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: !newTitle.trim(),
								onClick: onAddEvent,
								className: "col-span-2 sm:col-span-1 min-h-[40px] px-4 py-2 rounded-xl bg-[#08246B] hover:bg-[#0D328E] dark:bg-[#FF6A00] dark:hover:bg-[#E65F00] disabled:opacity-45 text-xs font-semibold text-white flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { size: 14 }), "Add Event"]
							})
						]
					})
				]
			})
		]
	});
}
export { SpecialEventsEditor as t };
