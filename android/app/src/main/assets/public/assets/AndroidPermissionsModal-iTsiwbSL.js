import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { An as require_react, F as ShieldCheck, Sn as BatteryCharging, bn as BellRing, et as PhoneCall, in as ChevronRight, n as X, sn as Check, u as Users } from "./vendor-icons-DkXSjauP.js";
import { n as require_react_dom } from "./vendor-react-DJT9Yrwq.js";
import { _n as openBatteryOptimizationSettings, bn as requestNativeContactsPermission, gn as openAutostartSettings, in as getCallLogSyncPermissionStatus, ln as hasNativeBulkContactsSync, mn as isNativeCapacitor, n as useCalls, on as getNativeContactsPermission, sn as getNativeDeviceBrandInfo, un as hasNativeCallLogSyncPlugin, vn as openExactAlarmSettings, yn as requestCallLogSyncPermissions } from "./CallsContext-DgoWYCJ-.js";
import { r as useBackHandler } from "./backNavigation-CCWT4frs.js";
import { t as useLockBodyScroll } from "./useLockBodyScroll-DsbGnCTG.js";
import { f as require_jsx_runtime } from "./vendor-motion-TnwEVXu1.js";
// src/components/AndroidPermissionsModal.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_react_dom = require_react_dom();
var import_jsx_runtime = require_jsx_runtime();
function StatusText({ granted, grantedLabel = "Allowed", pendingLabel = "Allow" }) {
	if (granted) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 whitespace-nowrap shrink-0",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
			size: 13,
			strokeWidth: 2.5,
			"aria-hidden": "true"
		}), grantedLabel]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "inline-flex items-center gap-0.5 text-[11px] font-semibold text-[#FF6A00] whitespace-nowrap shrink-0",
		children: [pendingLabel, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
			size: 13,
			"aria-hidden": "true"
		})]
	});
}
function AndroidPermissionsModal({ open, initialStep = "permissions", onClose, onCompleted }) {
	useLockBodyScroll(open);
	const { notificationPermission, requestAlertPermissions, refreshNativeAlarmReliability } = useCalls();
	const [status, setStatus] = (0, import_react.useState)(null);
	const [contactsPerm, setContactsPerm] = (0, import_react.useState)("prompt");
	const [brandInfo, setBrandInfo] = (0, import_react.useState)(null);
	const [requesting, setRequesting] = (0, import_react.useState)(false);
	const [showAutostartHint, setShowAutostartHint] = (0, import_react.useState)(initialStep === "battery");
	const isNative = isNativeCapacitor();
	const hasCallSync = hasNativeCallLogSyncPlugin();
	const hasContactsSync = hasNativeBulkContactsSync();
	useBackHandler({
		id: "android-permissions-modal",
		active: open,
		priority: 65,
		onBack: onClose
	});
	const refreshStatus = (0, import_react.useCallback)(async () => {
		const [permStatus, contactStatus, brand] = await Promise.all([
			hasCallSync ? getCallLogSyncPermissionStatus() : Promise.resolve(null),
			hasContactsSync ? getNativeContactsPermission() : Promise.resolve("unsupported"),
			hasCallSync ? getNativeDeviceBrandInfo() : Promise.resolve(null)
		]);
		if (permStatus) setStatus(permStatus);
		setContactsPerm(contactStatus);
		if (brand) {
			setBrandInfo(brand);
			if (brand.isAggressiveOem) setShowAutostartHint(true);
		}
		refreshNativeAlarmReliability();
	}, [
		hasCallSync,
		hasContactsSync,
		refreshNativeAlarmReliability
	]);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		setShowAutostartHint(initialStep === "battery");
		refreshStatus();
	}, [
		open,
		initialStep,
		refreshStatus
	]);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		const onFocus = () => void refreshStatus();
		const onVis = () => {
			if (document.visibilityState === "visible") refreshStatus();
		};
		window.addEventListener("focus", onFocus);
		document.addEventListener("visibilitychange", onVis);
		return () => {
			window.removeEventListener("focus", onFocus);
			document.removeEventListener("visibilitychange", onVis);
		};
	}, [open, refreshStatus]);
	if (!open) return null;
	const callsGranted = hasCallSync ? status?.callLog === "granted" && status?.phoneState === "granted" : true;
	const contactsGranted = hasContactsSync ? contactsPerm === "granted" : true;
	const notificationsGranted = hasCallSync ? status?.notifications === "granted" : notificationPermission === "granted";
	const exactAlarmGranted = hasCallSync ? status?.exactAlarm === "granted" : true;
	const batteryExempt = hasCallSync ? Boolean(status?.batteryOptimizationIgnored) : true;
	const coreReady = callsGranted && notificationsGranted && contactsGranted;
	const allReady = coreReady && exactAlarmGranted && batteryExempt;
	const handleRequestAll = async () => {
		setRequesting(true);
		try {
			let nextCallStatus = status;
			let nextWebNotif = notificationPermission;
			if (hasCallSync && (!callsGranted || !notificationsGranted)) {
				nextCallStatus = await requestCallLogSyncPermissions();
				if (nextCallStatus) setStatus(nextCallStatus);
			} else if (!hasCallSync && !notificationsGranted) nextWebNotif = await requestAlertPermissions();
			let nextContacts = contactsPerm;
			if (hasContactsSync && contactsPerm !== "granted") {
				nextContacts = await requestNativeContactsPermission();
				setContactsPerm(nextContacts);
			}
			await refreshStatus();
			if ((!hasCallSync || Boolean(nextCallStatus?.allCoreGranted)) && (!hasContactsSync || nextContacts === "granted") && (hasCallSync || nextWebNotif === "granted") && (!hasCallSync || nextCallStatus?.exactAlarm === "granted")) {
				onCompleted();
				if (!hasCallSync || nextCallStatus?.batteryOptimizationIgnored) onClose();
			}
		} finally {
			setRequesting(false);
		}
	};
	const handleRequestCallsRow = async () => {
		if (!hasCallSync || callsGranted || requesting) return;
		setRequesting(true);
		try {
			const next = await requestCallLogSyncPermissions();
			if (next) setStatus(next);
		} finally {
			setRequesting(false);
		}
	};
	const handleRequestContactsRow = async () => {
		if (!hasContactsSync || contactsGranted || requesting) return;
		setRequesting(true);
		try {
			const next = await requestNativeContactsPermission();
			setContactsPerm(next);
		} finally {
			setRequesting(false);
		}
	};
	const handleRequestNotificationsRow = async () => {
		if (notificationsGranted || requesting) return;
		setRequesting(true);
		try {
			if (hasCallSync) {
				const next = await requestCallLogSyncPermissions();
				if (next) setStatus(next);
			} else await requestAlertPermissions();
		} finally {
			setRequesting(false);
		}
	};
	const handleOpenExactAlarm = async () => {
		await openExactAlarmSettings();
		setTimeout(() => void refreshStatus(), 500);
	};
	const handleBatteryExemption = async () => {
		await openBatteryOptimizationSettings();
		setTimeout(() => void refreshStatus(), 600);
	};
	const handleFinish = () => {
		refreshNativeAlarmReliability();
		onCompleted();
		onClose();
	};
	const modalContent = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 bg-[#08246B]/55 dark:bg-black/75 flex items-end sm:items-center justify-center p-3 pb-[calc(0.75rem+var(--ca-inset-bottom))] overflow-y-auto overscroll-contain",
		onClick: onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			role: "dialog",
			"aria-modal": "true",
			"aria-labelledby": "android-setup-title",
			onClick: (e) => e.stopPropagation(),
			className: "w-full max-w-[380px] rounded-3xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-4 space-y-3.5 shadow-2xl my-auto",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5 min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-9 h-9 rounded-xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {
								size: 18,
								"aria-hidden": "true"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								id: "android-setup-title",
								className: "text-sm font-bold text-[#08246B] dark:text-white leading-tight",
								children: "App Permissions"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] truncate",
								children: "Private on-device access for sync & alerts."
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						"aria-label": "Close permissions",
						className: "min-h-[40px] min-w-[40px] rounded-xl flex items-center justify-center text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] transition-colors shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 17 })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] divide-y divide-[#DDE4EA]/80 dark:divide-[var(--dark-border)] overflow-hidden",
					children: [
						hasCallSync && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: callsGranted || requesting,
							onClick: () => void handleRequestCallsRow(),
							className: "w-full min-h-[52px] px-3 py-2.5 flex items-center justify-between gap-2.5 text-left hover:bg-white/70 dark:hover:bg-[var(--dark-surface)]/70 disabled:hover:bg-transparent transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2.5 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-8 h-8 rounded-lg bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA]/80 dark:border-[var(--dark-border)] flex items-center justify-center text-[#FF6A00] shrink-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneCall, {
										size: 15,
										"aria-hidden": "true"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-semibold text-[#08246B] dark:text-white leading-tight",
										children: "Calls & SIM"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] truncate",
										children: "Sync dual-SIM call history"
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusText, { granted: callsGranted })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: !hasContactsSync || contactsGranted || requesting,
							onClick: () => void handleRequestContactsRow(),
							className: "w-full min-h-[52px] px-3 py-2.5 flex items-center justify-between gap-2.5 text-left hover:bg-white/70 dark:hover:bg-[var(--dark-surface)]/70 disabled:hover:bg-transparent transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2.5 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-8 h-8 rounded-lg bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA]/80 dark:border-[var(--dark-border)] flex items-center justify-center text-[#FF6A00] shrink-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, {
										size: 15,
										"aria-hidden": "true"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-semibold text-[#08246B] dark:text-white leading-tight",
										children: "Contacts"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] truncate",
										children: "Match caller names & birthdays"
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusText, {
								granted: hasContactsSync ? contactsGranted : true,
								grantedLabel: hasContactsSync ? "Allowed" : "On pick"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: notificationsGranted || requesting,
							onClick: () => void handleRequestNotificationsRow(),
							className: "w-full min-h-[52px] px-3 py-2.5 flex items-center justify-between gap-2.5 text-left hover:bg-white/70 dark:hover:bg-[var(--dark-surface)]/70 disabled:hover:bg-transparent transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2.5 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-8 h-8 rounded-lg bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA]/80 dark:border-[var(--dark-border)] flex items-center justify-center text-[#FF6A00] shrink-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellRing, {
										size: 15,
										"aria-hidden": "true"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-semibold text-[#08246B] dark:text-white leading-tight",
										children: "Notifications"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] truncate",
										children: "Missed-call & holiday alerts"
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusText, { granted: notificationsGranted })]
						}),
						(isNative || hasCallSync) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-3 py-2.5 space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2.5 min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-8 h-8 rounded-lg bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA]/80 dark:border-[var(--dark-border)] flex items-center justify-center text-[#FF6A00] shrink-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BatteryCharging, {
											size: 15,
											"aria-hidden": "true"
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-semibold text-[#08246B] dark:text-white leading-tight",
											children: "Alarms & Battery"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] truncate",
											children: !exactAlarmGranted ? "Allow Exact Alarms so scheduled calls ring when closed" : brandInfo?.oemFamily ? `Keep alerts on time · ${brandInfo.oemFamily}` : "Keep background alerts on time"
										})]
									})]
								}), exactAlarmGranted && batteryExempt ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusText, { granted: true }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setShowAutostartHint((v) => !v),
									className: "text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white whitespace-nowrap shrink-0",
									children: showAutostartHint ? "Hide" : "Configure"
								})]
							}), (!exactAlarmGranted || !batteryExempt || showAutostartHint) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "pl-[42px] flex flex-wrap items-center gap-1.5",
								children: [
									!exactAlarmGranted && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => void handleOpenExactAlarm(),
										className: "min-h-[32px] px-2.5 py-1 rounded-lg bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#FF6A00] text-[11px] font-semibold text-[#08246B] dark:text-white whitespace-nowrap transition-colors",
										children: "Exact Alarms"
									}),
									!batteryExempt && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => void handleBatteryExemption(),
										className: "min-h-[32px] px-2.5 py-1 rounded-lg bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#FF6A00] text-[11px] font-semibold text-[#08246B] dark:text-white whitespace-nowrap transition-colors",
										children: "Unrestricted Battery"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => void openAutostartSettings(),
										className: "min-h-[32px] px-2.5 py-1 rounded-lg bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#FF6A00] text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white whitespace-nowrap transition-colors",
										children: "Autostart"
									})
								]
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 pt-0.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						className: "min-h-[44px] px-3.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white whitespace-nowrap shrink-0 transition-colors",
						children: "Later"
					}), coreReady ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: handleFinish,
						className: "flex-1 min-h-[44px] px-4 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-xs font-semibold text-white whitespace-nowrap active:scale-[0.98] transition-[transform,background-color]",
						children: allReady ? "Done" : exactAlarmGranted ? "Continue" : "Continue anyway"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						disabled: requesting,
						onClick: () => void handleRequestAll(),
						className: "flex-1 min-h-[44px] px-4 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] disabled:opacity-55 text-xs font-semibold text-white whitespace-nowrap active:scale-[0.98] transition-[transform,background-color,opacity]",
						children: requesting ? "Requesting..." : "Allow All"
					})]
				})
			]
		})
	});
	if (typeof document === "undefined") return modalContent;
	return (0, import_react_dom.createPortal)(modalContent, document.body);
}
export { AndroidPermissionsModal };
