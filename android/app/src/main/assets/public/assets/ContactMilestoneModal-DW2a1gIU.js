import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { An as require_react, Cn as Award, F as ShieldCheck, Gt as Download, It as Flame, R as Share2, n as X, sn as Check, v as Trophy } from "./vendor-icons-DkXSjauP.js";
import { n as require_react_dom } from "./vendor-react-DJT9Yrwq.js";
import { f as require_jsx_runtime, t as motion } from "./vendor-motion-TnwEVXu1.js";
import { n as AnimatePresence, t as useReducedMotion } from "./use-reduced-motion-CelCPAVA.js";
import { D as formatDisplayNameOrPhone, Dn as triggerHaptic, G as getContactKey, n as useCalls } from "./CallsContext-DgoWYCJ-.js";
import { a as looksLikePhoneNumber, i as formatMilestoneDateRange, n as downloadMilestoneCardPng, o as shareMilestoneCardImage, r as drawMilestoneCardCanvas } from "./milestoneShare-3j2BPIJG.js";
import { r as useBackHandler } from "./backNavigation-CCWT4frs.js";
import { t as useLockBodyScroll } from "./useLockBodyScroll-DsbGnCTG.js";
// src/components/ContactMilestoneModal.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_react_dom = require_react_dom();
var import_jsx_runtime = require_jsx_runtime();
function ContactMilestoneModal({ milestone, onClose }) {
	useLockBodyScroll(Boolean(milestone));
	const prefersReducedMotion = useReducedMotion();
	const { calls, contactStatuses, contacts, showNotice } = useCalls();
	const [includeName, setIncludeName] = (0, import_react.useState)(true);
	const [nickname, setNickname] = (0, import_react.useState)("");
	const [sharing, setSharing] = (0, import_react.useState)(false);
	const [saving, setSaving] = (0, import_react.useState)(false);
	const canvasRef = (0, import_react.useRef)(null);
	const contactStatus = milestone ? contactStatuses[milestone.contactKey] ?? null : null;
	const contactProfile = milestone ? contacts[milestone.contactKey] ?? null : null;
	const { totalDurationSeconds, dateRangeLabel, latestCallName } = (0, import_react.useMemo)(() => {
		if (!milestone) return {
			totalDurationSeconds: 0,
			dateRangeLabel: "",
			latestCallName: ""
		};
		let durationSum = 0;
		let minTs = null;
		let maxTs = null;
		let newestNamedTs = -1;
		let foundCallName = "";
		for (const call of calls) {
			if (getContactKey(call.number) !== milestone.contactKey) continue;
			durationSum += Math.max(0, call.duration);
			if (minTs === null || call.timestamp < minTs) minTs = call.timestamp;
			if (maxTs === null || call.timestamp > maxTs) maxTs = call.timestamp;
			const trimmedName = call.name?.trim() ?? "";
			if (trimmedName && !looksLikePhoneNumber(trimmedName) && call.timestamp > newestNamedTs) {
				newestNamedTs = call.timestamp;
				foundCallName = trimmedName;
			}
		}
		return {
			totalDurationSeconds: durationSum,
			dateRangeLabel: formatMilestoneDateRange(minTs, maxTs, milestone.streakStartDate, milestone.reachedDate),
			latestCallName: foundCallName
		};
	}, [calls, milestone]);
	const relationshipTag = (0, import_react.useMemo)(() => {
		return (contactProfile?.tag || contactStatus?.tag || "").trim();
	}, [contactProfile?.tag, contactStatus?.tag]);
	const rawSavedName = (0, import_react.useMemo)(() => {
		const candidate = (contactProfile?.name || contactStatus?.displayName || latestCallName || "").trim();
		if (!candidate || looksLikePhoneNumber(candidate)) return "";
		return candidate;
	}, [
		contactProfile?.name,
		contactStatus?.displayName,
		latestCallName
	]);
	const headerContactLabel = (0, import_react.useMemo)(() => {
		if (!milestone) return "";
		const rawDisplay = contactProfile?.name || contactStatus?.displayName || latestCallName || milestone.contactKey;
		const rawNum = contactProfile?.number || contactStatus?.number || milestone.contactKey;
		return formatDisplayNameOrPhone(rawDisplay, rawNum);
	}, [
		contactProfile?.name,
		contactProfile?.number,
		contactStatus?.displayName,
		contactStatus?.number,
		latestCallName,
		milestone
	]);
	(0, import_react.useEffect)(() => {
		if (!milestone) return;
		setIncludeName(true);
		setNickname("");
	}, [milestone?.id]);
	(0, import_react.useEffect)(() => {
		if (!milestone) return;
		const onKey = (e) => {
			if (e.key === "Escape") onClose();
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [milestone, onClose]);
	useBackHandler({
		id: "contact-milestone-modal",
		active: Boolean(milestone),
		priority: 75,
		onBack: onClose
	});
	const isStreakOnly = Boolean(milestone?.badgeId.startsWith("streak-"));
	(0, import_react.useEffect)(() => {
		if (!milestone || !canvasRef.current) return;
		drawMilestoneCardCanvas(canvasRef.current, {
			milestoneDays: milestone.days,
			milestoneTitle: milestone.badgeTitle,
			reachedDate: milestone.reachedDate,
			pointsAwarded: milestone.points,
			includeName,
			contactName: rawSavedName,
			nickname,
			relationshipTag,
			totalDurationSeconds,
			dateRangeLabel,
			isStreakOnly
		});
	}, [
		milestone,
		includeName,
		rawSavedName,
		nickname,
		relationshipTag,
		totalDurationSeconds,
		dateRangeLabel,
		isStreakOnly
	]);
	const handleShare = async () => {
		if (!milestone || !canvasRef.current || sharing) return;
		triggerHaptic("tap");
		setSharing(true);
		try {
			drawMilestoneCardCanvas(canvasRef.current, {
				milestoneDays: milestone.days,
				milestoneTitle: milestone.badgeTitle,
				reachedDate: milestone.reachedDate,
				pointsAwarded: milestone.points,
				includeName,
				contactName: rawSavedName,
				nickname,
				relationshipTag,
				totalDurationSeconds,
				dateRangeLabel,
				isStreakOnly
			});
			const filename = `call-analyzer-${milestone.days}d-milestone.png`;
			const result = await shareMilestoneCardImage(canvasRef.current, {
				filename,
				title: `${milestone.badgeTitle} — ${milestone.days} Days`,
				text: `Unlocked ${milestone.badgeTitle} (${milestone.days} consecutive days, +${milestone.points} pts) on Call Analyzer - ETH.`
			});
			if (result === "capacitor-share" || result === "web-share") showNotice("Milestone card shared.", "success");
			else if (result === "downloaded") showNotice("Milestone card PNG saved.", "success");
		} catch {
			showNotice("Could not share milestone card.");
		} finally {
			setSharing(false);
		}
	};
	const handleDownload = async () => {
		if (!milestone || !canvasRef.current || saving) return;
		triggerHaptic("tap");
		setSaving(true);
		try {
			drawMilestoneCardCanvas(canvasRef.current, {
				milestoneDays: milestone.days,
				milestoneTitle: milestone.badgeTitle,
				reachedDate: milestone.reachedDate,
				pointsAwarded: milestone.points,
				includeName,
				contactName: rawSavedName,
				nickname,
				relationshipTag,
				totalDurationSeconds,
				dateRangeLabel,
				isStreakOnly
			});
			const delivery = await downloadMilestoneCardPng(canvasRef.current, `call-analyzer-${milestone.days}d-milestone.png`);
			showNotice(delivery === "native" ? "PNG saved to Pictures/Call Analyzer - ETH." : "Milestone card image saved.", "success");
		} catch {
			showNotice("Could not save milestone card image.", "warning");
		} finally {
			setSaving(false);
		}
	};
	const canIncludeRealName = Boolean(rawSavedName);
	const modalContent = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: milestone && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		initial: { opacity: 0 },
		animate: { opacity: 1 },
		exit: { opacity: 0 },
		transition: { duration: prefersReducedMotion ? .1 : .16 },
		onClick: onClose,
		className: "fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-[#08246B]/60 dark:bg-black/75 p-0 sm:p-4 overscroll-contain",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
			initial: prefersReducedMotion ? { opacity: 0 } : {
				opacity: 0,
				y: 20,
				scale: .97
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
			"aria-label": `${milestone.badgeTitle} celebration`,
			className: "w-full sm:max-w-lg rounded-t-3xl sm:rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] flex flex-col max-h-[90vh] max-h-[90dvh] overflow-hidden shadow-2xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-4 sm:px-5 py-3.5 sm:py-4 border-b border-[#DDE4EA] dark:border-[var(--dark-border)] flex items-center justify-between gap-3 shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3 min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-11 h-11 rounded-2xl bg-[#FFF0E6] dark:bg-[#FF6A00]/20 text-[#FF6A00] flex items-center justify-center shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { size: 21 })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] font-semibold text-[#FF6A00] tabular-nums leading-snug break-words",
								children: [
									milestone.days,
									"-Day Streak",
									isStreakOnly ? "" : " Milestone",
									" · ",
									dateRangeLabel || milestone.reachedDate
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "text-base font-bold text-[#08246B] dark:text-white leading-snug break-words",
								children: [
									"You made ",
									milestone.days,
									" ",
									milestone.days === 1 ? "day" : "days",
									"!"
								]
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						"aria-label": "Close milestone celebration",
						className: "min-h-[44px] min-w-[44px] rounded-xl text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center justify-center shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 18 })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-4 sm:p-5 overflow-y-auto overscroll-contain touch-pan-y [-webkit-overflow-scrolling:touch] space-y-4 flex-1 min-h-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-3 pb-3 border-b border-[#DDE4EA] dark:border-[var(--dark-border)]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 space-y-0.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-bold text-[#08246B] dark:text-white leading-snug break-words",
									children: milestone.badgeTitle
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-words",
									children: ["Status with ", headerContactLabel]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-right shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-sm font-mono font-bold tabular-nums text-[#FF6A00] flex items-center justify-end gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { size: 14 }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										"+",
										milestone.points,
										" pts"
									] })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] text-[#10B981] font-semibold flex items-center justify-end gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { size: 12 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isStreakOnly ? "Call streak" : "Badge unlocked" })]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2 text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold text-[#08246B] dark:text-white",
									children: "Share Card Preview"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] flex items-center gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {
										size: 12,
										className: "text-[#10B981] shrink-0"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Phone number never shown" })]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "rounded-2xl overflow-hidden border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#0D1B3E] flex items-center justify-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
									ref: canvasRef,
									className: "w-full max-w-[260px] sm:max-w-[300px] aspect-square block",
									"aria-label": `${milestone.badgeTitle} share card preview`
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3 pt-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-semibold text-[#08246B] dark:text-white",
										children: "Include name"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
										children: !rawSavedName ? "No saved contact name — using tag or nickname instead" : "Picked by default — toggle off to hide the contact name"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									role: "switch",
									"aria-checked": includeName,
									"aria-label": "Include contact name on share card",
									disabled: !canIncludeRealName,
									onClick: () => {
										triggerHaptic("tap");
										setIncludeName((prev) => !prev);
									},
									className: `relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors disabled:opacity-45 ${includeName && canIncludeRealName ? "bg-[#FF6A00]" : "bg-[#DDE4EA] dark:bg-[var(--dark-border)]"}`,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${includeName && canIncludeRealName ? "translate-x-6" : "translate-x-1"}` })
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
									children: "Nickname or relationship label (optional)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									maxLength: 36,
									value: nickname,
									onChange: (e) => setNickname(e.target.value),
									placeholder: relationshipTag ? `${relationshipTag} Connection` : "e.g. Best Friend, Mom, Team Partner",
									className: "w-full min-h-[42px] px-3 py-2 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white placeholder:text-[#8A93A0] focus:outline-none focus:border-[#FF6A00]"
								})]
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-4 sm:px-5 pt-3.5 pb-[calc(1.25rem+var(--ca-inset-bottom))] sm:pb-4 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F5F7FA]/90 dark:bg-[var(--dark-canvas)]/85 grid grid-cols-3 gap-2 sm:flex sm:items-center sm:justify-between shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						disabled: saving,
						onClick: () => void handleDownload(),
						className: "min-h-[44px] px-2.5 sm:px-3.5 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-xs font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] disabled:opacity-50 flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 transition-colors",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
							size: 14,
							className: "text-[#FF6A00] shrink-0"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: saving ? "Saving…" : "Save PNG" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "contents sm:flex sm:items-center sm:gap-2 sm:ml-auto",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onClose,
							className: "min-h-[44px] px-2.5 sm:px-3.5 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
								size: 14,
								className: "shrink-0"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Done" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: sharing,
							onClick: () => void handleShare(),
							className: "min-h-[44px] px-2.5 sm:px-4 py-2 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] disabled:opacity-50 text-xs font-semibold text-white flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, {
								size: 14,
								className: "shrink-0"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: sharing ? "Sharing…" : "Share Card" })]
						})]
					})]
				})
			]
		}, "contact-milestone-dialog")
	}, "contact-milestone-backdrop") });
	if (typeof document === "undefined") return modalContent;
	return (0, import_react_dom.createPortal)(modalContent, document.body);
}
export { ContactMilestoneModal };
