import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { $t as Clock, An as require_react, E as Tag, O as Star, S as Trash2, Y as Phone, d as User, n as X, q as Plus, sn as Check, zt as FileText } from "./vendor-icons-DkXSjauP.js";
import { n as require_react_dom } from "./vendor-react-DJT9Yrwq.js";
import { f as require_jsx_runtime, t as motion } from "./vendor-motion-TnwEVXu1.js";
import { n as AnimatePresence, t as useReducedMotion } from "./use-reduced-motion-CelCPAVA.js";
import { A as ContactAvatar, E as SimpleScheduleTimePicker, M as CategoryPanel, N as CategoryTabs } from "./index-6dL4IE0d.js";
import { D as formatDisplayNameOrPhone, G as getContactKey, Jt as detectCarrier, Qt as formatSimDisplay, Xt as formatEtb, Yt as estimateCallCostEtb, Z as mergeTagOptions, bt as formatDateTime, en as isHiddenCallerNumber, jt as formatEthiopianShort, n as useCalls, xt as formatDuration } from "./CallsContext-DgoWYCJ-.js";
import { o as parseDateTimeLocalValue, s as toDateTimeLocalValue } from "./schedule-DSIY470d.js";
import { r as useBackHandler } from "./backNavigation-CCWT4frs.js";
import { t as useLockBodyScroll } from "./useLockBodyScroll-DsbGnCTG.js";
// src/components/CallDetailModal.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_react_dom = require_react_dom();
var import_jsx_runtime = require_jsx_runtime();
function CallDetailModal({ call, isFavorite, onToggleFavorite, onClose, onSave, onDelete, onCallBack, onOpenContact }) {
	const { contacts, tariffs, simLabels, availableTags, addCustomTag, scheduleCall, showNotice } = useCalls();
	useLockBodyScroll(Boolean(call));
	const prefersReducedMotion = useReducedMotion();
	const bodyScrollRef = (0, import_react.useRef)(null);
	const [activeCategory, setActiveCategory] = (0, import_react.useState)("details");
	const [name, setName] = (0, import_react.useState)("");
	const [note, setNote] = (0, import_react.useState)("");
	const [tag, setTag] = (0, import_react.useState)("");
	const [applyTagToContact, setApplyTagToContact] = (0, import_react.useState)(true);
	const [confirmDelete, setConfirmDelete] = (0, import_react.useState)(false);
	const [scheduleAt, setScheduleAt] = (0, import_react.useState)(() => toDateTimeLocalValue(Date.now() + 36e5));
	const [scheduleNote, setScheduleNote] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		if (!call) return;
		const contactProfile = contacts[getContactKey(call.number)];
		setActiveCategory("details");
		setName(call.name ?? "");
		setNote(call.note ?? "");
		setTag(call.tag?.trim() || contactProfile?.tag?.trim() || "");
		setApplyTagToContact(true);
		setConfirmDelete(false);
		setScheduleAt(toDateTimeLocalValue(Date.now() + 36e5));
		setScheduleNote(call.direction === "missed" ? "Return missed call" : "");
	}, [call, contacts]);
	const displayedTags = (0, import_react.useMemo)(() => mergeTagOptions(availableTags, [
		"Follow up",
		"Quoted ETB",
		"Paid",
		"Confirmed",
		"Urgent"
	], tag.trim() ? [tag.trim()] : []), [availableTags, tag]);
	(0, import_react.useEffect)(() => {
		if (!call) return;
		const onKey = (e) => {
			if (e.key === "Escape") onClose();
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [call, onClose]);
	const initialCallProfile = call ? contacts[getContactKey(call.number)] : void 0;
	const initialCallTag = call ? call.tag?.trim() || initialCallProfile?.tag?.trim() || "" : "";
	const initialCallScheduleNote = call?.direction === "missed" ? "Return missed call" : "";
	useBackHandler({
		id: "call-detail-modal",
		active: Boolean(call),
		priority: 50,
		onBack: onClose,
		hasUnsavedChanges: () => Boolean(call && (name !== (call.name ?? "") || note !== (call.note ?? "") || tag !== initialCallTag || scheduleNote !== initialCallScheduleNote)),
		unsavedMessage: "Discard unsaved call note and tag changes?"
	});
	(0, import_react.useEffect)(() => {
		if (bodyScrollRef.current) bodyScrollRef.current.scrollTop = 0;
	}, [activeCategory, call]);
	const categories = [{
		key: "details",
		label: "Details & Tag",
		icon: FileText
	}, {
		key: "schedule",
		label: "Schedule Callback",
		icon: Clock
	}];
	const activeHeading = activeCategory === "details" ? "Edit Contact Tag & Call Note" : "Schedule Follow-up Callback";
	const displayName = call ? formatDisplayNameOrPhone(call.name, call.number) : "";
	const modalContent = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: call && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		initial: { opacity: 0 },
		animate: { opacity: 1 },
		exit: { opacity: 0 },
		transition: { duration: prefersReducedMotion ? .1 : .18 },
		className: "fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#08246B]/55 dark:bg-black/75 p-0 sm:p-4 overscroll-contain",
		onClick: onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
			initial: prefersReducedMotion ? { opacity: 0 } : {
				opacity: 0,
				y: 18,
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
				duration: prefersReducedMotion ? .12 : .22,
				ease: [
					.22,
					1,
					.36,
					1
				]
			},
			className: "w-full sm:max-w-md rounded-t-3xl sm:rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] flex flex-col h-[82dvh] sm:h-[580px] max-h-[90dvh] overflow-hidden shadow-xl",
			onClick: (e) => e.stopPropagation(),
			role: "dialog",
			"aria-modal": "true",
			"aria-label": `Call details for ${displayName}`,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shrink-0 p-5 pb-3.5 border-b border-[#DDE4EA] dark:border-[var(--dark-border)] space-y-3.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between gap-3",
							children: [isHiddenCallerNumber(call.number) ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3 min-w-0 text-left",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactAvatar, {
									name: call.name,
									number: call.number,
									size: "lg"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 space-y-0.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "text-base font-semibold text-[#08246B] dark:text-white leading-snug break-words",
										children: displayName
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)] break-all",
										children: call.number
									})]
								})]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									onClose();
									onOpenContact(call.number);
								},
								className: "flex items-center gap-3 min-w-0 text-left group",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactAvatar, {
									name: call.name,
									number: call.number,
									size: "lg"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 space-y-0.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "text-base font-semibold text-[#08246B] dark:text-white leading-snug break-words group-hover:text-[#FF6A00] transition-colors",
										children: displayName
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)] break-all",
										children: call.number
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1 shrink-0",
								children: [
									!isHiddenCallerNumber(call.number) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											onClose();
											onOpenContact(call.number);
										},
										"aria-label": `Open ${displayName} contact details`,
										className: "min-h-[40px] px-2.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center gap-1 whitespace-nowrap",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, {
											size: 14,
											className: "text-[#FF6A00]"
										}), "Profile"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: onToggleFavorite,
										"aria-label": isFavorite ? "Remove from favourites" : "Add to favourites",
										className: "min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] transition-colors",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, {
											size: 18,
											className: isFavorite ? "text-[#FF6A00] fill-[#FF6A00]" : "text-[#8A93A0] dark:text-[var(--dark-text-secondary)]"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: onClose,
										"aria-label": "Close details",
										className: "min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] transition-colors",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 18 })
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2 text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] border-y border-[#DDE4EA] dark:border-[var(--dark-border)] py-2.5 tabular-nums",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: call.direction === "missed" ? "font-semibold text-[#EF4444] dark:text-[#F28B82]" : call.direction === "rejected" || call.direction === "blocked" ? "font-semibold text-[#64748B] dark:text-[#94A3B8]" : call.direction === "voicemail" ? "font-semibold text-[#8B5CF6] dark:text-[#A78BFA]" : "font-semibold text-[#08246B] dark:text-white",
									children: call.direction === "incoming" ? "Incoming Call" : call.direction === "outgoing" ? "Outgoing Call" : call.direction === "rejected" ? "Rejected Call" : call.direction === "blocked" ? "Blocked Call" : call.direction === "voicemail" ? "Voicemail" : "Missed Call"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"aria-hidden": "true",
									children: "·"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: call.duration > 0 ? formatDuration(call.duration) : "0s" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"aria-hidden": "true",
									children: "·"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatDateTime(call.timestamp) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"aria-hidden": "true",
									children: "·"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [formatEthiopianShort(call.timestamp), " EC"] }),
								call.sim && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"aria-hidden": "true",
									children: "·"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatSimDisplay(call.sim, simLabels) })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"aria-hidden": "true",
									children: "·"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: detectCarrier(call.number) }),
								tag.trim() && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"aria-hidden": "true",
									children: "·"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[#FF6A00] font-medium",
									children: tag.trim()
								})] }),
								call.direction === "outgoing" && call.duration > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"aria-hidden": "true",
									children: "·"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[#FF6A00] font-medium",
									children: formatEtb(estimateCallCostEtb(call, tariffs))
								})] })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryTabs, {
							items: categories,
							activeKey: activeCategory,
							onChange: setActiveCategory,
							ariaLabel: "Call detail categories",
							variant: "inset"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					ref: bodyScrollRef,
					className: "flex-1 min-h-0 overflow-y-auto overscroll-contain p-5",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CategoryPanel, {
						activeKey: activeCategory,
						label: activeHeading,
						transitionStyle: "fade",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "pb-2 border-b border-[#DDE4EA]/70 dark:border-[var(--dark-border)]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-sm font-bold text-[#08246B] dark:text-white",
									children: activeHeading
								})
							}),
							activeCategory === "details" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "block space-y-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
											children: "Contact name"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											value: name,
											onChange: (e) => setName(e.target.value),
											placeholder: "Optional contact name",
											className: "w-full rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-2.5 text-sm text-[#08246B] dark:text-white placeholder:text-[#8A93A0] dark:placeholder:text-[var(--dark-text-muted)] focus:outline-none focus:border-[#FF6A00]"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-center justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-xs font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
													children: "Tag or Call Outcome"
												}), tag.trim() ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "inline-flex items-center gap-1 text-xs font-semibold text-[#FF6A00]",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, {
															size: 12,
															className: "shrink-0"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Selected: ", tag.trim()] }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															onClick: () => setTag(""),
															"aria-label": "Clear selected tag",
															className: "ml-0.5 p-0.5 rounded hover:bg-[#FF6A00]/15",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 12 })
														})
													]
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[11px] text-[#8A93A0] dark:text-[var(--dark-text-muted)]",
													children: "No tag selected"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "flex flex-wrap items-center gap-1.5",
												children: displayedTags.map((preset) => {
													const selected = tag.trim().toLowerCase() === preset.toLowerCase();
													return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => setTag(selected ? "" : preset),
														className: `min-h-[34px] px-2.5 py-1 rounded-lg text-xs font-semibold flex items-center gap-1 whitespace-nowrap ${selected ? "bg-[#FF6A00] text-white" : "bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:border-[#FF6A00]"}`,
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, {
																size: 11,
																className: "shrink-0"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: preset }),
															selected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
																size: 11,
																className: "shrink-0"
															})
														]
													}, preset);
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "text",
													value: tag,
													"aria-label": "Custom tag name",
													onChange: (e) => setTag(e.target.value),
													onKeyDown: (e) => {
														if (e.key === "Enter" && tag.trim()) {
															e.preventDefault();
															const saved = addCustomTag(tag);
															if (saved) setTag(saved);
														}
													},
													placeholder: "Type custom tag (e.g. Graphics Designer)...",
													className: "flex-1 min-w-0 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-2.5 text-xs text-[#08246B] dark:text-white placeholder:text-[#8A93A0] dark:placeholder:text-[var(--dark-text-muted)] focus:outline-none focus:border-[#FF6A00]"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													disabled: !tag.trim(),
													onClick: () => {
														const saved = addCustomTag(tag);
														if (saved) {
															setTag(saved);
															showNotice(`Tag "${saved}" added. Tap Save to apply.`);
														}
													},
													className: "min-h-[38px] px-3 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] disabled:opacity-45 text-xs font-semibold text-[#FF6A00] hover:border-[#FF6A00] flex items-center gap-1 whitespace-nowrap shrink-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { size: 13 }), "Add tag"]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "flex items-center gap-2 pt-0.5 cursor-pointer select-none",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "checkbox",
													checked: applyTagToContact,
													onChange: (e) => setApplyTagToContact(e.target.checked),
													className: "w-4 h-4 accent-[#FF6A00] rounded"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
													children: "Apply tag to contact profile & all calls from this number"
												})]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "block space-y-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
											children: "Note"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
											rows: 2,
											value: note,
											onChange: (e) => setNote(e.target.value),
											placeholder: "Add call notes...",
											className: "w-full rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-2 text-sm text-[#08246B] dark:text-white placeholder:text-[#8A93A0] dark:placeholder:text-[var(--dark-text-muted)] focus:outline-none focus:border-[#FF6A00] resize-none"
										})]
									})
								]
							}),
							activeCategory === "schedule" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-4 space-y-3.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5 text-xs font-semibold text-[#08246B] dark:text-white",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {
											size: 14,
											className: "text-[#FF6A00]"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: call.direction === "missed" ? "Callback reminder" : "Schedule follow-up call" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SimpleScheduleTimePicker, {
										value: scheduleAt,
										onChange: setScheduleAt,
										variant: "surface",
										ariaLabel: "Callback date and time",
										resetKey: call.id
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: scheduleNote,
										onChange: (e) => setScheduleNote(e.target.value),
										placeholder: "Note or topic (optional)",
										"aria-label": "Callback topic",
										className: "w-full min-h-[42px] rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-2 text-xs text-[#08246B] dark:text-white"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => {
											const parsed = parseDateTimeLocalValue(scheduleAt);
											if (Number.isNaN(parsed)) return;
											scheduleCall({
												number: call.number,
												name: name.trim() || call.name,
												scheduledFor: parsed,
												note: scheduleNote.trim() || (call.direction === "missed" ? "Return missed call" : null),
												sourceCallId: call.direction === "missed" ? call.id : null
											});
											onClose();
										},
										className: "w-full min-h-[44px] px-4 py-2 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-white text-xs font-semibold whitespace-nowrap",
										children: "Schedule Call"
									})
								]
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shrink-0 flex flex-wrap items-center justify-between gap-2 px-5 pt-3.5 pb-[calc(0.875rem+var(--ca-inset-bottom))] sm:pb-3.5 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F5F7FA]/80 dark:bg-[var(--dark-canvas)]/70",
					children: [!confirmDelete ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setConfirmDelete(true),
						className: "min-h-[44px] px-3 py-2 rounded-xl text-xs font-medium text-[#DC2626] dark:text-[#F28B82] hover:bg-[#DC2626]/10 flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { size: 15 }), "Delete"]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onDelete,
						className: "min-h-[44px] px-3 py-2 rounded-xl text-xs font-semibold bg-[#DC2626] text-white whitespace-nowrap shrink-0",
						children: "Confirm delete"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 ml-auto",
						children: [!isHiddenCallerNumber(call.number) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onCallBack,
							className: "min-h-[44px] px-4 py-2 rounded-xl text-xs font-semibold border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { size: 15 }), "Call back"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								const cleanTag = tag.trim() || null;
								if (cleanTag) addCustomTag(cleanTag);
								onSave({
									name: name.trim() || null,
									note: note.trim() || null,
									tag: cleanTag
								}, { applyTagToContact });
								onClose();
							},
							className: "min-h-[44px] px-5 py-2 rounded-xl text-xs font-semibold bg-[#FF6A00] hover:bg-[#E65F00] text-white whitespace-nowrap shrink-0 transition-colors",
							children: "Save"
						})]
					})]
				})
			]
		}, "call-detail-dialog")
	}, "call-detail-backdrop") });
	if (typeof document === "undefined") return modalContent;
	return (0, import_react_dom.createPortal)(modalContent, document.body);
}
export { CallDetailModal };
