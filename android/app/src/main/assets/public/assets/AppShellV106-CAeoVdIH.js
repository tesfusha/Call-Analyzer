import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { $ as PhoneIncoming, An as require_react, F as ShieldCheck, H as Search, M as SlidersHorizontal, Q as PhoneMissed, W as RefreshCw, X as PhoneOutgoing, Y as Phone, Z as PhoneOff, dn as Calendar, en as CircleQuestionMark, g as Upload, l as Voicemail, ln as ChartColumn, n as X, p as UserPlus, u as Users, vt as LogIn, yn as Bell, yt as Lock, z as Settings } from "./vendor-icons-DkXSjauP.js";
import { AdminTab } from "./AdminTab-CxeaB6VR.js";
import { A as ContactAvatar, F as BroadcastBanners, O as ImportPreviewModal, V as BrandLogo, x as DarkModeToggle } from "./index-6dL4IE0d.js";
import { EthiopianCalendarView } from "./EthiopianCalendarView-jCoVDUEb.js";
import { t as SettingsTab } from "./SettingsTab-Bf7CkpRU.js";
import { D as formatDisplayNameOrPhone, E as unreturnedMissedCalls, St as formatTime, _t as dayKey, c as parseBackupImport, n as useCalls, s as buildImportPreview, tt as readUploadedTextFile, un as hasNativeCallLogSyncPlugin, vt as dayLabel, xt as formatDuration, yt as firstGraphemes } from "./CallsContext-DgoWYCJ-.js";
import { f as require_jsx_runtime } from "./vendor-motion-TnwEVXu1.js";
import { n as InsightsViewV106, t as PeopleViewV106 } from "./PeopleViewV106-D7oMZ8S3.js";
// src/preview/v106/CallsHomeV106.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function DirectionMark({ direction }) {
	if (direction === "incoming") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneIncoming, {
		size: 13,
		className: "text-[#2563EB] dark:text-[#60A5FA] shrink-0"
	});
	if (direction === "outgoing") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneOutgoing, {
		size: 13,
		className: "text-[#E45A0D] dark:text-[#F4762C] shrink-0"
	});
	if (direction === "missed") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneMissed, {
		size: 13,
		className: "text-[#DC2626] dark:text-[#F87171] shrink-0"
	});
	if (direction === "voicemail") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Voicemail, {
		size: 13,
		className: "text-[#7C3AED] dark:text-[#A78BFA] shrink-0"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneOff, {
		size: 13,
		className: "text-[#626874] dark:text-[#989EA9] shrink-0"
	});
}
function directionWord(direction) {
	if (direction === "incoming") return "Incoming";
	if (direction === "outgoing") return "Outgoing";
	if (direction === "missed") return "Missed";
	if (direction === "rejected") return "Declined";
	if (direction === "blocked") return "Blocked";
	return "Voicemail";
}
function CallsHomeV106({ onSelectCall, onSelectContact, onCallBack, onOpenReminders }) {
	const { calls, contacts, availableTags, scheduledCalls, favorites, dismissedMissedIds, simLabels, authUser, cachedSession, openAuthPrompt, syncPhoneCalls, importBackupPackage, showNotice } = useCalls();
	const activeAccount = authUser ?? (cachedSession?.emailVerified ? cachedSession : null);
	const [query, setQuery] = (0, import_react.useState)("");
	const [quickFilter, setQuickFilter] = (0, import_react.useState)("all");
	const [simFilter, setSimFilter] = (0, import_react.useState)("all");
	const [directionFilter, setDirectionFilter] = (0, import_react.useState)("all");
	const [sortBy, setSortBy] = (0, import_react.useState)("newest");
	const [filterSheetOpen, setFilterSheetOpen] = (0, import_react.useState)(false);
	const [visibleCount, setVisibleCount] = (0, import_react.useState)(60);
	const [syncing, setSyncing] = (0, import_react.useState)(false);
	const [pendingImport, setPendingImport] = (0, import_react.useState)(null);
	const fileInputRef = (0, import_react.useRef)(null);
	const isNativeAndroid = hasNativeCallLogSyncPlugin();
	const unreturnedMissed = (0, import_react.useMemo)(() => unreturnedMissedCalls(calls, dismissedMissedIds), [calls, dismissedMissedIds]);
	const activeAdvancedCount = (simFilter !== "all" ? 1 : 0) + (directionFilter !== "all" ? 1 : 0) + (sortBy !== "newest" ? 1 : 0);
	const filteredCalls = (0, import_react.useMemo)(() => {
		const q = query.trim().toLowerCase();
		const list = calls.filter((call) => {
			if (quickFilter === "missed" && call.direction !== "missed") return false;
			if (quickFilter === "vip" && !favorites.has(call.number)) return false;
			if (simFilter !== "all" && call.sim !== simFilter) return false;
			if (directionFilter !== "all" && call.direction !== directionFilter) return false;
			if (q) {
				if (!`${call.name ?? ""} ${call.number} ${call.note ?? ""} ${call.tag ?? ""}`.toLowerCase().includes(q)) return false;
			}
			return true;
		});
		if (sortBy === "longest") return [...list].sort((a, b) => b.duration - a.duration || b.timestamp - a.timestamp);
		return [...list].sort((a, b) => b.timestamp - a.timestamp);
	}, [
		calls,
		query,
		quickFilter,
		simFilter,
		directionFilter,
		sortBy,
		favorites
	]);
	const grouped = (0, import_react.useMemo)(() => {
		const slice = filteredCalls.slice(0, visibleCount);
		if (sortBy === "longest") return slice.length > 0 ? [{
			key: "longest",
			label: "Longest calls first",
			items: slice
		}] : [];
		const now = /* @__PURE__ */ new Date();
		const groups = [];
		const byDay = /* @__PURE__ */ new Map();
		for (const call of slice) {
			const k = dayKey(call.timestamp);
			let grp = byDay.get(k);
			if (!grp) {
				grp = {
					key: k,
					label: dayLabel(call.timestamp, now),
					items: []
				};
				byDay.set(k, grp);
				groups.push(grp);
			}
			grp.items.push(call);
		}
		return groups;
	}, [
		filteredCalls,
		visibleCount,
		sortBy
	]);
	const handleSync = async () => {
		if (syncing) return;
		setSyncing(true);
		try {
			await syncPhoneCalls({ fullResync: false });
		} finally {
			setSyncing(false);
		}
	};
	const handleImportFile = async (file) => {
		if (!file) return;
		if (!activeAccount) {
			openAuthPrompt("signin", "Sign in to import your call history.");
			return;
		}
		try {
			const text = await readUploadedTextFile(file);
			const parsed = parseBackupImport(text, file.name);
			if (parsed.calls.length === 0 && parsed.contacts.length === 0) {
				showNotice("No valid calls found in that file.");
				return;
			}
			const preview = buildImportPreview(file.name, parsed, {
				calls,
				contacts,
				availableTags,
				scheduledCalls
			});
			setPendingImport({
				pkg: parsed,
				preview
			});
		} catch (err) {
			showNotice(err instanceof Error ? err.message : "Could not read that file.");
		}
	};
	const resetFilters = () => {
		setSimFilter("all");
		setDirectionFilter("all");
		setSortBy("newest");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-2xl font-bold tracking-tight text-[#14161A] dark:text-[#F4F4F1]",
						style: { fontFamily: "\"Bricolage Grotesque\", \"Plus Jakarta Sans\", sans-serif" },
						children: "Calls"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-[#626874] dark:text-[#989EA9] tabular-nums",
						children: calls.length === 0 ? "Ready to sync or import" : `${calls.length.toLocaleString()} saved calls`
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex items-center gap-2 shrink-0",
					children: isNativeAndroid ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: handleSync,
						disabled: syncing,
						className: "min-h-[40px] px-4 rounded-xl bg-[#14161A] dark:bg-[#F4F4F1] text-white dark:text-[#14161A] text-xs font-semibold flex items-center gap-2 whitespace-nowrap hover:opacity-90 disabled:opacity-60 transition-opacity",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
							size: 14,
							className: syncing ? "animate-spin" : ""
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: syncing ? "Syncing…" : "Sync phone" })]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						ref: fileInputRef,
						type: "file",
						accept: ".csv,.json,.txt",
						className: "hidden",
						onChange: (e) => {
							const f = e.target.files?.[0] ?? null;
							e.target.value = "";
							handleImportFile(f);
						}
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => fileInputRef.current?.click(),
						className: "min-h-[40px] px-4 rounded-xl bg-[#14161A] dark:bg-[#F4F4F1] text-white dark:text-[#14161A] text-xs font-semibold flex items-center gap-2 whitespace-nowrap hover:opacity-90 transition-opacity",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { size: 14 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Import file" })]
					})] })
				})]
			}),
			unreturnedMissed.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl bg-white dark:bg-[#15181D] border border-[#E5E2DC] dark:border-white/[0.08] px-4 py-3.5 flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3 min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-9 h-9 rounded-full bg-[#FEF2F2] dark:bg-[#DC2626]/15 text-[#DC2626] dark:text-[#F87171] flex items-center justify-center shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { size: 16 })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm font-semibold text-[#14161A] dark:text-[#F4F4F1] truncate",
							children: [
								unreturnedMissed.length,
								" missed ",
								unreturnedMissed.length === 1 ? "call" : "calls",
								" to return"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-[#626874] dark:text-[#989EA9] truncate",
							children: ["Latest: ", formatDisplayNameOrPhone(unreturnedMissed[0].name, unreturnedMissed[0].number)]
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => onCallBack(unreturnedMissed[0].number),
						className: "min-h-[38px] px-3.5 rounded-xl bg-[#E45A0D] hover:bg-[#C94D09] text-white text-xs font-semibold whitespace-nowrap transition-colors",
						children: "Call back"
					}), unreturnedMissed.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onOpenReminders,
						className: "min-h-[38px] px-3 rounded-xl text-xs font-medium text-[#626874] dark:text-[#989EA9] hover:text-[#14161A] dark:hover:text-[#F4F4F1] whitespace-nowrap",
						children: "See all"
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative flex-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
								size: 16,
								className: "pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8B92A0]"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "search",
								value: query,
								onChange: (e) => setQuery(e.target.value),
								placeholder: "Search name, number, or note…",
								"aria-label": "Search calls",
								className: "w-full h-11 pl-10 pr-9 rounded-xl bg-white dark:bg-[#15181D] border border-[#E5E2DC] dark:border-white/[0.08] text-sm text-[#14161A] dark:text-[#F4F4F1] placeholder:text-[#8B92A0] focus:outline-none focus:border-[#E45A0D]"
							}),
							query && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setQuery(""),
								"aria-label": "Clear search",
								className: "absolute right-2.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-lg text-[#8B92A0] hover:text-[#14161A] dark:hover:text-white flex items-center justify-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 14 })
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setFilterSheetOpen(true),
						"aria-label": "More filters",
						className: `h-11 px-3.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap transition-colors ${activeAdvancedCount > 0 ? "border-[#E45A0D] bg-[#FFF5EE] dark:bg-[#E45A0D]/15 text-[#E45A0D] dark:text-[#F4762C]" : "border-[#E5E2DC] dark:border-white/[0.08] bg-white dark:bg-[#15181D] text-[#14161A] dark:text-[#F4F4F1] hover:border-[#C8C3B8]"}`,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, { size: 15 }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Filter" }),
							activeAdvancedCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-mono tabular-nums",
								children: [
									"(",
									activeAdvancedCount,
									")"
								]
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						role: "group",
						"aria-label": "Quick call filter",
						className: "inline-flex items-center gap-1 p-1 rounded-xl bg-[#EDEBE6] dark:bg-[#15181D]",
						children: [
							{
								key: "all",
								label: "All calls"
							},
							{
								key: "missed",
								label: "Missed"
							},
							{
								key: "vip",
								label: "VIP"
							}
						].map((item) => {
							const active = quickFilter === item.key;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									setQuickFilter(item.key);
									setVisibleCount(60);
								},
								className: `min-h-[34px] px-3.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${active ? "bg-white dark:bg-[#232730] text-[#14161A] dark:text-[#F4F4F1] shadow-xs" : "text-[#626874] dark:text-[#989EA9] hover:text-[#14161A] dark:hover:text-[#F4F4F1]"}`,
								children: item.label
							}, item.key);
						})
					}), activeAdvancedCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: resetFilters,
						className: "text-xs font-medium text-[#E45A0D] dark:text-[#F4762C] hover:underline whitespace-nowrap",
						children: "Reset filters"
					})]
				})]
			}),
			calls.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl bg-white dark:bg-[#15181D] border border-[#E5E2DC] dark:border-white/[0.08] p-10 text-center space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-base font-semibold text-[#14161A] dark:text-[#F4F4F1]",
					children: "Your call history is empty"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-[#626874] dark:text-[#989EA9] max-w-sm mx-auto",
					children: isNativeAndroid ? "Tap Sync phone above to load your Android call log privately on this device." : "Import a CSV, JSON, or TXT call file to see your history, talk-time trends, and top callers."
				})]
			}) : grouped.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl bg-white dark:bg-[#15181D] border border-[#E5E2DC] dark:border-white/[0.08] p-8 text-center space-y-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-semibold text-[#14161A] dark:text-[#F4F4F1]",
					children: "No matching calls"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-[#626874] dark:text-[#989EA9]",
					children: "Try clearing your search or switching back to All calls."
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-5",
				children: [grouped.map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between px-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-xs font-semibold text-[#626874] dark:text-[#989EA9]",
							children: group.label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[11px] font-mono tabular-nums text-[#8B92A0]",
							children: group.items.length
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "rounded-2xl bg-white dark:bg-[#15181D] border border-[#E5E2DC] dark:border-white/[0.08] divide-y divide-[#F0EEE9] dark:divide-white/[0.06] overflow-hidden",
						children: group.items.map((call) => {
							const displayName = formatDisplayNameOrPhone(call.name, call.number);
							const isMissed = call.direction === "missed";
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3 px-4 py-3 hover:bg-[#FAF9F6] dark:hover:bg-white/[0.02] transition-colors",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => onSelectContact(call.number),
										"aria-label": `Open profile for ${displayName}`,
										className: "rounded-full shrink-0 transition-transform active:scale-95",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactAvatar, {
											name: call.name,
											number: call.number,
											size: "md"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => onSelectCall(call),
										className: "flex-1 min-w-0 text-left py-0.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: `text-sm font-semibold truncate ${isMissed ? "text-[#DC2626] dark:text-[#F87171]" : "text-[#14161A] dark:text-[#F4F4F1]"}`,
											children: displayName
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-0.5 flex items-center gap-1.5 text-xs text-[#626874] dark:text-[#989EA9] truncate",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DirectionMark, { direction: call.direction }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: directionWord(call.direction) }),
												call.duration > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													"aria-hidden": "true",
													children: "·"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-mono tabular-nums",
													children: formatDuration(call.duration)
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													"aria-hidden": "true",
													children: "·"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-mono tabular-nums",
													children: formatTime(call.timestamp)
												})
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => onCallBack(call.number),
										"aria-label": `Call ${displayName}`,
										className: "w-11 h-11 rounded-full text-[#626874] dark:text-[#989EA9] hover:text-[#E45A0D] dark:hover:text-[#F4762C] hover:bg-[#FFF5EE] dark:hover:bg-[#E45A0D]/12 flex items-center justify-center shrink-0 transition-colors",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { size: 17 })
									})
								]
							}, call.id);
						})
					})]
				}, group.key)), filteredCalls.length > visibleCount && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-center pt-1",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setVisibleCount((c) => c + 80),
						className: "min-h-[42px] px-5 rounded-xl border border-[#E5E2DC] dark:border-white/[0.1] bg-white dark:bg-[#15181D] text-xs font-semibold text-[#14161A] dark:text-[#F4F4F1] hover:border-[#E45A0D] transition-colors",
						children: [
							"Show more (",
							filteredCalls.length - visibleCount,
							" remaining)"
						]
					})
				})]
			}),
			filterSheetOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 bg-black/55 flex items-end sm:items-center justify-center",
				onClick: () => setFilterSheetOpen(false),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					role: "dialog",
					"aria-modal": "true",
					"aria-label": "Filter calls",
					onClick: (e) => e.stopPropagation(),
					className: "w-full sm:max-w-md rounded-t-3xl sm:rounded-2xl bg-white dark:bg-[#15181D] border-t sm:border border-[#E5E2DC] dark:border-white/[0.1] p-5 pb-[calc(1.5rem+var(--ca-inset-bottom))] sm:pb-5 space-y-5 shadow-2xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sm:hidden w-10 h-1 rounded-full bg-[#D5D2CA] dark:bg-white/20 mx-auto -mt-1 mb-2" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-base font-bold text-[#14161A] dark:text-[#F4F4F1]",
								children: "Filter calls"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setFilterSheetOpen(false),
								"aria-label": "Close filter sheet",
								className: "w-9 h-9 rounded-xl text-[#626874] dark:text-[#989EA9] hover:bg-[#F2F0EC] dark:hover:bg-white/[0.06] flex items-center justify-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 16 })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-medium text-[#626874] dark:text-[#989EA9]",
										children: "SIM card"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-3 gap-2",
										children: [
											{
												key: "all",
												label: "Both SIMs"
											},
											{
												key: "SIM 1",
												label: simLabels.sim1Label || "SIM 1"
											},
											{
												key: "SIM 2",
												label: simLabels.sim2Label || "SIM 2"
											}
										].map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setSimFilter(opt.key),
											className: `min-h-[40px] px-3 rounded-xl border text-xs font-medium truncate transition-colors ${simFilter === opt.key ? "border-[#E45A0D] bg-[#FFF5EE] dark:bg-[#E45A0D]/15 text-[#E45A0D] dark:text-[#F4762C]" : "border-[#E5E2DC] dark:border-white/[0.08] text-[#14161A] dark:text-[#F4F4F1]"}`,
											children: opt.label
										}, opt.key))
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-medium text-[#626874] dark:text-[#989EA9]",
										children: "Call type"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-2 sm:grid-cols-4 gap-2",
										children: [
											{
												key: "all",
												label: "Any"
											},
											{
												key: "incoming",
												label: "Incoming"
											},
											{
												key: "outgoing",
												label: "Outgoing"
											},
											{
												key: "missed",
												label: "Missed"
											}
										].map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setDirectionFilter(opt.key),
											className: `min-h-[40px] px-3 rounded-xl border text-xs font-medium transition-colors ${directionFilter === opt.key ? "border-[#E45A0D] bg-[#FFF5EE] dark:bg-[#E45A0D]/15 text-[#E45A0D] dark:text-[#F4762C]" : "border-[#E5E2DC] dark:border-white/[0.08] text-[#14161A] dark:text-[#F4F4F1]"}`,
											children: opt.label
										}, opt.key))
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-medium text-[#626874] dark:text-[#989EA9]",
										children: "Sort order"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-2 gap-2",
										children: [{
											key: "newest",
											label: "Most recent"
										}, {
											key: "longest",
											label: "Longest calls"
										}].map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setSortBy(opt.key),
											className: `min-h-[40px] px-3 rounded-xl border text-xs font-medium transition-colors ${sortBy === opt.key ? "border-[#E45A0D] bg-[#FFF5EE] dark:bg-[#E45A0D]/15 text-[#E45A0D] dark:text-[#F4762C]" : "border-[#E5E2DC] dark:border-white/[0.08] text-[#14161A] dark:text-[#F4F4F1]"}`,
											children: opt.label
										}, opt.key))
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2.5 pt-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: resetFilters,
								className: "flex-1 min-h-[44px] rounded-xl border border-[#E5E2DC] dark:border-white/[0.1] text-xs font-semibold text-[#14161A] dark:text-[#F4F4F1]",
								children: "Reset"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setFilterSheetOpen(false),
								className: "flex-1 min-h-[44px] rounded-xl bg-[#14161A] dark:bg-[#F4F4F1] text-white dark:text-[#14161A] text-xs font-semibold",
								children: [
									"Apply (",
									filteredCalls.length,
									")"
								]
							})]
						})
					]
				})
			}),
			pendingImport && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImportPreviewModal, {
				pending: pendingImport,
				onClose: () => setPendingImport(null),
				onConfirm: () => {
					importBackupPackage(pendingImport.pkg);
					setPendingImport(null);
				}
			})
		]
	});
}
// src/preview/v106/AppShellV106.tsx
var BASE_TABS = [
	{
		key: "calls",
		label: "Calls",
		icon: Phone
	},
	{
		key: "people",
		label: "People",
		icon: Users
	},
	{
		key: "insights",
		label: "Insights",
		icon: ChartColumn
	},
	{
		key: "calendar",
		label: "Calendar",
		icon: Calendar
	},
	{
		key: "settings",
		label: "Settings",
		icon: Settings
	}
];
function AppShellV106({ headerDates, pendingFollowUps, onSelectCall, onSelectContact, onCallBack, onOpenReminders, onOpenWishes, onOpenGuide, onOpenWhatsNew, onOpenAndroidSetup, onCheckForUpdates }) {
	const { theme, themePreference, setThemeMode, toggleTheme, pinEnabled, biometricUnlockEnabled, lockApp, authUser, cachedSession, isGuest, profileName, userPhotoUrl, openAuthPrompt, exitGuestMode, isAdmin, pendingAdminChatThreadUid } = useCalls();
	const activeAccount = authUser ?? (cachedSession?.emailVerified ? cachedSession : null);
	const [activeTab, setActiveTab] = (0, import_react.useState)("calls");
	const isDark = theme === "dark-gray";
	(0, import_react.useEffect)(() => {
		if (isAdmin && pendingAdminChatThreadUid) setActiveTab("admin");
	}, [isAdmin, pendingAdminChatThreadUid]);
	const tabs = isAdmin ? [...BASE_TABS, {
		key: "admin",
		label: "Admin",
		icon: ShieldCheck
	}] : BASE_TABS;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-[#F7F7F5] dark:bg-[#0E1013] text-[#14161A] dark:text-[#F4F4F1] flex flex-col md:flex-row",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "hidden md:sticky md:top-0 md:flex md:h-screen md:w-60 md:shrink-0 md:flex-col md:overflow-y-auto border-r border-[#E5E2DC] dark:border-white/[0.08] bg-white dark:bg-[#15181D] p-5 justify-between gap-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandLogo, { size: 32 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-base font-bold tracking-tight text-[#14161A] dark:text-[#F4F4F1] whitespace-nowrap truncate",
								style: { fontFamily: "\"Bricolage Grotesque\", \"Plus Jakarta Sans\", sans-serif" },
								children: "Call Analyzer"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "pl-[42px] text-[11px] font-mono tabular-nums text-[#626874] dark:text-[#989EA9]",
							children: [headerDates.ec, headerDates.gc ? ` · ${headerDates.gc}` : ""]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
						className: "space-y-1",
						"aria-label": "Primary navigation",
						children: tabs.map((tab) => {
							const Icon = tab.icon;
							const active = activeTab === tab.key;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setActiveTab(tab.key),
								className: `w-full min-h-[42px] px-3 rounded-xl flex items-center gap-3 text-sm font-medium whitespace-nowrap transition-colors ${active ? "bg-[#F2F0EC] dark:bg-white/[0.08] text-[#14161A] dark:text-[#F4F4F1] font-semibold" : "text-[#626874] dark:text-[#989EA9] hover:text-[#14161A] dark:hover:text-[#F4F4F1] hover:bg-[#FAF9F6] dark:hover:bg-white/[0.04]"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
									size: 18,
									className: active ? "text-[#E45A0D] dark:text-[#F4762C] shrink-0" : "shrink-0"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tab.label })]
							}, tab.key);
						})
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1.5 pt-4 border-t border-[#E5E2DC] dark:border-white/[0.08]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onOpenReminders,
							className: "w-full min-h-[40px] px-3 rounded-xl text-xs font-medium text-[#14161A] dark:text-[#F4F4F1] hover:bg-[#F2F0EC] dark:hover:bg-white/[0.06] flex items-center justify-between gap-2 transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, {
									size: 15,
									className: "text-[#626874] dark:text-[#989EA9]"
								}), "Reminders & Wishes"]
							}), pendingFollowUps > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono text-xs font-semibold tabular-nums text-[#E45A0D] dark:text-[#F4762C]",
								children: pendingFollowUps
							})]
						}),
						(pinEnabled || biometricUnlockEnabled) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: lockApp,
							className: "w-full min-h-[38px] px-3 rounded-xl text-xs font-medium text-[#626874] dark:text-[#989EA9] hover:text-[#14161A] dark:hover:text-[#F4F4F1] hover:bg-[#F2F0EC] dark:hover:bg-white/[0.06] flex items-center gap-2.5 transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { size: 14 }), "Lock screen"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onOpenGuide,
							className: "w-full min-h-[38px] px-3 rounded-xl text-xs font-medium text-[#626874] dark:text-[#989EA9] hover:text-[#14161A] dark:hover:text-[#F4F4F1] hover:bg-[#F2F0EC] dark:hover:bg-white/[0.06] flex items-center gap-2.5 transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, { size: 14 }), "Help & Guide"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "pt-1",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DarkModeToggle, {
								isDark,
								mode: themePreference,
								onToggle: toggleTheme,
								onSelectAuto: () => setThemeMode("system"),
								label: themePreference === "system" ? isDark ? "Auto · Dark" : "Auto · Light" : isDark ? "Dark" : "Light"
							})
						}),
						activeAccount ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setActiveTab("settings"),
							className: "w-full mt-2 px-2.5 py-2 rounded-xl hover:bg-[#F2F0EC] dark:hover:bg-white/[0.06] flex items-center gap-2.5 text-left transition-colors",
							children: [userPhotoUrl || activeAccount.photoURL ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: userPhotoUrl || activeAccount.photoURL || "",
								alt: profileName || activeAccount.displayName || "Account",
								referrerPolicy: "no-referrer",
								className: "w-7 h-7 rounded-full object-cover shrink-0"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "w-7 h-7 rounded-full bg-[#14161A] dark:bg-[#F4F4F1] text-white dark:text-[#14161A] text-xs font-bold flex items-center justify-center shrink-0",
								children: firstGraphemes(profileName || activeAccount.displayName || activeAccount.email || "U", 1).toLocaleUpperCase()
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-semibold text-[#14161A] dark:text-[#F4F4F1] truncate",
									children: profileName || activeAccount.displayName || activeAccount.email?.split("@")[0] || "Account"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[10px] text-[#626874] dark:text-[#989EA9] truncate",
									children: activeAccount.email
								})]
							})]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pt-2 space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => openAuthPrompt("signin"),
								className: "w-full min-h-[40px] px-3 rounded-xl bg-[#E45A0D] hover:bg-[#C94D09] text-xs font-semibold text-white flex items-center justify-center gap-2 whitespace-nowrap transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogIn, { size: 14 }), "Sign in"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: exitGuestMode,
								className: "w-full min-h-[34px] px-3 rounded-xl text-[11px] font-medium text-[#626874] dark:text-[#989EA9] hover:text-[#14161A] dark:hover:text-white",
								children: "Exit demo"
							})]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "md:hidden sticky top-0 z-30 ca-safe-pt bg-[#F7F7F5]/92 dark:bg-[#0E1013]/92 backdrop-blur-md border-b border-[#E5E2DC] dark:border-white/[0.08]",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "h-[52px] px-4 flex items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5 min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandLogo, { size: 28 }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-sm font-bold tracking-tight text-[#14161A] dark:text-[#F4F4F1] truncate leading-tight",
								style: { fontFamily: "\"Bricolage Grotesque\", \"Plus Jakarta Sans\", sans-serif" },
								children: "Call Analyzer"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-[10px] font-mono tabular-nums text-[#626874] dark:text-[#989EA9] leading-tight truncate",
								children: headerDates.ec
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1 shrink-0",
						children: [(pinEnabled || biometricUnlockEnabled) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: lockApp,
							"aria-label": "Lock screen",
							className: "w-10 h-10 rounded-xl text-[#626874] dark:text-[#989EA9] flex items-center justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { size: 16 })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onOpenReminders,
							"aria-label": "Reminders and wishes",
							className: "min-w-[40px] h-10 px-2 rounded-xl text-[#14161A] dark:text-[#F4F4F1] flex items-center justify-center gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { size: 18 }), pendingFollowUps > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-mono font-bold tabular-nums text-[#E45A0D] dark:text-[#F4762C]",
								children: pendingFollowUps
							})]
						})]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				className: "flex-1 min-w-0 pb-[calc(5.75rem+var(--ca-inset-bottom))] md:pb-10 overflow-x-clip",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-7",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BroadcastBanners, {}),
						isGuest && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-5 rounded-2xl bg-white dark:bg-[#15181D] border border-[#E5E2DC] dark:border-white/[0.08] px-4 py-3 flex flex-wrap items-center justify-between gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-semibold text-[#14161A] dark:text-[#F4F4F1]",
									children: "Guest demo mode"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-[#626874] dark:text-[#989EA9]",
									children: "Sample calls clear automatically when you sign in."
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => openAuthPrompt("signin"),
									className: "min-h-[36px] px-3.5 rounded-xl bg-[#E45A0D] hover:bg-[#C94D09] text-xs font-semibold text-white flex items-center gap-1.5 whitespace-nowrap",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogIn, { size: 13 }), "Sign in"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => openAuthPrompt("signup"),
									className: "min-h-[36px] px-3 rounded-xl border border-[#E5E2DC] dark:border-white/[0.1] text-xs font-semibold text-[#14161A] dark:text-[#F4F4F1] flex items-center gap-1.5 whitespace-nowrap",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { size: 13 }), "Sign up"]
								})]
							})]
						}),
						activeTab === "calls" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CallsHomeV106, {
							onSelectCall,
							onSelectContact,
							onCallBack,
							onOpenReminders
						}),
						activeTab === "people" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PeopleViewV106, {
							onSelectContact,
							onCallBack
						}),
						activeTab === "insights" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InsightsViewV106, { onSelectContact }),
						activeTab === "calendar" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EthiopianCalendarView, {
							onSelectContact,
							onOpenWishes
						}),
						activeTab === "settings" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsTab, {
							onOpenReminders,
							onOpenGuide,
							onOpenWhatsNew,
							onOpenAndroidSetup,
							onSelectContact,
							onCheckForUpdates
						}),
						isAdmin && activeTab === "admin" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminTab, {})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				"aria-label": "Mobile navigation",
				className: "md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/94 dark:bg-[#15181D]/94 backdrop-blur-md border-t border-[#E5E2DC] dark:border-white/[0.08] ca-safe-pb",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: `h-[60px] grid items-center px-1 ${tabs.length === 6 ? "grid-cols-6" : "grid-cols-5"}`,
					children: tabs.map((tab) => {
						const Icon = tab.icon;
						const active = activeTab === tab.key;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setActiveTab(tab.key),
							className: `h-13 flex flex-col items-center justify-center gap-1 rounded-xl transition-colors ${active ? "text-[#E45A0D] dark:text-[#F4762C]" : "text-[#626874] dark:text-[#989EA9]"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
								size: 20,
								className: "shrink-0"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] font-semibold leading-none whitespace-nowrap",
								children: tab.label
							})]
						}, tab.key);
					})
				})
			})
		]
	});
}
export { AppShellV106 };
