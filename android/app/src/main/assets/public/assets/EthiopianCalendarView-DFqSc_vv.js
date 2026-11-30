import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { A as SlidersHorizontal, En as require_react, Yt as Clock, dn as Cake, en as ChevronRight, q as Phone, tn as ChevronLeft, un as CalendarDays } from "./vendor-icons-B_cDp4zM.js";
import { E as FlaticonIcon, _ as CategoryPanel, h as CustomSelect, v as CategoryTabs } from "./index-C5sGIgXL.js";
import { St as toEthiopianDate, _t as getEthiopianMonthCalendar, bt as getHolidaysInGregorianYearOrUpcoming, n as useCalls, nt as dayKey, p as formatDisplayNameOrPhone, pt as formatEthiopianDate, st as formatTime, yt as getEthiopianMonthName } from "./CallsContext-eALckPl2.js";
import { r as formatScheduledCountdown } from "./schedule-DfKcAw5e.js";
import { f as require_jsx_runtime } from "./vendor-motion-B5ZiYs55.js";
// src/components/EthiopianCalendarView.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var MONTHS_1_TO_13 = Array.from({ length: 13 }, (_, idx) => idx + 1);
var CALENDAR_META = {
	month: {
		title: "Ethiopian Month & Events",
		description: "13-month EC grid, birthdays & schedules"
	},
	holidays: {
		title: "Upcoming Ethiopian Holidays",
		description: "Holiday dates & quick wish templates"
	},
	prefs: {
		title: "Calendar Language & Numerals",
		description: "Language, Ge’ez numerals & date jump"
	}
};
function EthiopianCalendarView({ onSelectContact, onOpenWishes }) {
	const { contacts, scheduledCalls, calendarPrefs } = useCalls();
	const todayEc = (0, import_react.useMemo)(() => toEthiopianDate(/* @__PURE__ */ new Date()), []);
	const [activeCategory, setActiveCategory] = (0, import_react.useState)("month");
	const [viewYear, setViewYear] = (0, import_react.useState)(todayEc.year);
	const [viewMonth, setViewMonth] = (0, import_react.useState)(todayEc.month);
	const [lang, setLang] = (0, import_react.useState)(calendarPrefs.defaultLang);
	const [useGeez, setUseGeez] = (0, import_react.useState)(calendarPrefs.defaultGeezNumerals);
	const [selectedDayKey, setSelectedDayKey] = (0, import_react.useState)(() => dayKey(Date.now()));
	(0, import_react.useEffect)(() => {
		setLang(calendarPrefs.defaultLang);
		setUseGeez(calendarPrefs.defaultGeezNumerals);
	}, [calendarPrefs.defaultLang, calendarPrefs.defaultGeezNumerals]);
	const grid = (0, import_react.useMemo)(() => getEthiopianMonthCalendar(viewYear, viewMonth, {
		lang,
		useGeez
	}), [
		viewYear,
		viewMonth,
		lang,
		useGeez
	]);
	const scheduledByDay = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		scheduledCalls.filter((s) => s.status === "pending").forEach((s) => {
			const k = dayKey(s.scheduledFor);
			const list = map.get(k) ?? [];
			list.push(s);
			map.set(k, list);
		});
		return map;
	}, [scheduledCalls]);
	const eventsByCell = (0, import_react.useMemo)(() => {
		const gcMap = /* @__PURE__ */ new Map();
		const ecMap = /* @__PURE__ */ new Map();
		Object.values(contacts).forEach((profile) => {
			const display = formatDisplayNameOrPhone(profile.name, profile.number);
			if (profile.birthday) {
				const key = `${profile.birthday.month}-${profile.birthday.day}`;
				const entry = {
					name: display,
					number: profile.number,
					label: `${display}'s Birthday`,
					tag: profile.tag
				};
				const target = profile.birthday.calendar === "ethiopian" ? ecMap : gcMap;
				target.set(key, [...target.get(key) ?? [], entry]);
			}
			profile.events.forEach((evt) => {
				const key = `${evt.month}-${evt.day}`;
				const entry = {
					name: display,
					number: profile.number,
					label: `${display}: ${evt.title}`,
					tag: profile.tag
				};
				const target = evt.calendar === "ethiopian" ? ecMap : gcMap;
				target.set(key, [...target.get(key) ?? [], entry]);
			});
		});
		return {
			gcMap,
			ecMap
		};
	}, [contacts]);
	const cellKeyFromGc = (gc) => `${gc.year}-${String(gc.month).padStart(2, "0")}-${String(gc.day).padStart(2, "0")}`;
	const selectedCell = (0, import_react.useMemo)(() => {
		for (const cell of grid.days) {
			if (!cell) continue;
			if (cellKeyFromGc(cell.gregorian) === selectedDayKey) return cell;
		}
		return grid.days.find((d) => d !== null) ?? null;
	}, [grid.days, selectedDayKey]);
	const selectedCellScheduled = (0, import_react.useMemo)(() => {
		if (!selectedCell) return [];
		const k = cellKeyFromGc(selectedCell.gregorian);
		return [...scheduledByDay.get(k) ?? []].sort((a, b) => a.scheduledFor - b.scheduledFor);
	}, [selectedCell, scheduledByDay]);
	const selectedCellEvents = (0, import_react.useMemo)(() => {
		if (!selectedCell) return [];
		const ecKey = `${selectedCell.ethiopian.month}-${selectedCell.ethiopian.day}`;
		const gcKey = `${selectedCell.gregorian.month}-${selectedCell.gregorian.day}`;
		return [...eventsByCell.ecMap.get(ecKey) ?? [], ...eventsByCell.gcMap.get(gcKey) ?? []];
	}, [selectedCell, eventsByCell]);
	const upcomingHolidays = (0, import_react.useMemo)(() => getHolidaysInGregorianYearOrUpcoming(/* @__PURE__ */ new Date(), 120, lang).slice(0, 6), [lang]);
	const stepMonth = (delta) => {
		let nextMonth = viewMonth + delta;
		let nextYear = viewYear;
		if (nextMonth < 1) {
			nextMonth = 13;
			nextYear -= 1;
		} else if (nextMonth > 13) {
			nextMonth = 1;
			nextYear += 1;
		}
		setViewYear(nextYear);
		setViewMonth(nextMonth);
	};
	const jumpToday = () => {
		const nowEc = toEthiopianDate(/* @__PURE__ */ new Date());
		setViewYear(nowEc.year);
		setViewMonth(nowEc.month);
		setSelectedDayKey(dayKey(Date.now()));
	};
	const categories = (0, import_react.useMemo)(() => [
		{
			key: "month",
			label: "Month & Day",
			icon: CalendarDays
		},
		{
			key: "holidays",
			label: "Holidays",
			flaticon: "fi-rr-calendar-star",
			count: upcomingHolidays.length
		},
		{
			key: "prefs",
			label: "Style",
			icon: SlidersHorizontal
		}
	], [upcomingHolidays.length]);
	const activeMeta = CALENDAR_META[activeCategory];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-bold text-[#08246B] dark:text-white",
					children: "Ethiopian Calendar"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums",
					children: [
						activeMeta.description,
						" · Today",
						" ",
						formatEthiopianDate(/* @__PURE__ */ new Date(), {
							lang,
							showWeekday: false,
							useGeez
						}),
						" EC"
					]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => {
						jumpToday();
						setActiveCategory("month");
					},
					className: "min-h-[42px] px-3.5 py-1.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] whitespace-nowrap shrink-0",
					children: "Today"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryTabs, {
				items: categories,
				activeKey: activeCategory,
				onChange: setActiveCategory,
				ariaLabel: "Ethiopian calendar categories"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CategoryPanel, {
			activeKey: activeCategory,
			label: activeMeta.title,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex items-center justify-between gap-2 px-1",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-sm font-bold text-[#08246B] dark:text-white",
						children: activeMeta.title
					})
				}),
				activeCategory === "month" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 lg:grid-cols-3 gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lg:col-span-2 rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-4 sm:p-5 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => stepMonth(-1),
											"aria-label": "Previous Ethiopian month",
											className: "min-h-[40px] min-w-[40px] rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] flex items-center justify-center text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)]",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { size: 16 })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomSelect, {
											ariaLabel: "Select Ethiopian month",
											value: String(viewMonth),
											variant: "inset",
											compact: true,
											options: MONTHS_1_TO_13.map((m) => ({
												value: String(m),
												label: `${m}. ${getEthiopianMonthName(m, lang)}`
											})),
											onChange: (val) => setViewMonth(Number(val))
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)]",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => setViewYear((y) => y - 1),
													"aria-label": "Previous year",
													className: "px-2.5 py-2 text-xs font-bold text-[#08246B] dark:text-white",
													children: "−"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "px-2 text-sm font-mono font-bold tabular-nums text-[#08246B] dark:text-white",
													children: grid.yearDisplay
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => setViewYear((y) => y + 1),
													"aria-label": "Next year",
													className: "px-2.5 py-2 text-xs font-bold text-[#08246B] dark:text-white",
													children: "+"
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => stepMonth(1),
											"aria-label": "Next Ethiopian month",
											className: "min-h-[40px] min-w-[40px] rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] flex items-center justify-center text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)]",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { size: 16 })
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums",
									children: "13-Month Calendar · EC"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-7 gap-1 text-center text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
								children: grid.headers.map((head) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "py-1 whitespace-nowrap",
									children: head
								}, head))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-7 gap-1",
								children: grid.days.map((cell, idx) => {
									if (!cell) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-14 sm:h-16" }, `empty-${idx}`);
									const gcKey = cellKeyFromGc(cell.gregorian);
									const isSelected = selectedCell && cellKeyFromGc(selectedCell.gregorian) === gcKey;
									const dayScheduledCount = scheduledByDay.get(gcKey)?.length ?? 0;
									const ecEventKey = `${cell.ethiopian.month}-${cell.ethiopian.day}`;
									const gcEventKey = `${cell.gregorian.month}-${cell.gregorian.day}`;
									const hasContactEvent = (eventsByCell.ecMap.get(ecEventKey)?.length ?? 0) > 0 || (eventsByCell.gcMap.get(gcEventKey)?.length ?? 0) > 0;
									const hasHoliday = cell.holidays.length > 0;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setSelectedDayKey(gcKey),
										className: `h-14 sm:h-16 rounded-xl p-1.5 flex flex-col justify-between text-left border transition-colors ${isSelected ? "border-[#FF6A00] bg-[#FFF0E6] dark:bg-[#FF6A00]/20" : cell.isToday ? "border-[#FF6A00]/70 bg-[#EEF2F6] dark:bg-[var(--dark-elevated)]" : "border-[#DDE4EA]/70 dark:border-[var(--dark-border-70)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated-60)]"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-start justify-between gap-0.5 w-full",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `text-xs sm:text-sm font-bold tabular-nums leading-none ${cell.isToday || isSelected ? "text-[#FF6A00]" : "text-[#08246B] dark:text-white"}`,
												children: cell.ethiopianDisplayDay
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[10px] font-mono tabular-nums text-[#8A93A0] dark:text-[var(--dark-text-muted)] leading-none",
												children: cell.gregorian.day
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex items-center justify-between gap-1 w-full",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-1",
												children: [
													hasHoliday && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "w-1.5 h-1.5 rounded-full bg-[#FF6A00]",
														title: cell.holidays.map((h) => h.name).join(", ")
													}),
													hasContactEvent && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "w-1.5 h-1.5 rounded-full bg-[#4FA3F7]",
														title: "Contact birthday or event"
													}),
													dayScheduledCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "w-1.5 h-1.5 rounded-full bg-[#10B981]",
														title: `${dayScheduledCount} scheduled call(s)`
													})
												]
											})
										})]
									}, gcKey);
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-4 text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] pt-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2 h-2 rounded-full bg-[#FF6A00]" }), "Ethiopian holiday"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2 h-2 rounded-full bg-[#4FA3F7]" }), "Birthday / Event"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2 h-2 rounded-full bg-[#10B981]" }), "Scheduled call"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Top-left = EC · Top-right = GC" })
								]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-5 space-y-4",
						children: selectedCell ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1 pb-3 border-b border-[#DDE4EA] dark:border-[var(--dark-border)]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 text-xs font-semibold text-[#FF6A00]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, { size: 15 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: selectedCell.weekdayName })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
										className: "text-lg font-bold text-[#08246B] dark:text-white tabular-nums",
										children: [
											getEthiopianMonthName(selectedCell.ethiopian.month, lang),
											" ",
											selectedCell.ethiopianDisplayDay,
											", ",
											grid.yearDisplay,
											" EC"
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
										children: [
											"Gregorian:",
											" ",
											new Date(selectedCell.gregorian.year, selectedCell.gregorian.month - 1, selectedCell.gregorian.day).toLocaleDateString([], {
												weekday: "short",
												month: "short",
												day: "numeric",
												year: "numeric"
											})
										]
									})
								]
							}),
							selectedCell.holidays.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
									children: "Ethiopian Holidays"
								}), selectedCell.holidays.map((h) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 border border-[#FF6A00]/30 p-3 space-y-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-bold text-[#FF6A00]",
											children: h.name
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: onOpenWishes,
											className: "text-[11px] font-semibold text-[#08246B] dark:text-white underline",
											children: "Send wishes"
										})]
									}), h.description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
										children: h.description
									})]
								}, h.key))]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
									children: [
										"Contact Birthdays & Events (",
										selectedCellEvents.length,
										")"
									]
								}), selectedCellEvents.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-[#8A93A0] dark:text-[var(--dark-text-muted)]",
									children: "No birthdays or events on this date."
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "space-y-1.5",
									children: selectedCellEvents.map((evt, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => onSelectContact(evt.number),
										className: "w-full rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-2 flex items-center justify-between gap-2 text-left hover:border-[#FF6A00]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2 min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cake, {
												size: 14,
												className: "text-[#FF6A00] shrink-0"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-semibold text-[#08246B] dark:text-white leading-snug break-words",
												children: evt.label
											})]
										}), evt.tag && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] text-[#FF6A00] font-medium shrink-0",
											children: evt.tag
										})]
									}, `${evt.number}-${idx}`))
								})]
							}),
							selectedCellScheduled.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
									children: [
										"Scheduled Calls (",
										selectedCellScheduled.length,
										")"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "space-y-1.5",
									children: selectedCellScheduled.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => onSelectContact(item.number),
										className: "w-full rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-2 flex items-center justify-between gap-2 text-left hover:border-[#FF6A00]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2 min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {
												size: 14,
												className: "text-[#10B981] shrink-0"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-semibold text-[#08246B] dark:text-white leading-snug break-words",
												children: formatDisplayNameOrPhone(item.name, item.number)
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-[11px] font-mono text-[#FF6A00] tabular-nums shrink-0",
											children: [
												formatTime(item.scheduledFor),
												" · ",
												formatScheduledCountdown(item.scheduledFor)
											]
										})]
									}, item.id))
								})]
							})
						] }) : null
					})]
				}),
				activeCategory === "holidays" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-5 space-y-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlaticonIcon, {
								name: "fi-rr-calendar-star",
								className: "text-[16px] text-[#FF6A00]"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-sm font-semibold text-[#08246B] dark:text-white",
								children: "Upcoming Ethiopian Holidays"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onOpenWishes,
							className: "min-h-[38px] px-3 py-1.5 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-xs font-semibold text-white flex items-center gap-1.5 whitespace-nowrap",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { size: 13 }), "Send holiday wishes"]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3",
						children: upcomingHolidays.map((h) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								setViewYear(h.ethiopian.year);
								setViewMonth(h.ethiopian.month);
								setSelectedDayKey(cellKeyFromGc(h.gregorian));
								setActiveCategory("month");
							},
							className: "rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3 text-left space-y-1 hover:border-[#FF6A00] transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-bold text-[#08246B] dark:text-white leading-snug break-words",
									children: h.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] font-mono font-semibold text-[#FF6A00] tabular-nums shrink-0",
									children: h.isToday ? "Today" : `in ${h.daysUntil}d`
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums",
								children: [
									getEthiopianMonthName(h.ethiopian.month, lang),
									" ",
									h.ethiopian.day,
									", ",
									h.ethiopian.year,
									" EC ·",
									" ",
									new Date(h.gregorian.year, h.gregorian.month - 1, h.gregorian.day).toLocaleDateString([], {
										month: "short",
										day: "numeric"
									})
								]
							})]
						}, `${h.key}-${h.ethiopian.year}`))
					})]
				}),
				activeCategory === "prefs" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-5 space-y-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-sm font-semibold text-[#08246B] dark:text-white",
								children: "Calendar Language & Numerals"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
								children: "Switch month names, weekday headers, and holiday titles between English and Amharic (አማርኛ), or toggle traditional Geez numerals."
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-4 space-y-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-semibold text-[#08246B] dark:text-white",
									children: "Display language"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex items-center gap-1 p-1 rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)]",
									children: ["english", "amharic"].map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setLang(opt),
										className: `flex-1 min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${lang === opt ? "bg-[#FF6A00] text-white" : "text-[#4B5563] dark:text-[var(--dark-text-secondary)]"}`,
										children: opt === "english" ? "English" : "አማርኛ"
									}, opt))
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-4 flex items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-0.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-semibold text-[#08246B] dark:text-white",
										children: "Geez Numerals"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
										children: "Show Ethiopian day numbers in Geez script (፩, ፪, ፫...)"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setUseGeez((prev) => !prev),
									className: `min-h-[40px] px-3.5 py-1.5 rounded-xl border text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${useGeez ? "bg-[#FF6A00] border-[#FF6A00] text-white" : "bg-white dark:bg-[var(--dark-surface)] border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#08246B] dark:text-white"}`,
									children: useGeez ? "Enabled" : "Disabled"
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pt-2 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] flex flex-wrap items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums",
								children: ["Today: ", formatEthiopianDate(/* @__PURE__ */ new Date(), {
									lang,
									showWeekday: true,
									useGeez
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									jumpToday();
									setActiveCategory("month");
								},
								className: "min-h-[40px] px-4 py-2 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-xs font-semibold text-white whitespace-nowrap",
								children: "Jump to Today"
							})]
						})
					]
				})
			]
		})]
	});
}
export { EthiopianCalendarView };
