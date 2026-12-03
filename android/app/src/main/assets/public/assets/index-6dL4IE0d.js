const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/AchievementsModal-BGlNZ3OS.js","assets/rolldown-runtime-DQp2zzRu.js","assets/vendor-icons-DkXSjauP.js","assets/vendor-react-DJT9Yrwq.js","assets/vendor-motion-TnwEVXu1.js","assets/use-reduced-motion-CelCPAVA.js","assets/CallsContext-DgoWYCJ-.js","assets/vendor-firebase-QkE8cfqz.js","assets/backNavigation-CCWT4frs.js","assets/milestoneShare-3j2BPIJG.js","assets/esm-DG3vrzQj.js","assets/useLockBodyScroll-DsbGnCTG.js","assets/AdminTab-CxeaB6VR.js","assets/AnalyticsTab-D2SsrciV.js","assets/workMode-DWNy799T.js","assets/DateTimePicker-D0UZ3GQW.js","assets/vendor-recharts-D7ErcoiD.js","assets/pdfExport-BuVY1lja.js","assets/EthiopianCalendarView-jCoVDUEb.js","assets/schedule-DSIY470d.js","assets/SettingsTab-Bf7CkpRU.js","assets/UsageTab-BCcvhvYW.js","assets/SpecialEventsEditor-BtwPwJVO.js","assets/LandingHeroV105-C-cy3Tnd.js","assets/AppShellV106-CAeoVdIH.js","assets/PeopleViewV106-D7oMZ8S3.js","assets/TrendChartV106-DYLudcpX.js","assets/AppShellV107-DT2Mvcxw.js","assets/AppShellV110-DbsNIqGb.js","assets/AndroidPermissionsModal-iTsiwbSL.js","assets/AppGuideModal-CfiMGEdo.js","assets/CallDetailModal-D1xdvqjv.js","assets/ContactDetailModal-bo4Z49JB.js","assets/ContactMilestoneModal-DW2a1gIU.js","assets/HelpSupportModal-7L5ADY8D.js","assets/RemindersModal-Civs5059.js","assets/UpdateNoticeModal-BMGpvqU8.js","assets/WhatsNewModal-CF0YjxoW.js","assets/WishComposerModal-CrZoHS_S.js"])))=>i.map(i=>d[i]);
import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { n as require_react_dom, t as require_client } from "./vendor-react-DJT9Yrwq.js";
import { $ as PhoneIncoming, $t as Clock, A as Sparkles, An as require_react, Bt as FileSpreadsheet, Cn as Award, D as Sun, Dn as ArrowRight, E as Tag, En as ArrowUpDown, F as ShieldCheck, Gt as Download, H as Search, Ht as Eye, I as ShieldBan, It as Flame, Kt as Delete, L as ShieldAlert, Lt as Fingerprint, M as SlidersHorizontal, Mt as Globe, O as Star, On as ArrowLeft, P as Signal, Q as PhoneMissed, R as Share2, S as Trash2, St as Lightbulb, Tt as KeyRound, U as RotateCcw, Ut as EyeOff, V as Send, W as RefreshCw, Wt as ExternalLink, X as PhoneOutgoing, Xt as Contact, Y as Phone, Yt as Copy, Z as PhoneOff, _t as LogOut, b as TrendingUp, bn as BellRing, d as User, dn as Calendar, dt as MessageSquare, en as CircleQuestionMark, g as Upload, gt as Mail, hn as Cake, i as WifiOff, in as ChevronRight, j as Smartphone, jt as Hash, kt as HeartPulse, l as Voicemail, ln as ChartColumn, n as X, o as Wallet, on as ChevronDown, p as UserPlus, pt as Megaphone, qt as Database, r as Wrench, rn as CircleCheck, sn as Check, st as Moon, t as Zap, u as Users, v as Trophy, vt as LogIn, wn as ArrowUp, wt as Layers, xt as ListFilter, y as TriangleAlert, yn as Bell, yt as Lock, z as Settings, zt as FileText } from "./vendor-icons-DkXSjauP.js";
import { f as require_jsx_runtime, t as motion } from "./vendor-motion-TnwEVXu1.js";
import { n as AnimatePresence, t as useReducedMotion } from "./use-reduced-motion-CelCPAVA.js";
import { An as playUiSound, Cn as runNativeFileExport, Ct as initials, D as formatDisplayNameOrPhone, Dn as triggerHaptic, E as unreturnedMissedCalls, Et as uiLangToCalendarLang, G as getContactKey, Ht as ETHIOPIAN_EMERGENCY_HOTLINES, Lt as getHolidaysInGregorianYearOrUpcoming, N as BADGE_DEFINITIONS, O as sanitizeSocialUsername, Qt as formatSimDisplay, Sn as runNativeChunkedFileExport, St as formatTime, T as triageUnreturnedMissedCalls, Tt as translateUi, Ut as ETHIOPIAN_USSD_CODES, Xt as formatEtb, Yt as estimateCallCostEtb, Zt as formatSimCompact, _n as openBatteryOptimizationSettings, _t as dayKey, a as dismissUpdateVersionCode, at as carrierStats, bt as formatDateTime, c as parseBackupImport, ct as contactStats, d as clampStr, dn as hasNativeChunkedFileExportPlugin, dt as filterByRange, en as isHiddenCallerNumber, f as db, fn as hasNativeFileExportPlugin, gt as avatarColor, hn as markNativeMissedCallReturned, ht as totalSpendEtb, i as checkForAppUpdateDetailed, in as getCallLogSyncPermissionStatus, j as computeScoreFromHistory, jt as formatEthiopianShort, l as OperationType, m as isFirestoreOfflineError, mn as isNativeCapacitor, n as useCalls, nn as toDialableUssdHref, o as isUpdateCheckDue, p as handleFirestoreError, pn as hasNativeGoogleAuth, q as getUpcomingContactEvents, r as checkForAppUpdate, rn as toWhatsAppPhoneDigits, s as buildImportPreview, st as computeTotals, t as CallsProvider, tn as normaliseEthPhone, tt as readUploadedTextFile, u as auth, un as hasNativeCallLogSyncPlugin, v as detectSpamOrFlashCallers, vn as openExactAlarmSettings, vt as dayLabel, wt as isPhoneLikeName, xt as formatDuration, y as findLongGapReturnCalls, yt as firstGraphemes } from "./CallsContext-DgoWYCJ-.js";
import { _ as UPDATE_CHECK_INTERVAL_MS, f as APP_TELEGRAM_URL, i as useDiscardPrompt, n as resetExitBackTimer, p as APP_VERSION, r as useBackHandler, t as dispatchBackNavigation } from "./backNavigation-CCWT4frs.js";
import { t as useLockBodyScroll } from "./useLockBodyScroll-DsbGnCTG.js";
import { t as DatePickerField } from "./DateTimePicker-D0UZ3GQW.js";
import { a as nextOccurrenceAtHour, c as tomorrowAtHour, i as formatScheduledLabel, n as formatScheduleSummary, o as parseDateTimeLocalValue, r as formatScheduledCountdown, s as toDateTimeLocalValue } from "./schedule-DSIY470d.js";
import { _ as doc, b as serverTimestamp, f as updateDoc, g as collection, h as Timestamp, m as writeBatch, n as getDoc, p as where, s as onSnapshot, u as query } from "./vendor-firebase-QkE8cfqz.js";
// \0vite/modulepreload-polyfill.js
(function polyfill() {
	const relList = document.createElement("link").relList;
	if (relList && relList.supports && relList.supports("modulepreload")) return;
	for (const link of document.querySelectorAll("link[rel=\"modulepreload\"]")) processPreload(link);
	new MutationObserver((mutations) => {
		for (const mutation of mutations) {
			if (mutation.type !== "childList") continue;
			for (const node of mutation.addedNodes) if (node.tagName === "LINK" && node.rel === "modulepreload") processPreload(node);
		}
	}).observe(document, {
		childList: true,
		subtree: true
	});
	function getFetchOpts(link) {
		const fetchOpts = {};
		if (link.integrity) fetchOpts.integrity = link.integrity;
		if (link.referrerPolicy) fetchOpts.referrerPolicy = link.referrerPolicy;
		if (link.crossOrigin === "use-credentials") fetchOpts.credentials = "include";
		else if (link.crossOrigin === "anonymous") fetchOpts.credentials = "omit";
		else fetchOpts.credentials = "same-origin";
		return fetchOpts;
	}
	function processPreload(link) {
		if (link.ep) return;
		link.ep = true;
		const fetchOpts = getFetchOpts(link);
		fetch(link.href, fetchOpts);
	}
})();
// node_modules/@flaticon/flaticon-uicons/css/regular/rounded.css
var import_client = require_client();
// src/components/BrandLogo.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var BRAND_LOGO_SRC = "/logo.png";
function BrandLogo({ size = 36, className = "" }) {
	const [failed, setFailed] = (0, import_react.useState)(false);
	if (failed) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		style: {
			width: size,
			height: size
		},
		className: `rounded-xl bg-[#08246B] border border-[#163B96] flex items-center justify-center text-[#FF6A00] shrink-0 ${className}`,
		"aria-hidden": "true",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { size: Math.round(size * .52) })
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		style: {
			width: size,
			height: size
		},
		className: `rounded-[22%] overflow-hidden bg-[#02124F] border border-[#DDE4EA]/80 dark:border-white/25 shadow-sm shrink-0 flex items-center justify-center ${className}`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: BRAND_LOGO_SRC,
			alt: "Call Analyzer - ETH logo",
			width: size,
			height: size,
			referrerPolicy: "no-referrer",
			onError: () => setFailed(true),
			className: "w-full h-full object-cover scale-[1.04]"
		})
	});
}
// src/components/AppLockOverlay.tsx
function AppLockOverlay({ onVerifyPin, onResetPin, onSetNewPin, onVerifyAccountPassword, onVerifyGoogleAccount, onSendPasswordReset, authEmail, authProvider, lockUntil = 0, pinEnabled = true, biometricEnabled = false, onVerifyBiometric, onSignOut }) {
	const [digits, setDigits] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const [checking, setChecking] = (0, import_react.useState)(false);
	const [bioBusy, setBioBusy] = (0, import_react.useState)(false);
	const [showPinPad, setShowPinPad] = (0, import_react.useState)(!biometricEnabled && pinEnabled);
	const [now, setNow] = (0, import_react.useState)(() => Date.now());
	const autoPromptedRef = (0, import_react.useRef)(false);
	const [recoveryStage, setRecoveryStage] = (0, import_react.useState)("none");
	const [accountPassword, setAccountPassword] = (0, import_react.useState)("");
	const [showAccountPassword, setShowAccountPassword] = (0, import_react.useState)(false);
	const [verifyBusy, setVerifyBusy] = (0, import_react.useState)(false);
	const [resetEmailBusy, setResetEmailBusy] = (0, import_react.useState)(false);
	const [recoveryError, setRecoveryError] = (0, import_react.useState)("");
	const [recoveryInfo, setRecoveryInfo] = (0, import_react.useState)("");
	const [newPin, setNewPin] = (0, import_react.useState)("");
	const [confirmNewPin, setConfirmNewPin] = (0, import_react.useState)("");
	const [savingNewPin, setSavingNewPin] = (0, import_react.useState)(false);
	const remainingMs = Math.max(0, lockUntil - now);
	const isCoolingDown = remainingMs > 0;
	const remainingSec = Math.ceil(remainingMs / 1e3);
	(0, import_react.useEffect)(() => {
		if (lockUntil <= Date.now()) return;
		setNow(Date.now());
		const id = window.setInterval(() => {
			const current = Date.now();
			setNow(current);
			if (current >= lockUntil) window.clearInterval(id);
		}, 500);
		return () => window.clearInterval(id);
	}, [lockUntil]);
	const handleBiometricPrompt = (0, import_react.useCallback)(async () => {
		if (!biometricEnabled || !onVerifyBiometric || bioBusy) return;
		setBioBusy(true);
		setError("");
		try {
			if (!await onVerifyBiometric() && pinEnabled) setShowPinPad(true);
		} finally {
			setBioBusy(false);
		}
	}, [
		biometricEnabled,
		bioBusy,
		onVerifyBiometric,
		pinEnabled
	]);
	(0, import_react.useEffect)(() => {
		if (biometricEnabled && !autoPromptedRef.current && recoveryStage === "none") {
			autoPromptedRef.current = true;
			handleBiometricPrompt();
		}
	}, [
		biometricEnabled,
		handleBiometricPrompt,
		recoveryStage
	]);
	const handleDigit = (d) => {
		if (checking || isCoolingDown) return;
		if (digits.length >= 4) return;
		triggerHaptic("tap");
		const next = digits + d;
		setDigits(next);
		setError("");
		if (next.length === 4) {
			setChecking(true);
			onVerifyPin(next).then((ok) => {
				setChecking(false);
				if (!ok) {
					setError("Incorrect PIN. Try again.");
					setDigits("");
				}
			});
		}
	};
	const handleBackspace = () => {
		if (checking || isCoolingDown) return;
		triggerHaptic("tap");
		setDigits((prev) => prev.slice(0, -1));
		setError("");
	};
	const openForgotPin = () => {
		setRecoveryStage("verify");
		setAccountPassword("");
		setRecoveryError("");
		setRecoveryInfo("");
		setNewPin("");
		setConfirmNewPin("");
	};
	const closeRecovery = () => {
		setRecoveryStage("none");
		setAccountPassword("");
		setRecoveryError("");
		setRecoveryInfo("");
		setNewPin("");
		setConfirmNewPin("");
	};
	const handleVerifyIdentity = async (e) => {
		e?.preventDefault();
		setRecoveryError("");
		setRecoveryInfo("");
		setVerifyBusy(true);
		try {
			const res = authProvider === "google" ? onVerifyGoogleAccount ? await onVerifyGoogleAccount() : {
				ok: false,
				error: "Google verification unavailable."
			} : onVerifyAccountPassword ? await onVerifyAccountPassword(accountPassword) : {
				ok: false,
				error: "Password verification unavailable."
			};
			if (!res.ok) {
				setRecoveryError(res.error || "Verification failed. Please try again.");
				return;
			}
			triggerHaptic("success");
			setAccountPassword("");
			setRecoveryStage("reset");
		} finally {
			setVerifyBusy(false);
		}
	};
	const handleForgotPasswordEmail = async () => {
		if (!authEmail || !onSendPasswordReset || resetEmailBusy) return;
		setRecoveryError("");
		setRecoveryInfo("");
		setResetEmailBusy(true);
		try {
			const res = await onSendPasswordReset(authEmail);
			if (!res.ok) {
				setRecoveryError(res.error || "Could not send password reset email.");
				return;
			}
			setRecoveryInfo(`Password reset link sent to ${authEmail}. Reset your password from your inbox, then enter your new password here to reset your PIN.`);
		} finally {
			setResetEmailBusy(false);
		}
	};
	const handleSaveReplacementPin = async (e) => {
		e.preventDefault();
		setRecoveryError("");
		if (!/^\d{4}$/.test(newPin)) {
			setRecoveryError("Enter a new 4-digit PIN.");
			return;
		}
		if (newPin !== confirmNewPin) {
			setRecoveryError("PIN confirmation does not match.");
			return;
		}
		if (!onSetNewPin) {
			onResetPin();
			return;
		}
		setSavingNewPin(true);
		try {
			await onSetNewPin(newPin);
			closeRecovery();
		} finally {
			setSavingNewPin(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		role: "dialog",
		"aria-modal": "true",
		"aria-label": biometricEnabled && !showPinPad ? "App Lock - Fingerprint" : "App Lock PIN",
		className: "fixed inset-0 z-50 bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] flex flex-col items-center justify-center px-6 py-8 overflow-y-auto overscroll-contain pt-[max(2rem,var(--ca-inset-top))] pb-[max(2rem,var(--ca-inset-bottom))]",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-xs space-y-6 text-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col items-center gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandLogo, { size: 46 }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
						className: "text-lg font-bold text-[#08246B] dark:text-white flex items-center justify-center gap-2",
						children: [recoveryStage !== "none" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, {
							size: 17,
							className: "text-[#FF6A00]"
						}) : biometricEnabled && !showPinPad ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fingerprint, {
							size: 18,
							className: "text-[#FF6A00]"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
							size: 17,
							className: "text-[#FF6A00]"
						}), recoveryStage === "verify" ? "Verify Your Identity" : recoveryStage === "reset" ? "Reset Your PIN" : "Call Analyzer - ETH"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
						children: recoveryStage === "verify" ? authProvider === "google" ? "Confirm your Google account to set a new PIN or remove PIN lock" : `Verify password for ${authEmail || "your account"} to reset your PIN` : recoveryStage === "reset" ? "Identity verified. Set a new 4-digit PIN or remove PIN lock." : biometricEnabled && !showPinPad ? "Touch the fingerprint sensor to unlock your calls and contacts" : "Enter your 4-digit PIN to unlock"
					})]
				})]
			}), recoveryStage === "verify" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-4 text-left space-y-3.5 shadow-sm",
				children: [
					recoveryError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "rounded-xl bg-[#EF4444]/10 border border-[#EF4444]/30 px-3 py-2 text-xs font-medium text-[#DC2626] dark:text-[#F28B82]",
						children: recoveryError
					}),
					recoveryInfo && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "rounded-xl bg-[#10B981]/10 border border-[#10B981]/30 px-3 py-2 text-xs font-medium text-[#059669] dark:text-[#34D399]",
						children: recoveryInfo
					}),
					authProvider === "google" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-2.5",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: verifyBusy,
							onClick: () => void handleVerifyIdentity(),
							className: "w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] disabled:opacity-50 text-xs font-semibold text-white flex items-center justify-center gap-2 transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { size: 16 }), verifyBusy ? "Verifying with Google..." : "Verify with Google Account"]
						})
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: (e) => void handleVerifyIdentity(e),
						className: "space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
									children: "Account password"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: showAccountPassword ? "text" : "password",
										required: true,
										autoComplete: "current-password",
										value: accountPassword,
										onChange: (e) => setAccountPassword(e.target.value),
										placeholder: "Enter your account password",
										className: "w-full min-h-[44px] pl-3 pr-10 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-sm text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setShowAccountPassword((v) => !v),
										"aria-label": showAccountPassword ? "Hide password" : "Show password",
										className: "absolute right-1 top-1/2 -translate-y-1/2 min-h-[38px] min-w-[38px] flex items-center justify-center text-[#8A93A0]",
										children: showAccountPassword ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { size: 15 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { size: 15 })
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "submit",
								disabled: verifyBusy,
								className: "w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] disabled:opacity-50 text-xs font-semibold text-white flex items-center justify-center gap-2 transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { size: 15 }), verifyBusy ? "Verifying..." : "Verify & Reset PIN"]
							}),
							authEmail && onSendPasswordReset && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: resetEmailBusy,
								onClick: () => void handleForgotPasswordEmail(),
								className: "w-full min-h-[40px] px-3 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#FF6A00] text-xs font-semibold text-[#08246B] dark:text-white flex items-center justify-center gap-1.5 transition-colors disabled:opacity-50",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, {
									size: 14,
									className: "text-[#FF6A00]"
								}), resetEmailBusy ? "Sending reset link..." : "Forgot password? Send reset email"]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: closeRecovery,
						className: "w-full min-h-[40px] text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white flex items-center justify-center gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { size: 14 }), "Back to lock screen"]
					})
				]
			}) : recoveryStage === "reset" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-4 text-left space-y-3.5 shadow-sm",
				children: [
					recoveryError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "rounded-xl bg-[#EF4444]/10 border border-[#EF4444]/30 px-3 py-2 text-xs font-medium text-[#DC2626] dark:text-[#F28B82]",
						children: recoveryError
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: (e) => void handleSaveReplacementPin(e),
						className: "space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
									children: "New 4-digit PIN"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "password",
									inputMode: "numeric",
									maxLength: 4,
									value: newPin,
									onChange: (e) => setNewPin(e.target.value.replace(/\D/g, "").slice(0, 4)),
									placeholder: "••••",
									className: "w-full min-h-[44px] px-3 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-sm font-mono tracking-widest text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
									children: "Confirm new PIN"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "password",
									inputMode: "numeric",
									maxLength: 4,
									value: confirmNewPin,
									onChange: (e) => setConfirmNewPin(e.target.value.replace(/\D/g, "").slice(0, 4)),
									placeholder: "••••",
									className: "w-full min-h-[44px] px-3 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-sm font-mono tracking-widest text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "submit",
								disabled: savingNewPin,
								className: "w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] disabled:opacity-50 text-xs font-semibold text-white flex items-center justify-center gap-1.5 transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 15 }), savingNewPin ? "Saving PIN..." : "Save new PIN & Unlock"]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							onResetPin();
							closeRecovery();
						},
						className: "w-full min-h-[42px] px-3 py-2 rounded-xl border border-[#DC2626]/35 text-xs font-semibold text-[#DC2626] dark:text-[#F28B82] hover:bg-[#DC2626]/10 transition-colors",
						children: "Remove PIN lock & Unlock"
					})
				]
			}) : biometricEnabled && !showPinPad ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						disabled: bioBusy,
						onClick: () => void handleBiometricPrompt(),
						className: "mx-auto w-24 h-24 rounded-full bg-[#FFF0E6] dark:bg-[#FF6A00]/15 border-2 border-[#FF6A00]/60 text-[#FF6A00] hover:bg-[#FF6A00]/20 active:scale-95 transition-[transform,background-color,opacity] flex items-center justify-center disabled:opacity-60",
						"aria-label": "Unlock with fingerprint",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fingerprint, {
							size: 44,
							className: bioBusy ? "animate-pulse" : ""
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						disabled: bioBusy,
						onClick: () => void handleBiometricPrompt(),
						className: "w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-sm font-semibold text-white flex items-center justify-center gap-2 transition-colors disabled:opacity-50",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fingerprint, { size: 18 }), bioBusy ? "Waiting for fingerprint..." : "Unlock with Fingerprint"]
					}),
					pinEnabled && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setShowPinPad(true),
						className: "w-full min-h-[44px] px-4 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-xs font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] transition-colors",
						children: "Use 4-digit PIN instead"
					}),
					onSignOut && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: onSignOut,
						className: "min-h-[40px] mx-auto px-3 text-xs font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#DC2626] dark:hover:text-[#F28B82] flex items-center justify-center gap-1.5 transition-colors",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { size: 13 }), "Sign out & switch account"]
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex items-center justify-center gap-4 py-1",
					"aria-live": "polite",
					children: [
						0,
						1,
						2,
						3
					].map((idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `w-4 h-4 rounded-full border-2 transition-colors ${idx < digits.length ? "bg-[#FF6A00] border-[#FF6A00]" : "border-[#8A93A0] dark:border-[#6B7280]"}` }, idx))
				}),
				isCoolingDown ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs font-medium text-[#D97706] dark:text-[#F59E0B] tabular-nums",
					children: [
						"Too many incorrect attempts. Try again in ",
						remainingSec,
						"s."
					]
				}) : error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-medium text-[#DC2626] dark:text-[#F28B82]",
					children: error
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-transparent select-none",
					children: "Ready"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-3 gap-3",
					children: [
						[
							"1",
							"2",
							"3",
							"4",
							"5",
							"6",
							"7",
							"8",
							"9"
						].map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: checking || isCoolingDown,
							onClick: () => handleDigit(d),
							className: "h-14 rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#FF6A00] active:scale-95 text-lg font-mono font-bold text-[#08246B] dark:text-white transition-[transform,border-color,opacity] disabled:opacity-45",
							children: d
						}, d)),
						biometricEnabled ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: bioBusy,
							onClick: () => {
								setShowPinPad(false);
								handleBiometricPrompt();
							},
							"aria-label": "Unlock with fingerprint",
							className: "h-14 rounded-2xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 border border-[#FF6A00]/40 text-[#FF6A00] active:scale-95 transition-[transform,opacity] flex items-center justify-center disabled:opacity-45",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fingerprint, { size: 22 })
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: checking || isCoolingDown,
							onClick: () => handleDigit("0"),
							className: "h-14 rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#FF6A00] active:scale-95 text-lg font-mono font-bold text-[#08246B] dark:text-white transition-[transform,border-color,opacity] disabled:opacity-45",
							children: "0"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: checking || isCoolingDown,
							onClick: handleBackspace,
							"aria-label": "Delete digit",
							className: "h-14 rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#FF6A00] active:scale-95 text-[#08246B] dark:text-white transition-[transform,border-color,opacity] flex items-center justify-center disabled:opacity-45",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Delete, { size: 20 })
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1.5 pt-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: openForgotPin,
						className: "min-h-[42px] px-3 text-xs font-semibold text-[#FF6A00] hover:underline transition-colors",
						children: "Forgot PIN? Verify account to reset"
					}), onSignOut && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: onSignOut,
						className: "min-h-[38px] mx-auto px-3 text-xs font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#DC2626] dark:hover:text-[#F28B82] flex items-center justify-center gap-1.5 transition-colors",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { size: 13 }), "Sign out & switch account"]
					})]
				})
			] })]
		})
	});
}
// src/components/PrivacyPolicyModal.tsx
var import_react_dom = require_react_dom();
function PrivacyPolicyModal({ open, onClose }) {
	useLockBodyScroll(open);
	const prefersReducedMotion = useReducedMotion();
	(0, import_react.useEffect)(() => {
		if (!open) return;
		const onKey = (e) => {
			if (e.key === "Escape") onClose();
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [open, onClose]);
	useBackHandler({
		id: "privacy-policy-modal",
		active: open,
		priority: 72,
		onBack: onClose
	});
	const modalNode = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		initial: { opacity: 0 },
		animate: { opacity: 1 },
		exit: { opacity: 0 },
		transition: { duration: prefersReducedMotion ? .08 : .16 },
		onClick: onClose,
		className: "fixed inset-0 z-[70] flex items-end sm:items-center justify-center bg-[#08246B]/55 dark:bg-black/75 p-0 sm:p-4 overscroll-contain",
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
				duration: prefersReducedMotion ? .1 : .2,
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
			"aria-label": "Privacy Policy",
			className: "w-full sm:max-w-xl rounded-t-3xl sm:rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] flex flex-col max-h-[88dvh] overflow-hidden shadow-xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shrink-0 px-5 py-4 border-b border-[#DDE4EA] dark:border-[var(--dark-border)] flex items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5 min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-9 h-9 rounded-xl bg-[#10B981]/15 text-[#10B981] flex items-center justify-center shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { size: 19 })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-base font-bold text-[#08246B] dark:text-white leading-snug",
								children: "Privacy Policy"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
								children: [
									"Call Analyzer - ETH",
									" · v",
									"1.0.10"
								]
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						"aria-label": "Close Privacy Policy",
						className: "min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 18 })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex-1 min-h-0 overflow-y-auto overscroll-contain p-5 space-y-4 text-xs leading-relaxed text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl bg-[#10B981]/10 border border-[#10B981]/30 p-3.5 text-[#065F46] dark:text-[#6EE7B7]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-semibold",
								children: "Your call logs, contacts, notes, and schedules never leave your device."
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 opacity-90",
								children: [
									"We built ",
									"Call Analyzer - ETH",
									" with local-first storage so your private communication history stays strictly on your phone — never uploaded, never sold, and never shared with third parties."
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "text-xs font-bold text-[#08246B] dark:text-white flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, {
									size: 14,
									className: "text-[#FF6A00]"
								}), "1. On-Device Data (Stored Locally Only)"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "All imported or synced call history, phonebook contacts, birthdays, notes, tags, call reminders, streaks, scores, and PIN hashes are stored strictly inside your device's private IndexedDB storage, isolated per signed-in user ID." })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "text-xs font-bold text-[#08246B] dark:text-white flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Database, {
									size: 14,
									className: "text-[#FF6A00]"
								}), "2. Minimal Cloud Account Data"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "When you sign in with Google or Email, Firebase Authentication secures your account. Only your display name, email, optional phone number, avatar choice, theme/tariff/calendar preferences, and support chat messages you voluntarily send are stored in your private Firebase workspace." })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "text-xs font-bold text-[#08246B] dark:text-white flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
									size: 14,
									className: "text-[#FF6A00]"
								}), "3. Android Permissions We Request"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
								className: "list-disc pl-4 space-y-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "text-[#08246B] dark:text-white",
										children: "Call Log & Phone State:"
									}), " Used solely on-device to analyze call durations, detect unreturned missed calls, and estimate Ethio Telecom / Safaricom ETB costs."] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "text-[#08246B] dark:text-white",
										children: "Contacts:"
									}), " Used on-device to match caller names, birthdays, and relationship milestones."] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "text-[#08246B] dark:text-white",
										children: "Notifications & Alarms:"
									}), " Used to deliver your scheduled callback, birthday, holiday, and missed-call follow-up alerts on time."] })
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "text-xs font-bold text-[#08246B] dark:text-white flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fingerprint, {
									size: 14,
									className: "text-[#FF6A00]"
								}), "4. Biometric & PIN Protection"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Fingerprint App Lock and Fingerprint Sign-In use the Android Keystore hardware-backed security module. Your fingerprint data never leaves Android's secure enclave, and your 4-digit PIN is stored only as a salted cryptographic hash." })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "space-y-1.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
									className: "text-xs font-bold text-[#08246B] dark:text-white flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {
										size: 14,
										className: "text-[#FF6A00]"
									}), "5. Export & Permanent Account Deletion"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
									"You can export a full local backup (JSON, CSV, Excel, or PDF) or delete all local device data at any time in ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Settings → Data & Backup" }),
									". You can also permanently delete your account and cloud profile from ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Settings → Data & Backup → Delete my account" }),
									"."
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] text-[#8A93A0] dark:text-[var(--dark-text-muted)] pt-1",
									children: [
										"Questions? Contact us at",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: `mailto:tesfutilahun33@gmail.com`,
											className: "font-semibold text-[#FF6A00] hover:underline",
											children: "tesfutilahun33@gmail.com"
										}),
										"."
									]
								})
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "shrink-0 px-5 pt-3 pb-[calc(0.875rem+var(--ca-inset-bottom))] sm:pb-3.5 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F5F7FA]/90 dark:bg-[var(--dark-canvas)]/90 flex justify-end",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						className: "min-h-[44px] px-5 py-2 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-xs font-semibold text-white transition-colors",
						children: "Got it"
					})
				})
			]
		}, "privacy-policy-dialog")
	}, "privacy-policy-backdrop") });
	if (typeof document === "undefined") return modalNode;
	return (0, import_react_dom.createPortal)(modalNode, document.body);
}
// src/components/AuthForm.tsx
function AuthForm({ allowGuest = true, initialMode = "signin", reason, onClose, onOpenGuide }) {
	const { signInWithGoogle, signInWithEmail, createAccountWithEmail, sendPasswordReset, enterGuestMode, uiLang } = useCalls();
	const isAm = uiLang === "am";
	const prefersReducedMotion = useReducedMotion();
	const showGoogleButton = !isNativeCapacitor() || hasNativeGoogleAuth();
	const [mode, setMode] = (0, import_react.useState)(initialMode);
	const [email, setEmail] = (0, import_react.useState)("");
	const [phone, setPhone] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [confirmPassword, setConfirmPassword] = (0, import_react.useState)("");
	const [agreedToTerms, setAgreedToTerms] = (0, import_react.useState)(false);
	const [showPassword, setShowPassword] = (0, import_react.useState)(false);
	const [showConfirmPassword, setShowConfirmPassword] = (0, import_react.useState)(false);
	const [googleBusy, setGoogleBusy] = (0, import_react.useState)(false);
	const [emailBusy, setEmailBusy] = (0, import_react.useState)(false);
	const [resetBusy, setResetBusy] = (0, import_react.useState)(false);
	const [privacyOpen, setPrivacyOpen] = (0, import_react.useState)(false);
	const [formError, setFormError] = (0, import_react.useState)(null);
	const [formInfo, setFormInfo] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		setMode(initialMode);
		setFormError(null);
		setFormInfo(null);
		setGoogleBusy(false);
	}, [initialMode]);
	(0, import_react.useEffect)(() => {
		if (!googleBusy) return;
		let recoveryTimer = null;
		const scheduleReset = () => {
			if (recoveryTimer) window.clearTimeout(recoveryTimer);
			recoveryTimer = window.setTimeout(() => {
				setGoogleBusy(false);
			}, 2500);
		};
		const onFocus = () => scheduleReset();
		const onVisibility = () => {
			if (document.visibilityState === "visible") scheduleReset();
		};
		window.addEventListener("focus", onFocus);
		document.addEventListener("visibilitychange", onVisibility);
		return () => {
			if (recoveryTimer) window.clearTimeout(recoveryTimer);
			window.removeEventListener("focus", onFocus);
			document.removeEventListener("visibilitychange", onVisibility);
		};
	}, [googleBusy]);
	const handleGoogle = async () => {
		setFormError(null);
		setFormInfo(null);
		setGoogleBusy(true);
		try {
			const res = await signInWithGoogle();
			if (!res.ok && res.error) setFormError(res.error);
		} finally {
			setGoogleBusy(false);
		}
	};
	const handleSubmit = async (e) => {
		e.preventDefault();
		setFormError(null);
		setFormInfo(null);
		setGoogleBusy(false);
		setEmailBusy(true);
		try {
			if (mode === "signin") {
				const res = await signInWithEmail(email, password);
				if (!res.ok && res.error) setFormError(res.error);
			} else {
				const res = await createAccountWithEmail({
					email,
					phone,
					password,
					confirmPassword,
					agreedToTerms
				});
				if (!res.ok && res.error) setFormError(res.error);
			}
		} finally {
			setEmailBusy(false);
		}
	};
	const handleForgotPassword = async () => {
		setFormError(null);
		setFormInfo(null);
		setResetBusy(true);
		try {
			const res = await sendPasswordReset(email);
			if (!res.ok && res.error) setFormError(res.error);
			else setFormInfo(isAm ? `የይለፍ ቃል ዳግም ማስጀመሪያ ሊንክ ወደ ${email.trim()} ተልኳል። ኢሜይልዎን ያረጋግጡ።` : `Password reset link sent to ${email.trim()}. Check your inbox.`);
		} finally {
			setResetBusy(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "w-full max-w-[392px] sm:max-w-[408px] rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-4 sm:p-5 space-y-3 shadow-sm",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start justify-between gap-2.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-0.5 min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-[17px] sm:text-lg font-bold tracking-tight text-[#08246B] dark:text-white leading-snug",
						children: mode === "signin" ? isAm ? "ግባ" : "Sign in" : isAm ? "መለያ ፍጠር" : "Create account"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11.5px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug",
						children: mode === "signin" ? isAm ? "የግል የጥሪ ታሪክዎን፣ እውቂያዎችዎን እና ማስታወሻዎችዎን ይድረሱ።" : "Access your private call history, contacts & reminders." : isAm ? "በስልክዎ ላይ የሚቀመጥ የግል የጥሪ መለያዎን ያዘጋጁ።" : "Set up your private on-device call workspace."
					})]
				}), onClose && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onClose,
					"aria-label": isAm ? "የመግቢያ መስኮቱን ዝጋ" : "Close login prompt",
					className: "min-h-[36px] min-w-[36px] rounded-xl text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center justify-center shrink-0",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 17 })
				})]
			}),
			reason && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-xl bg-[#FFF0E6] dark:bg-[#FF6A00]/12 border border-[#FF6A00]/35 px-3 py-2 text-[11.5px] font-medium text-[#08246B] dark:text-white",
				children: reason
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				role: "tablist",
				"aria-label": "Account sign-in or registration",
				className: "grid grid-cols-2 gap-1 p-1 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					role: "tab",
					"aria-selected": mode === "signin",
					onClick: () => {
						setMode("signin");
						setFormError(null);
						setFormInfo(null);
						setGoogleBusy(false);
					},
					className: `relative min-h-[38px] px-2.5 py-1.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors ${mode === "signin" ? "text-[#08246B] dark:text-white" : "text-[#4B5563] dark:text-[var(--dark-text-secondary)]"}`,
					children: [
						mode === "signin" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
							layoutId: "auth-mode-active-pill",
							transition: prefersReducedMotion ? { duration: .05 } : {
								type: "spring",
								stiffness: 680,
								damping: 44,
								mass: .5
							},
							"aria-hidden": "true",
							className: "absolute inset-0 rounded-lg bg-white dark:bg-[var(--dark-surface)] shadow-xs"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogIn, {
							size: 13,
							className: "relative z-10"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "relative z-10",
							children: isAm ? "ግባ" : "Sign In"
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					role: "tab",
					"aria-selected": mode === "signup",
					onClick: () => {
						setMode("signup");
						setFormError(null);
						setFormInfo(null);
						setGoogleBusy(false);
					},
					className: `relative min-h-[38px] px-2.5 py-1.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors ${mode === "signup" ? "text-[#08246B] dark:text-white" : "text-[#4B5563] dark:text-[var(--dark-text-secondary)]"}`,
					children: [
						mode === "signup" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
							layoutId: "auth-mode-active-pill",
							transition: prefersReducedMotion ? { duration: .05 } : {
								type: "spring",
								stiffness: 680,
								damping: 44,
								mass: .5
							},
							"aria-hidden": "true",
							className: "absolute inset-0 rounded-lg bg-white dark:bg-[var(--dark-surface)] shadow-xs"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, {
							size: 13,
							className: "relative z-10"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "relative z-10",
							children: isAm ? "መለያ ፍጠር" : "Create Account"
						})
					]
				})]
			}),
			showGoogleButton && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				disabled: googleBusy || emailBusy,
				onClick: () => void handleGoogle(),
				className: "w-full min-h-[42px] px-4 py-2 rounded-xl bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#FF6A00] disabled:opacity-50 text-[13px] font-semibold text-[#08246B] dark:text-white flex items-center justify-center gap-2 transition-colors",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
					"aria-hidden": "true",
					viewBox: "0 0 24 24",
					className: "w-4 h-4 shrink-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
							fill: "#4285F4",
							d: "M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
							fill: "#34A853",
							d: "M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
							fill: "#FBBC05",
							d: "M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
							fill: "#EA4335",
							d: "M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: googleBusy ? isAm ? "Google በማገናኘት ላይ..." : "Connecting Google..." : isAm ? "በGoogle ይቀጥሉ" : "Continue with Google" })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2.5 text-[10.5px] font-medium text-[#8A93A0] dark:text-[var(--dark-text-muted)]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-px flex-1 bg-[#DDE4EA] dark:bg-[var(--dark-border)]" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isAm ? "ወይም በኢሜይል ይግቡ" : "or use email" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-px flex-1 bg-[#DDE4EA] dark:bg-[var(--dark-border)]" })
				]
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				initial: prefersReducedMotion ? false : { opacity: .75 },
				animate: { opacity: 1 },
				transition: {
					duration: prefersReducedMotion ? .04 : .08,
					ease: [
						.22,
						1,
						.36,
						1
					]
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: (e) => void handleSubmit(e),
					className: "space-y-2.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11.5px] font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
								children: isAm ? "ኢሜይል" : "Email"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, {
									size: 14,
									className: "absolute left-3 top-1/2 -translate-y-1/2 text-[#8A93A0] pointer-events-none"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "email",
									required: true,
									autoComplete: "email",
									maxLength: 254,
									value: email,
									onChange: (e) => setEmail(e.target.value),
									placeholder: "you@example.com",
									className: "w-full min-h-[40px] pl-9 pr-3 rounded-xl bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[13px] text-[#08246B] dark:text-white placeholder:text-[#8A93A0] focus:outline-none focus:border-[#FF6A00]"
								})]
							})]
						}),
						mode === "signup" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11.5px] font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
								children: isAm ? "ስልክ ቁጥር" : "Phone"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, {
									size: 14,
									className: "absolute left-3 top-1/2 -translate-y-1/2 text-[#8A93A0] pointer-events-none"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "tel",
									required: true,
									autoComplete: "tel",
									maxLength: 40,
									value: phone,
									onChange: (e) => setPhone(e.target.value),
									placeholder: "+251 911 248 890",
									className: "w-full min-h-[40px] pl-9 pr-3 rounded-xl bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[13px] text-[#08246B] dark:text-white placeholder:text-[#8A93A0] focus:outline-none focus:border-[#FF6A00]"
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11.5px] font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
									children: isAm ? "የይለፍ ቃል" : "Password"
								}), mode === "signin" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: resetBusy || emailBusy,
									onClick: () => void handleForgotPassword(),
									className: "min-h-[36px] px-1 -my-1.5 inline-flex items-center text-[11px] font-semibold text-[#FF6A00] hover:underline disabled:opacity-50",
									children: resetBusy ? isAm ? "በመላክ ላይ..." : "Sending..." : isAm ? "የይለፍ ቃል ረሱ?" : "Forgot password?"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
										size: 14,
										className: "absolute left-3 top-1/2 -translate-y-1/2 text-[#8A93A0] pointer-events-none"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: showPassword ? "text" : "password",
										required: true,
										autoComplete: mode === "signin" ? "current-password" : "new-password",
										minLength: 6,
										value: password,
										onChange: (e) => setPassword(e.target.value),
										placeholder: mode === "signup" ? isAm ? "ቢያንስ 6 ፊደላት" : "At least 6 characters" : isAm ? "የይለፍ ቃልዎን ያስገቡ" : "Enter your password",
										className: "w-full min-h-[42px] pl-9 pr-11 rounded-xl bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[13px] text-[#08246B] dark:text-white placeholder:text-[#8A93A0] focus:outline-none focus:border-[#FF6A00]"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setShowPassword((prev) => !prev),
										"aria-label": showPassword ? isAm ? "የይለፍ ቃል ደብቅ" : "Hide password" : isAm ? "የይለፍ ቃል አሳይ" : "Show password",
										className: "absolute right-0.5 top-1/2 -translate-y-1/2 min-h-[38px] min-w-[38px] flex items-center justify-center rounded-lg text-[#8A93A0] hover:text-[#08246B] dark:hover:text-white",
										children: showPassword ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { size: 15 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { size: 15 })
									})
								]
							})]
						}),
						mode === "signup" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11.5px] font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
								children: isAm ? "የይለፍ ቃል ያረጋግጡ" : "Confirm Password"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
										size: 14,
										className: "absolute left-3 top-1/2 -translate-y-1/2 text-[#8A93A0] pointer-events-none"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: showConfirmPassword ? "text" : "password",
										required: true,
										autoComplete: "new-password",
										minLength: 6,
										value: confirmPassword,
										onChange: (e) => setConfirmPassword(e.target.value),
										placeholder: isAm ? "የይለፍ ቃል እንደገና ያስገቡ" : "Re-enter password",
										className: "w-full min-h-[42px] pl-9 pr-11 rounded-xl bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[13px] text-[#08246B] dark:text-white placeholder:text-[#8A93A0] focus:outline-none focus:border-[#FF6A00]"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setShowConfirmPassword((prev) => !prev),
										"aria-label": showConfirmPassword ? isAm ? "ማረጋገጫ የይለፍ ቃል ደብቅ" : "Hide confirm password" : isAm ? "ማረጋገጫ የይለፍ ቃል አሳይ" : "Show confirm password",
										className: "absolute right-0.5 top-1/2 -translate-y-1/2 min-h-[38px] min-w-[38px] flex items-center justify-center rounded-lg text-[#8A93A0] hover:text-[#08246B] dark:hover:text-white",
										children: showConfirmPassword ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { size: 15 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { size: 15 })
									})
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex items-start gap-2 rounded-xl bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-2.5 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "checkbox",
								checked: agreedToTerms,
								onChange: (e) => setAgreedToTerms(e.target.checked),
								className: "mt-0.5 h-3.5 w-3.5 rounded accent-[#FF6A00] shrink-0"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-[11px] leading-snug text-[#08246B] dark:text-white",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "font-semibold",
										children: isAm ? "በውሉ ተስማምቻለሁ:" : "Agreed to terms:"
									}),
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
										children: isAm ? "የጥሪ ታሪክዎ በግል መለያዎ ውስጥ ብቻ ይቀመጣል፣ ለሶስተኛ ወገን አይጋራም። " : "Call logs stay private to your account with zero 3rd-party sharing. "
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: (e) => {
											e.preventDefault();
											e.stopPropagation();
											setPrivacyOpen(true);
										},
										className: "font-semibold text-[#FF6A00] hover:underline",
										children: isAm ? "የግላዊነት ፖሊሲ ያንብቡ" : "Read Privacy Policy"
									})
								]
							})]
						})] }),
						formError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "rounded-xl bg-[#EF4444]/10 border border-[#EF4444]/30 px-3 py-2 text-[11.5px] font-medium text-[#DC2626] dark:text-[#F28B82]",
							children: formError
						}),
						formInfo && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "rounded-xl bg-[#10B981]/10 border border-[#10B981]/30 px-3 py-2 text-[11.5px] font-medium text-[#059669] dark:text-[#34D399]",
							children: formInfo
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "submit",
							disabled: emailBusy,
							className: "w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-white disabled:opacity-50 text-[13.5px] font-semibold flex items-center justify-center gap-2 shadow-xs transition-colors",
							children: [mode === "signin" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogIn, { size: 16 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { size: 16 }), emailBusy ? mode === "signin" ? isAm ? "በመግባት ላይ..." : "Signing in..." : isAm ? "መለያ በመፍጠር ላይ..." : "Creating account..." : mode === "signin" ? isAm ? "ግባ" : "Sign In" : isAm ? "መለያ ፍጠር" : "Create Account"]
						})
					]
				})
			}, mode),
			allowGuest && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pt-2.5 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] space-y-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					disabled: emailBusy,
					onClick: enterGuestMode,
					className: "w-full min-h-[42px] px-3.5 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#FF6A00] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center justify-center gap-1.5 transition-colors",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, {
						size: 14,
						className: "text-[#FF6A00]"
					}), isAm ? "በእንግዳ ይቀጥሉ" : "Continue as Guest"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[10.5px] text-center text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
					children: isAm ? "የሙከራ ጥሪዎች — ሲገቡ በራስ-ሰር ይጠፋሉ።" : "Demo preview calls — automatically cleared when you sign in."
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5 text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "inline-flex items-center gap-1 min-h-[36px] px-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {
							size: 12,
							className: "text-[#10B981] shrink-0"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isAm ? "100% በስልክ ላይ" : "100% On-Device" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						"aria-hidden": "true",
						className: "opacity-50",
						children: "·"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setPrivacyOpen(true),
						className: "min-h-[36px] px-1.5 inline-flex items-center font-semibold text-[#FF6A00] hover:underline",
						children: isAm ? "የግላዊነት ፖሊሲ" : "Privacy Policy"
					}),
					onOpenGuide && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						"aria-hidden": "true",
						className: "opacity-50",
						children: "·"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: onOpenGuide,
						className: "min-h-[36px] px-1.5 inline-flex items-center gap-1 font-semibold text-[#08246B] dark:text-white hover:text-[#FF6A00] transition-colors",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, {
							size: 12,
							className: "text-[#FF6A00]"
						}), isAm ? "የመተግበሪያ መመሪያ" : "App Guide"]
					})] })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PrivacyPolicyModal, {
				open: privacyOpen,
				onClose: () => setPrivacyOpen(false)
			})
		]
	});
}
// src/components/FlaticonIcon.tsx
function FlaticonIcon({ name, className = "" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {
		"aria-hidden": "true",
		className: `fi ${name} inline-flex items-center justify-center leading-none not-italic ${className}`
	});
}
// src/components/BroadcastOverlay.tsx
function isSafeHttpsUrl(url) {
	if (!url) return false;
	return /^https:\/\/[^\s]+$/i.test(url.trim());
}
function getKindMeta(kind) {
	switch (kind) {
		case "update": return {
			label: "App Update",
			icon: null,
			flaticon: "fi-rr-rocket-lunch",
			accentBg: "bg-[#FFF0E6] dark:bg-[#FF6A00]/15",
			accentBorder: "border-[#FF6A00]/35",
			accentText: "text-[#FF6A00]",
			buttonBg: "bg-[#FF6A00] hover:bg-[#E65F00]"
		};
		case "tip": return {
			label: "Tip",
			icon: Lightbulb,
			flaticon: null,
			accentBg: "bg-[#ECFDF5] dark:bg-[#10B981]/15",
			accentBorder: "border-[#10B981]/35",
			accentText: "text-[#10B981]",
			buttonBg: "bg-[#10B981] hover:bg-[#059669]"
		};
		case "urgent": return {
			label: "Important",
			icon: TriangleAlert,
			flaticon: null,
			accentBg: "bg-[#FEF2F2] dark:bg-[#EF4444]/15",
			accentBorder: "border-[#EF4444]/40",
			accentText: "text-[#EF4444]",
			buttonBg: "bg-[#EF4444] hover:bg-[#DC2626]"
		};
		default: return {
			label: "Announcement",
			icon: Megaphone,
			flaticon: null,
			accentBg: "bg-[#EFF6FF] dark:bg-[#4FA3F7]/15",
			accentBorder: "border-[#4FA3F7]/40",
			accentText: "text-[#2563EB] dark:text-[#4FA3F7]",
			buttonBg: "bg-[#08246B] hover:bg-[#0B318F] dark:bg-[#4FA3F7] dark:hover:bg-[#3B8CE0] dark:text-[#08246B]"
		};
	}
}
function BroadcastBanners() {
	const { activeBroadcasts, dismissedBroadcastIds, dismissBroadcast } = useCalls();
	const items = activeBroadcasts.filter((b) => (b.displayMode === "banner" || b.displayMode === "ticker" || b.displayMode === "ribbon") && !dismissedBroadcastIds.includes(b.id)).slice(0, 2);
	if (items.length === 0) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mb-3 space-y-1.5",
		role: "region",
		"aria-label": "Updates and announcements",
		children: items.map((item) => {
			const handleDismiss = () => {
				triggerHaptic("tap");
				dismissBroadcast(item.id);
			};
			if (item.displayMode === "ticker") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BroadcastTickerCard, {
				item,
				onDismiss: handleDismiss
			}, item.id);
			if (item.displayMode === "ribbon") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BroadcastRibbonCard, {
				item,
				onDismiss: handleDismiss
			}, item.id);
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BroadcastBannerCard, {
				item,
				onDismiss: handleDismiss
			}, item.id);
		})
	});
}
function BroadcastTickerCard({ item, onDismiss }) {
	const meta = getKindMeta(item.kind);
	const Icon = meta.icon;
	const safeUrl = isSafeHttpsUrl(item.actionUrl) ? item.actionUrl.trim() : null;
	const titleText = item.title.trim();
	const bodyText = item.message.trim().replace(/\s+/g, " ");
	const combinedText = bodyText ? `${titleText}  •  ${bodyText}` : titleText;
	const durationSeconds = Math.min(34, Math.max(14, Math.round(combinedText.length * .24)));
	const tickerText = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "inline-flex items-center gap-2 text-[13px] font-semibold tracking-[0.01em] whitespace-nowrap pl-2 pr-14",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: combinedText }), safeUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "inline-flex items-center gap-1 text-[#FF8A33] font-bold underline underline-offset-2",
			children: [item.actionLabel?.trim() || "Open", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { size: 11 })]
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "ca-ticker-wrap relative rounded-2xl border-[1.5px] border-[#FF6A00] bg-[#161920] text-white px-3.5 py-2.5 flex items-center gap-2 shadow-sm overflow-hidden",
		style: { "--ca-ticker-duration": `${durationSeconds}s` },
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "w-7 h-7 rounded-lg flex items-center justify-center shrink-0 text-[#FF6A00]",
				"aria-hidden": "true",
				children: meta.flaticon ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlaticonIcon, {
					name: meta.flaticon,
					className: "text-[19px]"
				}) : Icon ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
					size: 19,
					strokeWidth: 2.2
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Megaphone, {
					size: 19,
					strokeWidth: 2.2
				})
			}),
			safeUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: safeUrl,
				target: "_blank",
				rel: "noopener noreferrer",
				className: "ca-ticker-mask flex-1 min-w-0 overflow-hidden py-0.5 block focus:outline-none",
				"aria-label": `${combinedText} — ${item.actionLabel?.trim() || "Open link"}`,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "ca-ticker-track",
					children: [tickerText, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "ca-ticker-clone",
						"aria-hidden": "true",
						children: tickerText
					})]
				})
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "ca-ticker-mask flex-1 min-w-0 overflow-hidden py-0.5",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "ca-ticker-track",
					children: [tickerText, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "ca-ticker-clone",
						"aria-hidden": "true",
						children: tickerText
					})]
				})
			}),
			onDismiss && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: onDismiss,
				"aria-label": `Dismiss ${item.title}`,
				className: "w-7 h-7 rounded-lg text-white/65 hover:text-white hover:bg-white/10 flex items-center justify-center shrink-0 transition-colors",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 14 })
			})
		]
	});
}
function BroadcastRibbonCard({ item, onDismiss }) {
	const meta = getKindMeta(item.kind);
	const Icon = meta.icon;
	const safeUrl = isSafeHttpsUrl(item.actionUrl) ? item.actionUrl.trim() : null;
	const singleLineBody = item.message.trim().replace(/\s+/g, " ");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `rounded-xl border ${meta.accentBorder} ${meta.accentBg} px-3.5 py-2 flex items-center justify-between gap-2.5`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-2.5 min-w-0 flex-1",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: `shrink-0 ${meta.accentText}`,
				"aria-hidden": "true",
				children: meta.flaticon ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlaticonIcon, {
					name: meta.flaticon,
					className: "text-[16px]"
				}) : Icon && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { size: 16 })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "min-w-0 flex-1 text-xs leading-snug text-[#08246B] dark:text-white break-words",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: `font-bold uppercase tracking-wider text-[10px] mr-1.5 ${meta.accentText}`,
						children: meta.label
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-bold mr-1.5",
						children: item.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
						children: singleLineBody
					})
				]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-1.5 shrink-0",
			children: [safeUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
				href: safeUrl,
				target: "_blank",
				rel: "noopener noreferrer",
				className: `inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold text-white transition-colors ${meta.buttonBg}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.actionLabel?.trim() || "Open" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { size: 11 })]
			}), onDismiss && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: onDismiss,
				"aria-label": `Dismiss ${item.title}`,
				className: "w-7 h-7 rounded-lg text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-black/5 dark:hover:bg-white/10 flex items-center justify-center shrink-0 transition-colors",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 14 })
			})]
		})]
	});
}
function BroadcastBannerCard({ item, onDismiss }) {
	const meta = getKindMeta(item.kind);
	const Icon = meta.icon;
	const safeUrl = isSafeHttpsUrl(item.actionUrl) ? item.actionUrl.trim() : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `rounded-xl border ${meta.accentBorder} ${meta.accentBg} px-3 py-2 flex items-start gap-2.5`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: `w-7 h-7 rounded-lg bg-white dark:bg-[var(--dark-surface)] border ${meta.accentBorder} flex items-center justify-center shrink-0 mt-0.5 ${meta.accentText}`,
			children: meta.flaticon ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlaticonIcon, {
				name: meta.flaticon,
				className: "text-[15px]"
			}) : Icon && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { size: 15 })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0 flex-1 space-y-1",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-bold text-[#08246B] dark:text-white leading-tight truncate",
					children: item.title
				}), onDismiss && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onDismiss,
					"aria-label": `Dismiss ${item.title}`,
					className: "w-6 h-6 -mr-1 -my-0.5 rounded-md text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-black/5 dark:hover:bg-white/10 flex items-center justify-center shrink-0 transition-colors",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 13 })
				})]
			}), (item.message.trim() || safeUrl) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[11px] leading-snug text-[#374151] dark:text-[var(--dark-text-secondary)] line-clamp-2 min-w-0 flex-1 break-words",
					children: item.message
				}), safeUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: safeUrl,
					target: "_blank",
					rel: "noopener noreferrer",
					className: `inline-flex items-center gap-1 min-h-[28px] px-2.5 py-1 rounded-lg text-[11px] font-semibold text-white whitespace-nowrap shrink-0 transition-colors ${meta.buttonBg}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.actionLabel?.trim() || "Open" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { size: 11 })]
				})]
			})]
		})]
	});
}
function BroadcastPopupModal() {
	const { activeBroadcasts, dismissedBroadcastIds, dismissBroadcast } = useCalls();
	const prefersReducedMotion = useReducedMotion();
	const popup = activeBroadcasts.find((b) => b.displayMode === "popup" && !dismissedBroadcastIds.includes(b.id)) ?? null;
	const handleDismiss = () => {
		if (!popup) return;
		triggerHaptic("tap");
		dismissBroadcast(popup.id);
	};
	useLockBodyScroll(Boolean(popup));
	useBackHandler({
		id: "broadcast-popup-modal",
		active: Boolean(popup),
		priority: 55,
		onBack: handleDismiss
	});
	(0, import_react.useEffect)(() => {
		if (!popup) return;
		const onKey = (e) => {
			if (e.key === "Escape") handleDismiss();
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [popup]);
	if (!popup) return null;
	const meta = getKindMeta(popup.kind);
	const Icon = meta.icon;
	const safeUrl = isSafeHttpsUrl(popup.actionUrl) ? popup.actionUrl.trim() : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		role: "dialog",
		"aria-modal": "true",
		"aria-labelledby": "broadcast-popup-title",
		initial: { opacity: 0 },
		animate: { opacity: 1 },
		exit: { opacity: 0 },
		transition: { duration: prefersReducedMotion ? .1 : .16 },
		onClick: handleDismiss,
		className: "fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 overflow-y-auto overscroll-contain",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
			initial: prefersReducedMotion ? { opacity: 0 } : {
				opacity: 0,
				y: 12,
				scale: .97
			},
			animate: prefersReducedMotion ? { opacity: 1 } : {
				opacity: 1,
				y: 0,
				scale: 1
			},
			exit: prefersReducedMotion ? { opacity: 0 } : {
				opacity: 0,
				y: 8,
				scale: .97
			},
			transition: { duration: prefersReducedMotion ? .1 : .18 },
			onClick: (e) => e.stopPropagation(),
			className: "w-full max-w-md rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] shadow-xl overflow-hidden",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `px-5 py-4 border-b border-[#DDE4EA] dark:border-[var(--dark-border)] flex items-start justify-between gap-3 ${meta.accentBg}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3 min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: `w-10 h-10 rounded-xl bg-white dark:bg-[var(--dark-surface)] border ${meta.accentBorder} flex items-center justify-center shrink-0 ${meta.accentText}`,
						children: meta.flaticon ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlaticonIcon, {
							name: meta.flaticon,
							className: "text-[20px]"
						}) : Icon && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { size: 20 })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: `text-[10px] font-bold uppercase tracking-wider ${meta.accentText}`,
							children: meta.label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							id: "broadcast-popup-title",
							className: "text-base font-bold text-[#08246B] dark:text-white leading-snug break-words",
							children: popup.title
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: handleDismiss,
					"aria-label": "Close message",
					className: "w-8 h-8 rounded-lg text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-black/5 dark:hover:bg-white/10 flex items-center justify-center shrink-0 transition-colors",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 16 })
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-5 space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm leading-relaxed text-[#374151] dark:text-[var(--dark-text-secondary)] whitespace-pre-line break-words",
					children: popup.message
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-end gap-2 pt-1",
					children: [safeUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: safeUrl,
						target: "_blank",
						rel: "noopener noreferrer",
						onClick: handleDismiss,
						className: `min-h-[42px] px-4 py-2 rounded-xl text-xs font-semibold text-white inline-flex items-center gap-1.5 transition-colors ${meta.buttonBg}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: popup.actionLabel?.trim() || "Open link" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { size: 14 })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: handleDismiss,
						className: `min-h-[42px] px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${safeUrl ? "border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)]" : "bg-[#FF6A00] hover:bg-[#E65F00] text-white"}`,
						children: "Got it"
					})]
				})]
			})]
		})
	}, popup.id) });
}
// src/components/CategoryTabs.tsx
var GRID_CLASS = {
	2: "grid grid-cols-2",
	3: "grid grid-cols-3",
	4: "flex overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:grid sm:grid-cols-4",
	5: "grid grid-cols-6 sm:grid-cols-5"
};
function CategoryTabs({ items, activeKey, onChange, ariaLabel, variant = "surface", showIcons = false, className = "" }) {
	const isFourTabs = items.length === 4;
	const isFiveTabs = items.length === 5;
	const isOverflowTabs = items.length > 5;
	const layoutClass = GRID_CLASS[items.length] ?? "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4";
	const containerBg = variant === "inset" ? "bg-[#EEF2F6] dark:bg-[var(--dark-canvas)]" : "bg-white dark:bg-[var(--dark-surface)]";
	const inactiveHover = variant === "inset" ? "hover:bg-white/75 dark:hover:bg-[var(--dark-surface)] hover:text-[#08246B] dark:hover:text-white" : "hover:bg-[#EEF2F6]/80 dark:hover:bg-[var(--dark-elevated)] hover:text-[#08246B] dark:hover:text-white";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		role: "tablist",
		"data-unslop-tabs": "category",
		"aria-label": ariaLabel,
		className: `${layoutClass} items-center gap-1 p-1 rounded-2xl ${containerBg} border border-[#DDE4EA] dark:border-[var(--dark-border)] ${className}`,
		children: items.map((item, idx) => {
			const Icon = item.icon;
			const active = activeKey === item.key;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				role: "tab",
				"aria-selected": active,
				onClick: () => {
					if (!active) triggerHaptic("tap");
					onChange(item.key);
				},
				className: `relative min-h-[42px] ${isFiveTabs ? idx < 3 ? "col-span-2 sm:col-span-1" : "col-span-3 sm:col-span-1" : ""} ${isFourTabs ? "flex-1 shrink-0 min-w-max px-2.5 sm:min-w-0 sm:px-3" : isOverflowTabs ? "min-w-0 px-2.5" : "min-w-0 px-2.5 sm:px-3"} py-2 rounded-xl text-[11px] sm:text-xs font-semibold flex items-center justify-center gap-1 sm:gap-1.5 whitespace-nowrap transition-colors duration-100 ${active ? "bg-[#FF6A00] text-white shadow-sm" : `text-[#4B5563] dark:text-[var(--dark-text-secondary)] ${inactiveHover}`}`,
				children: [
					showIcons && (item.flaticon ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlaticonIcon, {
						name: item.flaticon,
						className: `text-[14px] shrink-0 ${isFiveTabs || isOverflowTabs ? "inline-flex" : "hidden sm:inline-flex"}`
					}) : Icon ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
						size: 14,
						className: `shrink-0 ${isFiveTabs || isOverflowTabs ? "inline-block" : "hidden sm:inline-block"}`
					}) : null),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.label }),
					typeof item.count === "number" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: `font-mono tabular-nums text-[10px] sm:text-[11px] shrink-0 ${active ? "text-white/90" : "text-[#8A93A0] dark:text-[var(--dark-text-muted)]"}`,
						children: item.count
					})
				]
			}, item.key);
		})
	});
}
function CategoryPanel({ activeKey, label, children, className = "space-y-4" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		role: "tabpanel",
		"aria-label": label,
		className,
		children
	}, activeKey);
}
// src/components/CarrierUssdModal.tsx
var USSD_META = {
	all: {
		title: "All Carrier USSD Codes",
		description: "All ETC & SFC balance, package, and callback codes"
	},
	emergency: {
		title: "24/7 Ethiopian Emergency Hotlines",
		description: "24/7 Ethiopian police, fire, ambulance, traffic, and essential utility hotlines"
	},
	ethio: {
		title: "ETC USSD Codes",
		description: "ETC airtime, package menu (*999#), transfer, and support codes"
	},
	safaricom: {
		title: "SFC USSD Codes",
		description: "SFC balance (*704#), offers (*777#), and support codes"
	},
	custom: {
		title: "Custom USSD Dialer",
		description: "Dial any custom USSD, Telebirr, or voucher recharge code directly"
	}
};
function EmergencyIcon({ category, id }) {
	if (id === "fire") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, {
		size: 15,
		className: "text-[#EF4444]"
	});
	if (category === "medical") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeartPulse, {
		size: 15,
		className: "text-[#EF4444]"
	});
	if (category === "utility") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wrench, {
		size: 15,
		className: "text-[#FF6A00]"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, {
		size: 15,
		className: "text-[#EF4444]"
	});
}
function CarrierUssdModal({ open, onClose, initialCategory = "all" }) {
	const { showNotice } = useCalls();
	useLockBodyScroll(open);
	useBackHandler({
		id: "carrier-ussd-modal",
		active: open,
		priority: 55,
		onBack: onClose
	});
	const prefersReducedMotion = useReducedMotion();
	const bodyScrollRef = (0, import_react.useRef)(null);
	const [activeCategory, setActiveCategory] = (0, import_react.useState)(initialCategory);
	const [customCode, setCustomCode] = (0, import_react.useState)("*127#");
	(0, import_react.useEffect)(() => {
		if (open) setActiveCategory(initialCategory);
	}, [open, initialCategory]);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		const onKey = (e) => {
			if (e.key === "Escape") onClose();
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [open, onClose]);
	(0, import_react.useEffect)(() => {
		if (bodyScrollRef.current) bodyScrollRef.current.scrollTop = 0;
	}, [activeCategory, open]);
	const ethioCount = ETHIOPIAN_USSD_CODES.filter((c) => c.carrier === "ETC").length;
	const safariCount = ETHIOPIAN_USSD_CODES.filter((c) => c.carrier === "SFC").length;
	const categories = [
		{
			key: "all",
			label: "All",
			icon: Hash,
			count: ETHIOPIAN_USSD_CODES.length
		},
		{
			key: "emergency",
			label: "SOS",
			icon: ShieldAlert,
			count: ETHIOPIAN_EMERGENCY_HOTLINES.length
		},
		{
			key: "ethio",
			label: "ETC",
			icon: Signal,
			count: ethioCount
		},
		{
			key: "safaricom",
			label: "SFC",
			icon: Phone,
			count: safariCount
		},
		{
			key: "custom",
			label: "Custom",
			icon: SlidersHorizontal
		}
	];
	const visibleCodes = activeCategory === "all" ? ETHIOPIAN_USSD_CODES : activeCategory === "ethio" ? ETHIOPIAN_USSD_CODES.filter((item) => item.carrier === "ETC") : activeCategory === "safaricom" ? ETHIOPIAN_USSD_CODES.filter((item) => item.carrier === "SFC") : [];
	const copyCode = async (code, label) => {
		try {
			await navigator.clipboard.writeText(code);
			showNotice(`Copied ${label} (${code}).`);
		} catch {
			showNotice(`Number / code: ${code}`);
		}
	};
	const cleanCustom = customCode.trim();
	const activeMeta = USSD_META[activeCategory];
	const modalContent = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		initial: { opacity: 0 },
		animate: { opacity: 1 },
		exit: { opacity: 0 },
		transition: { duration: prefersReducedMotion ? .08 : .12 },
		className: "fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#08246B]/55 dark:bg-black/75 p-0 sm:p-4 overscroll-contain",
		onClick: onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
			initial: prefersReducedMotion ? { opacity: 0 } : {
				opacity: 0,
				y: 14,
				scale: .985
			},
			animate: prefersReducedMotion ? { opacity: 1 } : {
				opacity: 1,
				y: 0,
				scale: 1
			},
			exit: prefersReducedMotion ? { opacity: 0 } : {
				opacity: 0,
				y: 10,
				scale: .985
			},
			transition: {
				duration: prefersReducedMotion ? .08 : .14,
				ease: [
					.16,
					1,
					.3,
					1
				]
			},
			className: "w-full sm:max-w-xl rounded-t-3xl sm:rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] flex flex-col h-[84dvh] sm:h-[620px] max-h-[90dvh] overflow-hidden shadow-xl",
			onClick: (e) => e.stopPropagation(),
			role: "dialog",
			"aria-modal": "true",
			"aria-label": "Ethiopian Emergency Hotlines and Carrier USSD Shortcuts",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "shrink-0 p-5 pb-3.5 border-b border-[#DDE4EA] dark:border-[var(--dark-border)] space-y-3.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5 min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: `w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${activeCategory === "emergency" ? "bg-[#EF4444]/15 text-[#EF4444]" : "bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00]"}`,
							children: activeCategory === "emergency" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { size: 18 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hash, { size: 18 })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-base font-semibold text-[#08246B] dark:text-white leading-snug",
								children: activeCategory === "emergency" ? "Ethiopian Emergency Hotlines" : "Carrier USSD & Hotlines"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-words",
								children: activeMeta.description
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						"aria-label": "Close USSD and emergency hotlines",
						className: "min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 18 })
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryTabs, {
					items: categories,
					activeKey: activeCategory,
					onChange: setActiveCategory,
					ariaLabel: "Carrier USSD and emergency categories",
					variant: "inset"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				ref: bodyScrollRef,
				className: "flex-1 min-h-0 overflow-y-auto overscroll-contain p-5 pb-[calc(1.5rem+var(--ca-inset-bottom))] sm:pb-5",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CategoryPanel, {
					activeKey: activeCategory,
					label: activeMeta.title,
					transitionStyle: "fade",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "pb-2 border-b border-[#DDE4EA]/70 dark:border-[var(--dark-border)]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-sm font-bold text-[#08246B] dark:text-white",
							children: activeMeta.title
						})
					}), activeCategory === "emergency" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "divide-y divide-[#DDE4EA] dark:divide-[var(--dark-border)] rounded-2xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F5F7FA]/60 dark:bg-[var(--dark-canvas)] overflow-hidden",
							children: ETHIOPIAN_EMERGENCY_HOTLINES.map((hotline) => {
								const isUrgent = hotline.category !== "utility";
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "px-3.5 py-3 flex items-center justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2.5 min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: `w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${isUrgent ? "bg-[#EF4444]/12" : "bg-[#FFF0E6] dark:bg-[#FF6A00]/15"}`,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmergencyIcon, {
												category: hotline.category,
												id: hotline.id
											})
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-center gap-x-2 gap-y-0.5",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-xs font-semibold text-[#08246B] dark:text-white",
														children: hotline.label
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[11px] font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
														children: hotline.amharicLabel
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: `text-xs font-mono font-bold tabular-nums ${isUrgent ? "text-[#EF4444]" : "text-[#FF6A00]"}`,
														children: hotline.number
													})
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-words",
												children: hotline.description
											})]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5 shrink-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => void copyCode(hotline.number, hotline.label),
											"aria-label": `Copy ${hotline.number}`,
											className: "min-h-[38px] min-w-[38px] flex items-center justify-center rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { size: 14 })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: toDialableUssdHref(hotline.number),
											onClick: () => showNotice(`Opening dialer for ${hotline.label} (${hotline.number})...`),
											className: `min-h-[38px] px-3 rounded-xl text-white text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap transition-colors ${isUrgent ? "bg-[#EF4444] hover:bg-[#DC2626]" : "bg-[#FF6A00] hover:bg-[#E65F00]"}`,
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { size: 13 }),
												"Call ",
												hotline.number
											]
										})]
									})]
								}, hotline.id);
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
							children: "Toll-free or standard Ethiopian shortcodes route directly through your phone dialer."
						})]
					}) : activeCategory !== "custom" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "divide-y divide-[#DDE4EA] dark:divide-[var(--dark-border)] rounded-2xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F5F7FA]/60 dark:bg-[var(--dark-canvas)] overflow-hidden",
						children: visibleCodes.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-3.5 py-3 flex items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-semibold text-[#08246B] dark:text-white",
										children: item.label
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[11px] font-mono font-bold text-[#FF6A00] tabular-nums",
										children: item.code
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-words",
									children: [
										item.carrier,
										" · ",
										item.description
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5 shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => void copyCode(item.code, item.label),
									"aria-label": `Copy ${item.code}`,
									className: "min-h-[38px] min-w-[38px] flex items-center justify-center rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { size: 14 })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: toDialableUssdHref(item.code),
									onClick: () => showNotice(`Opening dialer for ${item.code}...`),
									className: "min-h-[38px] px-3 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-white text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { size: 13 }), "Dial"]
								})]
							})]
						}, item.id))
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] p-4 space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
									children: "Custom USSD / Telebirr / Recharge code"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: customCode,
										onChange: (e) => setCustomCode(e.target.value),
										placeholder: "e.g. *127# or *805*PIN#",
										className: "flex-1 min-w-0 rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-2.5 text-sm font-mono text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
									}), cleanCustom && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: toDialableUssdHref(cleanCustom),
										onClick: () => showNotice(`Opening dialer for ${cleanCustom}...`),
										className: "min-h-[44px] px-4 py-2 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-white text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { size: 14 }), "Dial code"]
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap gap-1.5",
								children: [
									"*127#",
									"*805*",
									"*999#",
									"*777#"
								].map((preset) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setCustomCode(preset),
									className: "min-h-[34px] px-2.5 py-1 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-xs font-mono font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00]",
									children: preset
								}, preset))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
								children: "Hashes (#) are encoded automatically for mobile phone dialers."
							})
						]
					})]
				})
			})]
		}, "ussd-dialog")
	}, "ussd-backdrop") });
	if (typeof document === "undefined") return modalContent;
	return (0, import_react_dom.createPortal)(modalContent, document.body);
}
// src/components/AutoScrollText.tsx
function AutoScrollText({ text, className = "", title }) {
	const wrapRef = (0, import_react.useRef)(null);
	const measureRef = (0, import_react.useRef)(null);
	const [isOverflowing, setIsOverflowing] = (0, import_react.useState)(false);
	(0, import_react.useLayoutEffect)(() => {
		const wrapEl = wrapRef.current;
		const measureEl = measureRef.current;
		if (!wrapEl || !measureEl) return;
		const checkOverflow = () => {
			const next = measureEl.getBoundingClientRect().width > wrapEl.clientWidth + 1.5;
			setIsOverflowing((prev) => prev === next ? prev : next);
		};
		checkOverflow();
		let ro = null;
		if (typeof ResizeObserver !== "undefined") {
			ro = new ResizeObserver(checkOverflow);
			ro.observe(wrapEl);
			if (wrapEl.parentElement) ro.observe(wrapEl.parentElement);
		} else window.addEventListener("resize", checkOverflow);
		let cancelled = false;
		if (typeof document !== "undefined" && document.fonts?.ready) document.fonts.ready.then(() => {
			if (!cancelled) checkOverflow();
		});
		return () => {
			cancelled = true;
			ro?.disconnect();
			window.removeEventListener("resize", checkOverflow);
		};
	}, [text]);
	const durationSeconds = Math.min(18, Math.max(7, Math.round(text.length * .28)));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		ref: wrapRef,
		title: title ?? text,
		className: `relative block min-w-0 overflow-hidden ${isOverflowing ? "flex-1 ca-name-ticker-mask" : "max-w-full"}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			ref: measureRef,
			"aria-hidden": "true",
			className: `pointer-events-none invisible absolute left-0 top-0 whitespace-nowrap ${className}`,
			children: text
		}), isOverflowing ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "ca-name-ticker-track",
			style: { "--ca-ticker-duration": `${durationSeconds}s` },
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: `whitespace-nowrap pl-1.5 pr-10 ${className}`,
				children: text
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				"aria-hidden": "true",
				className: `ca-ticker-clone whitespace-nowrap pl-1.5 pr-10 ${className}`,
				children: text
			})]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: `block whitespace-nowrap ${className}`,
			children: text
		})]
	});
}
// src/components/ContactAvatar.tsx
var SIZE_CLASSES = {
	xs: "w-7 h-7 text-[10px]",
	sm: "w-9 h-9 text-xs",
	md: "w-10 h-10 text-xs",
	lg: "w-11 h-11 text-sm",
	xl: "w-12 h-12 text-base"
};
var ICON_SIZES = {
	xs: 13,
	sm: 15,
	md: 17,
	lg: 18,
	xl: 20
};
/**
* Renders 2-letter uppercase initials for named contacts (e.g. "Abel" -> "AB"),
* or a clean User icon on a neutral slate circle when only a phone number exists
* (never "+2" or trailing digits).
*/
function ContactAvatar({ name, number, colorKey, size = "md", className = "" }) {
	const label = initials(name, number);
	const sizeClass = SIZE_CLASSES[size];
	if (!label) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		"aria-hidden": "true",
		className: `${sizeClass} rounded-full flex items-center justify-center font-bold text-white bg-[#64748B] dark:bg-[#475569] shrink-0 select-none ${className}`.trim(),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, {
			size: ICON_SIZES[size],
			strokeWidth: 2.2
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		"aria-hidden": "true",
		className: `${sizeClass} rounded-full flex items-center justify-center font-bold text-white shrink-0 select-none ${className}`.trim(),
		style: { backgroundColor: avatarColor(colorKey ?? number) },
		children: label
	});
}
// src/components/CustomSelect.tsx
function CustomSelect({ value, options, onChange, ariaLabel, icon: Icon, flaticon, placeholder, activeHighlight = false, variant = "surface", fullWidth = false, compact = false, searchable = false, searchPlaceholder = "Search...", disabled = false, className = "" }) {
	const [open, setOpen] = (0, import_react.useState)(false);
	const [searchQuery, setSearchQuery] = (0, import_react.useState)("");
	const [coords, setCoords] = (0, import_react.useState)(null);
	const containerRef = (0, import_react.useRef)(null);
	const triggerRef = (0, import_react.useRef)(null);
	const menuRef = (0, import_react.useRef)(null);
	const listboxId = (0, import_react.useId)();
	const prefersReducedMotion = useReducedMotion();
	useBackHandler({
		id: `custom-select-${listboxId}`,
		active: open,
		priority: 80,
		onBack: () => setOpen(false)
	});
	const selected = options.find((opt) => opt.value === value);
	const displayLabel = selected?.label ?? placeholder ?? options[0]?.label ?? "Select";
	const isPlaceholder = !selected && Boolean(placeholder);
	const visibleOptions = (0, import_react.useMemo)(() => {
		const q = searchQuery.trim().toLowerCase();
		const matched = !q ? options : options.filter((opt) => opt.label.toLowerCase().includes(q) || (opt.sublabel ? opt.sublabel.toLowerCase().includes(q) : false));
		return searchable ? matched.slice(0, 50) : matched;
	}, [
		options,
		searchQuery,
		searchable
	]);
	(0, import_react.useEffect)(() => {
		if (!open) setSearchQuery("");
	}, [open]);
	(0, import_react.useEffect)(() => {
		if (disabled && open) setOpen(false);
	}, [disabled, open]);
	const updateCoords = (0, import_react.useCallback)(() => {
		const rect = triggerRef.current?.getBoundingClientRect();
		if (!rect) return;
		const viewportW = window.innerWidth;
		const viewportH = window.innerHeight;
		const margin = 12;
		const desiredWidth = fullWidth ? Math.max(rect.width, 190) : Math.max(rect.width, 210);
		const width = Math.min(desiredWidth, viewportW - 24);
		const left = Math.min(Math.max(margin, rect.left), Math.max(margin, viewportW - width - margin));
		const spaceBelow = viewportH - rect.bottom - margin;
		const spaceAbove = rect.top - margin;
		if (spaceBelow < 200 && spaceAbove > spaceBelow) setCoords({
			bottom: viewportH - rect.top + 6,
			left,
			width,
			maxHeight: Math.max(120, Math.min(264, spaceAbove - 6)),
			openUpward: true
		});
		else setCoords({
			top: rect.bottom + 6,
			left,
			width,
			maxHeight: Math.max(120, Math.min(264, spaceBelow - 6)),
			openUpward: false
		});
	}, [fullWidth]);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		updateCoords();
		const handlePointerDown = (e) => {
			const target = e.target;
			if (containerRef.current?.contains(target) || menuRef.current?.contains(target)) return;
			setOpen(false);
		};
		const handleKeyDown = (e) => {
			if (e.key === "Escape") {
				setOpen(false);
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
	}, [open, updateCoords]);
	const inactiveSurface = variant === "inset" ? "bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#FF6A00]/60" : "bg-white dark:bg-[var(--dark-surface)] border-[#DDE4EA] dark:border-[var(--dark-border)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)]";
	const triggerWidthClass = fullWidth ? "w-full justify-between" : "max-w-[min(100%,165px)] sm:max-w-[min(100%,195px)]";
	const triggerSizingClass = compact ? "min-h-[40px] px-2.5 py-1.5 text-xs" : "min-h-[44px] px-3 py-2 text-xs";
	const menuContent = typeof document !== "undefined" ? (0, import_react_dom.createPortal)(/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: open && coords && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
		ref: menuRef,
		id: listboxId,
		role: "listbox",
		"aria-label": ariaLabel,
		onClick: (e) => e.stopPropagation(),
		onMouseDown: (e) => e.stopPropagation(),
		initial: prefersReducedMotion ? { opacity: 0 } : {
			opacity: 0,
			y: coords.openUpward ? 4 : -4,
			scale: .98
		},
		animate: prefersReducedMotion ? { opacity: 1 } : {
			opacity: 1,
			y: 0,
			scale: 1
		},
		exit: prefersReducedMotion ? { opacity: 0 } : {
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
		style: {
			position: "fixed",
			top: coords.top,
			bottom: coords.bottom,
			left: coords.left,
			width: coords.width,
			maxHeight: coords.maxHeight
		},
		className: `z-[80] overflow-y-auto rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] shadow-xl p-1.5 space-y-0.5 ${coords.openUpward ? "origin-bottom" : "origin-top"}`,
		children: [searchable && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "sticky top-0 z-10 bg-white dark:bg-[var(--dark-surface)] pb-1.5 pt-0.5 px-0.5",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
						size: 13,
						className: "absolute left-2.5 top-1/2 -translate-y-1/2 text-[#8A93A0] pointer-events-none"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "search",
						value: searchQuery,
						onChange: (e) => setSearchQuery(e.target.value),
						placeholder: searchPlaceholder,
						autoFocus: true,
						className: "w-full rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] pl-8 pr-7 py-1.5 text-xs text-[#08246B] dark:text-white placeholder:text-[#8A93A0] focus:outline-none focus:border-[#FF6A00]"
					}),
					searchQuery && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setSearchQuery(""),
						"aria-label": "Clear search",
						className: "absolute right-1.5 top-1/2 -translate-y-1/2 p-1 text-[#8A93A0]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 12 })
					})
				]
			})
		}), visibleOptions.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "px-3 py-2 text-xs text-[#8A93A0] dark:text-[var(--dark-text-muted)]",
			children: "No matching options."
		}) : visibleOptions.map((opt) => {
			const isSelected = opt.value === value;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				role: "option",
				"aria-selected": isSelected,
				onClick: (e) => {
					e.stopPropagation();
					onChange(opt.value);
					setOpen(false);
				},
				className: `w-full min-h-[40px] px-3 py-2 rounded-xl flex items-center justify-between gap-2 text-left text-xs font-semibold transition-colors ${isSelected ? "bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00]" : "text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)]"}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "min-w-0 flex-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "flex items-start gap-2 min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "leading-snug break-words",
							children: opt.label
						}), typeof opt.count === "number" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: `text-[11px] font-mono tabular-nums shrink-0 ${isSelected ? "text-[#FF6A00]" : "text-[#4B5563] dark:text-[var(--dark-text-secondary)]"}`,
							children: opt.count
						})]
					}), opt.sublabel && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block text-[11px] font-normal text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-words mt-0.5",
						children: opt.sublabel
					})]
				}), isSelected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
					size: 14,
					className: "text-[#FF6A00] shrink-0"
				})]
			}, opt.value);
		})]
	}) }), document.body) : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref: containerRef,
		className: `relative ${fullWidth ? "w-full" : ""} ${className}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			ref: triggerRef,
			type: "button",
			disabled,
			"aria-label": ariaLabel,
			"aria-haspopup": "listbox",
			"aria-expanded": open,
			"aria-controls": listboxId,
			onClick: () => {
				if (!disabled) setOpen((prev) => !prev);
			},
			className: `${triggerSizingClass} ${triggerWidthClass} rounded-xl border font-semibold flex items-center gap-1.5 whitespace-nowrap transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${activeHighlight || open ? "bg-[#FFF0E6] dark:bg-[#FF6A00]/15 border-[#FF6A00] text-[#08246B] dark:text-white" : `${inactiveSurface} ${isPlaceholder ? "text-[#4B5563] dark:text-[var(--dark-text-secondary)]" : "text-[#08246B] dark:text-white"}`}`,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "flex items-center gap-1.5 min-w-0 flex-1",
				children: [
					flaticon ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlaticonIcon, {
						name: flaticon,
						className: "text-[13px] text-[#FF6A00] shrink-0"
					}) : Icon && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
						size: 13,
						className: "text-[#FF6A00] shrink-0"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AutoScrollText, {
						text: displayLabel,
						className: "flex-1"
					}),
					typeof selected?.count === "number" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-[11px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)] shrink-0",
						children: [
							"(",
							selected.count,
							")"
						]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
				size: 14,
				className: `text-[#4B5563] dark:text-[var(--dark-text-secondary)] shrink-0 transition-transform duration-150 ${open ? "rotate-180 text-[#FF6A00]" : ""}`
			})]
		}), menuContent]
	});
}
// src/components/ImportPreviewModal.tsx
function ImportPreviewModal({ pending, onClose, onConfirm }) {
	useLockBodyScroll(Boolean(pending));
	const prefersReducedMotion = useReducedMotion();
	(0, import_react.useEffect)(() => {
		if (!pending) return;
		const onKey = (e) => {
			if (e.key === "Escape") onClose();
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [pending, onClose]);
	useBackHandler({
		id: "import-preview-modal",
		active: Boolean(pending),
		priority: 60,
		onBack: onClose
	});
	const preview = pending?.preview ?? null;
	const backupBadges = preview ? [
		...preview.newTagsCount > 0 ? [{
			label: "Tags",
			detail: `${preview.newTagsCount} new`,
			icon: Tag
		}] : [],
		...preview.contactsCount > 0 ? [{
			label: "Contacts",
			detail: `${preview.newContactsCount} new · ${preview.updatedContactsCount} merge`,
			icon: Contact
		}] : [],
		...preview.scheduledCallsCount > 0 ? [{
			label: "Schedules",
			detail: `${preview.newScheduledCount} new`,
			icon: Clock
		}] : [],
		...preview.hasSettings ? [{
			label: "Settings",
			detail: "Included",
			icon: Settings
		}] : [],
		...preview.hasStreaks ? [{
			label: "Streaks",
			detail: "Included",
			icon: Flame
		}] : [],
		...preview.hasScore ? [{
			label: "Score",
			detail: `${preview.scorePreviewValue ?? 0} pts`,
			icon: Trophy
		}] : [],
		...preview.hasBadges ? [{
			label: "Badges",
			detail: "Included",
			icon: Award
		}] : [],
		...preview.hasContactMilestones ? [{
			label: "Milestones",
			detail: `${preview.contactMilestonesCount} contact`,
			icon: Flame
		}] : []
	] : [];
	const modalContent = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: pending && preview && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		initial: { opacity: 0 },
		animate: { opacity: 1 },
		exit: { opacity: 0 },
		transition: { duration: prefersReducedMotion ? .1 : .16 },
		onClick: onClose,
		className: "fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#08246B]/55 dark:bg-black/75 p-0 sm:p-4 overscroll-contain",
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
				duration: prefersReducedMotion ? .12 : .2,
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
			"aria-label": "Import Preview",
			className: "w-full sm:max-w-lg rounded-t-3xl sm:rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] flex flex-col max-h-[88dvh] overflow-hidden shadow-xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-5 py-4 border-b border-[#DDE4EA] dark:border-[var(--dark-border)] flex items-center justify-between gap-3 shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3 min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-10 h-10 rounded-xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSpreadsheet, { size: 19 })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-sm sm:text-base font-bold text-[#08246B] dark:text-white leading-snug",
								children: "Preview Before Import"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-all",
								children: [
									preview.filename,
									" · ",
									preview.formatLabel
								]
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						"aria-label": "Close import preview",
						className: "min-h-[40px] min-w-[40px] rounded-xl text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center justify-center shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 18 })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-5 overflow-y-auto overscroll-contain space-y-4 flex-1 min-h-0",
					children: [
						preview.newerSchemaWarning && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl bg-[#F59E0B]/12 border border-[#F59E0B]/35 px-3.5 py-2.5 flex items-start gap-2.5 text-xs text-[#08246B] dark:text-white",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
								size: 15,
								className: "text-[#F59E0B] mt-0.5 shrink-0"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								"This backup uses schema v",
								preview.schemaVersion,
								". Compatible calls, contacts, and settings will still import cleanly."
							] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-3 gap-2.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3 text-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-lg font-mono font-bold tabular-nums text-[#FF6A00]",
										children: preview.newCallsCount
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] font-semibold text-[#08246B] dark:text-white",
										children: "New calls"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3 text-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-lg font-mono font-bold tabular-nums text-[#08246B] dark:text-white",
										children: preview.duplicateCallsCount
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
										children: "Duplicates"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3 text-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: `text-lg font-mono font-bold tabular-nums ${preview.invalidCount > 0 ? "text-[#EF4444]" : "text-[#4B5563] dark:text-[var(--dark-text-secondary)]"}`,
										children: preview.invalidCount
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
										children: "Invalid"
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3.5 py-2.5 flex items-start gap-2.5 text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
								size: 15,
								className: "text-[#10B981] mt-0.5 shrink-0"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Deduplicated by normalized phone number, timestamp, and duration. Existing local tags and notes are always kept unless empty." }), preview.mergeUpdatesCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "font-semibold text-[#08246B] dark:text-white",
									children: [
										preview.mergeUpdatesCount,
										" existing call",
										preview.mergeUpdatesCount === 1 ? "" : "s",
										" will fill empty local notes, tags, or names."
									]
								})]
							})]
						}),
						backupBadges.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-semibold text-[#08246B] dark:text-white",
								children: "Backup sections included"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-2 gap-2",
								children: backupBadges.map((item) => {
									const Icon = item.icon;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-2 flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
											size: 14,
											className: "text-[#FF6A00] shrink-0"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs font-semibold text-[#08246B] dark:text-white leading-snug break-words",
												children: item.label
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-words",
												children: item.detail
											})]
										})]
									}, item.label);
								})
							})]
						}),
						preview.problems.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl bg-[#EF4444]/8 border border-[#EF4444]/30 p-3 space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs font-semibold text-[#DC2626] dark:text-[#F28B82] flex items-center gap-1.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
										size: 14,
										className: "shrink-0"
									}),
									"Skipped invalid rows (",
									preview.invalidCount,
									")"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "space-y-1 text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
								children: preview.problems.map((problem, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: problem }, `${idx}-${problem}`))
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-5 pt-3.5 pb-[calc(0.875rem+var(--ca-inset-bottom))] sm:pb-3.5 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F5F7FA]/80 dark:bg-[var(--dark-canvas)]/70 flex items-center justify-end gap-2 shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						className: "min-h-[42px] px-4 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white transition-colors",
						children: "Cancel"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						disabled: !preview.hasRestorableContent,
						onClick: onConfirm,
						className: "min-h-[42px] px-4 py-2 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] disabled:opacity-45 text-xs font-semibold text-white flex items-center gap-1.5 whitespace-nowrap transition-colors",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { size: 14 }), preview.hasRestorableContent ? preview.isBackup && preview.newCallsCount === 0 ? "Restore Backup" : preview.newCallsCount > 0 ? `Import ${preview.newCallsCount} New Call${preview.newCallsCount === 1 ? "" : "s"}` : "Apply Updates" : "Nothing New to Import"]
					})]
				})
			]
		}, "import-preview-dialog")
	}, "import-preview-backdrop") });
	if (typeof document === "undefined") return modalContent;
	return (0, import_react_dom.createPortal)(modalContent, document.body);
}
// src/components/QuickActionsMenu.tsx
function buildPrimaryItems(handlers) {
	return [
		{
			id: "schedule",
			label: "Schedule Call",
			shortLabel: "Schedule",
			subtitle: "Callback reminder",
			iconBg: "bg-[#FFF0E6] dark:bg-[#FF6A00]/15",
			iconColor: "text-[#FF6A00]",
			renderIcon: (size) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { size }),
			onClick: handlers.onScheduleCall
		},
		{
			id: "ussd",
			label: "Carrier USSD",
			shortLabel: "USSD",
			subtitle: "ETC & SFC codes",
			iconBg: "bg-[#8B5CF6]/15",
			iconColor: "text-[#8B5CF6]",
			renderIcon: (size) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hash, { size }),
			onClick: handlers.onOpenUssd
		},
		{
			id: "wishes",
			label: "Wishes & Alerts",
			shortLabel: "Wishes",
			subtitle: "Holidays & follow-ups",
			iconBg: "bg-[#F59E0B]/15",
			iconColor: "text-[#F59E0B]",
			renderIcon: () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlaticonIcon, {
				name: "fi-rr-gift",
				className: "text-[16px]"
			}),
			onClick: handlers.onOpenReminders
		},
		{
			id: "analytics",
			label: "View Analytics",
			shortLabel: "Analytics",
			subtitle: "Stats & call trends",
			iconBg: "bg-[#4FA3F7]/15",
			iconColor: "text-[#4FA3F7]",
			renderIcon: (size) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { size }),
			onClick: handlers.onOpenAnalytics
		}
	];
}
/**
* Style 3: Zero-FAB Top Action Strip
* Renders inline near the top of the Calls tab so nothing ever floats over call rows.
*/
function QuickActionsTopStrip({ handlers }) {
	const items = buildPrimaryItems(handlers);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		role: "toolbar",
		"aria-label": "Quick actions",
		className: "flex items-center gap-1.5 overflow-x-auto pb-0.5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
		children: [items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick: () => {
				triggerHaptic("tap");
				item.onClick();
			},
			className: "min-h-[44px] px-3 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] hover:border-[#FF6A00]/60 active:scale-[0.98] flex items-center gap-2 shrink-0 whitespace-nowrap transition-[border-color,transform]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: `w-7 h-7 rounded-lg ${item.iconBg} ${item.iconColor} flex items-center justify-center shrink-0`,
				children: item.renderIcon(14)
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-xs font-semibold text-[#08246B] dark:text-white",
				children: item.shortLabel
			})]
		}, item.id)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick: () => {
				triggerHaptic("tap");
				handlers.onOpenEmergency();
			},
			className: "min-h-[44px] px-3 py-2 rounded-xl border border-[#EF4444]/35 bg-[#EF4444]/8 dark:bg-[#EF4444]/15 hover:border-[#EF4444]/70 active:scale-[0.98] flex items-center gap-2 shrink-0 whitespace-nowrap transition-[border-color,transform]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "w-7 h-7 rounded-lg bg-[#EF4444]/15 text-[#EF4444] flex items-center justify-center shrink-0",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { size: 14 })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-xs font-semibold text-[#DC2626] dark:text-[#FCA5A5] tabular-nums",
				children: "991 SOS"
			})]
		})]
	});
}
/**
* Floating Quick Actions overlay supporting:
* - 'sheet': Native swipe-to-dismiss Bottom Sheet with 2x2 tile grid + dedicated Emergency bar
* - 'morph': Spring-expanding floating 2-column command card anchored to bottom-right
* - 'speed-dial': Staggered floating labeled action stack above the FAB
*/
var QuickActionsMenu = (0, import_react.memo)(function QuickActionsMenu({ style, isActive = true, handlers }) {
	const prefersReducedMotion = useReducedMotion();
	const [open, setOpen] = (0, import_react.useState)(false);
	const [isScrolling, setIsScrolling] = (0, import_react.useState)(false);
	const scrollTimerRef = (0, import_react.useRef)(null);
	const lastScrollYRef = (0, import_react.useRef)(typeof window !== "undefined" ? window.scrollY : 0);
	const handleClose = (0, import_react.useCallback)(() => setOpen(false), []);
	const handleToggle = (0, import_react.useCallback)(() => setOpen((prev) => !prev), []);
	const handleClearScrolling = (0, import_react.useCallback)(() => setIsScrolling(false), []);
	useLockBodyScroll(open);
	useBackHandler({
		id: "calls-quick-actions-drawer",
		active: open,
		priority: 40,
		onBack: handleClose
	});
	(0, import_react.useEffect)(() => {
		if (!isActive) {
			setOpen(false);
			setIsScrolling(false);
			return;
		}
		const handleScroll = () => {
			const currentY = window.scrollY;
			if (Math.abs(currentY - lastScrollYRef.current) <= 4) return;
			lastScrollYRef.current = currentY;
			setIsScrolling(true);
			if (scrollTimerRef.current !== null) window.clearTimeout(scrollTimerRef.current);
			scrollTimerRef.current = window.setTimeout(() => {
				setIsScrolling(false);
				scrollTimerRef.current = null;
			}, 650);
		};
		window.addEventListener("scroll", handleScroll, { passive: true });
		return () => {
			window.removeEventListener("scroll", handleScroll);
			if (scrollTimerRef.current !== null) window.clearTimeout(scrollTimerRef.current);
		};
	}, [isActive]);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		setIsScrolling(false);
		const onKeyDown = (e) => {
			if (e.key === "Escape") setOpen(false);
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [open]);
	const primaryItems = buildPrimaryItems(handlers);
	const runAction = (fn) => {
		triggerHaptic("tap");
		setOpen(false);
		fn();
	};
	const handleSheetDragEnd = (_, info) => {
		if (info.offset.y > 72 || info.velocity.y > 360) {
			triggerHaptic("tap");
			setOpen(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
			initial: { opacity: 0 },
			animate: { opacity: 1 },
			exit: { opacity: 0 },
			transition: { duration: prefersReducedMotion ? .06 : .1 },
			className: `fixed inset-0 z-40 touch-none overscroll-contain ${style === "sheet" ? "bg-black/45 dark:bg-black/65" : "bg-black/30 dark:bg-black/50"}`,
			"aria-hidden": "true",
			onClick: handleClose
		}, "quick-actions-backdrop") }),
		style === "sheet" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: open && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
			role: "dialog",
			"aria-modal": "true",
			"aria-label": "Quick actions",
			initial: prefersReducedMotion ? { opacity: 0 } : {
				y: "100%",
				opacity: .96
			},
			animate: prefersReducedMotion ? { opacity: 1 } : {
				y: 0,
				opacity: 1
			},
			exit: prefersReducedMotion ? { opacity: 0 } : {
				y: "100%",
				opacity: .96
			},
			transition: prefersReducedMotion ? { duration: .08 } : {
				duration: .14,
				ease: [
					.16,
					1,
					.3,
					1
				]
			},
			drag: prefersReducedMotion ? false : "y",
			dragConstraints: { top: 0 },
			dragElastic: {
				top: .04,
				bottom: .35
			},
			onDragEnd: handleSheetDragEnd,
			className: "fixed inset-x-0 bottom-0 z-50 mx-auto max-w-lg rounded-t-3xl bg-white dark:bg-[var(--dark-surface)] border-t border-x border-[#DDE4EA] dark:border-[var(--dark-border)] shadow-2xl px-4 pt-2.5 pb-[calc(1.25rem+var(--ca-inset-bottom))] space-y-3.5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-10 h-1.5 rounded-full bg-[#CBD5E1] dark:bg-[var(--dark-border)] mx-auto" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-2 px-0.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-sm font-bold text-[#08246B] dark:text-white",
						children: "Quick Actions"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
						children: "Shortcuts for calls, USSD codes, and alerts"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: handleClose,
						"aria-label": "Close Quick Actions",
						className: "w-10 h-10 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center justify-center transition-colors",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 16 })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-2 gap-2.5",
					children: primaryItems.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => runAction(item.onClick),
						className: "min-h-[86px] p-3 rounded-2xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] hover:border-[#FF6A00]/60 active:scale-[0.98] text-left flex flex-col justify-between gap-2 transition-[border-color,transform]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: `w-9 h-9 rounded-xl ${item.iconBg} ${item.iconColor} flex items-center justify-center shrink-0`,
							children: item.renderIcon(17)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-xs font-semibold text-[#08246B] dark:text-white leading-snug break-words",
								children: item.label
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-words",
								children: item.subtitle
							})]
						})]
					}, item.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => runAction(handlers.onOpenEmergency),
					className: "w-full min-h-[54px] px-3.5 py-2.5 rounded-2xl border border-[#EF4444]/35 bg-[#EF4444]/8 dark:bg-[#EF4444]/15 hover:border-[#EF4444]/70 active:scale-[0.99] flex items-center justify-between gap-3 text-left transition-[border-color,transform]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "flex items-center gap-3 min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "w-9 h-9 rounded-xl bg-[#EF4444] text-white flex items-center justify-center shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { size: 17 })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-xs font-bold text-[#DC2626] dark:text-[#FCA5A5] leading-snug",
								children: "Emergency Hotlines"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-[11px] font-mono tabular-nums text-[#7F1D1D] dark:text-[#FECACA]/85 leading-snug break-words",
								children: "991 Police · 939 Fire · 907 Ambulance"
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
						size: 16,
						className: "text-[#EF4444] shrink-0"
					})]
				})
			]
		}, "quick-actions-sheet") }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "fixed bottom-[calc(5rem+var(--ca-inset-bottom))] right-4 md:bottom-6 md:right-6 z-40 flex flex-col items-end gap-2.5",
			children: [
				style === "morph" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: open && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
					role: "menu",
					"aria-label": "Quick actions",
					initial: prefersReducedMotion ? { opacity: 0 } : {
						opacity: 0,
						scale: .86,
						y: 12
					},
					animate: prefersReducedMotion ? { opacity: 1 } : {
						opacity: 1,
						scale: 1,
						y: 0
					},
					exit: prefersReducedMotion ? { opacity: 0 } : {
						opacity: 0,
						scale: .9,
						y: 8
					},
					transition: prefersReducedMotion ? { duration: .08 } : {
						duration: .12,
						ease: [
							.16,
							1,
							.3,
							1
						]
					},
					className: "w-[292px] max-w-[calc(100vw-2rem)] rounded-[20px] bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] shadow-2xl p-3 space-y-2.5 origin-bottom-right",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2 px-0.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-xs font-bold text-[#08246B] dark:text-white flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, {
									size: 13,
									className: "text-[#FF6A00]"
								}), "Quick Actions"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: handleClose,
								"aria-label": "Close Quick Actions",
								className: "w-7 h-7 rounded-lg text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center justify-center transition-colors",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 14 })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-2 gap-1.5",
							children: primaryItems.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								role: "menuitem",
								onClick: () => runAction(item.onClick),
								className: "min-h-[68px] p-2.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] hover:border-[#FF6A00]/60 active:scale-[0.98] text-left flex flex-col justify-between gap-1.5 transition-[border-color,transform]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `w-7 h-7 rounded-lg ${item.iconBg} ${item.iconColor} flex items-center justify-center shrink-0`,
									children: item.renderIcon(14)
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11.5px] font-semibold text-[#08246B] dark:text-white leading-snug break-words",
									children: item.label
								})]
							}, item.id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							role: "menuitem",
							onClick: () => runAction(handlers.onOpenEmergency),
							className: "w-full min-h-[44px] px-2.5 py-2 rounded-xl border border-[#EF4444]/35 bg-[#EF4444]/8 dark:bg-[#EF4444]/15 hover:border-[#EF4444]/70 active:scale-[0.98] flex items-center justify-between gap-2 text-left transition-[border-color,transform]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-2 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "w-7 h-7 rounded-lg bg-[#EF4444] text-white flex items-center justify-center shrink-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { size: 14 })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-[11.5px] font-bold text-[#DC2626] dark:text-[#FCA5A5] leading-snug",
										children: "Emergency Hotlines"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-[10px] font-mono tabular-nums text-[#7F1D1D] dark:text-[#FECACA]/85 leading-snug",
										children: "991 · 939 · 907"
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
								size: 14,
								className: "text-[#EF4444] shrink-0"
							})]
						})
					]
				}, "quick-actions-morph-card") }),
				style === "speed-dial" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					role: "menu",
					"aria-label": "Quick actions",
					className: "flex flex-col items-end gap-2 mb-0.5",
					children: [{
						id: "emergency",
						label: "Emergency 991 · 907",
						iconBg: "bg-[#EF4444]",
						iconColor: "text-white",
						labelClass: "text-[#DC2626] dark:text-[#FCA5A5] border-[#EF4444]/40",
						renderIcon: () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { size: 16 }),
						onClick: handlers.onOpenEmergency
					}, ...primaryItems.map((item) => ({
						id: item.id,
						label: item.label,
						iconBg: `${item.iconBg} bg-white dark:bg-[var(--dark-surface)]`,
						iconColor: item.iconColor,
						labelClass: "text-[#08246B] dark:text-white border-[#DDE4EA] dark:border-[var(--dark-border)]",
						renderIcon: () => item.renderIcon(16),
						onClick: item.onClick
					}))].reverse().map((entry) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.button, {
						type: "button",
						role: "menuitem",
						initial: prefersReducedMotion ? { opacity: 0 } : {
							opacity: 0,
							y: 8,
							scale: .96
						},
						animate: prefersReducedMotion ? { opacity: 1 } : {
							opacity: 1,
							y: 0,
							scale: 1
						},
						exit: prefersReducedMotion ? { opacity: 0 } : {
							opacity: 0,
							y: 4,
							scale: .97
						},
						transition: prefersReducedMotion ? { duration: .06 } : {
							duration: .11,
							ease: [
								.16,
								1,
								.3,
								1
							]
						},
						onClick: () => runAction(entry.onClick),
						className: "group flex items-center gap-2.5 min-h-[44px] touch-manipulation will-change-transform active:scale-[0.97] transition-transform",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: `px-3 py-2 rounded-xl bg-white dark:bg-[var(--dark-surface)] border shadow-md text-xs font-semibold whitespace-nowrap ${entry.labelClass}`,
							children: entry.label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: `w-11 h-11 rounded-full border border-[#DDE4EA] dark:border-[var(--dark-border)] shadow-md flex items-center justify-center shrink-0 ${entry.iconBg} ${entry.iconColor}`,
							children: entry.renderIcon()
						})]
					}, entry.id))
				}) }),
				!(style === "morph" && open) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.button, {
					type: "button",
					onClick: () => {
						triggerHaptic("tap");
						handleClearScrolling();
						handleToggle();
					},
					onMouseEnter: handleClearScrolling,
					onFocus: handleClearScrolling,
					animate: isScrolling && !open ? prefersReducedMotion ? { opacity: .35 } : {
						opacity: .3,
						scale: .88,
						y: 6
					} : {
						opacity: 1,
						scale: 1,
						y: 0
					},
					transition: {
						duration: prefersReducedMotion ? .06 : .12,
						ease: [
							.16,
							1,
							.3,
							1
						]
					},
					"aria-expanded": open,
					"aria-haspopup": style === "sheet" ? "dialog" : "menu",
					"aria-label": open ? "Close Quick Actions" : "Open Quick Actions",
					title: "Quick Actions",
					className: "w-12 h-12 rounded-full bg-[#FF6A00] hover:bg-[#E65F00] active:scale-95 text-white shadow-lg shadow-[#FF6A00]/25 flex items-center justify-center touch-manipulation will-change-transform transition-[background-color,transform]",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
						animate: { rotate: open ? 90 : 0 },
						transition: {
							duration: prefersReducedMotion ? .05 : .1,
							ease: [
								.16,
								1,
								.3,
								1
							]
						},
						className: "flex items-center justify-center",
						children: open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 18 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { size: 18 })
					})
				})
			]
		})
	] });
});
// src/lib/quickReply.ts
var CALLBACK_QUICK_REPLY_TEMPLATES = [
	{
		id: "back-10m",
		labelEn: "Back in 10 min",
		labelAm: "በ10 ደቂቃ እደውላለሁ",
		textEn: "Sorry I missed your call — I'll call you back in 10 minutes.",
		textAm: "ይቅርታ ስልክህን አላነሳሁም — በ10 ደቂቃ ውስጥ እደውልልሃለሁ።"
	},
	{
		id: "in-meeting",
		labelEn: "In a meeting",
		labelAm: "ስብሰባ ላይ ነኝ",
		textEn: "I am in a meeting right now. Can I call you back shortly?",
		textAm: "አሁን ስብሰባ ላይ ነኝ። ትንሽ ቆይቼ ልደውልልህ?"
	},
	{
		id: "driving",
		labelEn: "Driving now",
		labelAm: "እየነዳሁ ነው",
		textEn: "Driving at the moment — I will call you as soon as I stop.",
		textAm: "አሁን እየነዳሁ ነው — እንደቆምኩ ወዲያው እደውልልሃለሁ።"
	},
	{
		id: "text-urgent",
		labelEn: "Text if urgent",
		labelAm: "አስቸኳይ ከሆነ ጻፍልኝ",
		textEn: "Can't talk right now — please send a text if it's urgent.",
		textAm: "አሁን ማውራት አልችልም — አስቸኳይ ከሆነ መልዕክት ላክልኝ።"
	}
];
function getQuickReplyText(template, lang) {
	return lang === "am" ? template.textAm : template.textEn;
}
function buildSmsReplyHref(phoneNumber, message) {
	return `sms:${phoneNumber.trim().replace(/[^\d+]/g, "")}?body=${encodeURIComponent(message.trim())}`;
}
function buildWhatsAppReplyHref(phoneNumber, message) {
	const digits = toWhatsAppPhoneDigits(phoneNumber);
	const text = encodeURIComponent(message.trim());
	if (!digits) return `https://wa.me/?text=${text}`;
	return `https://wa.me/${digits}?text=${text}`;
}
function buildTelegramReplyHref(phoneNumber, message, telegramUsername) {
	const text = encodeURIComponent(message.trim());
	const cleanUser = sanitizeSocialUsername(telegramUsername ?? "");
	if (cleanUser) return `https://t.me/${cleanUser}?text=${text}`;
	const local = normaliseEthPhone(phoneNumber);
	if (/^0[79]\d{8}$/.test(local)) return `https://t.me/+251${local.slice(1)}?text=${text}`;
	const digits = phoneNumber.replace(/\D/g, "");
	if (digits.length >= 9) return `https://t.me/+${digits}?text=${text}`;
	return `https://t.me/share/url?url=&text=${text}`;
}
// src/components/QuickReplyModal.tsx
function QuickReplyModal({ target, onClose }) {
	const { contacts, calendarPrefs, showNotice } = useCalls();
	const open = Boolean(target);
	useLockBodyScroll(open);
	const prefersReducedMotion = useReducedMotion();
	const defaultLang = calendarPrefs.defaultLang === "amharic" ? "am" : "en";
	const [lang, setLang] = (0, import_react.useState)(defaultLang);
	const [selectedTemplateId, setSelectedTemplateId] = (0, import_react.useState)(CALLBACK_QUICK_REPLY_TEMPLATES[0].id);
	const [message, setMessage] = (0, import_react.useState)(getQuickReplyText(CALLBACK_QUICK_REPLY_TEMPLATES[0], defaultLang));
	const [copied, setCopied] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (!target) return;
		const initLang = calendarPrefs.defaultLang === "amharic" ? "am" : "en";
		const first = CALLBACK_QUICK_REPLY_TEMPLATES[0];
		setLang(initLang);
		setSelectedTemplateId(first.id);
		setMessage(getQuickReplyText(first, initLang));
		setCopied(false);
	}, [target, calendarPrefs.defaultLang]);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		const onKey = (e) => {
			if (e.key === "Escape") onClose();
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [open, onClose]);
	useBackHandler({
		id: "quick-reply-modal",
		active: open,
		priority: 58,
		onBack: onClose
	});
	const savedProfile = target ? contacts[getContactKey(target.number)] : void 0;
	const displayName = target ? formatDisplayNameOrPhone(savedProfile?.name || target.name, target.number) : "";
	const cleanMessage = message.trim();
	const handleSelectLang = (nextLang) => {
		triggerHaptic("tap");
		setLang(nextLang);
		const tpl = CALLBACK_QUICK_REPLY_TEMPLATES.find((t) => t.id === selectedTemplateId) ?? CALLBACK_QUICK_REPLY_TEMPLATES[0];
		setMessage(getQuickReplyText(tpl, nextLang));
	};
	const handleSelectTemplate = (templateId) => {
		triggerHaptic("tap");
		setSelectedTemplateId(templateId);
		const tpl = CALLBACK_QUICK_REPLY_TEMPLATES.find((t) => t.id === templateId);
		if (tpl) setMessage(getQuickReplyText(tpl, lang));
	};
	const handleCopy = async () => {
		if (!cleanMessage) return;
		try {
			await navigator.clipboard.writeText(cleanMessage);
			triggerHaptic("success");
			setCopied(true);
			showNotice("Quick reply copied to clipboard.");
			window.setTimeout(() => setCopied(false), 1800);
		} catch {
			showNotice("Could not copy message.");
		}
	};
	const modalContent = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: target && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		initial: { opacity: 0 },
		animate: { opacity: 1 },
		exit: { opacity: 0 },
		transition: { duration: prefersReducedMotion ? .1 : .14 },
		className: "fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#08246B]/55 dark:bg-black/75 p-0 sm:p-4 overscroll-contain",
		onClick: onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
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
				y: 10,
				scale: .985
			},
			transition: {
				duration: prefersReducedMotion ? .1 : .18,
				ease: [
					.22,
					1,
					.36,
					1
				]
			},
			className: "w-full sm:max-w-md rounded-t-3xl sm:rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-5 pb-[calc(1.25rem+var(--ca-inset-bottom))] sm:pb-5 space-y-4 max-h-[90dvh] overflow-y-auto overscroll-contain shadow-xl",
			onClick: (e) => e.stopPropagation(),
			role: "dialog",
			"aria-modal": "true",
			"aria-label": "Callback quick reply",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5 min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-9 h-9 rounded-xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { size: 17 })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "text-sm font-bold text-[#08246B] dark:text-white truncate",
								children: ["Quick reply to ", displayName]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums truncate",
								children: target.number
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						"aria-label": "Close quick reply",
						className: "min-h-[36px] min-w-[36px] rounded-xl text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center justify-center shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 16 })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-2 gap-1 p-1 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)]",
					children: [{
						key: "en",
						label: "English"
					}, {
						key: "am",
						label: "አማርኛ"
					}].map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => handleSelectLang(opt.key),
						className: `min-h-[36px] rounded-lg text-xs font-semibold transition-colors ${lang === opt.key ? "bg-[#08246B] dark:bg-[#FF6A00] text-white" : "text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white"}`,
						children: opt.label
					}, opt.key))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-2 gap-2",
					children: CALLBACK_QUICK_REPLY_TEMPLATES.map((tpl) => {
						const active = selectedTemplateId === tpl.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => handleSelectTemplate(tpl.id),
							className: `min-h-[42px] px-3 py-2 rounded-xl border text-left text-xs font-semibold leading-snug active:scale-[0.98] transition-transform duration-150 ${active ? "border-[#FF6A00] bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#08246B] dark:text-white" : "border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F7F9FB] dark:bg-[var(--dark-canvas)] text-[#08246B] dark:text-white hover:border-[#FF6A00]/60"}`,
							children: lang === "am" ? tpl.labelAm : tpl.labelEn
						}, tpl.id);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "quick-reply-message",
							className: "text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
							children: "Message"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => void handleCopy(),
							className: "inline-flex items-center gap-1 text-xs font-semibold text-[#FF6A00] hover:underline",
							children: [copied ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 12 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { size: 12 }), copied ? "Copied" : "Copy"]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						id: "quick-reply-message",
						rows: 3,
						maxLength: 320,
						value: message,
						onChange: (e) => setMessage(e.target.value),
						className: "w-full rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-2.5 text-sm text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00] resize-none"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-3 gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: buildSmsReplyHref(target.number, cleanMessage),
							onClick: () => {
								triggerHaptic("tap");
								onClose();
							},
							className: "min-h-[44px] px-2.5 rounded-xl bg-[#08246B] hover:bg-[#0D328E] dark:bg-[#1E3A8A] text-white text-xs font-semibold flex items-center justify-center gap-1.5 whitespace-nowrap active:scale-[0.97] transition-transform duration-150",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { size: 14 }), "SMS"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: buildWhatsAppReplyHref(target.number, cleanMessage),
							target: "_blank",
							rel: "noopener noreferrer",
							onClick: () => {
								triggerHaptic("tap");
								onClose();
							},
							className: "min-h-[44px] px-2.5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-semibold flex items-center justify-center gap-1.5 whitespace-nowrap active:scale-[0.97] transition-transform duration-150",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { size: 14 }), "WhatsApp"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: buildTelegramReplyHref(target.number, cleanMessage, savedProfile?.telegramUsername),
							target: "_blank",
							rel: "noopener noreferrer",
							onClick: () => {
								triggerHaptic("tap");
								onClose();
							},
							className: "min-h-[44px] px-2.5 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-white text-xs font-semibold flex items-center justify-center gap-1.5 whitespace-nowrap active:scale-[0.97] transition-transform duration-150",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { size: 14 }), "Telegram"]
						})
					]
				})
			]
		}, "quick-reply-dialog")
	}, "quick-reply-backdrop") });
	if (typeof document === "undefined") return null;
	return (0, import_react_dom.createPortal)(modalContent, document.body);
}
// src/components/SimpleScheduleTimePicker.tsx
function pad2(n) {
	return String(n).padStart(2, "0");
}
function parseDateTimeOrNow(value) {
	const m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(value.trim());
	if (m) {
		const dt = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]), Number(m[4]), Number(m[5]), 0, 0);
		if (!Number.isNaN(dt.getTime())) return dt;
	}
	return new Date(Date.now() + 36e5);
}
function SimpleScheduleTimePicker({ value, onChange, variant = "inset", ariaLabel = "Scheduled date and time", resetKey }) {
	const [activePreset, setActivePreset] = (0, import_react.useState)("1h");
	const [customOpen, setCustomOpen] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setActivePreset("1h");
		setCustomOpen(false);
	}, [resetKey]);
	const currentDate = (0, import_react.useMemo)(() => parseDateTimeOrNow(value), [value]);
	const parsedMs = currentDate.getTime();
	const hours24 = currentDate.getHours();
	const isPm = hours24 >= 12;
	const hour12 = hours24 % 12 === 0 ? 12 : hours24 % 12;
	const minute = currentDate.getMinutes();
	const ymdValue = `${currentDate.getFullYear()}-${pad2(currentDate.getMonth() + 1)}-${pad2(currentDate.getDate())}`;
	const today = /* @__PURE__ */ new Date();
	const todayYmd = `${today.getFullYear()}-${pad2(today.getMonth() + 1)}-${pad2(today.getDate())}`;
	const tomorrow = new Date(today);
	tomorrow.setDate(tomorrow.getDate() + 1);
	const tomorrowYmd = `${tomorrow.getFullYear()}-${pad2(tomorrow.getMonth() + 1)}-${pad2(tomorrow.getDate())}`;
	const updateDate = (next) => {
		setActivePreset("custom");
		onChange(toDateTimeLocalValue(next.getTime()));
	};
	const setDayFromYmd = (ymd) => {
		const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(ymd);
		if (!m) return;
		const next = new Date(currentDate);
		next.setFullYear(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
		updateDate(next);
	};
	const setHour12 = (nextHour12) => {
		const clamped = (nextHour12 - 1 + 12) % 12 + 1;
		const h24 = isPm ? clamped === 12 ? 12 : clamped + 12 : clamped === 12 ? 0 : clamped;
		const next = new Date(currentDate);
		next.setHours(h24);
		updateDate(next);
	};
	const setMinuteVal = (nextMin) => {
		const clamped = (nextMin % 60 + 60) % 60;
		const next = new Date(currentDate);
		next.setMinutes(clamped);
		updateDate(next);
	};
	const setPeriod = (pm) => {
		if (pm === isPm) return;
		const next = new Date(currentDate);
		next.setHours(pm ? hours24 % 12 + 12 : hours24 % 12);
		updateDate(next);
	};
	const presets = [
		{
			key: "15m",
			label: "In 15m",
			getTs: () => Date.now() + 9e5
		},
		{
			key: "1h",
			label: "In 1h",
			getTs: () => Date.now() + 36e5
		},
		{
			key: "evening",
			label: "6:00 PM",
			getTs: () => nextOccurrenceAtHour(18, 0)
		},
		{
			key: "tomorrow",
			label: "Tomorrow 9 AM",
			getTs: () => tomorrowAtHour(9)
		}
	];
	const inactiveBtn = variant === "inset" ? "bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#08246B] dark:text-white hover:border-[#FF6A00]/70" : "bg-white dark:bg-[var(--dark-surface)] border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#08246B] dark:text-white hover:border-[#FF6A00]/70";
	const cardSurface = variant === "inset" ? "bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border-[#DDE4EA] dark:border-[var(--dark-border)]" : "bg-white dark:bg-[var(--dark-surface)] border-[#DDE4EA] dark:border-[var(--dark-border)]";
	const innerControl = variant === "inset" ? "bg-white dark:bg-[var(--dark-surface)] border-[#DDE4EA] dark:border-[var(--dark-border)]" : "bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border-[#DDE4EA] dark:border-[var(--dark-border)]";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-2.5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-1.5",
				children: [presets.map((preset) => {
					const isSelected = activePreset === preset.key && !customOpen;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							triggerHaptic("tap");
							setActivePreset(preset.key);
							setCustomOpen(false);
							onChange(toDateTimeLocalValue(preset.getTs()));
						},
						className: `min-h-[40px] px-3 py-1.5 rounded-xl border text-xs font-semibold whitespace-nowrap transition-colors ${isSelected ? "bg-[#FF6A00] border-[#FF6A00] text-white" : inactiveBtn}`,
						children: preset.label
					}, preset.key);
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => {
						triggerHaptic("tap");
						setActivePreset("custom");
						setCustomOpen((prev) => !prev);
					},
					className: `min-h-[40px] px-3 py-1.5 rounded-xl border text-xs font-semibold whitespace-nowrap inline-flex items-center gap-1.5 transition-colors ${customOpen || activePreset === "custom" ? "bg-[#FFF0E6] dark:bg-[#FF6A00]/15 border-[#FF6A00] text-[#FF6A00]" : inactiveBtn}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, {
						size: 13,
						className: "shrink-0"
					}), "Custom"]
				})]
			}),
			customOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"aria-label": ariaLabel,
				className: `rounded-2xl border p-3.5 space-y-3 ${cardSurface}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
						children: "Date"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-1.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									triggerHaptic("tap");
									setDayFromYmd(todayYmd);
								},
								className: `min-h-[38px] px-3 py-1.5 rounded-xl border text-xs font-semibold whitespace-nowrap transition-colors ${ymdValue === todayYmd ? "bg-[#FF6A00] border-[#FF6A00] text-white" : `${innerControl} text-[#08246B] dark:text-white hover:border-[#FF6A00]/60`}`,
								children: "Today"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									triggerHaptic("tap");
									setDayFromYmd(tomorrowYmd);
								},
								className: `min-h-[38px] px-3 py-1.5 rounded-xl border text-xs font-semibold whitespace-nowrap transition-colors ${ymdValue === tomorrowYmd ? "bg-[#FF6A00] border-[#FF6A00] text-white" : `${innerControl} text-[#08246B] dark:text-white hover:border-[#FF6A00]/60`}`,
								children: "Tomorrow"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex-1 min-w-[138px]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DatePickerField, {
									value: ymdValue,
									minDate: todayYmd,
									onChange: setDayFromYmd,
									variant: variant === "inset" ? "surface" : "inset",
									ariaLabel: "Pick custom date"
								})
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "pt-2.5 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] space-y-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
								children: "Time"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-xs font-mono font-bold tabular-nums text-[#08246B] dark:text-white",
								children: [
									pad2(hour12),
									":",
									pad2(minute),
									" ",
									isPm ? "PM" : "AM"
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: `flex items-center rounded-xl border px-1 py-0.5 ${innerControl}`,
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => {
													triggerHaptic("tap");
													setHour12(hour12 - 1);
												},
												"aria-label": "Decrease hour",
												className: "w-8 h-8 rounded-lg text-sm font-bold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#FF6A00]",
												children: "−"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "w-7 text-center text-xs font-mono font-bold tabular-nums text-[#08246B] dark:text-white",
												children: pad2(hour12)
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => {
													triggerHaptic("tap");
													setHour12(hour12 + 1);
												},
												"aria-label": "Increase hour",
												className: "w-8 h-8 rounded-lg text-sm font-bold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#FF6A00]",
												children: "+"
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-sm font-bold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
										children: ":"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: `flex items-center rounded-xl border px-1 py-0.5 ${innerControl}`,
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => {
													triggerHaptic("tap");
													setMinuteVal(minute - 5);
												},
												"aria-label": "Decrease minutes",
												className: "w-8 h-8 rounded-lg text-sm font-bold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#FF6A00]",
												children: "−"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "w-7 text-center text-xs font-mono font-bold tabular-nums text-[#08246B] dark:text-white",
												children: pad2(minute)
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => {
													triggerHaptic("tap");
													setMinuteVal(minute + 5);
												},
												"aria-label": "Increase minutes",
												className: "w-8 h-8 rounded-lg text-sm font-bold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#FF6A00]",
												children: "+"
											})
										]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: `grid grid-cols-2 p-0.5 rounded-xl border shrink-0 ${innerControl}`,
								children: ["AM", "PM"].map((period) => {
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => {
											triggerHaptic("tap");
											setPeriod(period === "PM");
										},
										className: `px-2.5 py-1.5 rounded-lg text-xs font-bold transition-colors ${period === "PM" === isPm ? "bg-[#FF6A00] text-white" : "text-[#4B5563] dark:text-[var(--dark-text-secondary)]"}`,
										children: period
									}, period);
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-4 gap-1.5 pt-0.5",
							children: [
								0,
								15,
								30,
								45
							].map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									triggerHaptic("tap");
									setMinuteVal(m);
								},
								className: `min-h-[34px] rounded-lg border text-xs font-mono font-semibold tabular-nums transition-colors ${minute === m ? "bg-[#FFF0E6] dark:bg-[#FF6A00]/15 border-[#FF6A00] text-[#FF6A00]" : `${innerControl} text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white`}`,
								children: [":", pad2(m)]
							}, m))
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "flex items-center gap-1.5 text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {
					size: 12,
					className: "text-[#FF6A00] shrink-0"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatScheduleSummary(parsedMs) })]
			})
		]
	});
}
// src/components/QuickScheduleModal.tsx
function QuickScheduleModal({ contact, open = false, onClose }) {
	const { contacts, scheduleCall, showNotice, notificationsEnabled, setNotificationsEnabled, notificationPermission, requestAlertPermissions, nativeAlarmReliability, refreshNativeAlarmReliability } = useCalls();
	const [pickedContact, setPickedContact] = (0, import_react.useState)(null);
	const [queryOrNumber, setQueryOrNumber] = (0, import_react.useState)("");
	const [name, setName] = (0, import_react.useState)("");
	const [scheduledAt, setScheduledAt] = (0, import_react.useState)(() => toDateTimeLocalValue(Date.now() + 36e5));
	const [note, setNote] = (0, import_react.useState)("");
	const isVisible = Boolean(contact) || open;
	useLockBodyScroll(isVisible);
	const prefersReducedMotion = useReducedMotion();
	(0, import_react.useEffect)(() => {
		if (!isVisible) return;
		setScheduledAt(toDateTimeLocalValue(Date.now() + 36e5));
		setNote("");
		setQueryOrNumber("");
		setPickedContact(contact ?? null);
		setName(contact ? contact.name : "");
		if (isNativeCapacitor()) refreshNativeAlarmReliability();
	}, [
		contact,
		isVisible,
		refreshNativeAlarmReliability
	]);
	(0, import_react.useEffect)(() => {
		if (!isVisible) return;
		const onKey = (e) => {
			if (e.key === "Escape") onClose();
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [isVisible, onClose]);
	useBackHandler({
		id: "quick-schedule-modal",
		active: isVisible,
		priority: 55,
		onBack: onClose,
		hasUnsavedChanges: () => Boolean(!contact && (queryOrNumber.trim() || name.trim()) || note.trim()),
		unsavedMessage: "Discard scheduled callback draft?"
	});
	const savedList = (0, import_react.useMemo)(() => {
		if (!isVisible) return [];
		const collator = new Intl.Collator(void 0, { sensitivity: "base" });
		return Object.values(contacts).sort((a, b) => collator.compare(a.name, b.name));
	}, [contacts, isVisible]);
	const matchingContacts = (0, import_react.useMemo)(() => {
		if (!isVisible) return [];
		const q = queryOrNumber.trim().toLowerCase();
		if (!q) return savedList.slice(0, 5);
		return savedList.filter((c) => c.name.toLowerCase().includes(q) || c.number.toLowerCase().includes(q)).slice(0, 5);
	}, [
		isVisible,
		savedList,
		queryOrNumber
	]);
	const activeContact = contact ?? pickedContact;
	const trimmedInput = queryOrNumber.trim();
	const looksLikePhone = /[0-9+]/.test(trimmedInput) && trimmedInput.replace(/\D/g, "").length >= 3;
	const targetNumber = activeContact ? activeContact.number : trimmedInput;
	const targetName = activeContact ? activeContact.name : name.trim();
	const handleSubmit = (e) => {
		e.preventDefault();
		if (!targetNumber) {
			showNotice("Pick a contact or enter a phone number.");
			return;
		}
		const parsed = parseDateTimeLocalValue(scheduledAt);
		if (Number.isNaN(parsed)) {
			showNotice("Choose a valid date and time.");
			return;
		}
		triggerHaptic("success");
		scheduleCall({
			number: targetNumber,
			name: targetName || null,
			scheduledFor: parsed,
			note: note.trim() || null
		});
		onClose();
	};
	const modalContent = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: isVisible && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		initial: { opacity: 0 },
		animate: { opacity: 1 },
		exit: { opacity: 0 },
		transition: { duration: prefersReducedMotion ? .08 : .12 },
		className: "fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#08246B]/55 dark:bg-black/75 p-0 sm:p-4 overscroll-contain",
		onClick: onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
			initial: prefersReducedMotion ? { opacity: 0 } : {
				opacity: 0,
				y: 14,
				scale: .985
			},
			animate: prefersReducedMotion ? { opacity: 1 } : {
				opacity: 1,
				y: 0,
				scale: 1
			},
			exit: prefersReducedMotion ? { opacity: 0 } : {
				opacity: 0,
				y: 10,
				scale: .985
			},
			transition: {
				duration: prefersReducedMotion ? .08 : .14,
				ease: [
					.16,
					1,
					.3,
					1
				]
			},
			className: "w-full sm:max-w-md rounded-t-3xl sm:rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-5 pb-[calc(1.25rem+var(--ca-inset-bottom))] sm:pb-5 space-y-4 max-h-[90dvh] overflow-y-auto overscroll-contain shadow-xl",
			onClick: (e) => e.stopPropagation(),
			role: "dialog",
			"aria-modal": "true",
			"aria-label": activeContact ? `Schedule call with ${activeContact.name}` : "Schedule call",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-10 h-1 rounded-full bg-[#DDE4EA] dark:bg-[var(--dark-border)] mx-auto sm:hidden" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5 min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-9 h-9 rounded-xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { size: 18 })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-base font-semibold text-[#08246B] dark:text-white leading-snug",
								children: "Schedule Call"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
								children: "Pick who and when — takes 2 taps"
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						"aria-label": "Close schedule dialog",
						className: "min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 18 })
					})]
				}),
				isNativeCapacitor() && (!notificationsEnabled || notificationPermission !== "granted" || nativeAlarmReliability.ready && (nativeAlarmReliability.exactAlarm !== "granted" || !nativeAlarmReliability.batteryOptimizationIgnored && nativeAlarmReliability.isAggressiveOem)) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl border border-[#FF6A00]/35 bg-[#FFF4EB] dark:bg-[#FF6A00]/12 px-3 py-2 flex items-center justify-between gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start gap-2 min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellRing, {
							size: 15,
							className: "text-[#FF6A00] shrink-0 mt-0.5",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] font-medium text-[#08246B] dark:text-white leading-snug",
							children: !notificationsEnabled || notificationPermission !== "granted" ? "Notifications are off — reminders stay silent while closed." : nativeAlarmReliability.exactAlarm !== "granted" ? "Allow Alarms & reminders so closed-app alerts ring on time." : `Allow Unrestricted battery on ${nativeAlarmReliability.oemFamily} so background alarms stay active.`
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: async () => {
							if (!notificationsEnabled || notificationPermission !== "granted") {
								if (await requestAlertPermissions() === "granted") setNotificationsEnabled(true);
								refreshNativeAlarmReliability();
							} else if (nativeAlarmReliability.exactAlarm !== "granted") {
								await openExactAlarmSettings();
								window.setTimeout(() => void refreshNativeAlarmReliability(), 500);
							} else {
								await openBatteryOptimizationSettings();
								window.setTimeout(() => void refreshNativeAlarmReliability(), 600);
							}
						},
						className: "min-h-[36px] px-3 py-1 rounded-lg bg-[#FF6A00] hover:bg-[#E65F00] text-white text-[11px] font-semibold whitespace-nowrap shrink-0",
						children: !notificationsEnabled || notificationPermission !== "granted" ? "Enable" : nativeAlarmReliability.exactAlarm !== "granted" ? "Allow Alarms" : "Battery"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleSubmit,
					className: "space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-xs font-semibold text-[#08246B] dark:text-white",
								children: "Who to call"
							}), activeContact ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-3 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2.5 min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactAvatar, {
										name: activeContact.name,
										number: activeContact.number,
										size: "sm"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-semibold text-[#08246B] dark:text-white leading-snug break-words",
											children: formatDisplayNameOrPhone(activeContact.name, activeContact.number)
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)] break-all",
											children: activeContact.number
										})]
									})]
								}), !contact && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										setPickedContact(null);
										setQueryOrNumber("");
										setName("");
									},
									className: "min-h-[34px] px-2.5 rounded-lg text-xs font-semibold text-[#FF6A00] hover:bg-[#FFF0E6] dark:hover:bg-[#FF6A00]/15 shrink-0",
									children: "Change"
								})]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "relative",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
											size: 15,
											className: "absolute left-3 top-1/2 -translate-y-1/2 text-[#8A93A0] pointer-events-none"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											value: queryOrNumber,
											onChange: (e) => setQueryOrNumber(e.target.value),
											placeholder: savedList.length > 0 ? "Search contact or enter phone (+251...)" : "Enter phone number (+251...)",
											className: "w-full min-h-[44px] rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] pl-9 pr-3 py-2 text-xs text-[#08246B] dark:text-white placeholder:text-[#8A93A0] focus:outline-none focus:border-[#FF6A00]"
										})]
									}),
									matchingContacts.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] divide-y divide-[#DDE4EA] dark:divide-[var(--dark-border)] overflow-hidden",
										children: matchingContacts.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												triggerHaptic("tap");
												setPickedContact(c);
												setQueryOrNumber(c.number);
												setName(c.name);
											},
											className: "w-full min-h-[44px] px-3 py-2 flex items-center justify-between gap-2 text-left bg-white dark:bg-[var(--dark-surface)] hover:bg-[#EEF2F6]/70 dark:hover:bg-[var(--dark-elevated)] transition-colors",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2.5 min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactAvatar, {
													name: c.name,
													number: c.number,
													size: "xs"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-xs font-semibold text-[#08246B] dark:text-white leading-snug break-words",
													children: c.name
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[11px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)] shrink-0",
												children: c.number
											})]
										}, c.key))
									}),
									(looksLikePhone || savedList.length === 0) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: name,
										onChange: (e) => setName(e.target.value),
										placeholder: "Contact name (optional)",
										className: "w-full min-h-[42px] rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-2 text-xs text-[#08246B] dark:text-white placeholder:text-[#8A93A0] focus:outline-none focus:border-[#FF6A00]"
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-xs font-semibold text-[#08246B] dark:text-white",
								children: "When"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SimpleScheduleTimePicker, {
								value: scheduledAt,
								onChange: setScheduledAt,
								variant: "inset",
								resetKey: isVisible ? "open" : "closed"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: note,
							onChange: (e) => setNote(e.target.value),
							placeholder: "Note or topic (optional)",
							"aria-label": "Reminder note",
							className: "w-full min-h-[42px] rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-2 text-xs text-[#08246B] dark:text-white placeholder:text-[#8A93A0] focus:outline-none focus:border-[#FF6A00]"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 pt-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: onClose,
								className: "min-h-[46px] px-4 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] whitespace-nowrap",
								children: "Cancel"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "submit",
								className: "min-h-[46px] flex-1 px-5 py-2 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-xs font-semibold text-white whitespace-nowrap",
								children: "Schedule Call"
							})]
						})
					]
				})
			]
		}, "quick-schedule-dialog")
	}, "quick-schedule-backdrop") });
	if (typeof document === "undefined") return modalContent;
	return (0, import_react_dom.createPortal)(modalContent, document.body);
}
// src/preview/designVersion.ts
var STORAGE_KEY = "callanalyzer.designPreviewVersion.v4";
var listeners = /* @__PURE__ */ new Set();
function readInitialVersion() {
	if (typeof window === "undefined") return "v1.0.3";
	try {
		const params = new URLSearchParams(window.location.search);
		const param = (params.get("v") || params.get("preview") || "").toLowerCase();
		if (param === "v1.0.3" || param === "1.0.3" || param === "1.0.4" || param === "v1.0.4" || param === "original" || param === "main") return "v1.0.3";
		if (param === "v1.0.5" || param === "1.0.5" || param === "unslop") return "v1.0.5";
		if (param === "v1.0.6" || param === "1.0.6" || param === "simple" || param === "modern") return "v1.0.6";
		if (param === "v1.0.7" || param === "1.0.7" || param === "business" || param === "biz") return "v1.0.7";
		if (param === "v1.1.0" || param === "1.1.0" || param === "craft" || param === "emil") return "v1.1.0";
		const stored = window.localStorage.getItem(STORAGE_KEY);
		if (stored === "v1.0.3" || stored === "v1.0.5" || stored === "v1.0.6" || stored === "v1.0.7" || stored === "v1.1.0") return stored;
	} catch {}
	return "v1.0.3";
}
var currentVersion = readInitialVersion();
function applyDomAttribute(version) {
	if (typeof document === "undefined") return;
	document.documentElement.dataset.designVersion = version;
}
function initDesignVersion() {
	currentVersion = readInitialVersion();
	applyDomAttribute(currentVersion);
	return currentVersion;
}
function getDesignVersion() {
	return currentVersion;
}
function setDesignVersion(next) {
	if (next === currentVersion) {
		applyDomAttribute(next);
		return;
	}
	currentVersion = next;
	applyDomAttribute(next);
	try {
		window.localStorage.setItem(STORAGE_KEY, next);
	} catch {}
	listeners.forEach((listener) => listener());
}
function subscribe(listener) {
	listeners.add(listener);
	return () => {
		listeners.delete(listener);
	};
}
function useDesignVersion() {
	return (0, import_react.useSyncExternalStore)(subscribe, getDesignVersion, () => "v1.0.3");
}
// src/preview/WelcomeHeroV105.tsx
function getGreeting(name) {
	const hour = (/* @__PURE__ */ new Date()).getHours();
	const base = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
	return name.trim() ? `${base}, ${name.trim()}` : base;
}
function WelcomeHeroV105({ displayName, callsCount, savedContactsCount, unreturnedCount, upcomingHoliday, defaultLang, canSyncPhone, syncingPhone, onSyncPhone, onImportFile, onDismiss }) {
	const greeting = getGreeting(displayName);
	const todayEc = `${formatEthiopianShort(/* @__PURE__ */ new Date(), defaultLang)} EC`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "pb-3.5 border-b border-[#E6E3DC] dark:border-white/[0.08] flex flex-col sm:flex-row sm:items-end justify-between gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0 flex-1 space-y-1",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "v105-display text-lg sm:text-xl font-bold tracking-[-0.025em] text-[#16181D] dark:text-[#F3F2EE] truncate",
					children: greeting
				}), callsCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onDismiss,
					"aria-label": "Dismiss greeting",
					className: "sm:hidden w-8 h-8 -mr-1 rounded-lg text-[#5D626E] dark:text-[#989DA8] hover:bg-[#EFECE6] dark:hover:bg-white/[0.06] flex items-center justify-center shrink-0 transition-colors",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 15 })
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-xs text-[#5D626E] dark:text-[#989DA8] tabular-nums flex flex-wrap items-center gap-x-1.5 gap-y-0.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-mono font-semibold text-[#16181D] dark:text-[#F3F2EE]",
					children: todayEc
				}), callsCount === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					"aria-hidden": "true",
					className: "opacity-45",
					children: "·"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: upcomingHoliday ? `${upcomingHoliday.name} ${upcomingHoliday.isToday ? "today" : `in ${upcomingHoliday.daysUntil}d`}` : "Sync your phone or import a call file to begin" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						"aria-hidden": "true",
						className: "opacity-45",
						children: "·"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "font-mono",
						children: [callsCount.toLocaleString(), " calls"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						"aria-hidden": "true",
						className: "opacity-45",
						children: "·"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "font-mono",
						children: [savedContactsCount.toLocaleString(), " contacts"]
					}),
					unreturnedCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						"aria-hidden": "true",
						className: "opacity-45",
						children: "·"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "font-semibold text-[#D95B16] dark:text-[#F0742B]",
						children: [
							unreturnedCount,
							" callback",
							unreturnedCount === 1 ? "" : "s",
							" due"
						]
					})] })
				] })]
			})]
		}), callsCount === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-2 shrink-0",
			children: [canSyncPhone && onSyncPhone ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				disabled: syncingPhone,
				onClick: onSyncPhone,
				className: "min-h-[38px] px-3.5 py-1.5 rounded-lg bg-[#D95B16] hover:bg-[#BF4D10] dark:bg-[#E06722] dark:hover:bg-[#CC5A19] disabled:opacity-50 text-xs font-semibold text-white flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
					size: 13,
					className: syncingPhone ? "animate-spin" : ""
				}), syncingPhone ? "Syncing..." : "Sync Phone"]
			}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: onImportFile,
				className: canSyncPhone && onSyncPhone ? "min-h-[38px] px-3.5 py-1.5 rounded-lg border border-[#E6E3DC] dark:border-white/[0.1] bg-white dark:bg-[#16191E] text-xs font-semibold text-[#16181D] dark:text-[#F3F2EE] hover:bg-[#EFECE6] dark:hover:bg-[#1F232A] flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors" : "min-h-[38px] px-3.5 py-1.5 rounded-lg bg-[#D95B16] hover:bg-[#BF4D10] dark:bg-[#E06722] dark:hover:bg-[#CC5A19] text-xs font-semibold text-white flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, {
					size: 13,
					className: "shrink-0"
				}), "Import File"]
			})]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			onClick: onDismiss,
			"aria-label": "Dismiss greeting",
			className: "hidden sm:flex w-8 h-8 rounded-lg text-[#5D626E] dark:text-[#989DA8] hover:bg-[#EFECE6] dark:hover:bg-white/[0.06] items-center justify-center shrink-0 transition-colors",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 15 })
		})]
	});
}
// src/components/WelcomeHero.tsx
function getTimeGreeting(name, lang) {
	const hour = (/* @__PURE__ */ new Date()).getHours();
	const base = hour < 12 ? translateUi(lang, "welcome.goodMorning") : hour < 17 ? translateUi(lang, "welcome.goodAfternoon") : translateUi(lang, "welcome.goodEvening");
	return name.trim() ? `${base}, ${name.trim()}` : `${translateUi(lang, "welcome.selamPrefix")} · ${base}`;
}
function WelcomeHero({ displayName, callsCount, savedContactsCount, unreturnedCount, upcomingHoliday, defaultLang, canSyncPhone, syncingPhone, onSyncPhone, onImportFile, onDismiss }) {
	const { isAdmin, uiLang, t } = useCalls();
	const rawDesignVersion = useDesignVersion();
	if ((isAdmin ? rawDesignVersion : "v1.0.3") === "v1.0.5") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WelcomeHeroV105, {
		displayName,
		callsCount,
		savedContactsCount,
		unreturnedCount,
		upcomingHoliday,
		defaultLang,
		canSyncPhone,
		syncingPhone,
		onSyncPhone,
		onImportFile,
		onDismiss
	});
	const greeting = getTimeGreeting(displayName, uiLang);
	const effectiveCalLang = uiLang === "am" ? uiLangToCalendarLang(uiLang) : defaultLang;
	const todayEc = uiLang === "am" ? `${formatEthiopianShort(/* @__PURE__ */ new Date(), effectiveCalLang)} ዓ.ም` : `${formatEthiopianShort(/* @__PURE__ */ new Date(), effectiveCalLang)} EC`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3.5 py-2.5 sm:px-4 sm:py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-3 min-w-0 flex-1",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "w-9 h-9 rounded-xl bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] flex items-center justify-center shrink-0",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandLogo, { size: 26 })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0 flex-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-sm font-bold text-[#08246B] dark:text-white tracking-tight leading-snug break-words",
						children: greeting
					}), callsCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onDismiss,
						"aria-label": t("common.dismiss"),
						className: "sm:hidden w-8 h-8 -mr-1 rounded-lg text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center justify-center shrink-0 transition-colors",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 15 })
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-[11px] font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums leading-snug break-words",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[#FF6A00] font-semibold",
						children: todayEc
					}), callsCount === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						"aria-hidden": "true",
						children: " · "
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: upcomingHoliday ? `${upcomingHoliday.name} ${upcomingHoliday.isToday ? t("welcome.todayWord") : t("welcome.inDays", { days: upcomingHoliday.daysUntil })}` : t("welcome.emptyHint") })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": "true",
							children: " · "
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("welcome.callsLabel", { count: callsCount.toLocaleString() }) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": "true",
							children: " · "
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("welcome.contactsLabel", { count: savedContactsCount.toLocaleString() }) }),
						unreturnedCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": "true",
							children: " · "
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[#FF6A00] font-semibold",
							children: t(unreturnedCount === 1 ? "welcome.callbacksDue" : "welcome.callbacksDuePlural", { count: unreturnedCount })
						})] })
					] })]
				})]
			})]
		}), callsCount === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-2 shrink-0",
			children: [canSyncPhone && onSyncPhone ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				disabled: syncingPhone,
				onClick: onSyncPhone,
				className: "min-h-[38px] px-3.5 py-1.5 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] disabled:opacity-50 text-xs font-semibold text-white flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
					size: 13,
					className: syncingPhone ? "animate-spin" : ""
				}), syncingPhone ? t("common.syncing") : t("welcome.syncPhone")]
			}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: onImportFile,
				className: canSyncPhone && onSyncPhone ? "min-h-[38px] px-3 py-1.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors" : "min-h-[38px] px-3.5 py-1.5 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-xs font-semibold text-white flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, {
					size: 13,
					className: canSyncPhone && onSyncPhone ? "text-[#FF6A00] shrink-0" : "shrink-0"
				}), t("welcome.importFile")]
			})]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			onClick: onDismiss,
			"aria-label": t("common.dismiss"),
			className: "hidden sm:flex w-8 h-8 rounded-lg text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] items-center justify-center shrink-0 transition-colors",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 15 })
		})]
	});
}
// src/lib/calls.ts
function editDistance(a, b, cap = 3) {
	if (a === b) return 0;
	if (a.length === 0) return b.length;
	if (b.length === 0) return a.length;
	if (Math.abs(a.length - b.length) > cap) return cap + 1;
	let previous = Array.from({ length: b.length + 1 }, (_, index) => index);
	for (let i = 1; i <= a.length; i += 1) {
		const current = [i];
		let minInRow = current[0];
		for (let j = 1; j <= b.length; j += 1) {
			const cost = a[i - 1] === b[j - 1] ? 0 : 1;
			const value = Math.min(previous[j] + 1, current[j - 1] + 1, previous[j - 1] + cost);
			current.push(value);
			if (value < minInRow) minInRow = value;
		}
		if (minInRow > cap) return cap + 1;
		previous = current;
	}
	return previous[b.length];
}
function normalizeSearchDigits(raw) {
	const digits = raw.replace(/[^0-9]/g, "");
	if (digits.startsWith("251") && digits.length >= 10) return `0${digits.slice(3)}`;
	return digits;
}
function filterCalls(calls, query, contacts) {
	const needle = query.trim().toLowerCase();
	if (!needle) return calls;
	const rawDigits = needle.replace(/[^0-9+]/g, "");
	const normalizedQueryDigits = normalizeSearchDigits(needle);
	return calls.filter((call) => {
		const profile = contacts ? contacts[getContactKey(call.number)] : void 0;
		const callName = (call.name ?? "").trim();
		const profileName = (profile?.name ?? "").trim();
		const combinedName = [callName, profileName].filter(Boolean).join(" ").toLowerCase();
		const combinedTag = [call.tag ?? "", profile?.tag ?? ""].filter(Boolean).join(" ").toLowerCase();
		if ([
			callName,
			profileName,
			call.number,
			profile?.number ?? "",
			call.note ?? "",
			call.tag ?? "",
			profile?.tag ?? ""
		].join(" ").toLowerCase().includes(needle)) return true;
		if (rawDigits.length >= 2) {
			if (call.number.replace(/[\s()-]/g, "").includes(rawDigits)) return true;
			if (normalizedQueryDigits.length >= 2) {
				if (normalizeSearchDigits(call.number).includes(normalizedQueryDigits)) return true;
			}
		}
		if (needle.length >= 3 && needle.length <= 24 && !rawDigits) {
			if ([callName.toLowerCase(), profileName.toLowerCase()].filter(Boolean).some((n) => editDistance(n, needle) <= 2)) return true;
			if (combinedTag && editDistance(combinedTag, needle) <= 2) return true;
			const queryWords = needle.split(/\s+/).filter(Boolean);
			const nameWords = combinedName.split(/\s+/).filter(Boolean);
			if (queryWords.length > 0 && queryWords.every((qw) => nameWords.some((nw) => nw.startsWith(qw)))) return true;
		}
		return false;
	});
}
function groupCalls(calls) {
	if (calls.length === 0) return [];
	const sorted = [...calls].sort((a, b) => b.timestamp - a.timestamp);
	const sections = [];
	let currentKey = "";
	let current;
	sorted.forEach((call) => {
		const key = dayKey(call.timestamp);
		if (key !== currentKey) {
			current = {
				key,
				title: dayLabel(call.timestamp),
				data: []
			};
			sections.push(current);
			currentKey = key;
		}
		current?.data.push(call);
	});
	return sections;
}
function clusterConsecutiveCalls(calls, getKey) {
	if (calls.length === 0) return [];
	const clusters = [];
	calls.forEach((call) => {
		const last = clusters[clusters.length - 1];
		if (last && last.primary.direction === call.direction && getKey(last.primary.number) === getKey(call.number)) {
			last.calls.push(call);
			last.totalDuration += call.duration;
		} else clusters.push({
			id: call.id,
			primary: call,
			calls: [call],
			totalDuration: call.duration
		});
	});
	return clusters;
}
// \0vite/preload-helper.js
var scriptRel = "modulepreload";
var assetsURL = function(dep) {
	return "/" + dep;
};
var seen = {};
var isCssPreloadUrl = function isCssPreloadUrl(url) {
	return url.pathname.endsWith(".css");
};
var preloadOnce = function preloadOnce(seen, href, preload) {
	if (href in seen) return seen[href];
	const promise = preload();
	if (!promise) {
		seen[href] = void 0;
		return;
	}
	const preloadPromise = promise.then(() => {
		seen[href] = void 0;
	}, (err) => {
		seen[href] = void 0;
		throw err;
	});
	seen[href] = preloadPromise;
	return preloadPromise;
};
var __vitePreload = function preload(baseModule, deps, importerUrl) {
	let promise = Promise.resolve();
	if (deps && deps.length > 0) {
		let preloadedHrefs;
		const cspNonceMeta = document.querySelector("meta[property=csp-nonce]");
		const cspNonce = cspNonceMeta?.nonce || cspNonceMeta?.getAttribute("nonce");
		function allSettled(promises) {
			return Promise.all(promises.map((p) => Promise.resolve(p).then((value) => ({
				status: "fulfilled",
				value
			}), (reason) => ({
				status: "rejected",
				reason
			}))));
		}
		function importMetaResolve(specifier) {
			if (import.meta.resolve) return new URL(import.meta.resolve(specifier));
			return new URL(
				specifier,
				/** #__KEEP__ */
				import.meta.url
			);
		}
		promise = allSettled(deps.map((depString) => {
			depString = assetsURL(depString, importerUrl);
			const dep = importMetaResolve(depString);
			const isCss = isCssPreloadUrl(dep);
			return preloadOnce(seen, dep.href, () => {
				if (preloadedHrefs === void 0) {
					preloadedHrefs = {
						all: /* @__PURE__ */ new Set(),
						styles: /* @__PURE__ */ new Set()
					};
					const links = document.getElementsByTagName("link");
					for (let i = links.length - 1; i >= 0; i--) {
						const link = links[i];
						preloadedHrefs.all.add(link.href);
						if (link.rel === "stylesheet") preloadedHrefs.styles.add(link.href);
					}
				}
				if ((isCss ? preloadedHrefs.styles : preloadedHrefs.all).has(dep.href)) return;
				const link = document.createElement("link");
				link.rel = isCss ? "stylesheet" : scriptRel;
				if (!isCss) link.as = "script";
				link.crossOrigin = "";
				link.href = dep.href;
				if (cspNonce) link.setAttribute("nonce", cspNonce);
				document.head.appendChild(link);
				if (isCss) return new Promise((res, rej) => {
					const handleSettle = (e) => {
						link.removeEventListener("load", handleSettle);
						link.removeEventListener("error", handleSettle);
						if (e.type === "error") rej(/* @__PURE__ */ new Error(`Unable to preload CSS for ${dep}`));
						else res(e);
					};
					link.addEventListener("load", handleSettle);
					link.addEventListener("error", handleSettle);
				});
			});
		}).filter((p) => p !== void 0));
	}
	function handlePreloadError(err) {
		const e = new Event("vite:preloadError", { cancelable: true });
		e.payload = err;
		window.dispatchEvent(e);
		if (!e.defaultPrevented) throw err;
	}
	return promise.then((res) => {
		for (const item of res || []) {
			if (item.status !== "rejected") continue;
			handlePreloadError(item.reason);
		}
		return baseModule().catch(handlePreloadError);
	});
};
// src/components/CallsTab.tsx
var AchievementsModal = (0, import_react.lazy)(() => __vitePreload(() => import("./AchievementsModal-BGlNZ3OS.js").then((m) => ({ default: m.AchievementsModal })), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11])));
var CALLS_PAGE_SIZE = 100;
var CALLS_META = {
	log: {
		title: "All Calls History",
		titleAm: "ሁሉም የጥሪ ታሪክ",
		description: "Search, filter & review your calls",
		descriptionAm: "ጥሪዎችዎን ይፈልጉ፣ ያጣሩ እና ይገምግሙ"
	},
	action: {
		title: "Follow-ups & Budget Alerts",
		titleAm: "ክትትሎች እና የበጀት ማንቂያዎች",
		description: "Missed callbacks, schedules & budget alerts",
		descriptionAm: "ያልተመለሱ ጥሪዎች፣ ቀጠሮዎች እና የበጀት ማንቂያዎች"
	},
	vip: {
		title: "VIP Priority Contacts",
		titleAm: "VIP ቅድሚያ እውቂያዎች",
		description: "Starred contacts for 1-tap calling",
		descriptionAm: "በ1 ንክኪ ለመደወል የተመረጡ እውቂያዎች"
	},
	tools: {
		title: "Quick Tools, USSD & Schedules",
		titleAm: "ፈጣን መሳሪያዎች፣ USSD እና ቀጠሮዎች",
		description: "Import calls, schedule callbacks & USSD",
		descriptionAm: "ጥሪዎችን ያስገቡ፣ መልሶ መደወያ ያቅዱ እና USSD"
	}
};
function DirectionIcon({ direction }) {
	if (direction === "incoming") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneIncoming, {
		size: 14,
		className: "text-[#4FA3F7] shrink-0"
	});
	if (direction === "outgoing") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneOutgoing, {
		size: 14,
		className: "text-[#FF6A00] shrink-0"
	});
	if (direction === "rejected") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneOff, {
		size: 14,
		className: "text-[#64748B] shrink-0"
	});
	if (direction === "blocked") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldBan, {
		size: 14,
		className: "text-[#64748B] shrink-0"
	});
	if (direction === "voicemail") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Voicemail, {
		size: 14,
		className: "text-[#8B5CF6] shrink-0"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneMissed, {
		size: 14,
		className: "text-[#EF4444] shrink-0"
	});
}
function formatCallStatus(direction, isAm = false) {
	if (direction === "incoming") return isAm ? "ገቢ" : "Incoming";
	if (direction === "outgoing") return isAm ? "ወጪ" : "Outgoing";
	if (direction === "rejected") return isAm ? "የተመለሰ" : "Rejected";
	if (direction === "blocked") return isAm ? "የታገደ" : "Blocked";
	if (direction === "voicemail") return isAm ? "የድምጽ መልእክት" : "Voicemail";
	return isAm ? "ያልተነሳ" : "Missed";
}
function callStatusTextClass(direction) {
	if (direction === "missed") return "text-[#EF4444] dark:text-[#F28B82] font-medium";
	if (direction === "rejected" || direction === "blocked") return "text-[#64748B] dark:text-[#94A3B8] font-medium";
	if (direction === "voicemail") return "text-[#8B5CF6] dark:text-[#A78BFA] font-medium";
	return "font-medium text-[#08246B] dark:text-white";
}
var CallsTab = (0, import_react.memo)(function CallsTab({ isActive = true, onSelectCall, onSelectContact, onCallBack, onOpenReminders, onOpenAnalytics }) {
	const { calls, contacts, scheduledCalls, favorites, dismissedMissedIds, tariffs, simLabels, calendarPrefs, uiLang, t, reminderPrefs, profileName, authUser, cachedSession, needsEmailVerification, isGuest, openAuthPrompt, toggleFavorite, availableTags, importBackupPackage, canSyncPhoneCalls, syncPhoneCalls, scheduleCall, completeScheduledCall, snoozeScheduledCall, dismissMissedCall, effectiveStreaks, score, badges, topContactStatuses, sessionNewCallIds, markCallSeen, quickActionsStyle, showNotice } = useCalls();
	const [activeCategory, setActiveCategory] = (0, import_react.useState)("log");
	const [quickReplyTarget, setQuickReplyTarget] = (0, import_react.useState)(null);
	const [query, setQuery] = (0, import_react.useState)("");
	const [searchOpen, setSearchOpen] = (0, import_react.useState)(false);
	const [dirFilter, setDirFilter] = (0, import_react.useState)("all");
	const [simFilter, setSimFilter] = (0, import_react.useState)("all");
	const [tagFilter, setTagFilter] = (0, import_react.useState)("all");
	const [sortBy, setSortBy] = (0, import_react.useState)("newest");
	const [hideSpamFlash, setHideSpamFlash] = (0, import_react.useState)(false);
	const [filtersOpen, setFiltersOpen] = (0, import_react.useState)(false);
	const [expandedClusters, setExpandedClusters] = (0, import_react.useState)({});
	const [visibleClusterLimit, setVisibleClusterLimit] = (0, import_react.useState)(CALLS_PAGE_SIZE);
	const [quickScheduleOpen, setQuickScheduleOpen] = (0, import_react.useState)(false);
	const [ussdOpen, setUssdOpen] = (0, import_react.useState)(false);
	const [ussdInitialCategory, setUssdInitialCategory] = (0, import_react.useState)("all");
	const [achievementsOpen, setAchievementsOpen] = (0, import_react.useState)(false);
	const [achievementsTab, setAchievementsTab] = (0, import_react.useState)("general");
	const [budgetAlertDismissed, setBudgetAlertDismissed] = (0, import_react.useState)(false);
	const [pendingImport, setPendingImport] = (0, import_react.useState)(null);
	const [syncingPhone, setSyncingPhone] = (0, import_react.useState)(false);
	const searchInputRef = (0, import_react.useRef)(null);
	const prefersReducedMotion = useReducedMotion();
	useBackHandler({
		id: "calls-filters-panel",
		active: filtersOpen,
		priority: 25,
		onBack: () => setFiltersOpen(false)
	});
	useBackHandler({
		id: "calls-search-bar",
		active: searchOpen,
		priority: 24,
		onBack: () => setSearchOpen(false)
	});
	useBackHandler({
		id: "calls-subtab",
		active: activeCategory !== "log",
		priority: 15,
		onBack: () => setActiveCategory("log")
	});
	const activeAccount = authUser ?? (cachedSession?.emailVerified ? cachedSession : null);
	const [bannerDismissed, setBannerDismissed] = (0, import_react.useState)(() => {
		if (!activeAccount?.uid) return false;
		try {
			return localStorage.getItem(`callanalyzer.u.${activeAccount.uid}.welcomeDismissed`) === "1";
		} catch {
			return false;
		}
	});
	(0, import_react.useEffect)(() => {
		if (!activeAccount?.uid) {
			setBannerDismissed(false);
			return;
		}
		try {
			setBannerDismissed(localStorage.getItem(`callanalyzer.u.${activeAccount.uid}.welcomeDismissed`) === "1");
		} catch {
			setBannerDismissed(false);
		}
	}, [activeAccount?.uid]);
	const fileInputRef = (0, import_react.useRef)(null);
	const dismissBanner = () => {
		setBannerDismissed(true);
		if (!activeAccount?.uid) return;
		try {
			localStorage.setItem(`callanalyzer.u.${activeAccount.uid}.welcomeDismissed`, "1");
		} catch {}
	};
	(0, import_react.useEffect)(() => {
		setVisibleClusterLimit(CALLS_PAGE_SIZE);
	}, [
		query,
		dirFilter,
		simFilter,
		tagFilter,
		sortBy,
		hideSpamFlash
	]);
	const resolveCallTag = (0, import_react.useCallback)((call) => call.tag?.trim() || contacts[getContactKey(call.number)]?.tag?.trim() || "", [contacts]);
	const tagOptions = (0, import_react.useMemo)(() => {
		const counts = /* @__PURE__ */ new Map();
		calls.forEach((c) => {
			const t = resolveCallTag(c);
			if (t) counts.set(t, (counts.get(t) ?? 0) + 1);
		});
		const sorted = [...counts.entries()].sort((a, b) => a[0].localeCompare(b[0]));
		if (sorted.length === 0) return [];
		return [{
			value: "all",
			label: "All tags",
			count: calls.length
		}, ...sorted.map(([tag, count]) => ({
			value: tag,
			label: tag,
			count
		}))];
	}, [calls, resolveCallTag]);
	const spamFlashDetection = (0, import_react.useMemo)(() => detectSpamOrFlashCallers(calls, contacts), [calls, contacts]);
	const unreturnedTriaged = (0, import_react.useMemo)(() => triageUnreturnedMissedCalls(calls, dismissedMissedIds, favorites, /* @__PURE__ */ new Date(), 7, contacts), [
		calls,
		dismissedMissedIds,
		favorites,
		contacts
	]);
	const unreturnedList = (0, import_react.useMemo)(() => unreturnedTriaged.map((item) => item.latest), [unreturnedTriaged]);
	const monthlySpendEtb = (0, import_react.useMemo)(() => totalSpendEtb(filterByRange(calls, "30d"), tariffs), [calls, tariffs]);
	const budgetPercent = tariffs.monthlyBudgetEtb > 0 ? Math.round(monthlySpendEtb / tariffs.monthlyBudgetEtb * 100) : 0;
	const showBudgetAlert = !budgetAlertDismissed && tariffs.monthlyBudgetEtb > 0 && budgetPercent >= 80;
	const unreturnedIds = (0, import_react.useMemo)(() => {
		const ids = /* @__PURE__ */ new Set();
		unreturnedTriaged.forEach((item) => {
			item.attemptIds.forEach((id) => ids.add(id));
		});
		return ids;
	}, [unreturnedTriaged]);
	const pendingScheduled = (0, import_react.useMemo)(() => scheduledCalls.filter((s) => s.status === "pending").sort((a, b) => a.scheduledFor - b.scheduledFor), [scheduledCalls]);
	const visible = (0, import_react.useMemo)(() => {
		return filterCalls(calls, query, contacts).filter((call) => {
			if (hideSpamFlash && spamFlashDetection.allKeys.has(getContactKey(call.number))) return false;
			if (dirFilter === "unreturned") {
				if (!unreturnedIds.has(call.id)) return false;
			} else if (dirFilter !== "all" && call.direction !== dirFilter) return false;
			if (simFilter !== "all" && call.sim !== simFilter) return false;
			if (tagFilter !== "all" && resolveCallTag(call) !== tagFilter) return false;
			return true;
		});
	}, [
		calls,
		contacts,
		query,
		dirFilter,
		simFilter,
		tagFilter,
		hideSpamFlash,
		spamFlashDetection.allKeys,
		unreturnedIds,
		resolveCallTag
	]);
	const activeFilterCount = (dirFilter !== "all" ? 1 : 0) + (simFilter !== "all" ? 1 : 0) + (tagFilter !== "all" ? 1 : 0) + (sortBy !== "newest" ? 1 : 0) + (hideSpamFlash ? 1 : 0);
	const resetAllFilters = () => {
		triggerHaptic("tap");
		setDirFilter("all");
		setSimFilter("all");
		setTagFilter("all");
		setSortBy("newest");
		setHideSpamFlash(false);
	};
	const sections = (0, import_react.useMemo)(() => {
		const isAm = uiLang === "am";
		if (sortBy === "longest") {
			if (visible.length === 0) return [];
			const sortedLongest = [...visible].sort((a, b) => b.duration - a.duration);
			return [{
				key: "longest",
				title: isAm ? "ረጅም ጥሪዎች መጀመሪያ" : "Longest calls first",
				totalCalls: sortedLongest.length,
				clusters: sortedLongest.map((call) => ({
					id: call.id,
					primary: call,
					calls: [call],
					totalDuration: call.duration
				}))
			}];
		}
		return groupCalls(visible).map((sec) => ({
			key: sec.key,
			title: isAm && sec.title === "Today" ? "ዛሬ" : isAm && sec.title === "Yesterday" ? "ትናንት" : sec.title,
			totalCalls: sec.data.length,
			clusters: clusterConsecutiveCalls(sec.data, getContactKey)
		}));
	}, [
		visible,
		sortBy,
		uiLang
	]);
	const { paginatedSections, totalClusterCount, renderedClusterCount } = (0, import_react.useMemo)(() => {
		let total = 0;
		for (const sec of sections) total += sec.clusters.length;
		let remainingBudget = visibleClusterLimit;
		let rendered = 0;
		const sliced = [];
		for (const sec of sections) {
			if (remainingBudget <= 0) break;
			if (sec.clusters.length <= remainingBudget) {
				sliced.push(sec);
				remainingBudget -= sec.clusters.length;
				rendered += sec.clusters.length;
			} else {
				sliced.push({
					...sec,
					clusters: sec.clusters.slice(0, remainingBudget)
				});
				rendered += remainingBudget;
				remainingBudget = 0;
			}
		}
		return {
			paginatedSections: sliced,
			totalClusterCount: total,
			renderedClusterCount: rendered
		};
	}, [sections, visibleClusterLimit]);
	const vipContactsList = (0, import_react.useMemo)(() => {
		if (favorites.size === 0) return [];
		const byKey = /* @__PURE__ */ new Map();
		favorites.forEach((raw) => {
			const k = getContactKey(raw);
			const saved = contacts[k];
			byKey.set(k, {
				key: k,
				number: saved?.number || raw,
				rawFavorite: raw,
				name: saved?.name || "",
				tag: saved?.tag || "",
				lastTimestamp: 0
			});
		});
		calls.forEach((call) => {
			const k = getContactKey(call.number);
			const entry = byKey.get(k);
			if (!entry) return;
			if (call.timestamp > entry.lastTimestamp) {
				entry.lastTimestamp = call.timestamp;
				if (!entry.name && call.name?.trim()) entry.name = call.name.trim();
				if (!entry.tag && call.tag?.trim()) entry.tag = call.tag.trim();
			}
		});
		return [...byKey.values()].sort((a, b) => {
			if (b.lastTimestamp !== a.lastTimestamp) return b.lastTimestamp - a.lastTimestamp;
			return (a.name || a.number).localeCompare(b.name || b.number);
		});
	}, [
		calls,
		contacts,
		favorites
	]);
	const handleFileChange = async (e) => {
		const file = e.target.files?.[0];
		e.target.value = "";
		if (!file) return;
		try {
			const text = await readUploadedTextFile(file);
			const pkg = parseBackupImport(text, file.name);
			const preview = buildImportPreview(file.name, pkg, {
				calls,
				contacts,
				availableTags,
				scheduledCalls
			});
			if (preview.totalRowsEvaluated === 0 && !preview.isBackup && preview.problems.length > 0) {
				showNotice(preview.problems[0]);
				return;
			}
			setPendingImport({
				pkg,
				preview
			});
		} catch {
			showNotice("Could not read the selected file.");
		}
	};
	const handleConfirmImport = () => {
		if (!pendingImport) return;
		const counts = importBackupPackage(pendingImport.pkg);
		setPendingImport(null);
		const parts = [];
		if (counts.callsAdded > 0) parts.push(`Imported ${counts.callsAdded} call${counts.callsAdded === 1 ? "" : "s"}`);
		else if (counts.callsMerged > 0) parts.push(`Merged notes/tags on ${counts.callsMerged} existing call${counts.callsMerged === 1 ? "" : "s"}`);
		else if (counts.restoredSections.length > 0) parts.push(`Restored ${counts.restoredSections.join(", ")}`);
		else parts.push("No new calls added");
		if (counts.callsDuplicates > 0) parts.push(`${counts.callsDuplicates} duplicate${counts.callsDuplicates === 1 ? "" : "s"} skipped`);
		showNotice(parts.join(" · "), counts.callsAdded > 0 || counts.restoredSections.length > 0 ? "success" : "tap");
		setActiveCategory("log");
	};
	const upcomingEvents = (0, import_react.useMemo)(() => getUpcomingContactEvents(contacts, calls, reminderPrefs.eventLeadDays), [
		contacts,
		calls,
		reminderPrefs.eventLeadDays
	]);
	const upcomingHoliday = (0, import_react.useMemo)(() => getHolidaysInGregorianYearOrUpcoming(/* @__PURE__ */ new Date(), Math.max(7, reminderPrefs.eventLeadDays), calendarPrefs.defaultLang)[0] ?? null, [reminderPrefs.eventLeadDays, calendarPrefs.defaultLang]);
	const delayLabel = reminderPrefs.callbackDelayMinutes >= 60 ? `${reminderPrefs.callbackDelayMinutes / 60}h` : `${reminderPrefs.callbackDelayMinutes}m`;
	const actionNeededCount = (showBudgetAlert ? 1 : 0) + unreturnedList.length + pendingScheduled.length + upcomingEvents.length + (upcomingHoliday ? 1 : 0);
	const categoryDropdownOptions = (0, import_react.useMemo)(() => [
		{
			value: "log",
			label: uiLang === "am" ? "ሁሉም" : "All calls",
			count: calls.length
		},
		{
			value: "action",
			label: uiLang === "am" ? "ክትትሎች" : "Follow-ups",
			count: actionNeededCount
		},
		{
			value: "vip",
			label: "VIP",
			count: vipContactsList.length
		},
		{
			value: "tools",
			label: uiLang === "am" ? "መሳሪያዎች" : "Tools"
		}
	], [
		calls.length,
		actionNeededCount,
		vipContactsList.length,
		uiLang
	]);
	const activeCategoryIcon = activeCategory === "action" ? Bell : activeCategory === "vip" ? Star : activeCategory === "tools" ? Zap : Phone;
	const activeMeta = CALLS_META[activeCategory];
	const openUssdModal = (initialCategory = "all") => {
		setUssdInitialCategory(initialCategory);
		setUssdOpen(true);
	};
	const triggerCallImport = () => {
		if (isGuest || !activeAccount) {
			openAuthPrompt("signin", "Login or create an account to import your own call history.");
			return;
		}
		fileInputRef.current?.click();
	};
	const quickActionsHandlers = (0, import_react.useMemo)(() => ({
		onScheduleCall: () => setQuickScheduleOpen(true),
		onOpenAnalytics,
		onOpenReminders,
		onOpenEmergency: () => {
			setUssdInitialCategory("emergency");
			setUssdOpen(true);
		},
		onOpenUssd: () => {
			setUssdInitialCategory("all");
			setUssdOpen(true);
		}
	}), [onOpenAnalytics, onOpenReminders]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative pb-16 md:pb-14",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						ref: fileInputRef,
						type: "file",
						accept: ".csv,.json,.txt,text/csv,application/json,text/plain",
						"aria-label": "Import call log CSV or JSON file",
						className: "hidden",
						onChange: handleFileChange
					}),
					!isGuest && (calls.length === 0 || !bannerDismissed) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WelcomeHero, {
						displayName: profileName || activeAccount?.displayName?.split(" ")[0] || "",
						callsCount: calls.length,
						savedContactsCount: Object.keys(contacts).length,
						unreturnedCount: unreturnedList.length,
						upcomingHoliday,
						defaultLang: calendarPrefs.defaultLang,
						canSyncPhone: canSyncPhoneCalls,
						syncingPhone,
						onSyncPhone: () => {
							setSyncingPhone(true);
							syncPhoneCalls({ fullResync: true }).finally(() => setSyncingPhone(false));
						},
						onImportFile: triggerCallImport,
						onDismiss: dismissBanner
					}),
					!isGuest && activeAccount && (() => {
						const topContact = topContactStatuses[0] ?? null;
						const activeContactStreaksCount = topContactStatuses.filter((c) => c.currentStreak > 0).length;
						const topContactName = topContact ? formatDisplayNameOrPhone(topContact.displayName, topContact.number) : "";
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-4 py-3 space-y-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 gap-3 sm:gap-5 min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-9 h-9 rounded-xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { size: 17 })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs font-bold text-[#08246B] dark:text-white tabular-nums leading-snug break-words",
												children: [effectiveStreaks.currentStreak, "d daily streak"]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums leading-snug break-words",
												children: [
													"Best ",
													effectiveStreaks.longestStreak,
													"d · EAT (UTC+3)"
												]
											})]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-9 h-9 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] text-[#08246B] dark:text-[#FF6A00] flex items-center justify-center shrink-0",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { size: 16 })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs font-bold text-[#08246B] dark:text-white font-mono tabular-nums leading-snug break-words",
												children: [
													"General: ",
													score,
													" pts"
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums flex items-center gap-1 leading-snug",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, {
													size: 11,
													className: "text-[#FF6A00] shrink-0"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "break-words",
													children: [
														badges.length,
														"/",
														BADGE_DEFINITIONS.length,
														" general badges"
													]
												})]
											})]
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "pt-3 border-t border-[#DDE4EA] dark:border-[var(--dark-border)]",
									children: topContact ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											triggerHaptic("tap");
											onSelectContact(topContact.number);
										},
										className: "w-full grid grid-cols-2 gap-3 sm:gap-5 min-w-0 text-left hover:opacity-90 transition-opacity",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2 min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "w-9 h-9 rounded-xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { size: 16 })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0 flex-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AutoScrollText, {
													text: `Status with ${topContactName}`,
													className: "text-xs font-bold text-[#08246B] dark:text-white leading-snug"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[11px] font-semibold text-[#FF6A00] leading-snug break-words",
													children: topContact.statusHeadline
												})]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2 min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "w-9 h-9 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] text-[#08246B] dark:text-[#FF6A00] flex items-center justify-center shrink-0",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { size: 16 })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-xs font-bold text-[#08246B] dark:text-white font-mono tabular-nums leading-snug break-words",
													children: [topContact.contactScore, " pts"]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums leading-snug break-words",
													children: [
														activeContactStreaksCount,
														" active ·",
														" ",
														topContact.currentStreak > 0 ? `${topContact.currentStreak}d streak` : `Best ${topContact.longestStreak}d`
													]
												})]
											})]
										})]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-2 gap-3 sm:gap-5 min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2 min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "w-9 h-9 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] text-[#8A93A0] flex items-center justify-center shrink-0",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { size: 16 })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs font-bold text-[#08246B] dark:text-white leading-snug break-words",
													children: "Status with Contacts"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-words",
													children: "Connect across days"
												})]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2 min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "w-9 h-9 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] text-[#8A93A0] flex items-center justify-center shrink-0",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { size: 16 })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs font-bold text-[#08246B] dark:text-white font-mono tabular-nums leading-snug break-words",
													children: "0 pts"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-words",
													children: "3d–365d milestones"
												})]
											})]
										})]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "pt-2.5 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] flex flex-wrap items-center justify-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											triggerHaptic("tap");
											setAchievementsTab("general");
											setAchievementsOpen(true);
										},
										className: "min-h-[38px] px-3.5 py-1.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#EEF2F6]/70 dark:bg-[var(--dark-canvas)] text-xs font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] flex items-center justify-center gap-1 whitespace-nowrap transition-colors",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Score & Badges" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
											size: 14,
											className: "text-[#FF6A00]"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											triggerHaptic("tap");
											setAchievementsTab("contacts");
											setAchievementsOpen(true);
										},
										className: "min-h-[38px] px-3.5 py-1.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#EEF2F6]/70 dark:bg-[var(--dark-canvas)] text-xs font-semibold text-[#FF6A00] hover:border-[#FF6A00] flex items-center justify-center gap-1 whitespace-nowrap transition-colors tabular-nums",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Contact Streaks", topContactStatuses.length > 0 ? ` (${topContactStatuses.length})` : ""] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { size: 14 })]
									})]
								})
							]
						});
					})(),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "text-lg sm:text-xl font-bold text-[#08246B] dark:text-white shrink-0",
									children: t("calls.title")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomSelect, {
									value: activeCategory,
									options: categoryDropdownOptions,
									onChange: (v) => {
										triggerHaptic("tap");
										setActiveCategory(v);
									},
									ariaLabel: "Calls view filter",
									icon: activeCategoryIcon,
									compact: true,
									className: "min-w-0"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5 sm:gap-2 shrink-0",
								children: [canSyncPhoneCalls && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: syncingPhone,
									onClick: () => {
										setSyncingPhone(true);
										syncPhoneCalls({ fullResync: true }).finally(() => setSyncingPhone(false));
									},
									"aria-label": syncingPhone ? t("common.syncing") : t("calls.syncCalls"),
									className: "min-h-[40px] px-2.5 sm:px-3 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] disabled:opacity-50 flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
											size: 14,
											className: syncingPhone ? "animate-spin text-[#FF6A00] shrink-0" : "text-[#FF6A00] shrink-0"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "sm:hidden",
											children: syncingPhone ? t("common.syncing") : t("common.sync")
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "hidden sm:inline",
											children: syncingPhone ? t("common.syncing") : t("calls.syncCalls")
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: triggerCallImport,
									className: "min-h-[40px] px-2.5 sm:px-3 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, {
										size: 14,
										className: "shrink-0"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("calls.importCalls") })]
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums",
							children: [
								uiLang === "am" ? activeMeta.descriptionAm : activeMeta.description,
								" ·",
								" ",
								formatEthiopianShort(/* @__PURE__ */ new Date(), uiLang === "am" ? "amharic" : "english"),
								" ",
								uiLang === "am" ? "ዓ.ም" : "EC"
							]
						})]
					}),
					quickActionsStyle === "top-strip" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuickActionsTopStrip, { handlers: {
						onScheduleCall: () => setQuickScheduleOpen(true),
						onOpenAnalytics,
						onOpenReminders,
						onOpenEmergency: () => openUssdModal("emergency"),
						onOpenUssd: () => openUssdModal("all")
					} }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CategoryPanel, {
						activeKey: activeCategory,
						label: uiLang === "am" ? activeMeta.titleAm : activeMeta.title,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2 px-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-sm font-bold text-[#08246B] dark:text-white leading-snug break-words",
									children: uiLang === "am" ? activeMeta.titleAm : activeMeta.title
								}), activeCategory === "log" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5 shrink-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => {
											triggerHaptic("tap");
											setSearchOpen((prev) => {
												const next = !prev;
												if (next) window.setTimeout(() => searchInputRef.current?.focus(), 60);
												return next;
											});
										},
										"aria-expanded": searchOpen || Boolean(query),
										"aria-label": uiLang === "am" ? "ስልክ ቁጥር፣ ስም ወይም መለያ ፈልግ" : "Search phone numbers, names, and tags",
										title: uiLang === "am" ? "ስልክ ቁጥር፣ ስም ወይም መለያ ፈልግ" : "Search phone no., names & tags",
										className: `min-h-[38px] min-w-[38px] px-2.5 rounded-xl border flex items-center justify-center gap-1.5 text-xs font-semibold transition-colors ${searchOpen || query.trim().length > 0 ? "bg-[#FFF0E6] dark:bg-[#FF6A00]/15 border-[#FF6A00] text-[#FF6A00]" : "bg-white dark:bg-[var(--dark-surface)] border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)]"}`,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
											size: 15,
											className: "shrink-0"
										})
									}), calls.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											triggerHaptic("tap");
											setFiltersOpen((prev) => !prev);
										},
										"aria-expanded": filtersOpen,
										"aria-controls": "calls-filter-drawer",
										className: `min-h-[38px] px-3 rounded-xl border text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors ${filtersOpen || activeFilterCount > 0 ? "bg-[#FFF0E6] dark:bg-[#FF6A00]/15 border-[#FF6A00] text-[#FF6A00]" : "bg-white dark:bg-[var(--dark-surface)] border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)]"}`,
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListFilter, {
												size: 15,
												className: "shrink-0"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: uiLang === "am" ? "ማጣሪያ" : "Filter" }),
											activeFilterCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "min-w-[18px] h-[18px] px-1 rounded-full bg-[#FF6A00] text-white text-[11px] font-mono font-bold tabular-nums flex items-center justify-center",
												children: activeFilterCount
											})
										]
									})]
								})]
							}),
							activeCategory === "log" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-3.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
											initial: false,
											children: (searchOpen || query.trim().length > 0) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
												initial: prefersReducedMotion ? { opacity: 0 } : {
													opacity: 0,
													height: 0,
													y: -4
												},
												animate: prefersReducedMotion ? { opacity: 1 } : {
													opacity: 1,
													height: "auto",
													y: 0
												},
												exit: prefersReducedMotion ? { opacity: 0 } : {
													opacity: 0,
													height: 0,
													y: -4
												},
												transition: {
													duration: prefersReducedMotion ? .1 : .18,
													ease: [
														.22,
														1,
														.36,
														1
													]
												},
												className: "overflow-hidden",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-2 pt-0.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "relative flex-1 min-w-0",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
																size: 16,
																className: "absolute left-3.5 top-1/2 -translate-y-1/2 text-[#FF6A00] pointer-events-none"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																ref: searchInputRef,
																type: "search",
																value: query,
																"aria-label": "Search phone numbers, names, or tags",
																onChange: (e) => setQuery(e.target.value),
																onKeyDown: (e) => {
																	if (e.key === "Escape") {
																		if (query) setQuery("");
																		else setSearchOpen(false);
																	}
																},
																placeholder: t("calls.searchPlaceholder"),
																className: "w-full min-h-[44px] pl-10 pr-10 py-2 rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#FF6A00]/60 dark:border-[#FF6A00]/50 text-sm text-[#08246B] dark:text-white placeholder:text-[#8A93A0] dark:placeholder:text-[var(--dark-text-muted)] focus:outline-none focus:border-[#FF6A00] transition-colors"
															}),
															query && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																onClick: () => {
																	setQuery("");
																	searchInputRef.current?.focus();
																},
																"aria-label": "Clear search text",
																className: "absolute right-1.5 top-1/2 -translate-y-1/2 min-h-[38px] min-w-[38px] flex items-center justify-center text-[#8A93A0] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white",
																children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 15 })
															})
														]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: () => {
															setQuery("");
															setSearchOpen(false);
														},
														"aria-label": "Close search",
														className: "min-h-[44px] px-3 rounded-2xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white whitespace-nowrap shrink-0 transition-colors",
														children: "Done"
													})]
												})
											}, "calls-expandable-search")
										}),
										calls.length > 0 && activeFilterCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center gap-1.5 px-0.5",
											children: [
												dirFilter !== "all" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => setDirFilter("all"),
													className: "min-h-[30px] px-2.5 py-1 rounded-lg bg-[#FFF0E6] dark:bg-[#FF6A00]/15 border border-[#FF6A00]/35 text-[11px] font-semibold text-[#FF6A00] flex items-center gap-1 whitespace-nowrap",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: dirFilter === "unreturned" ? "Unreturned" : dirFilter.charAt(0).toUpperCase() + dirFilter.slice(1) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 12 })]
												}),
												simFilter !== "all" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => setSimFilter("all"),
													className: "min-h-[30px] px-2.5 py-1 rounded-lg bg-[#FFF0E6] dark:bg-[#FF6A00]/15 border border-[#FF6A00]/35 text-[11px] font-semibold text-[#FF6A00] flex items-center gap-1 whitespace-nowrap",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatSimDisplay(simFilter, simLabels) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 12 })]
												}),
												tagFilter !== "all" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => setTagFilter("all"),
													className: "min-h-[30px] px-2.5 py-1 rounded-lg bg-[#FFF0E6] dark:bg-[#FF6A00]/15 border border-[#FF6A00]/35 text-[11px] font-semibold text-[#FF6A00] flex items-center gap-1 whitespace-nowrap",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tagFilter }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 12 })]
												}),
												sortBy !== "newest" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => setSortBy("newest"),
													className: "min-h-[30px] px-2.5 py-1 rounded-lg bg-[#FFF0E6] dark:bg-[#FF6A00]/15 border border-[#FF6A00]/35 text-[11px] font-semibold text-[#FF6A00] flex items-center gap-1 whitespace-nowrap",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Longest first" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 12 })]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: resetAllFilters,
													className: "min-h-[30px] px-2 py-1 text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#FF6A00] whitespace-nowrap",
													children: "Clear all"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "ml-auto text-[11px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
													children: [
														visible.length,
														" of ",
														calls.length
													]
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
											initial: false,
											children: calls.length > 0 && filtersOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
												id: "calls-filter-drawer",
												initial: prefersReducedMotion ? { opacity: 0 } : {
													opacity: 0,
													height: 0,
													y: -4
												},
												animate: prefersReducedMotion ? { opacity: 1 } : {
													opacity: 1,
													height: "auto",
													y: 0
												},
												exit: prefersReducedMotion ? { opacity: 0 } : {
													opacity: 0,
													height: 0,
													y: -4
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
												className: "overflow-hidden",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3.5 space-y-3",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "space-y-1.5",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
															children: uiLang === "am" ? "የጥሪ አይነት" : "Call Type"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "grid grid-cols-4 gap-1 p-1 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)]",
															children: [
																{
																	value: "all",
																	label: t("calls.filterAll")
																},
																{
																	value: "incoming",
																	label: uiLang === "am" ? t("calls.filterIncoming") : "In"
																},
																{
																	value: "outgoing",
																	label: uiLang === "am" ? t("calls.filterOutgoing") : "Out"
																},
																{
																	value: "missed",
																	label: t("calls.filterMissed")
																},
																{
																	value: "unreturned",
																	label: unreturnedIds.size > 0 ? `${uiLang === "am" ? t("calls.filterUnreturned") : "Unret"} (${unreturnedIds.size})` : uiLang === "am" ? t("calls.filterUnreturned") : "Unret"
																},
																{
																	value: "rejected",
																	label: uiLang === "am" ? "የተመለሰ" : "Rejected"
																},
																{
																	value: "blocked",
																	label: uiLang === "am" ? "የታገደ" : "Blocked"
																},
																{
																	value: "voicemail",
																	label: uiLang === "am" ? "ድምጽ" : "Voicemail"
																}
															].map((opt) => {
																const active = dirFilter === opt.value;
																return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																	type: "button",
																	onClick: () => {
																		triggerHaptic("tap");
																		setDirFilter(opt.value);
																	},
																	className: `min-h-[38px] px-1 py-1 rounded-lg text-[10.5px] sm:text-[11px] font-semibold whitespace-nowrap transition-colors ${active ? "bg-[#FF6A00] text-white shadow-sm" : "text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white"}`,
																	children: opt.label
																}, opt.value);
															})
														})]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex flex-wrap items-center gap-2",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomSelect, {
																value: simFilter,
																options: [
																	{
																		value: "all",
																		label: uiLang === "am" ? "ሁሉም SIM" : "All SIMs"
																	},
																	{
																		value: "SIM 1",
																		label: formatSimDisplay("SIM 1", simLabels)
																	},
																	{
																		value: "SIM 2",
																		label: formatSimDisplay("SIM 2", simLabels)
																	}
																],
																onChange: (v) => setSimFilter(v),
																ariaLabel: "Filter by SIM",
																activeHighlight: simFilter !== "all",
																compact: true
															}),
															tagOptions.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomSelect, {
																value: tagFilter,
																options: tagOptions,
																onChange: setTagFilter,
																ariaLabel: "Filter by tag",
																activeHighlight: tagFilter !== "all",
																compact: true
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																type: "button",
																onClick: () => {
																	triggerHaptic("tap");
																	setSortBy((prev) => prev === "newest" ? "longest" : "newest");
																},
																className: `min-h-[40px] px-3 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors ${sortBy === "longest" ? "bg-[#FFF0E6] dark:bg-[#FF6A00]/15 border-[#FF6A00] text-[#FF6A00]" : "bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#08246B] dark:text-white hover:border-[#FF6A00]"}`,
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpDown, {
																	size: 13,
																	className: "text-[#FF6A00] shrink-0"
																}), sortBy === "newest" ? uiLang === "am" ? "ቅደም ተከተል: አዲስ" : "Sort: Newest" : uiLang === "am" ? "ቅደም ተከተል: ረጅም" : "Sort: Longest"]
															}),
															spamFlashDetection.allKeys.size > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																type: "button",
																"aria-pressed": hideSpamFlash,
																onClick: () => {
																	triggerHaptic("tap");
																	setHideSpamFlash((prev) => !prev);
																},
																className: `min-h-[40px] px-3 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 tabular-nums transition-colors ${hideSpamFlash ? "bg-[#FFF0E6] dark:bg-[#FF6A00]/15 border-[#FF6A00] text-[#FF6A00]" : "bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#08246B] dark:text-white hover:border-[#FF6A00]"}`,
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldBan, {
																	size: 13,
																	className: "text-[#FF6A00] shrink-0"
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
																	hideSpamFlash ? "Spam & Flash hidden" : "Hide Spam & Flash",
																	" (",
																	spamFlashDetection.allKeys.size,
																	")"
																] })]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "ml-auto flex items-center gap-2",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																	className: "text-[11px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
																	children: [
																		visible.length,
																		" / ",
																		calls.length
																	]
																}), (activeFilterCount > 0 || query) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																	type: "button",
																	onClick: () => {
																		resetAllFilters();
																		setQuery("");
																	},
																	className: "min-h-[36px] px-2.5 rounded-lg text-[11px] font-semibold text-[#FF6A00] hover:bg-[#FFF0E6] dark:hover:bg-[#FF6A00]/12 whitespace-nowrap",
																	children: uiLang === "am" ? "ዳግም አስጀምር" : "Reset"
																})]
															})
														]
													})]
												})
											}, "calls-filter-drawer")
										})
									]
								}), calls.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-8 text-center space-y-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1.5 max-w-md mx-auto",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "text-base font-semibold text-[#08246B] dark:text-white",
											children: t("calls.noCallsTitle")
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
											children: uiLang === "am" ? t("calls.noCallsBody") : canSyncPhoneCalls ? "Tap Sync Phone to load device calls, or import a CSV, JSON, or TXT file." : "Phone sync runs on Android. Here, import a CSV, JSON, or TXT call file to start."
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex flex-wrap items-center justify-center gap-2",
										children: canSyncPhoneCalls ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											disabled: syncingPhone,
											onClick: () => {
												setSyncingPhone(true);
												syncPhoneCalls({ fullResync: true }).finally(() => setSyncingPhone(false));
											},
											className: "min-h-[44px] px-4 py-2 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] disabled:opacity-50 text-xs font-semibold text-white flex items-center gap-1.5 whitespace-nowrap",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
												size: 14,
												className: syncingPhone ? "animate-spin" : ""
											}), syncingPhone ? t("common.syncing") : t("calls.syncCalls")]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: triggerCallImport,
											className: "min-h-[44px] px-4 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center gap-1.5 whitespace-nowrap",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { size: 14 }), uiLang === "am" ? t("calls.importCalls") : "Import CSV / JSON / TXT"]
										})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: triggerCallImport,
											className: "min-h-[44px] px-4 py-2 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-xs font-semibold text-white flex items-center gap-1.5 whitespace-nowrap",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { size: 14 }), uiLang === "am" ? t("calls.importCalls") : "Import CSV / JSON / TXT"]
										})
									})]
								}) : sections.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-8 text-center space-y-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "text-base font-semibold text-[#08246B] dark:text-white",
											children: t("calls.noMatchesTitle")
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
											children: t("calls.noMatchesBody")
										})]
									}), (activeFilterCount > 0 || query) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => {
											resetAllFilters();
											setQuery("");
										},
										className: "min-h-[38px] px-4 py-1.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#FF6A00] hover:border-[#FF6A00]",
										children: "Clear search & filters"
									})]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-5",
									children: [paginatedSections.map((section) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
										className: "space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between px-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
												className: "text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
												children: section.title
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[11px] font-mono tabular-nums text-[#8A93A0] dark:text-[var(--dark-text-muted)]",
												children: section.totalCalls
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "rounded-3xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] divide-y divide-[#DDE4EA] dark:divide-[var(--dark-border)] overflow-hidden",
											children: section.clusters.map((cluster) => {
												const call = cluster.primary;
												const isGrouped = cluster.calls.length > 1;
												const isExpanded = Boolean(expandedClusters[cluster.id]);
												const contactProfile = contacts[getContactKey(call.number)];
												const candidateName = call.name?.trim() || contactProfile?.name?.trim() || "";
												const hasSavedName = !isPhoneLikeName(candidateName, call.number);
												const savedName = hasSavedName ? candidateName : "";
												const resolvedTag = resolveCallTag(call);
												const hasUnsavedTag = !hasSavedName && Boolean(resolvedTag);
												const displayName = hasSavedName ? savedName : hasUnsavedTag ? resolvedTag : formatDisplayNameOrPhone("", call.number);
												const compactSim = call.sim ? formatSimCompact(call.sim, simLabels) : "";
												const hasUnreturned = cluster.calls.some((item) => unreturnedIds.has(item.id));
												const hasNewCall = cluster.calls.some((item) => sessionNewCallIds.has(item.id));
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-2.5 sm:gap-3 px-3.5 sm:px-4 py-3 hover:bg-[#EEF2F6]/60 dark:hover:bg-[var(--dark-elevated-60)] transition-colors",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															onClick: () => onSelectContact(call.number),
															"aria-label": `Open ${displayName} contact card`,
															className: "rounded-full shrink-0 hover:ring-2 hover:ring-[#FF6A00] transition-shadow",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactAvatar, {
																name: hasSavedName ? savedName : void 0,
																number: call.number,
																size: "md"
															})
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
															type: "button",
															onClick: () => {
																if (isGrouped) {
																	triggerHaptic("tap");
																	setExpandedClusters((prev) => ({
																		...prev,
																		[cluster.id]: !prev[cluster.id]
																	}));
																} else {
																	markCallSeen(call.id);
																	onSelectCall(call);
																}
															},
															"aria-expanded": isGrouped ? isExpanded : void 0,
															className: "flex-1 min-w-0 text-left space-y-1 py-0.5",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "flex items-center gap-1.5 min-w-0",
																children: [
																	hasSavedName ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AutoScrollText, {
																		text: savedName,
																		className: "text-sm font-semibold text-[#08246B] dark:text-white leading-tight"
																	}) : hasUnsavedTag ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, {
																		size: 12,
																		className: "text-[#FF6A00] shrink-0"
																	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AutoScrollText, {
																		text: resolvedTag,
																		className: "text-sm font-semibold text-[#08246B] dark:text-white leading-tight"
																	})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AutoScrollText, {
																		text: displayName,
																		className: "text-sm font-semibold text-[#08246B] dark:text-white leading-tight tabular-nums"
																	}),
																	hasNewCall && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																		className: "px-1.5 py-0.5 rounded bg-[#FF6A00] text-white text-[10px] font-bold uppercase tracking-wider leading-none shrink-0",
																		children: "NEW"
																	}),
																	compactSim && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																		"aria-hidden": "true",
																		className: "text-xs text-[#8A93A0] dark:text-[var(--dark-text-muted)] shrink-0",
																		children: "·"
																	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																		className: "text-[11px] font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)] whitespace-nowrap shrink-0 tabular-nums",
																		children: compactSim
																	})] })
																]
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "flex flex-wrap items-center gap-x-1 sm:gap-x-1.5 gap-y-0.5 min-w-0 text-[11px] sm:text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums",
																children: [
																	/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																		className: "inline-flex items-center gap-1 shrink-0 whitespace-nowrap",
																		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DirectionIcon, { direction: call.direction }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																			className: callStatusTextClass(call.direction),
																			children: formatCallStatus(call.direction, uiLang === "am")
																		})]
																	}),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																		className: "inline-flex items-center gap-1 shrink-0 whitespace-nowrap",
																		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																			"aria-hidden": "true",
																			children: "·"
																		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: cluster.totalDuration > 0 ? formatDuration(cluster.totalDuration) : "0s" })]
																	}),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																		className: "inline-flex items-center gap-1 font-mono text-[10.5px] sm:text-[11px] shrink-0 whitespace-nowrap",
																		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																			"aria-hidden": "true",
																			children: "·"
																		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatTime(call.timestamp) })]
																	})
																]
															})]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex items-center gap-0.5 shrink-0",
															children: [
																isGrouped && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																	type: "button",
																	onClick: () => {
																		triggerHaptic("tap");
																		setExpandedClusters((prev) => ({
																			...prev,
																			[cluster.id]: !prev[cluster.id]
																		}));
																	},
																	"aria-expanded": isExpanded,
																	"aria-label": `${isExpanded ? "Collapse" : "Expand"} ${cluster.calls.length} calls`,
																	title: `${cluster.calls.length} consecutive calls`,
																	className: "min-h-[44px] px-2 rounded-xl flex items-center gap-1 text-xs font-mono font-bold tabular-nums text-[#FF6A00] hover:bg-[#FFF0E6] dark:hover:bg-[#FF6A00]/15 transition-colors whitespace-nowrap shrink-0",
																	children: [
																		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, {
																			size: 14,
																			className: "shrink-0"
																		}),
																		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
																			"(",
																			cluster.calls.length,
																			")"
																		] }),
																		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
																			size: 13,
																			className: `transition-transform duration-150 ${isExpanded ? "rotate-180" : ""}`
																		})
																	]
																}),
																hasUnreturned && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																	type: "button",
																	onClick: () => scheduleCall({
																		number: call.number,
																		name: call.name,
																		scheduledFor: Date.now() + reminderPrefs.callbackDelayMinutes * 6e4,
																		note: "Return missed call",
																		sourceCallId: call.id
																	}),
																	"aria-label": `Schedule ${delayLabel} callback for ${displayName}`,
																	title: `Remind me to call back in ${delayLabel}`,
																	className: "min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#FF6A00] hover:bg-[#FFF0E6] dark:hover:bg-[#FF6A00]/15 shrink-0 transition-colors",
																	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { size: 16 })
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																	type: "button",
																	onClick: () => onCallBack(call.number),
																	"aria-label": `Call ${displayName}`,
																	className: "min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-[#FF6A00] hover:bg-[#FFF0E6] dark:hover:bg-[#FF6A00]/15 shrink-0 transition-colors",
																	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { size: 17 })
																})
															]
														})
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
													initial: false,
													children: isGrouped && isExpanded && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
														initial: prefersReducedMotion ? { opacity: 0 } : {
															opacity: 0,
															height: 0
														},
														animate: prefersReducedMotion ? { opacity: 1 } : {
															opacity: 1,
															height: "auto"
														},
														exit: prefersReducedMotion ? { opacity: 0 } : {
															opacity: 0,
															height: 0
														},
														transition: {
															duration: prefersReducedMotion ? .1 : .18,
															ease: [
																.22,
																1,
																.36,
																1
															]
														},
														className: "overflow-hidden bg-[#F5F7FA]/80 dark:bg-[var(--dark-canvas)]/70 border-t border-[#DDE4EA]/70 dark:border-[var(--dark-border)]",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "divide-y divide-[#DDE4EA]/60 dark:divide-[var(--dark-border)]/70 pl-14 pr-4",
															children: cluster.calls.map((subCall) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																type: "button",
																onClick: () => {
																	markCallSeen(subCall.id);
																	onSelectCall(subCall);
																},
																className: "w-full min-h-[44px] py-2.5 flex items-center justify-between gap-2 text-left hover:text-[#FF6A00] transition-colors",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																	className: "min-w-0 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums",
																	children: [
																		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DirectionIcon, { direction: subCall.direction }),
																		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																			className: callStatusTextClass(subCall.direction),
																			children: formatCallStatus(subCall.direction, uiLang === "am")
																		}),
																		sessionNewCallIds.has(subCall.id) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																			className: "px-1.5 py-0.5 rounded bg-[#FF6A00] text-white text-[9px] font-bold uppercase tracking-wider leading-none shrink-0",
																			children: "NEW"
																		}),
																		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																			"aria-hidden": "true",
																			children: "·"
																		}),
																		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: subCall.duration > 0 ? formatDuration(subCall.duration) : "0s" }),
																		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																			"aria-hidden": "true",
																			children: "·"
																		}),
																		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																			className: "font-mono text-[11px]",
																			children: formatTime(subCall.timestamp)
																		}),
																		subCall.sim && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																			"aria-hidden": "true",
																			children: "·"
																		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatSimCompact(subCall.sim, simLabels) })] })
																	]
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																	className: "inline-flex items-center gap-0.5 text-[11px] font-medium text-[#8A93A0] dark:text-[var(--dark-text-muted)] shrink-0",
																	children: [uiLang === "am" ? "ዝርዝር" : "Details", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { size: 13 })]
																})]
															}, subCall.id))
														})
													})
												})] }, cluster.id);
											})
										})]
									}, section.key)), totalClusterCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
										initial: prefersReducedMotion ? false : {
											opacity: .45,
											y: 12,
											scale: .97
										},
										whileInView: {
											opacity: 1,
											y: 0,
											scale: 1
										},
										viewport: {
											once: false,
											amount: .25
										},
										transition: {
											type: "spring",
											stiffness: 360,
											damping: 24
										},
										className: "rounded-3xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-4 py-3.5 flex flex-wrap items-center justify-between gap-2.5 shadow-sm",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2.5 min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "inline-flex items-end gap-0.5 h-3.5 shrink-0",
												"aria-hidden": "true",
												children: [
													[
														.45,
														1,
														.55,
														.45
													],
													[
														.85,
														.4,
														1,
														.85
													],
													[
														.55,
														.9,
														.35,
														.55
													]
												].map((heights, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
													className: "w-1 h-full rounded-full bg-[#FF6A00] origin-bottom",
													animate: prefersReducedMotion ? { scaleY: .7 } : { scaleY: heights },
													transition: prefersReducedMotion ? void 0 : {
														duration: 1.35,
														delay: idx * .16,
														repeat: Infinity,
														ease: "easeInOut"
													}
												}, idx))
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
												children: totalClusterCount > CALLS_PAGE_SIZE ? `Showing ${renderedClusterCount} of ${totalClusterCount} groups · ${visible.length.toLocaleString()} calls` : `End of call log · ${totalClusterCount} group${totalClusterCount === 1 ? "" : "s"} · ${visible.length.toLocaleString()} calls`
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "w-full sm:w-auto min-w-0 flex flex-wrap items-center gap-2",
											children: [
												visibleClusterLimit > CALLS_PAGE_SIZE && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => {
														triggerHaptic("tap");
														setVisibleClusterLimit(CALLS_PAGE_SIZE);
													},
													className: "min-h-[40px] px-3 py-1.5 rounded-2xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white transition-colors",
													children: "Show less"
												}),
												renderedClusterCount < totalClusterCount && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => {
														triggerHaptic("tap");
														setVisibleClusterLimit((prev) => prev + CALLS_PAGE_SIZE);
													},
													className: "min-h-[40px] px-3.5 py-1.5 rounded-2xl bg-[#FF6A00] hover:bg-[#E65F00] text-xs font-semibold text-white transition-colors",
													children: [
														"Show more (+",
														Math.min(CALLS_PAGE_SIZE, totalClusterCount - renderedClusterCount),
														")"
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => {
														triggerHaptic("tap");
														setVisibleClusterLimit(totalClusterCount);
													},
													className: "min-h-[40px] px-3 py-1.5 rounded-2xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] transition-colors",
													children: "Show all"
												})] }),
												renderedClusterCount > 6 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => {
														triggerHaptic("tap");
														window.scrollTo({
															top: 0,
															behavior: "smooth"
														});
													},
													"aria-label": "Scroll back to top",
													className: "min-h-[40px] px-3 py-1.5 rounded-2xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-xs font-semibold text-[#FF6A00] hover:bg-[#FF6A00] hover:text-white flex items-center gap-1 transition-colors",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUp, { size: 13 }), "Top"]
												})
											]
										})]
									})]
								})]
							}),
							activeCategory === "action" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-4",
								children: [
									showBudgetAlert && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: `rounded-2xl bg-white dark:bg-[var(--dark-surface)] border p-4 flex flex-wrap items-center justify-between gap-3 ${budgetPercent >= 100 ? "border-[#EF4444]/50" : "border-[#F59E0B]/50"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2.5 min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: `w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${budgetPercent >= 100 ? "bg-[#EF4444]/15 text-[#EF4444]" : "bg-[#F59E0B]/15 text-[#F59E0B]"}`,
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { size: 16 })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs font-semibold text-[#08246B] dark:text-white",
													children: budgetPercent >= 100 ? `30-day airtime budget exceeded (${budgetPercent}%)` : `Approaching 30-day airtime budget (${budgetPercent}%)`
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums",
													children: [
														formatEtb(monthlySpendEtb),
														" of ",
														formatEtb(tariffs.monthlyBudgetEtb),
														" used in the last 30 days"
													]
												})]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1.5 shrink-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: onOpenAnalytics,
												className: "min-h-[36px] px-3 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] whitespace-nowrap",
												children: "View Analytics"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setBudgetAlertDismissed(true),
												"aria-label": "Dismiss budget warning",
												className: "min-h-[36px] min-w-[36px] rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#4B5563] dark:text-[var(--dark-text-secondary)] flex items-center justify-center",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 14 })
											})]
										})]
									}),
									(upcomingEvents.length > 0 || upcomingHoliday) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-4 flex flex-wrap items-center justify-between gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center gap-3 text-xs",
											children: [upcomingEvents[0] && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => onSelectContact(upcomingEvents[0].number),
												className: "flex items-center gap-1.5 font-semibold text-[#08246B] dark:text-white hover:text-[#FF6A00]",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cake, {
													size: 14,
													className: "text-[#FF6A00] shrink-0"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
													formatDisplayNameOrPhone(upcomingEvents[0].name, upcomingEvents[0].number),
													"'s ",
													upcomingEvents[0].title,
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "text-[#FF6A00]",
														children: [
															"(",
															upcomingEvents[0].isToday ? "Today!" : `in ${upcomingEvents[0].daysUntil}d`,
															")"
														]
													})
												] })]
											}), upcomingHoliday && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "flex items-center gap-1.5 text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlaticonIcon, {
													name: "fi-rr-calendar-star",
													className: "text-[14px] text-[#FF6A00] shrink-0"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
													upcomingHoliday.name,
													" (",
													upcomingHoliday.isToday ? "Today" : `in ${upcomingHoliday.daysUntil}d`,
													")"
												] })]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: onOpenReminders,
											className: "text-xs font-semibold text-[#FF6A00] hover:underline whitespace-nowrap shrink-0",
											children: "Open Wishes & Alerts"
										})]
									}),
									unreturnedTriaged.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#FF6A00]/40 p-4 space-y-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
												className: "text-xs font-semibold text-[#08246B] dark:text-white tabular-nums",
												children: [
													"Unreturned missed calls (",
													unreturnedTriaged.length,
													")"
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
												children: "Urgent repeats & VIPs prioritized first"
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "divide-y divide-[#DDE4EA] dark:divide-[var(--dark-border)]",
											children: unreturnedTriaged.map((item) => {
												const missed = item.latest;
												const label = formatDisplayNameOrPhone(missed.name, missed.number);
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "py-2.5 first:pt-0 last:pb-0 flex flex-wrap items-center justify-between gap-2.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center gap-2.5 min-w-0 flex-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: `w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${item.urgent ? "bg-[#EF4444]/20 text-[#DC2626] dark:text-[#F87171]" : "bg-[#EF4444]/12 text-[#EF4444]"}`,
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneMissed, { size: 15 })
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "min-w-0 flex-1 space-y-0.5",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "flex flex-wrap items-center gap-x-1.5 gap-y-0.5 min-w-0",
																children: [
																	item.isVip && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																		className: "inline-flex items-center gap-0.5 text-[11px] text-[#FF6A00] font-bold shrink-0",
																		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, {
																			size: 11,
																			className: "fill-[#FF6A00]"
																		}), "VIP"]
																	}),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AutoScrollText, {
																		text: label,
																		className: "text-xs font-semibold text-[#08246B] dark:text-white leading-snug"
																	}),
																	item.attemptCount >= 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																		className: "text-[11px] font-semibold text-[#DC2626] dark:text-[#F87171] tabular-nums shrink-0",
																		children: [
																			"· ",
																			item.attemptCount,
																			" missed · Urgent"
																		]
																	})
																]
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums",
																children: [
																	"Missed ",
																	formatTime(missed.timestamp),
																	" · ",
																	formatEthiopianShort(missed.timestamp),
																	" EC · ",
																	item.patternLabel
																]
															})]
														})]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "w-full sm:w-auto min-w-0 flex flex-wrap items-center gap-1.5",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																type: "button",
																onClick: () => scheduleCall({
																	number: missed.number,
																	name: missed.name,
																	scheduledFor: Date.now() + reminderPrefs.callbackDelayMinutes * 6e4,
																	note: "Return missed call",
																	sourceCallId: missed.id
																}),
																className: "min-h-[36px] px-2.5 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] whitespace-nowrap active:scale-[0.97] transition-transform duration-150",
																children: ["Remind ", delayLabel]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																onClick: () => scheduleCall({
																	number: missed.number,
																	name: missed.name,
																	scheduledFor: Date.now() + 36e5,
																	note: "Return missed call",
																	sourceCallId: missed.id
																}),
																className: "min-h-[36px] px-2.5 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] whitespace-nowrap active:scale-[0.97] transition-transform duration-150",
																children: "1h"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																type: "button",
																onClick: () => {
																	triggerHaptic("tap");
																	setQuickReplyTarget({
																		number: missed.number,
																		name: missed.name
																	});
																},
																className: "min-h-[36px] px-2.5 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] flex items-center gap-1 whitespace-nowrap active:scale-[0.97] transition-transform duration-150",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, {
																	size: 12,
																	className: "text-[#FF6A00]"
																}), "Reply"]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																onClick: () => {
																	triggerHaptic("tap");
																	item.attemptIds.forEach((id) => dismissMissedCall(id));
																},
																"aria-label": "Dismiss missed call reminder",
																className: "min-h-[36px] min-w-[36px] rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#4B5563] dark:text-[var(--dark-text-secondary)] flex items-center justify-center active:scale-[0.97] transition-transform duration-150",
																children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 13 })
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																type: "button",
																onClick: () => onCallBack(missed.number),
																className: "min-h-[36px] px-3 rounded-lg bg-[#FF6A00] hover:bg-[#E65F00] text-white text-xs font-semibold flex items-center gap-1 whitespace-nowrap active:scale-[0.97] transition-transform duration-150",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { size: 12 }), "Call back"]
															})
														]
													})]
												}, item.contactKey);
											})
										})]
									}),
									pendingScheduled.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-4 space-y-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
												className: "text-xs font-semibold text-[#08246B] dark:text-white",
												children: [
													"Pending scheduled calls (",
													pendingScheduled.length,
													")"
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: onOpenReminders,
												className: "text-xs font-semibold text-[#FF6A00] hover:underline",
												children: "Manage all"
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "divide-y divide-[#DDE4EA] dark:divide-[var(--dark-border)]",
											children: pendingScheduled.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "py-2.5 first:pt-0 last:pb-0 flex flex-wrap items-center justify-between gap-2.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-2.5 min-w-0 flex-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "w-8 h-8 rounded-xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { size: 15 })
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "min-w-0 flex-1 space-y-0.5",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AutoScrollText, {
															text: formatDisplayNameOrPhone(item.name, item.number),
															className: "text-xs font-semibold text-[#08246B] dark:text-white leading-snug"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
															className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums",
															children: [
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "font-semibold text-[#FF6A00]",
																	children: formatScheduledCountdown(item.scheduledFor)
																}),
																" ",
																"· ",
																formatScheduledLabel(item)
															]
														})]
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "w-full sm:w-auto min-w-0 flex flex-wrap items-center gap-1.5",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															onClick: () => snoozeScheduledCall(item.id, 15),
															className: "min-h-[34px] px-2.5 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white",
															children: "+15m"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
															type: "button",
															onClick: () => completeScheduledCall(item.id),
															className: "min-h-[34px] px-2.5 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white flex items-center gap-1",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 12 }), "Done"]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
															type: "button",
															onClick: () => onCallBack(item.number),
															className: "min-h-[34px] px-3 rounded-lg bg-[#FF6A00] hover:bg-[#E65F00] text-white text-xs font-semibold flex items-center gap-1",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { size: 12 }), "Call"]
														})
													]
												})]
											}, item.id))
										})]
									}),
									actionNeededCount === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-8 text-center space-y-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "w-11 h-11 rounded-2xl bg-[#10B981]/15 text-[#10B981] flex items-center justify-center mx-auto",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 20 })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-1 max-w-md mx-auto",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
													className: "text-base font-semibold text-[#08246B] dark:text-white",
													children: "All caught up"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-sm text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
													children: "No unreturned missed calls, overdue schedules, or airtime budget alerts right now."
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setQuickScheduleOpen(true),
												className: "min-h-[42px] px-4 py-2 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-xs font-semibold text-white whitespace-nowrap",
												children: "Schedule New Call"
											})
										]
									})
								]
							}),
							activeCategory === "vip" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-4",
								children: vipContactsList.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-8 text-center space-y-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-11 h-11 rounded-2xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center mx-auto",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { size: 20 })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-1 max-w-md mx-auto",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
												className: "text-base font-semibold text-[#08246B] dark:text-white",
												children: "No VIP favourites yet"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
												children: "Tap the star icon inside any call or contact profile to pin VIP numbers here and prioritize their missed call alerts."
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setActiveCategory("log"),
											className: "min-h-[42px] px-4 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] whitespace-nowrap",
											children: "Browse Call Log"
										})
									]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] divide-y divide-[#DDE4EA] dark:divide-[var(--dark-border)] overflow-hidden",
									children: vipContactsList.map((vip) => {
										const displayName = formatDisplayNameOrPhone(vip.name, vip.number);
										const fullVipTag = vip.tag?.trim() || "";
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "px-4 py-3 flex flex-wrap items-center justify-between gap-3 bg-white dark:bg-[var(--dark-surface)] hover:bg-[#EEF2F6]/60 dark:hover:bg-[var(--dark-elevated-60)] transition-colors",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => onSelectContact(vip.number),
												className: "flex items-center gap-3 min-w-0 text-left flex-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactAvatar, {
													name: vip.name || null,
													number: vip.number,
													size: "md"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "min-w-0 flex-1 space-y-0.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center gap-2 min-w-0",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AutoScrollText, {
															text: displayName,
															className: "text-sm font-semibold text-[#08246B] dark:text-white leading-tight"
														}), fullVipTag && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															title: fullVipTag,
															className: "inline-flex items-center gap-1 text-xs font-medium text-[#FF6A00] shrink-0",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, {
																size: 11,
																className: "shrink-0"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: fullVipTag })]
														})]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-xs font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)] break-words",
														children: [vip.number, vip.lastTimestamp > 0 ? ` · Last ${formatTime(vip.lastTimestamp)}` : ""]
													})]
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-1.5 shrink-0",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => onSelectContact(vip.number),
														className: "min-h-[38px] px-2.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center gap-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, {
															size: 13,
															className: "text-[#FF6A00]"
														}), "Profile"]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: () => toggleFavorite(vip.rawFavorite),
														"aria-label": `Remove ${displayName} from VIP`,
														className: "min-h-[38px] min-w-[38px] rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] flex items-center justify-center text-[#FF6A00] hover:bg-[#FFF0E6] dark:hover:bg-[#FF6A00]/15",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, {
															size: 15,
															className: "fill-[#FF6A00]"
														})
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => onCallBack(vip.number),
														"aria-label": `Call ${displayName}`,
														className: "min-h-[38px] px-3 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-white text-xs font-semibold flex items-center gap-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { size: 13 }), "Call"]
													})
												]
											})]
										}, vip.key);
									})
								})
							}),
							activeCategory === "tools" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 lg:grid-cols-4 gap-2.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												triggerHaptic("tap");
												setQuickScheduleOpen(true);
											},
											className: "min-h-[48px] px-3.5 py-3 rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#FF6A00] flex items-center gap-2.5 text-left transition-colors",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "w-8 h-8 rounded-xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { size: 16 })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-semibold text-[#08246B] dark:text-white leading-tight break-words",
												children: "Schedule Call"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												triggerHaptic("tap");
												openUssdModal("all");
											},
											className: "min-h-[48px] px-3.5 py-3 rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#FF6A00] flex items-center gap-2.5 text-left transition-colors",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "w-8 h-8 rounded-xl bg-[#8B5CF6]/15 text-[#8B5CF6] flex items-center justify-center shrink-0",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hash, { size: 16 })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-semibold text-[#08246B] dark:text-white leading-tight break-words",
												children: "Carrier USSD"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												triggerHaptic("tap");
												openUssdModal("emergency");
											},
											className: "min-h-[48px] px-3.5 py-3 rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#EF4444] flex items-center gap-2.5 text-left transition-colors",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "w-8 h-8 rounded-xl bg-[#EF4444]/15 text-[#EF4444] flex items-center justify-center shrink-0",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { size: 16 })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-semibold text-[#08246B] dark:text-white leading-tight break-words",
												children: "Emergency Hotlines"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												triggerHaptic("tap");
												triggerCallImport();
											},
											className: "min-h-[48px] px-3.5 py-3 rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#FF6A00] flex items-center gap-2.5 text-left transition-colors",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "w-8 h-8 rounded-xl bg-[#10B981]/15 text-[#10B981] flex items-center justify-center shrink-0",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { size: 16 })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-semibold text-[#08246B] dark:text-white leading-tight break-words",
												children: "Import CSV/JSON/TXT"
											})]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-4 sm:p-5 space-y-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "w-9 h-9 rounded-xl bg-[#EF4444]/12 text-[#EF4444] flex items-center justify-center shrink-0",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { size: 18 })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
												className: "text-sm font-semibold text-[#08246B] dark:text-white",
												children: "Ethiopian Emergency Hotlines"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
												children: "One-tap dial for police, fire emergency, ambulance, and public utilities"
											})] })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => openUssdModal("emergency"),
											className: "text-xs font-semibold text-[#FF6A00] hover:underline whitespace-nowrap",
											children: "Open full directory"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2",
										children: ETHIOPIAN_EMERGENCY_HOTLINES.map((hotline) => {
											const isUrgent = hotline.category !== "utility";
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
												href: toDialableUssdHref(hotline.number),
												onClick: () => showNotice(`Opening dialer for ${hotline.label} (${hotline.number})...`),
												className: "min-h-[56px] px-3 py-2.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F5F7FA]/70 dark:bg-[var(--dark-canvas)] hover:border-[#EF4444] flex items-center justify-between gap-2 transition-colors",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-2 min-w-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: `w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${isUrgent ? "bg-[#EF4444]/12 text-[#EF4444]" : "bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00]"}`,
														children: hotline.id === "fire" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { size: 14 }) : hotline.category === "medical" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeartPulse, { size: 14 }) : hotline.category === "utility" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wrench, { size: 14 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { size: 14 })
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "min-w-0",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-xs font-semibold text-[#08246B] dark:text-white leading-snug break-words",
															children: hotline.label
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-words",
															children: hotline.amharicLabel
														})]
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: `text-sm font-mono font-bold tabular-nums shrink-0 ${isUrgent ? "text-[#EF4444]" : "text-[#FF6A00]"}`,
													children: hotline.number
												})]
											}, hotline.id);
										})
									})]
								})]
							})
						]
					})
				]
			}),
			quickActionsStyle !== "top-strip" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuickActionsMenu, {
				style: quickActionsStyle,
				isActive,
				handlers: quickActionsHandlers
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuickReplyModal, {
				target: quickReplyTarget,
				onClose: () => setQuickReplyTarget(null)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuickScheduleModal, {
				contact: null,
				open: quickScheduleOpen,
				onClose: () => setQuickScheduleOpen(false)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CarrierUssdModal, {
				open: ussdOpen,
				onClose: () => setUssdOpen(false),
				initialCategory: ussdInitialCategory
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImportPreviewModal, {
				pending: pendingImport,
				onClose: () => setPendingImport(null),
				onConfirm: handleConfirmImport
			}),
			achievementsOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
				fallback: null,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AchievementsModal, {
					open: achievementsOpen,
					onClose: () => setAchievementsOpen(false),
					initialTab: achievementsTab,
					onSelectContact
				})
			})
		]
	});
});
// src/components/DarkModeToggle.tsx
function DarkModeToggle({ isDark, onToggle, compact = false, label = "Dark Mode", mode, onSelectAuto }) {
	const isAuto = mode === "system";
	const nextManualLabel = isDark ? "Bright" : "Dark";
	const compactTitle = isAuto ? `Auto (${isDark ? "Dark" : "Bright"}) · Tap to switch to ${nextManualLabel}` : `Switch to ${nextManualLabel} theme`;
	if (compact) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		role: "switch",
		"aria-checked": isDark,
		"aria-label": compactTitle,
		title: compactTitle,
		onClick: onToggle,
		className: "min-h-[44px] px-1.5 flex items-center justify-center rounded-xl hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] transition-colors shrink-0",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: `relative inline-flex h-6 w-11 items-center rounded-full border transition-colors duration-100 shrink-0 ${isDark ? "bg-[#2A2D34] border-[#FF6A00]/60" : "bg-[#E5E9F0] border-[#A9A9A9]"}`,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: `inline-flex h-4.5 w-4.5 transform items-center justify-center rounded-full transition-transform duration-100 shadow-sm ${isDark ? "translate-x-5.5 bg-[#111214] text-[#FF6A00]" : "translate-x-0.5 bg-white text-[#08246B]"}`,
				children: isDark ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, {
					size: 11,
					className: "shrink-0"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, {
					size: 11,
					className: "text-[#FF6A00] shrink-0"
				})
			})
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "w-full flex items-center gap-1.5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			role: "switch",
			"aria-checked": isDark,
			"aria-label": `Switch to ${nextManualLabel} theme`,
			onClick: onToggle,
			className: "flex-1 min-w-0 min-h-[42px] px-3 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center justify-between gap-2 whitespace-nowrap transition-colors",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "flex items-center gap-2 min-w-0",
				children: [isDark ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, {
					size: 15,
					className: "text-[#FF6A00] shrink-0"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, {
					size: 15,
					className: "text-[#FF6A00] shrink-0"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "leading-snug",
					children: label
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: `relative inline-flex h-5.5 w-10 items-center rounded-full border transition-colors duration-100 shrink-0 ${isDark ? "bg-[#2A2D34] border-[#FF6A00]/60" : "bg-[#E5E9F0] border-[#A9A9A9]"}`,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `inline-block h-4 w-4 transform rounded-full transition-transform duration-100 shadow-sm ${isDark ? "translate-x-5 bg-[#FF6A00]" : "translate-x-0.5 bg-white"}` })
			})]
		}), onSelectAuto && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			onClick: onSelectAuto,
			"aria-pressed": isAuto,
			title: isAuto ? "Following device theme" : "Follow device theme (Auto)",
			className: `min-h-[42px] px-2.5 py-2 rounded-xl border text-[11px] font-semibold whitespace-nowrap shrink-0 transition-colors ${isAuto ? "bg-[#FF6A00] border-[#FF6A00] text-white" : "border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:border-[#FF6A00] hover:text-[#08246B] dark:hover:text-white"}`,
			children: "Auto"
		})]
	});
}
// src/components/ErrorBoundary.tsx
var ErrorBoundary = class extends import_react.Component {
	constructor(props) {
		super(props);
		this.handleReload = async () => {
			try {
				if ("serviceWorker" in navigator) {
					const registrations = await navigator.serviceWorker.getRegistrations();
					await Promise.all(registrations.map((r) => r.unregister()));
				}
			} catch {}
			window.location.reload();
		};
		this.state = {
			hasError: false,
			message: ""
		};
	}
	static getDerivedStateFromError(error) {
		let msg = error.message || "An unexpected error occurred.";
		if (/Failed to fetch dynamically imported module|Importing a module script failed|Loading chunk/i.test(msg)) msg = "Could not load this view after a connection change or app update. Tap Reload app to continue.";
		else try {
			const parsed = JSON.parse(msg);
			if (parsed?.error) msg = parsed.error;
		} catch {}
		return {
			hasError: true,
			message: msg
		};
	}
	componentDidCatch(error, errorInfo) {
		console.error("Application ErrorBoundary caught:", error, errorInfo);
	}
	render() {
		if (!this.state.hasError) return this.props.children;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "min-h-screen bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] text-[#08246B] dark:text-white flex items-center justify-center p-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "w-full max-w-md rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-6 space-y-4 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-12 h-12 rounded-2xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center mx-auto",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { size: 22 })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-lg font-bold text-[#08246B] dark:text-white",
							children: "Something went wrong"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] break-words",
							children: this.state.message
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => void this.handleReload(),
						className: "min-h-[44px] px-5 py-2.5 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-xs font-semibold text-white inline-flex items-center gap-2 whitespace-nowrap",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { size: 15 }), "Reload app"]
					})
				]
			})
		});
	}
};
// src/components/LandingHero.tsx
var COMPACT_HIGHLIGHTS = [
	{
		icon: Wallet,
		titleEn: "Dual-SIM Spend & Analytics",
		detailEn: "Track Ethio Telecom & Safaricom talk time and Birr costs.",
		titleAm: "ባለሁለት SIM ወጪ እና ትንታኔ",
		detailAm: "የኢትዮ ቴሌኮም እና ሳፋሪኮም የንግግር ጊዜ እና የብር ወጪን ይከታተሉ።"
	},
	{
		icon: Calendar,
		titleEn: "Ethiopian Calendar & Reminders",
		detailEn: "Holidays, birthdays, missed callbacks, and return-call alerts.",
		titleAm: "የኢትዮጵያ ቀን መቁጠሪያ እና ማስታወሻዎች",
		detailAm: "በዓላት፣ ልደቶች፣ ያልተመለሱ ጥሪዎች እና የመልሶ መደወያ ማንቂያዎች።"
	},
	{
		icon: ShieldCheck,
		titleEn: "Private On-Device Storage",
		detailEn: "Your call logs and contacts stay strictly on your phone.",
		titleAm: "ግላዊ በስልክ ላይ ማከማቻ",
		detailAm: "የጥሪ ታሪክዎ እና እውቂያዎችዎ ሙሉ በሙሉ በስልክዎ ላይ ይቀመጣሉ።"
	}
];
function LandingHero({ onOpenGuide: _onOpenGuide }) {
	const { uiLang, setUiLang } = useCalls();
	const prefersReducedMotion = useReducedMotion();
	const isAm = uiLang === "am";
	const todayEc = formatEthiopianShort(/* @__PURE__ */ new Date(), uiLangToCalendarLang(uiLang));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "w-full max-w-5xl mx-auto px-4 sm:px-6 py-2 sm:py-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex justify-center lg:justify-start mb-3",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				role: "group",
				"aria-label": isAm ? "የመተግበሪያ ቋንቋ" : "App language",
				className: "inline-flex items-center gap-1 p-1 rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Globe, {
						size: 13,
						className: "text-[#FF6A00] ml-1.5 mr-0.5 shrink-0"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setUiLang("en"),
						className: `min-h-[36px] px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${!isAm ? "bg-[#FF6A00] text-white" : "text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white"}`,
						children: "English"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setUiLang("am"),
						className: `min-h-[36px] px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${isAm ? "bg-[#FF6A00] text-white" : "text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white"}`,
						children: "አማርኛ"
					})
				]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid grid-cols-1 lg:grid-cols-12 gap-3.5 lg:gap-10 items-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.section, {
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
					ease: [
						.16,
						1,
						.3,
						1
					]
				},
				className: "lg:col-span-6 space-y-1 lg:space-y-4 text-center lg:text-left",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] sm:text-xs font-semibold text-[#FF6A00] tabular-nums",
						children: isAm ? `${todayEc} ዓ.ም · የኢትዮጵያ የጥሪ ረዳት` : `${todayEc} EC · Ethiopian Call Companion`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5 lg:space-y-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-[19px] sm:text-3xl lg:text-[2.35rem] font-extrabold tracking-tight leading-[1.15] text-[#08246B] dark:text-white [text-wrap:balance]",
							children: isAm ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								"እያንዳንዱን ጥሪ እና",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[#FF6A00]",
									children: "የብር ወጪ"
								}),
								" በግል ይረዱ።"
							] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								"Understand every call &",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[#FF6A00]",
									children: "Birr spent"
								}),
								", privately."
							] })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "hidden lg:block text-sm text-[#4B5563] dark:text-[var(--dark-text-secondary)] max-w-md leading-relaxed",
							children: isAm ? "ባለሁለት SIM የጥሪ ትንታኔ፣ የኢትዮጵያ ቀን መቁጠሪያ መልካም ምኞቶች እና ብልጥ የመልሶ መደወያ ማስታወሻዎች — ሙሉ በሙሉ በስልክዎ ላይ።" : "Dual-SIM call analytics, Ethiopian calendar wishes, and smart follow-up reminders — stored safely on your device."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "hidden lg:block pt-3 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] space-y-3 max-w-md",
						children: COMPACT_HIGHLIGHTS.map((item) => {
							const Icon = item.icon;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
									size: 17,
									className: "text-[#FF6A00] mt-0.5 shrink-0"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm font-semibold text-[#08246B] dark:text-white leading-snug",
										children: isAm ? item.titleAm : item.titleEn
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-relaxed",
										children: isAm ? item.detailAm : item.detailEn
									})]
								})]
							}, item.titleEn);
						})
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				id: "hero-auth-card",
				initial: prefersReducedMotion ? false : {
					opacity: 0,
					y: 10
				},
				animate: {
					opacity: 1,
					y: 0
				},
				transition: {
					duration: .22,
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
		})]
	});
}
// src/components/NotificationPopToast.tsx
function PopLeadingBadge({ item }) {
	if (item.senderPhotoUrl) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
		src: item.senderPhotoUrl,
		alt: item.title,
		referrerPolicy: "no-referrer",
		className: "w-10 h-10 rounded-full object-cover border border-[#DDE4EA] dark:border-[var(--dark-border)] shrink-0"
	});
	if (item.kind === "inbox-user") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "w-10 h-10 rounded-xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { size: 19 })
	});
	if (item.kind === "inbox-admin") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "w-10 h-10 rounded-xl bg-[#EFF6FF] dark:bg-[#4FA3F7]/15 text-[#2563EB] dark:text-[#4FA3F7] flex items-center justify-center shrink-0",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { size: 18 })
	});
	if (item.kind === "holiday") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "w-10 h-10 rounded-xl bg-[#FEF3C7] dark:bg-[#F59E0B]/15 text-[#D97706] dark:text-[#FBBF24] flex items-center justify-center shrink-0",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 19 })
	});
	if (item.kind === "morning-summary") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "w-10 h-10 rounded-xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartColumn, { size: 19 })
	});
	if (item.broadcastKind === "update") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "w-10 h-10 rounded-xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlaticonIcon, {
			name: "fi-rr-rocket-lunch",
			className: "text-[19px]"
		})
	});
	if (item.broadcastKind === "tip") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "w-10 h-10 rounded-xl bg-[#ECFDF5] dark:bg-[#10B981]/15 text-[#10B981] flex items-center justify-center shrink-0",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lightbulb, { size: 18 })
	});
	if (item.broadcastKind === "urgent") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "w-10 h-10 rounded-xl bg-[#FEF2F2] dark:bg-[#EF4444]/15 text-[#EF4444] flex items-center justify-center shrink-0",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { size: 18 })
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "w-10 h-10 rounded-xl bg-[#EFF6FF] dark:bg-[#4FA3F7]/15 text-[#2563EB] dark:text-[#4FA3F7] flex items-center justify-center shrink-0",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Megaphone, { size: 18 })
	});
}
function NotificationPopToast({ item, onAction, onDismiss }) {
	const prefersReducedMotion = useReducedMotion();
	(0, import_react.useEffect)(() => {
		if (!item) return;
		playUiSound(item.broadcastKind === "urgent" ? "warning" : "pop");
		const timer = window.setTimeout(() => {
			onDismiss(item.id);
		}, 7500);
		return () => window.clearTimeout(timer);
	}, [item, onDismiss]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed top-[calc(0.75rem+var(--ca-inset-top))] left-1/2 -translate-x-1/2 z-[65] w-[calc(100vw-1.25rem)] max-w-md pointer-events-none",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
			mode: "wait",
			children: item && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
				role: "status",
				"aria-live": "polite",
				initial: prefersReducedMotion ? { opacity: 0 } : {
					opacity: 0,
					y: -22,
					scale: .96
				},
				animate: prefersReducedMotion ? { opacity: 1 } : {
					opacity: 1,
					y: 0,
					scale: 1
				},
				exit: prefersReducedMotion ? { opacity: 0 } : {
					opacity: 0,
					y: -16,
					scale: .96
				},
				transition: {
					duration: prefersReducedMotion ? .1 : .2,
					ease: [
						.16,
						1,
						.3,
						1
					]
				},
				className: "pointer-events-auto rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] shadow-2xl p-3.5 flex items-start gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopLeadingBadge, { item }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 flex-1 space-y-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] font-bold uppercase tracking-wider text-[#FF6A00]",
								children: item.badgeLabel
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									triggerHaptic("tap");
									onDismiss(item.id);
								},
								"aria-label": "Dismiss notification",
								className: "w-6 h-6 -mr-1 -mt-0.5 rounded-lg text-[#8A93A0] hover:text-[#08246B] dark:hover:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center justify-center transition-colors shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 14 })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-bold text-[#08246B] dark:text-white leading-snug break-words",
							children: item.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs leading-snug text-[#4B5563] dark:text-[var(--dark-text-secondary)] whitespace-pre-line break-words",
							children: item.body
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "pt-1 flex items-center justify-end gap-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									triggerHaptic("tap");
									onAction(item);
								},
								className: "min-h-[32px] px-3 py-1 rounded-lg bg-[#FF6A00] hover:bg-[#E65F00] text-[11px] font-semibold text-white transition-colors",
								children: item.actionLabel
							})
						})
					]
				})]
			}, item.id)
		})
	});
}
// src/hooks/usePWAInstall.ts
function usePWAInstall() {
	const [deferredPrompt, setDeferredPrompt] = (0, import_react.useState)(null);
	const [isInstalled, setIsInstalled] = (0, import_react.useState)(false);
	const [isIOS, setIsIOS] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (isNativeCapacitor()) {
			setIsInstalled(true);
			return;
		}
		const isStandalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
		setIsInstalled(isStandalone);
		const ua = window.navigator.userAgent.toLowerCase();
		setIsIOS(/iphone|ipad|ipod/.test(ua));
		const handleBeforeInstallPrompt = (e) => {
			e.preventDefault();
			setDeferredPrompt(e);
		};
		const handleAppInstalled = () => {
			setIsInstalled(true);
			setDeferredPrompt(null);
		};
		window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
		window.addEventListener("appinstalled", handleAppInstalled);
		return () => {
			window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
			window.removeEventListener("appinstalled", handleAppInstalled);
		};
	}, []);
	const install = async () => {
		if (!deferredPrompt) return false;
		await deferredPrompt.prompt();
		const { outcome } = await deferredPrompt.userChoice;
		if (outcome === "accepted") {
			setIsInstalled(true);
			setDeferredPrompt(null);
			return true;
		}
		return false;
	};
	return {
		isInstallable: Boolean(deferredPrompt),
		isInstalled,
		isIOS,
		install
	};
}
function useOnlineStatus() {
	const [isOnline, setIsOnline] = (0, import_react.useState)(() => typeof navigator !== "undefined" ? navigator.onLine : true);
	(0, import_react.useEffect)(() => {
		const handleOnline = () => setIsOnline(true);
		const handleOffline = () => setIsOnline(false);
		window.addEventListener("online", handleOnline);
		window.addEventListener("offline", handleOffline);
		return () => {
			window.removeEventListener("online", handleOnline);
			window.removeEventListener("offline", handleOffline);
		};
	}, []);
	return isOnline;
}
// src/components/OfflineIndicator.tsx
function OfflineIndicator({ onRetry, reconnecting = false, isOfflineOverride = false }) {
	const isOnline = useOnlineStatus() && !isOfflineOverride;
	const prefersReducedMotion = useReducedMotion();
	const [dismissed, setDismissed] = (0, import_react.useState)(false);
	const [backOnlinePhase, setBackOnlinePhase] = (0, import_react.useState)("idle");
	const wasOfflineRef = (0, import_react.useRef)(!isOnline);
	(0, import_react.useEffect)(() => {
		if (!isOnline) {
			wasOfflineRef.current = true;
			setDismissed(false);
			setBackOnlinePhase("idle");
			return;
		}
		if (wasOfflineRef.current) {
			wasOfflineRef.current = false;
			setDismissed(false);
			setBackOnlinePhase("syncing");
			const toSynced = window.setTimeout(() => {
				setBackOnlinePhase("synced");
			}, 900);
			const toHide = window.setTimeout(() => {
				setBackOnlinePhase("idle");
			}, 2800);
			return () => {
				window.clearTimeout(toSynced);
				window.clearTimeout(toHide);
			};
		}
	}, [isOnline]);
	const showOfflineCard = !isOnline && !dismissed;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: (showOfflineCard || isOnline && backOnlinePhase !== "idle") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		role: "status",
		"aria-live": "polite",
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
		transition: {
			duration: prefersReducedMotion ? .08 : .16,
			ease: [
				.16,
				1,
				.3,
				1
			]
		},
		className: "fixed bottom-[calc(4.75rem+var(--ca-inset-bottom))] md:bottom-5 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-1.5rem)] max-w-md",
		children: showOfflineCard ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] shadow-lg px-3.5 py-2.5 flex items-center gap-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "w-9 h-9 rounded-xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WifiOff, { size: 17 })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 flex-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-bold text-[#08246B] dark:text-white leading-snug",
						children: "You're offline"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug",
						children: "Saved calls & contacts are ready. Connect to sync."
					})]
				}),
				onRetry && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: onRetry,
					disabled: reconnecting,
					className: "min-h-[34px] px-2.5 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] disabled:opacity-60 text-[11px] font-semibold text-white inline-flex items-center gap-1 shrink-0 transition-colors",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
						size: 12,
						className: reconnecting ? "animate-spin" : ""
					}), "Retry"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setDismissed(true),
					"aria-label": "Dismiss offline notice",
					className: "w-8 h-8 rounded-lg text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center justify-center shrink-0 transition-colors",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 14 })
				})
			]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#10B981]/40 shadow-lg px-3.5 py-2.5 flex items-center gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "w-8 h-8 rounded-xl bg-[#10B981]/15 text-[#10B981] flex items-center justify-center shrink-0",
				children: backOnlinePhase === "syncing" || reconnecting ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
					size: 15,
					className: "animate-spin"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { size: 16 })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0 flex-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-bold text-[#08246B] dark:text-white leading-snug",
					children: backOnlinePhase === "syncing" || reconnecting ? "Back online · Syncing..." : "Back online · Synced"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug",
					children: "Connection restored. Checking latest data & updates."
				})]
			})]
		})
	}, showOfflineCard ? "offline-bottom-card" : "online-recovered-card") });
}
// src/lib/avatars.ts
var AVATAR_COLLECTIONS = [
	{
		key: "vibrent",
		label: "Vibrent",
		count: 27
	},
	{
		key: "3d",
		label: "3D",
		count: 5
	},
	{
		key: "memo",
		label: "Memo",
		count: 35
	},
	{
		key: "toon",
		label: "Toon",
		count: 10
	},
	{
		key: "teams",
		label: "Teams",
		count: 9
	},
	{
		key: "notion",
		label: "Notion",
		count: 15
	},
	{
		key: "upstream",
		label: "Upstream",
		count: 22
	},
	{
		key: "bluey",
		label: "Bluey",
		count: 10
	}
];
var CDN_BASE = "https://cdn.jsdelivr.net/gh/alohe/avatars@main/png";
var ALOHE_AVATARS = AVATAR_COLLECTIONS.flatMap((col) => Array.from({ length: col.count }, (_, idx) => {
	const num = idx + 1;
	const filename = `${col.key}_${num}.png`;
	return {
		id: `${col.key}_${num}`,
		collection: col.key,
		label: `${col.label} ${num}`,
		url: `${CDN_BASE}/${filename}`
	};
}));
// node_modules/@capacitor/core/dist/index.js
/*! Capacitor: https://capacitorjs.com/ - MIT License */
var ExceptionCode;
(function(ExceptionCode) {
	/**
	* API is not implemented.
	*
	* This usually means the API can't be used because it is not implemented for
	* the current platform.
	*/
	ExceptionCode["Unimplemented"] = "UNIMPLEMENTED";
	/**
	* API is not available.
	*
	* This means the API can't be used right now because:
	*   - it is currently missing a prerequisite, such as network connectivity
	*   - it requires a particular platform or browser version
	*/
	ExceptionCode["Unavailable"] = "UNAVAILABLE";
})(ExceptionCode || (ExceptionCode = {}));
var CapacitorException = class extends Error {
	constructor(message, code, data) {
		super(message);
		this.message = message;
		this.code = code;
		this.data = data;
	}
};
var getPlatformId = (win) => {
	var _a, _b;
	if (win === null || win === void 0 ? void 0 : win.androidBridge) return "android";
	else if ((_b = (_a = win === null || win === void 0 ? void 0 : win.webkit) === null || _a === void 0 ? void 0 : _a.messageHandlers) === null || _b === void 0 ? void 0 : _b.bridge) return "ios";
	else return "web";
};
var createCapacitor = (win) => {
	const capCustomPlatform = win.CapacitorCustomPlatform || null;
	const cap = win.Capacitor || {};
	const Plugins = cap.Plugins = cap.Plugins || {};
	const getPlatform = () => {
		return capCustomPlatform !== null ? capCustomPlatform.name : getPlatformId(win);
	};
	const isNativePlatform = () => getPlatform() !== "web";
	const isPluginAvailable = (pluginName) => {
		const plugin = registeredPlugins.get(pluginName);
		if (plugin === null || plugin === void 0 ? void 0 : plugin.platforms.has(getPlatform())) return true;
		if (getPluginHeader(pluginName)) return true;
		return false;
	};
	const getPluginHeader = (pluginName) => {
		var _a;
		return (_a = cap.PluginHeaders) === null || _a === void 0 ? void 0 : _a.find((h) => h.name === pluginName);
	};
	const handleError = (err) => win.console.error(err);
	const registeredPlugins = /* @__PURE__ */ new Map();
	const registerPlugin = (pluginName, jsImplementations = {}) => {
		const registeredPlugin = registeredPlugins.get(pluginName);
		if (registeredPlugin) {
			console.warn(`Capacitor plugin "${pluginName}" already registered. Cannot register plugins twice.`);
			return registeredPlugin.proxy;
		}
		const platform = getPlatform();
		const pluginHeader = getPluginHeader(pluginName);
		let jsImplementation;
		const loadPluginImplementation = async () => {
			if (!jsImplementation && platform in jsImplementations) jsImplementation = typeof jsImplementations[platform] === "function" ? jsImplementation = await jsImplementations[platform]() : jsImplementation = jsImplementations[platform];
			else if (capCustomPlatform !== null && !jsImplementation && "web" in jsImplementations) jsImplementation = typeof jsImplementations["web"] === "function" ? jsImplementation = await jsImplementations["web"]() : jsImplementation = jsImplementations["web"];
			return jsImplementation;
		};
		const createPluginMethod = (impl, prop) => {
			var _a, _b;
			if (pluginHeader) {
				const methodHeader = pluginHeader === null || pluginHeader === void 0 ? void 0 : pluginHeader.methods.find((m) => prop === m.name);
				if (methodHeader) {
					if (methodHeader.rtype === "promise") return (options) => cap.nativePromise(pluginName, prop.toString(), options);
					else return (options, callback) => cap.nativeCallback(pluginName, prop.toString(), options, callback);
				} else if (impl) return (_a = impl[prop]) === null || _a === void 0 ? void 0 : _a.bind(impl);
			} else if (impl) return (_b = impl[prop]) === null || _b === void 0 ? void 0 : _b.bind(impl);
			else throw new CapacitorException(`"${pluginName}" plugin is not implemented on ${platform}`, ExceptionCode.Unimplemented);
		};
		const createPluginMethodWrapper = (prop) => {
			let remove;
			const wrapper = (...args) => {
				const p = loadPluginImplementation().then((impl) => {
					const fn = createPluginMethod(impl, prop);
					if (fn) {
						const p = fn(...args);
						remove = p === null || p === void 0 ? void 0 : p.remove;
						return p;
					} else throw new CapacitorException(`"${pluginName}.${prop}()" is not implemented on ${platform}`, ExceptionCode.Unimplemented);
				});
				if (prop === "addListener") p.remove = async () => remove();
				return p;
			};
			wrapper.toString = () => `${prop.toString()}() { [capacitor code] }`;
			Object.defineProperty(wrapper, "name", {
				value: prop,
				writable: false,
				configurable: false
			});
			return wrapper;
		};
		const addListener = createPluginMethodWrapper("addListener");
		const removeListener = createPluginMethodWrapper("removeListener");
		const addListenerNative = (eventName, callback) => {
			const call = addListener({ eventName }, callback).then((callbackId) => callbackId);
			const remove = async () => {
				const callbackId = await call;
				await removeListener({
					eventName,
					callbackId
				});
			};
			const p = new Promise((resolve) => call.then(() => resolve({ remove })));
			p.remove = async () => {
				console.warn(`Using addListener() without 'await' is deprecated.`);
				await remove();
			};
			return p;
		};
		const proxy = new Proxy({}, { get(_, prop) {
			switch (prop) {
				case "$$typeof": return;
				case "toJSON": return () => ({});
				case "addListener": return pluginHeader ? addListenerNative : addListener;
				case "removeListener": return removeListener;
				default: return createPluginMethodWrapper(prop);
			}
		} });
		Plugins[pluginName] = proxy;
		registeredPlugins.set(pluginName, {
			name: pluginName,
			proxy,
			platforms: /* @__PURE__ */ new Set([...Object.keys(jsImplementations), ...pluginHeader ? [platform] : []])
		});
		return proxy;
	};
	if (!cap.convertFileSrc) cap.convertFileSrc = (filePath) => filePath;
	cap.getPlatform = getPlatform;
	cap.handleError = handleError;
	cap.isNativePlatform = isNativePlatform;
	cap.isPluginAvailable = isPluginAvailable;
	cap.registerPlugin = registerPlugin;
	cap.Exception = CapacitorException;
	cap.DEBUG = !!cap.DEBUG;
	cap.isLoggingEnabled = !!cap.isLoggingEnabled;
	return cap;
};
var initCapacitorGlobal = (win) => win.Capacitor = createCapacitor(win);
var Capacitor = /*#__PURE__*/ initCapacitorGlobal(typeof globalThis !== "undefined" ? globalThis : typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : typeof global !== "undefined" ? global : {});
var registerPlugin = Capacitor.registerPlugin;
/**
* Base class web plugins should extend.
*/
var WebPlugin = class {
	constructor() {
		this.listeners = {};
		this.retainedEventArguments = {};
		this.windowListeners = {};
	}
	addListener(eventName, listenerFunc) {
		let firstListener = false;
		if (!this.listeners[eventName]) {
			this.listeners[eventName] = [];
			firstListener = true;
		}
		this.listeners[eventName].push(listenerFunc);
		const windowListener = this.windowListeners[eventName];
		if (windowListener && !windowListener.registered) this.addWindowListener(windowListener);
		if (firstListener) this.sendRetainedArgumentsForEvent(eventName);
		const remove = async () => this.removeListener(eventName, listenerFunc);
		return Promise.resolve({ remove });
	}
	async removeAllListeners() {
		this.listeners = {};
		for (const listener in this.windowListeners) this.removeWindowListener(this.windowListeners[listener]);
		this.windowListeners = {};
	}
	notifyListeners(eventName, data, retainUntilConsumed) {
		const listeners = this.listeners[eventName];
		if (!listeners) {
			if (retainUntilConsumed) {
				let args = this.retainedEventArguments[eventName];
				if (!args) args = [];
				args.push(data);
				this.retainedEventArguments[eventName] = args;
			}
			return;
		}
		listeners.forEach((listener) => listener(data));
	}
	hasListeners(eventName) {
		var _a;
		return !!((_a = this.listeners[eventName]) === null || _a === void 0 ? void 0 : _a.length);
	}
	registerWindowListener(windowEventName, pluginEventName) {
		this.windowListeners[pluginEventName] = {
			registered: false,
			windowEventName,
			pluginEventName,
			handler: (event) => {
				this.notifyListeners(pluginEventName, event);
			}
		};
	}
	unimplemented(msg = "not implemented") {
		return new Capacitor.Exception(msg, ExceptionCode.Unimplemented);
	}
	unavailable(msg = "not available") {
		return new Capacitor.Exception(msg, ExceptionCode.Unavailable);
	}
	async removeListener(eventName, listenerFunc) {
		const listeners = this.listeners[eventName];
		if (!listeners) return;
		const index = listeners.indexOf(listenerFunc);
		if (index !== -1) this.listeners[eventName].splice(index, 1);
		if (!this.listeners[eventName].length) this.removeWindowListener(this.windowListeners[eventName]);
	}
	addWindowListener(handle) {
		window.addEventListener(handle.windowEventName, handle.handler);
		handle.registered = true;
	}
	removeWindowListener(handle) {
		if (!handle) return;
		window.removeEventListener(handle.windowEventName, handle.handler);
		handle.registered = false;
	}
	sendRetainedArgumentsForEvent(eventName) {
		const args = this.retainedEventArguments[eventName];
		if (!args) return;
		delete this.retainedEventArguments[eventName];
		args.forEach((arg) => {
			this.notifyListeners(eventName, arg);
		});
	}
};
/******** END WEB VIEW PLUGIN ********/
/******** COOKIES PLUGIN ********/
/**
* Safely web encode a string value (inspired by js-cookie)
* @param str The string value to encode
*/
var encode = (str) => encodeURIComponent(str).replace(/%(2[346B]|5E|60|7C)/g, decodeURIComponent).replace(/[()]/g, escape);
/**
* Safely web decode a string value (inspired by js-cookie)
* @param str The string value to decode
*/
var decode = (str) => str.replace(/(%[\dA-F]{2})+/gi, decodeURIComponent);
var CapacitorCookiesPluginWeb = class extends WebPlugin {
	async getCookies() {
		const cookies = document.cookie;
		const cookieMap = {};
		cookies.split(";").forEach((cookie) => {
			if (cookie.length <= 0) return;
			let [key, value] = cookie.replace(/=/, "CAP_COOKIE").split("CAP_COOKIE");
			key = decode(key).trim();
			value = decode(value).trim();
			cookieMap[key] = value;
		});
		return cookieMap;
	}
	async setCookie(options) {
		try {
			const encodedKey = encode(options.key);
			const encodedValue = encode(options.value);
			const expires = options.expires ? `; expires=${options.expires.replace("expires=", "")}` : "";
			const path = (options.path || "/").replace("path=", "");
			const domain = options.url != null && options.url.length > 0 ? `domain=${options.url}` : "";
			document.cookie = `${encodedKey}=${encodedValue || ""}${expires}; path=${path}; ${domain};`;
		} catch (error) {
			return Promise.reject(error);
		}
	}
	async deleteCookie(options) {
		try {
			document.cookie = `${options.key}=; Max-Age=0`;
		} catch (error) {
			return Promise.reject(error);
		}
	}
	async clearCookies() {
		try {
			const cookies = document.cookie.split(";") || [];
			for (const cookie of cookies) document.cookie = cookie.replace(/^ +/, "").replace(/=.*/, `=;expires=${(/* @__PURE__ */ new Date()).toUTCString()};path=/`);
		} catch (error) {
			return Promise.reject(error);
		}
	}
	async clearAllCookies() {
		try {
			await this.clearCookies();
		} catch (error) {
			return Promise.reject(error);
		}
	}
};
registerPlugin("CapacitorCookies", { web: () => new CapacitorCookiesPluginWeb() });
/**
* Read in a Blob value and return it as a base64 string
* @param blob The blob value to convert to a base64 string
*/
var readBlobAsBase64 = async (blob) => new Promise((resolve, reject) => {
	const reader = new FileReader();
	reader.onload = () => {
		const base64String = reader.result;
		resolve(base64String.indexOf(",") >= 0 ? base64String.split(",")[1] : base64String);
	};
	reader.onerror = (error) => reject(error);
	reader.readAsDataURL(blob);
});
/**
* Normalize an HttpHeaders map by lowercasing all of the values
* @param headers The HttpHeaders object to normalize
*/
var normalizeHttpHeaders = (headers = {}) => {
	const originalKeys = Object.keys(headers);
	return Object.keys(headers).map((k) => k.toLocaleLowerCase()).reduce((acc, key, index) => {
		acc[key] = headers[originalKeys[index]];
		return acc;
	}, {});
};
/**
* Builds a string of url parameters that
* @param params A map of url parameters
* @param shouldEncode true if you should encodeURIComponent() the values (true by default)
*/
var buildUrlParams = (params, shouldEncode = true) => {
	if (!params) return null;
	return Object.entries(params).reduce((accumulator, entry) => {
		const [key, value] = entry;
		let encodedValue;
		let item;
		if (Array.isArray(value)) {
			item = "";
			value.forEach((str) => {
				encodedValue = shouldEncode ? encodeURIComponent(str) : str;
				item += `${key}=${encodedValue}&`;
			});
			item.slice(0, -1);
		} else {
			encodedValue = shouldEncode ? encodeURIComponent(value) : value;
			item = `${key}=${encodedValue}`;
		}
		return `${accumulator}&${item}`;
	}, "").substr(1);
};
/**
* Build the RequestInit object based on the options passed into the initial request
* @param options The Http plugin options
* @param extra Any extra RequestInit values
*/
var buildRequestInit = (options, extra = {}) => {
	const output = Object.assign({
		method: options.method || "GET",
		headers: options.headers
	}, extra);
	const type = normalizeHttpHeaders(options.headers)["content-type"] || "";
	if (typeof options.data === "string") output.body = options.data;
	else if (type.includes("application/x-www-form-urlencoded")) {
		const params = new URLSearchParams();
		for (const [key, value] of Object.entries(options.data || {})) params.set(key, value);
		output.body = params.toString();
	} else if (type.includes("multipart/form-data") || options.data instanceof FormData) {
		const form = new FormData();
		if (options.data instanceof FormData) options.data.forEach((value, key) => {
			form.append(key, value);
		});
		else for (const key of Object.keys(options.data)) form.append(key, options.data[key]);
		output.body = form;
		const headers = new Headers(output.headers);
		headers.delete("content-type");
		output.headers = headers;
	} else if (type.includes("application/json") || typeof options.data === "object") output.body = JSON.stringify(options.data);
	return output;
};
var CapacitorHttpPluginWeb = class extends WebPlugin {
	/**
	* Perform an Http request given a set of options
	* @param options Options to build the HTTP request
	*/
	async request(options) {
		const requestInit = buildRequestInit(options, options.webFetchExtra);
		const urlParams = buildUrlParams(options.params, options.shouldEncodeUrlParams);
		const url = urlParams ? `${options.url}?${urlParams}` : options.url;
		const response = await fetch(url, requestInit);
		const contentType = response.headers.get("content-type") || "";
		let { responseType = "text" } = response.ok ? options : {};
		if (contentType.includes("application/json")) responseType = "json";
		let data;
		let blob;
		switch (responseType) {
			case "arraybuffer":
			case "blob":
				blob = await response.blob();
				data = await readBlobAsBase64(blob);
				break;
			case "json":
				data = await response.json();
				break;
			default: data = await response.text();
		}
		const headers = {};
		response.headers.forEach((value, key) => {
			headers[key] = value;
		});
		return {
			data,
			headers,
			status: response.status,
			url: response.url
		};
	}
	/**
	* Perform an Http GET request given a set of options
	* @param options Options to build the HTTP request
	*/
	async get(options) {
		return this.request(Object.assign(Object.assign({}, options), { method: "GET" }));
	}
	/**
	* Perform an Http POST request given a set of options
	* @param options Options to build the HTTP request
	*/
	async post(options) {
		return this.request(Object.assign(Object.assign({}, options), { method: "POST" }));
	}
	/**
	* Perform an Http PUT request given a set of options
	* @param options Options to build the HTTP request
	*/
	async put(options) {
		return this.request(Object.assign(Object.assign({}, options), { method: "PUT" }));
	}
	/**
	* Perform an Http PATCH request given a set of options
	* @param options Options to build the HTTP request
	*/
	async patch(options) {
		return this.request(Object.assign(Object.assign({}, options), { method: "PATCH" }));
	}
	/**
	* Perform an Http DELETE request given a set of options
	* @param options Options to build the HTTP request
	*/
	async delete(options) {
		return this.request(Object.assign(Object.assign({}, options), { method: "DELETE" }));
	}
};
registerPlugin("CapacitorHttp", { web: () => new CapacitorHttpPluginWeb() });
/******** END HTTP PLUGIN ********/
/******** SYSTEM BARS PLUGIN ********/
/**
* Available status bar styles.
*/
var SystemBarsStyle;
(function(SystemBarsStyle) {
	/**
	* Light system bar content on a dark background.
	*
	* @since 8.0.0
	*/
	SystemBarsStyle["Dark"] = "DARK";
	/**
	* For dark system bar content on a light background.
	*
	* @since 8.0.0
	*/
	SystemBarsStyle["Light"] = "LIGHT";
	/**
	* The style is based on the device appearance or the underlying content.
	* If the device is using Dark mode, the system bars content will be light.
	* If the device is using Light mode, the system bars content will be dark.
	*
	* @since 8.0.0
	*/
	SystemBarsStyle["Default"] = "DEFAULT";
})(SystemBarsStyle || (SystemBarsStyle = {}));
/**
* Available system bar types.
*/
var SystemBarType;
(function(SystemBarType) {
	/**
	* The top status bar on both Android and iOS.
	*
	* @since 8.0.0
	*/
	SystemBarType["StatusBar"] = "StatusBar";
	/**
	* The navigation bar (or gesture bar on iOS) on both Android and iOS.
	*
	* @since 8.0.0
	*/
	SystemBarType["NavigationBar"] = "NavigationBar";
})(SystemBarType || (SystemBarType = {}));
var SystemBarsPluginWeb = class extends WebPlugin {
	async setStyle() {
		this.unavailable("not available for web");
	}
	async setAnimation() {
		this.unavailable("not available for web");
	}
	async show() {
		this.unavailable("not available for web");
	}
	async hide() {
		this.unavailable("not available for web");
	}
};
registerPlugin("SystemBars", { web: () => new SystemBarsPluginWeb() });
// node_modules/@capacitor/synapse/dist/synapse.mjs
function s(t) {
	t.CapacitorUtils.Synapse = new Proxy({}, { get(e, n) {
		return new Proxy({}, { get(w, o) {
			return (c, p, r) => {
				const i = t.Capacitor.Plugins[n];
				if (i === void 0) {
					r(/* @__PURE__ */ new Error(`Capacitor plugin ${n} not found`));
					return;
				}
				if (typeof i[o] != "function") {
					r(/* @__PURE__ */ new Error(`Method ${o} not found in Capacitor plugin ${n}`));
					return;
				}
				(async () => {
					try {
						p(await i[o](c));
					} catch (a) {
						r(a);
					}
				})();
			};
		} });
	} });
}
function u(t) {
	t.CapacitorUtils.Synapse = new Proxy({}, { get(e, n) {
		return t.cordova.plugins[n];
	} });
}
function f(t = !1) {
	typeof window > "u" || (window.CapacitorUtils = window.CapacitorUtils || {}, window.Capacitor !== void 0 && !t ? s(window) : window.cordova !== void 0 && u(window));
}
// node_modules/@capacitor/filesystem/dist/esm/definitions.js
var Directory;
(function(Directory) {
	/**
	* The Documents directory.
	* On iOS it's the app's documents directory.
	* Use this directory to store user-generated content.
	* On Android it's the Public Documents folder, so it's accessible from other apps.
	* It's not accessible on Android 10 unless the app enables legacy External Storage
	* by adding `android:requestLegacyExternalStorage="true"` in the `application` tag
	* in the `AndroidManifest.xml`.
	* On Android 11 or newer the app can only access the files/folders the app created.
	*
	* @since 1.0.0
	*/
	Directory["Documents"] = "DOCUMENTS";
	/**
	* The Data directory.
	* On iOS it will use the Documents directory.
	* On Android it's the directory holding application files.
	* Files will be deleted when the application is uninstalled.
	*
	* @since 1.0.0
	*/
	Directory["Data"] = "DATA";
	/**
	* The Library directory.
	* On iOS it will use the Library directory.
	* On Android it's the directory holding application files.
	* Files will be deleted when the application is uninstalled.
	*
	* @since 1.1.0
	*/
	Directory["Library"] = "LIBRARY";
	/**
	* The Cache directory.
	* Can be deleted in cases of low memory, so use this directory to write app-specific files.
	* that your app can re-create easily.
	*
	* @since 1.0.0
	*/
	Directory["Cache"] = "CACHE";
	/**
	* The external directory.
	* On iOS it will use the Documents directory.
	* On Android it's the directory on the primary shared/external
	* storage device where the application can place persistent files it owns.
	* These files are internal to the applications, and not typically visible
	* to the user as media.
	* Files will be deleted when the application is uninstalled.
	*
	* @since 1.0.0
	*/
	Directory["External"] = "EXTERNAL";
	/**
	* The external storage directory.
	* On iOS it will use the Documents directory.
	* On Android it's the primary shared/external storage directory.
	* It's not accessible on Android 10 unless the app enables legacy External Storage
	* by adding `android:requestLegacyExternalStorage="true"` in the `application` tag
	* in the `AndroidManifest.xml`.
	* It's not accessible on Android 11 or newer.
	*
	* @since 1.0.0
	*/
	Directory["ExternalStorage"] = "EXTERNAL_STORAGE";
	/**
	* The external cache directory.
	* On iOS it will use the Documents directory.
	* On Android it's the primary shared/external cache.
	*
	* @since 7.1.0
	*/
	Directory["ExternalCache"] = "EXTERNAL_CACHE";
	/**
	* The Library directory without cloud backup. Used in iOS.
	* On Android it's the directory holding application files.
	*
	* @since 7.1.0
	*/
	Directory["LibraryNoCloud"] = "LIBRARY_NO_CLOUD";
	/**
	* A temporary directory for iOS.
	* On Android it's the directory holding the application cache.
	*
	* @since 7.1.0
	*/
	Directory["Temporary"] = "TEMPORARY";
})(Directory || (Directory = {}));
var Encoding;
(function(Encoding) {
	/**
	* Eight-bit UCS Transformation Format
	*
	* @since 1.0.0
	*/
	Encoding["UTF8"] = "utf8";
	/**
	* Seven-bit ASCII, a.k.a. ISO646-US, a.k.a. the Basic Latin block of the
	* Unicode character set
	* This encoding is only supported on Android.
	*
	* @since 1.0.0
	*/
	Encoding["ASCII"] = "ascii";
	/**
	* Sixteen-bit UCS Transformation Format, byte order identified by an
	* optional byte-order mark
	* This encoding is only supported on Android.
	*
	* @since 1.0.0
	*/
	Encoding["UTF16"] = "utf16";
})(Encoding || (Encoding = {}));
// node_modules/@capacitor/filesystem/dist/esm/index.js
var Filesystem = registerPlugin("Filesystem", { web: () => __vitePreload(() => import("./web-DNFOi3YE.js").then((m) => new m.FilesystemWeb()), []) });
f();
// src/lib/export.ts
function escapeCsvCell(value) {
	if (/[",\n\r]/.test(value)) return `"${value.replace(/"/g, "\"\"")}"`;
	return value;
}
function escapeHtml(value) {
	return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function callsToCsv(calls) {
	const lines = [[
		"number",
		"name",
		"direction",
		"sim",
		"timestamp",
		"duration",
		"note",
		"tag"
	].join(",")];
	[...calls].sort((a, b) => b.timestamp - a.timestamp).forEach((call) => {
		const displayName = call.name ? formatDisplayNameOrPhone(call.name, call.number) : "";
		lines.push([
			call.number,
			displayName,
			call.direction,
			call.sim ?? "",
			new Date(call.timestamp).toISOString(),
			String(call.duration),
			call.note ?? "",
			call.tag ?? ""
		].map(escapeCsvCell).join(","));
	});
	return `\uFEFF${lines.join("\n")}`;
}
function buildVersionedBackupJson(input) {
	const sortedCalls = [...input.calls].sort((a, b) => b.timestamp - a.timestamp);
	const contactsList = input.contacts ?? [];
	const scheduledList = input.scheduledCalls ?? [];
	const tags = Array.from(new Set((input.tags ?? []).map((t) => t.trim()).filter(Boolean)));
	const pointsHistory = input.pointsHistory ?? [];
	const score = typeof input.score === "number" && Number.isFinite(input.score) ? Math.max(0, Math.round(input.score)) : computeScoreFromHistory(pointsHistory);
	const payload = {
		schemaVersion: 4,
		appVersion: APP_VERSION,
		exportedAt: (/* @__PURE__ */ new Date()).toISOString(),
		calls: sortedCalls,
		tags,
		contacts: contactsList,
		settings: input.settings ?? {},
		streaks: input.streaks ?? {
			currentStreak: 0,
			longestStreak: 0,
			lastActiveDate: null,
			totalActiveDays: 0
		},
		score,
		pointsHistory,
		badges: input.badges ?? [],
		contactMilestones: input.contactMilestones ?? [],
		scheduledCalls: scheduledList,
		favorites: input.favorites ?? [],
		dismissedMissedIds: input.dismissedMissedIds ?? [],
		mutedAlertKeys: input.mutedAlertKeys ?? [],
		wishTemplates: input.wishTemplates ?? {},
		sentWishes: input.sentWishes ?? [],
		snoozedQuietUntil: input.snoozedQuietUntil ?? {},
		reconnectProgress: input.reconnectProgress ?? {
			weekKey: "",
			contactedKeys: []
		}
	};
	return JSON.stringify(payload, null, 2);
}
function callsToHtmlReport(calls, tariffs, simLabels, title = "Call Analyzer - ETH Statement") {
	const sorted = [...calls].sort((a, b) => b.timestamp - a.timestamp);
	const totals = computeTotals(sorted);
	const totalEtb = totalSpendEtb(sorted, tariffs);
	const carriers = carrierStats(sorted, tariffs);
	const topContacts = [...contactStats(sorted)].sort((a, b) => b.duration - a.duration).slice(0, 10);
	const generatedEc = formatEthiopianShort(/* @__PURE__ */ new Date());
	const generatedGc = (/* @__PURE__ */ new Date()).toLocaleString();
	const carrierRows = carriers.map((c) => `<tr><td>${escapeHtml(c.carrier)}</td><td>${c.count}</td><td>${escapeHtml(formatDuration(c.duration))}</td><td>${escapeHtml(formatEtb(c.spendEtb))}</td></tr>`).join("");
	const topRows = topContacts.map((c) => `<tr><td>${escapeHtml(formatDisplayNameOrPhone(c.name, c.number))}</td><td>${escapeHtml(c.number)}</td><td>${c.count}</td><td>${escapeHtml(formatDuration(c.duration))}</td></tr>`).join("");
	const callRows = sorted.slice(0, 250).map((c) => `<tr><td>${escapeHtml(formatDisplayNameOrPhone(c.name, c.number))}</td><td>${escapeHtml(c.number)}</td><td>${escapeHtml(c.direction)}</td><td>${escapeHtml(c.sim ? formatSimDisplay(c.sim, simLabels) : "—")}</td><td>${escapeHtml(formatDateTime(c.timestamp))} (${escapeHtml(formatEthiopianShort(c.timestamp))} EC)</td><td>${escapeHtml(formatDuration(c.duration))}</td><td>${escapeHtml(c.direction === "outgoing" && c.duration > 0 ? formatEtb(estimateCallCostEtb(c, tariffs)) : "—")}</td><td>${escapeHtml(c.tag ?? "")}</td></tr>`).join("");
	return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<title>${escapeHtml(title)}</title>
<style>
  body { font-family: system-ui, -apple-system, 'Noto Sans Ethiopic', sans-serif; color: #0f172a; margin: 28px auto; max-width: 960px; padding: 0 16px; line-height: 1.5; }
  header { border-bottom: 2px solid #FF6A00; padding-bottom: 12px; margin-bottom: 20px; display: flex; justify-content: space-between; flex-wrap: wrap; gap: 12px; }
  h1 { margin: 0; font-size: 22px; color: #08246B; }
  h2 { font-size: 15px; color: #08246B; margin: 22px 0 8px; }
  .meta { font-size: 12px; color: #475569; }
  .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 12px; margin-bottom: 18px; }
  .card { border: 1px solid #cbd5e1; border-radius: 10px; padding: 12px; background: #f8fafc; }
  .card .k { font-size: 11px; color: #475569; text-transform: uppercase; }
  .card .v { font-size: 18px; font-weight: 700; color: #08246B; margin-top: 4px; }
  table { width: 100%; border-collapse: collapse; font-size: 12px; margin-bottom: 18px; }
  th, td { border-bottom: 1px solid #e2e8f0; padding: 7px 8px; text-align: left; }
  th { background: #f1f5f9; font-weight: 600; color: #08246B; }
  @media print { body { margin: 12px; } }
</style>
</head>
<body>
  <header>
    <div>
      <h1>${escapeHtml(title)}</h1>
      <div class="meta">Generated ${escapeHtml(generatedGc)} · ${escapeHtml(generatedEc)} EC</div>
    </div>
    <div class="meta">Billing: ${escapeHtml(tariffs.billingMode)} · SIM 1: ${tariffs.sim1RatePerMin} ETB/min · SIM 2: ${tariffs.sim2RatePerMin} ETB/min</div>
  </header>
  <div class="grid">
    <div class="card"><div class="k">Total Calls</div><div class="v">${totals.totalCalls}</div></div>
    <div class="card"><div class="k">Talk Time</div><div class="v">${escapeHtml(formatDuration(totals.totalDuration))}</div></div>
    <div class="card"><div class="k">Est. Airtime Spend</div><div class="v">${escapeHtml(formatEtb(totalEtb))}</div></div>
    <div class="card"><div class="k">Missed Calls</div><div class="v">${totals.missedCount}</div></div>
  </div>
  <h2>Carrier Breakdown</h2>
  <table><thead><tr><th>Carrier</th><th>Calls</th><th>Duration</th><th>Est. Spend</th></tr></thead><tbody>${carrierRows || "<tr><td colspan=\"4\">No carrier records</td></tr>"}</tbody></table>
  <h2>Top Contacts by Talk Time</h2>
  <table><thead><tr><th>Contact</th><th>Number</th><th>Calls</th><th>Duration</th></tr></thead><tbody>${topRows || "<tr><td colspan=\"4\">No contacts</td></tr>"}</tbody></table>
  <h2>Call Log (Latest ${Math.min(sorted.length, 250)} of ${sorted.length})</h2>
  <table><thead><tr><th>Contact</th><th>Number</th><th>Direction</th><th>SIM</th><th>Time</th><th>Duration</th><th>Cost</th><th>Tag</th></tr></thead><tbody>${callRows || "<tr><td colspan=\"8\">No calls logged</td></tr>"}</tbody></table>
</body>
</html>`;
}
function uint8ToBase64(bytes) {
	const chunkSize = 32768;
	let binary = "";
	for (let i = 0; i < bytes.length; i += chunkSize) {
		const chunk = bytes.subarray(i, i + chunkSize);
		binary += String.fromCharCode(...chunk);
	}
	return btoa(binary);
}
async function saveAndShareBytes(filename, bytes, mimeType, shareTitle, openShare = true) {
	const baseMime = mimeType.split(";")[0]?.trim() || "application/octet-stream";
	if (isNativeCapacitor() && bytes.byteLength > 262144 && hasNativeChunkedFileExportPlugin()) try {
		const res = await runNativeChunkedFileExport({
			filename,
			mimeType: baseMime,
			bytes,
			shareTitle: shareTitle || filename,
			openShare
		});
		if (res?.saved || res?.shared) return "native";
	} catch {}
	const base64Data = isNativeCapacitor() ? uint8ToBase64(bytes) : "";
	if (isNativeCapacitor() && hasNativeFileExportPlugin()) try {
		const res = await runNativeFileExport({
			filename,
			mimeType: baseMime,
			base64Data,
			shareTitle: shareTitle || filename,
			openShare
		});
		if (res?.saved || res?.shared) return "native";
	} catch {}
	if (isNativeCapacitor()) try {
		await Filesystem.writeFile({
			path: `Call Analyzer - ETH/${filename}`,
			data: base64Data || uint8ToBase64(bytes),
			directory: Directory.Documents,
			recursive: true
		});
		return "native";
	} catch {}
	if (isNativeCapacitor() && typeof navigator !== "undefined" && typeof navigator.share === "function") try {
		const copy = new Uint8Array(bytes.byteLength);
		copy.set(bytes);
		const file = new File([copy.buffer], filename, { type: baseMime });
		if (typeof navigator.canShare === "function" && navigator.canShare({ files: [file] })) {
			await navigator.share({
				files: [file],
				title: shareTitle || filename
			});
			return "shared";
		}
	} catch (err) {
		if (err?.name === "AbortError") return "shared";
	}
	if (isNativeCapacitor()) throw new Error("Could not write file to Android device storage.");
	const copy = new Uint8Array(bytes.byteLength);
	copy.set(bytes);
	const blob = new Blob([copy.buffer], { type: mimeType });
	const url = URL.createObjectURL(blob);
	const link = document.createElement("a");
	link.href = url;
	link.download = filename;
	link.rel = "noopener";
	link.style.display = "none";
	document.body.appendChild(link);
	link.click();
	document.body.removeChild(link);
	window.setTimeout(() => {
		URL.revokeObjectURL(url);
	}, 6e4);
	return "downloaded";
}
async function downloadTextFile(filename, content, mimeType, shareTitle) {
	return saveAndShareBytes(filename, new TextEncoder().encode(content), mimeType, shareTitle || filename);
}
function buildContactVcard(input) {
	const cleanName = (input.name || input.number || "Contact").trim();
	const cleanNumber = (input.number || "").trim();
	const lines = [
		"BEGIN:VCARD",
		"VERSION:3.0",
		`FN:${cleanName}`,
		`N:${cleanName};;;;`
	];
	if (cleanNumber) lines.push(`TEL;TYPE=CELL:${cleanNumber}`);
	if (input.email?.trim()) lines.push(`EMAIL;TYPE=INTERNET:${input.email.trim()}`);
	if (input.tag?.trim()) lines.push(`CATEGORIES:${input.tag.trim()}`);
	if (input.note?.trim()) lines.push(`NOTE:${input.note.trim().replace(/\r?\n/g, " ")}`);
	lines.push("END:VCARD");
	return lines.join("\r\n");
}
async function shareContactVcard(input) {
	const cleanName = (input.name || input.number || "Contact").trim();
	const vcf = buildContactVcard(input);
	const filename = `${cleanName.toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "") || "contact"}.vcf`;
	const bytes = new TextEncoder().encode(vcf);
	const summary = [
		cleanName,
		input.number?.trim(),
		input.email?.trim(),
		input.tag?.trim() ? `Tag: ${input.tag.trim()}` : ""
	].filter(Boolean).join("\n");
	if (isNativeCapacitor() && hasNativeFileExportPlugin()) try {
		const res = await runNativeFileExport({
			filename,
			mimeType: "text/vcard",
			base64Data: uint8ToBase64(bytes),
			shareTitle: `Share ${cleanName}`
		});
		if (res?.saved || res?.shared) return "native";
	} catch {}
	if (typeof navigator !== "undefined" && typeof navigator.share === "function") try {
		const copy = new Uint8Array(bytes.byteLength);
		copy.set(bytes);
		const file = new File([copy.buffer], filename, { type: "text/vcard" });
		if (typeof navigator.canShare === "function" && navigator.canShare({ files: [file] })) {
			await navigator.share({
				files: [file],
				title: cleanName,
				text: summary
			});
			return "shared";
		}
		await navigator.share({
			title: cleanName,
			text: summary
		});
		return "shared";
	} catch (err) {
		if (err?.name === "AbortError") return "shared";
	}
	try {
		await navigator.clipboard.writeText(summary);
		return "copied";
	} catch {
		await saveAndShareBytes(filename, bytes, "text/vcard;charset=utf-8", `Share ${cleanName}`);
		return "native";
	}
}
// src/components/ProfileEditModal.tsx
var MAX_BIO_LENGTH$1 = 120;
var ProfileEditModal = (0, import_react.memo)(function ProfileEditModal({ open, onClose }) {
	const { authUser, authProvider, profileName, userPhone, userBio, userPhotoUrl, updateUserProfile, changeUserPassword, sendPasswordReset, showNotice } = useCalls();
	useLockBodyScroll(open);
	const prefersReducedMotion = useReducedMotion();
	const bodyScrollRef = (0, import_react.useRef)(null);
	const prevOpenRef = (0, import_react.useRef)(false);
	const resolvedCurrentName = profileName?.trim() || authUser?.displayName?.trim() || authUser?.email?.split("@")[0] || "";
	const resolvedCurrentPhoto = userPhotoUrl ?? null;
	const resolvedCurrentBio = userBio?.trim() || "";
	const [activeTab, setActiveTab] = (0, import_react.useState)("profile");
	const [displayName, setDisplayName] = (0, import_react.useState)("");
	const [phone, setPhone] = (0, import_react.useState)("");
	const [bio, setBio] = (0, import_react.useState)("");
	const [selectedPhotoUrl, setSelectedPhotoUrl] = (0, import_react.useState)(null);
	const [avatarCollection, setAvatarCollection] = (0, import_react.useState)("vibrent");
	const [savingProfile, setSavingProfile] = (0, import_react.useState)(false);
	const [profileError, setProfileError] = (0, import_react.useState)(null);
	const [currentPassword, setCurrentPassword] = (0, import_react.useState)("");
	const [newPassword, setNewPassword] = (0, import_react.useState)("");
	const [confirmPassword, setConfirmPassword] = (0, import_react.useState)("");
	const [savingPassword, setSavingPassword] = (0, import_react.useState)(false);
	const [sendingResetEmail, setSendingResetEmail] = (0, import_react.useState)(false);
	const [passwordError, setPasswordError] = (0, import_react.useState)(null);
	const [passwordInfo, setPasswordInfo] = (0, import_react.useState)(null);
	const [showCurrentPassword, setShowCurrentPassword] = (0, import_react.useState)(false);
	const [showNewPassword, setShowNewPassword] = (0, import_react.useState)(false);
	const [showConfirmPassword, setShowConfirmPassword] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const wasOpen = prevOpenRef.current;
		prevOpenRef.current = open;
		if (!open || wasOpen) return;
		setActiveTab("profile");
		setDisplayName(resolvedCurrentName);
		setPhone(userPhone ?? "");
		setBio(resolvedCurrentBio);
		setSelectedPhotoUrl(resolvedCurrentPhoto);
		setProfileError(null);
		setCurrentPassword("");
		setNewPassword("");
		setConfirmPassword("");
		setPasswordError(null);
		setPasswordInfo(null);
	}, [
		open,
		resolvedCurrentName,
		userPhone,
		resolvedCurrentBio,
		resolvedCurrentPhoto
	]);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		const onKey = (e) => {
			if (e.key === "Escape") onClose();
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [open, onClose]);
	useBackHandler({
		id: "profile-edit-modal",
		active: open,
		priority: 55,
		onBack: onClose,
		hasUnsavedChanges: () => displayName !== resolvedCurrentName || phone !== (userPhone ?? "") || bio !== resolvedCurrentBio || selectedPhotoUrl !== resolvedCurrentPhoto || Boolean(currentPassword || newPassword || confirmPassword),
		unsavedMessage: "Discard unsaved profile changes?"
	});
	(0, import_react.useEffect)(() => {
		if (bodyScrollRef.current) bodyScrollRef.current.scrollTop = 0;
	}, [activeTab, open]);
	const filteredAvatars = (0, import_react.useMemo)(() => {
		if (avatarCollection === "all") return ALOHE_AVATARS;
		return ALOHE_AVATARS.filter((item) => item.collection === avatarCollection);
	}, [avatarCollection]);
	const handleSaveProfile = async () => {
		setProfileError(null);
		if (!displayName.trim()) {
			setProfileError("Enter a username.");
			return;
		}
		setSavingProfile(true);
		try {
			const res = await updateUserProfile({
				displayName: displayName.trim(),
				phone: phone.trim() || null,
				bio: bio.trim() || null,
				photoURL: selectedPhotoUrl
			});
			if (!res.ok) {
				setProfileError(res.error || "Could not update profile.");
				return;
			}
			onClose();
		} finally {
			setSavingProfile(false);
		}
	};
	const handleChangePassword = async (e) => {
		e.preventDefault();
		setPasswordError(null);
		setSavingPassword(true);
		try {
			const res = await changeUserPassword({
				currentPassword,
				newPassword,
				confirmPassword
			});
			if (!res.ok) {
				setPasswordError(res.error || "Could not change password.");
				return;
			}
			setCurrentPassword("");
			setNewPassword("");
			setConfirmPassword("");
			onClose();
		} finally {
			setSavingPassword(false);
		}
	};
	const handleSendResetEmail = async () => {
		if (!authUser?.email) return;
		setPasswordError(null);
		setPasswordInfo(null);
		setSendingResetEmail(true);
		try {
			const res = await sendPasswordReset(authUser.email);
			if (!res.ok) setPasswordError(res.error || "Could not send reset email.");
			else setPasswordInfo(`Password reset link sent to ${authUser.email}.`);
		} finally {
			setSendingResetEmail(false);
		}
	};
	const handleQuickShareMyCard = async () => {
		const shareName = displayName.trim() || resolvedCurrentName || "My Contact";
		const sharePhone = phone.trim() || userPhone?.trim() || "";
		if (!sharePhone && !authUser?.email) {
			showNotice("Add a phone number first to share your contact card.");
			return;
		}
		const mode = await shareContactVcard({
			name: shareName,
			number: sharePhone,
			email: authUser?.email ?? null,
			note: bio.trim() || "Shared from Call Analyzer - ETH"
		});
		if (mode === "copied") showNotice("Your contact card was copied to clipboard.", "success");
		else if (mode === "native") showNotice("Contact card ready to share.", "success");
		else showNotice("Your contact card was shared.", "success");
	};
	const initials = (displayName || resolvedCurrentName || authUser?.email || "U").trim().slice(0, 2).toUpperCase();
	const tabs = [
		{
			key: "profile",
			label: "Profile",
			icon: User
		},
		{
			key: "avatar",
			label: "Avatar",
			icon: Sparkles
		},
		{
			key: "password",
			label: "Password",
			icon: KeyRound
		}
	];
	const modalContent = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		initial: { opacity: 0 },
		animate: { opacity: 1 },
		exit: { opacity: 0 },
		transition: { duration: prefersReducedMotion ? .08 : .14 },
		className: "fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#08246B]/55 dark:bg-black/75 p-0 sm:p-4 overscroll-contain",
		onClick: onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
			initial: prefersReducedMotion ? { opacity: 0 } : {
				opacity: 0,
				y: 14,
				scale: .985
			},
			animate: prefersReducedMotion ? { opacity: 1 } : {
				opacity: 1,
				y: 0,
				scale: 1
			},
			exit: prefersReducedMotion ? { opacity: 0 } : {
				opacity: 0,
				y: 10,
				scale: .985
			},
			transition: {
				duration: prefersReducedMotion ? .08 : .16,
				ease: [
					.16,
					1,
					.3,
					1
				]
			},
			className: "w-full sm:max-w-xl rounded-t-3xl sm:rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] flex flex-col h-[82vh] h-[82dvh] sm:h-[600px] max-h-[90vh] max-h-[90dvh] overflow-hidden shadow-xl will-change-transform",
			onClick: (e) => e.stopPropagation(),
			role: "dialog",
			"aria-modal": "true",
			"aria-label": "Edit profile",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shrink-0 p-5 pb-3.5 border-b border-[#DDE4EA] dark:border-[var(--dark-border)] space-y-3.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3 min-w-0",
							children: [selectedPhotoUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: selectedPhotoUrl,
								alt: displayName || "Profile avatar",
								referrerPolicy: "no-referrer",
								decoding: "async",
								className: "w-12 h-12 rounded-full object-cover border border-[#DDE4EA] dark:border-[var(--dark-border)] shrink-0 bg-[#EEF2F6] dark:bg-[var(--dark-canvas)]"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-12 h-12 rounded-full bg-[#FFF0E6] dark:bg-[#FF6A00]/20 text-[#FF6A00] font-bold text-sm flex items-center justify-center shrink-0",
								children: initials
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-base font-bold text-[#08246B] dark:text-white leading-snug truncate",
									children: "Edit Profile"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] truncate",
									children: displayName.trim() || resolvedCurrentName || authUser?.email || "Manage your account"
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: onClose,
							"aria-label": "Close edit profile",
							className: "min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] shrink-0 touch-manipulation",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 18 })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryTabs, {
						items: tabs,
						activeKey: activeTab,
						onChange: setActiveTab,
						ariaLabel: "Profile editor sections",
						variant: "inset"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					ref: bodyScrollRef,
					className: "flex-1 min-h-0 overflow-y-auto overscroll-contain p-5",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [
							activeTab === "profile" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "block space-y-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
											children: "Username"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											value: displayName,
											onChange: (e) => setDisplayName(e.target.value),
											maxLength: 120,
											placeholder: "e.g. Tesfish",
											className: "w-full min-h-[44px] rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3.5 py-2 text-sm text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "block space-y-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] flex items-center gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, {
												size: 13,
												className: "text-[#FF6A00]"
											}), "Phone number"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "tel",
											value: phone,
											onChange: (e) => setPhone(e.target.value),
											maxLength: 40,
											placeholder: "+251 9XX XXX XXX",
											className: "w-full min-h-[44px] rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3.5 py-2 text-sm font-mono tabular-nums text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "block space-y-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] flex items-center gap-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, {
													size: 13,
													className: "text-[#FF6A00]"
												}), "Short BIO"]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-[11px] font-mono tabular-nums text-[#8A93A0]",
												children: [
													bio.length,
													"/",
													MAX_BIO_LENGTH$1
												]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
											rows: 2,
											value: bio,
											onChange: (e) => setBio(e.target.value.slice(0, MAX_BIO_LENGTH$1)),
											maxLength: MAX_BIO_LENGTH$1,
											placeholder: "A short line about you (shown on your profile & future Call ID)",
											className: "w-full rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3.5 py-2.5 text-sm text-[#08246B] dark:text-white resize-none focus:outline-none focus:border-[#FF6A00]"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-2xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-4 flex flex-wrap items-center justify-between gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0 space-y-0.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs font-semibold text-[#08246B] dark:text-white",
												children: "Quick Contact Share (.vcf)"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
												children: "Share your username, phone number, and bio as a contact card."
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => void handleQuickShareMyCard(),
											className: "min-h-[42px] px-4 py-2 rounded-xl bg-[#08246B] hover:bg-[#0D328E] dark:bg-[#FF6A00] dark:hover:bg-[#E65F00] text-xs font-semibold text-white flex items-center gap-1.5 whitespace-nowrap shrink-0 touch-manipulation",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { size: 14 }), "Share Contact"]
										})]
									})
								]
							}),
							activeTab === "avatar" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex flex-wrap items-center gap-1.5",
											children: AVATAR_COLLECTIONS.map((col) => {
												const active = avatarCollection === col.key;
												return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => setAvatarCollection(col.key),
													className: `min-h-[36px] px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap touch-manipulation transition-colors ${active ? "bg-[#FF6A00] text-white" : "bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white"}`,
													children: col.label
												}, col.key);
											})
										}), selectedPhotoUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setSelectedPhotoUrl(null),
											className: "min-h-[36px] px-2.5 py-1 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#DC2626] whitespace-nowrap touch-manipulation",
											children: "Use initials"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-4 sm:grid-cols-5 gap-2.5",
										children: filteredAvatars.map((avatar) => {
											const selected = selectedPhotoUrl === avatar.url;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => setSelectedPhotoUrl(avatar.url),
												"aria-label": `Select ${avatar.label} avatar`,
												className: `relative aspect-square rounded-2xl p-1.5 border transition-colors flex items-center justify-center bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] touch-manipulation ${selected ? "border-[#FF6A00] ring-2 ring-[#FF6A00]/30" : "border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#FF6A00]/60"}`,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
													src: avatar.url,
													alt: avatar.label,
													loading: "lazy",
													decoding: "async",
													referrerPolicy: "no-referrer",
													className: "w-full h-full rounded-xl object-cover"
												}), selected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-[#FF6A00] text-white flex items-center justify-center shadow",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 12 })
												})]
											}, avatar.id);
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-[#8A93A0] dark:text-[var(--dark-text-muted)]",
										children: "Tap an avatar and press Save Profile below to apply across your account."
									})
								]
							}),
							activeTab === "password" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-4",
								children: authProvider === "google" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-4 flex items-start gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
										size: 18,
										className: "text-[#FF6A00] shrink-0 mt-0.5"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1 text-xs",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-semibold text-[#08246B] dark:text-white",
											children: "Signed in with Google"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-relaxed",
											children: [
												"Your password is managed directly by your Google Account (",
												authUser?.email,
												"). Visit Google Account security settings if you want to change it."
											]
										})]
									})]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
									onSubmit: (e) => void handleChangePassword(e),
									className: "space-y-3.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "block space-y-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
												children: "Current password"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "relative",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: showCurrentPassword ? "text" : "password",
													required: true,
													autoComplete: "current-password",
													value: currentPassword,
													onChange: (e) => setCurrentPassword(e.target.value),
													placeholder: "Enter current password",
													className: "w-full min-h-[44px] rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] pl-3.5 pr-11 py-2 text-sm text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => setShowCurrentPassword((prev) => !prev),
													"aria-label": showCurrentPassword ? "Hide current password" : "Show current password",
													className: "absolute right-1 top-1/2 -translate-y-1/2 min-h-[38px] min-w-[38px] flex items-center justify-center text-[#8A93A0] hover:text-[#08246B] dark:hover:text-white",
													children: showCurrentPassword ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { size: 15 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { size: 15 })
												})]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "block space-y-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
												children: "New password"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "relative",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: showNewPassword ? "text" : "password",
													required: true,
													minLength: 6,
													autoComplete: "new-password",
													value: newPassword,
													onChange: (e) => setNewPassword(e.target.value),
													placeholder: "At least 6 characters",
													className: "w-full min-h-[44px] rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] pl-3.5 pr-11 py-2 text-sm text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => setShowNewPassword((prev) => !prev),
													"aria-label": showNewPassword ? "Hide new password" : "Show new password",
													className: "absolute right-1 top-1/2 -translate-y-1/2 min-h-[38px] min-w-[38px] flex items-center justify-center text-[#8A93A0] hover:text-[#08246B] dark:hover:text-white",
													children: showNewPassword ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { size: 15 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { size: 15 })
												})]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "block space-y-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
												children: "Confirm new password"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "relative",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: showConfirmPassword ? "text" : "password",
													required: true,
													minLength: 6,
													autoComplete: "new-password",
													value: confirmPassword,
													onChange: (e) => setConfirmPassword(e.target.value),
													placeholder: "Re-enter new password",
													className: "w-full min-h-[44px] rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] pl-3.5 pr-11 py-2 text-sm text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => setShowConfirmPassword((prev) => !prev),
													"aria-label": showConfirmPassword ? "Hide confirm new password" : "Show confirm new password",
													className: "absolute right-1 top-1/2 -translate-y-1/2 min-h-[38px] min-w-[38px] flex items-center justify-center text-[#8A93A0] hover:text-[#08246B] dark:hover:text-white",
													children: showConfirmPassword ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { size: 15 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { size: 15 })
												})]
											})]
										}),
										passwordError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "rounded-xl bg-[#EF4444]/10 border border-[#EF4444]/30 px-3 py-2 text-xs font-medium text-[#DC2626] dark:text-[#F28B82]",
											children: passwordError
										}),
										passwordInfo && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "rounded-xl bg-[#10B981]/10 border border-[#10B981]/30 px-3 py-2 text-xs font-medium text-[#059669] dark:text-[#34D399]",
											children: passwordInfo
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center gap-2 pt-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "submit",
												disabled: savingPassword,
												className: "min-h-[44px] px-4 py-2 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] disabled:opacity-50 text-xs font-semibold text-white whitespace-nowrap touch-manipulation",
												children: savingPassword ? "Updating..." : "Update Password"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												disabled: sendingResetEmail,
												onClick: () => void handleSendResetEmail(),
												className: "min-h-[44px] px-3.5 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center gap-1.5 whitespace-nowrap touch-manipulation",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, {
													size: 14,
													className: "text-[#FF6A00]"
												}), sendingResetEmail ? "Sending..." : "Email Reset Link"]
											})]
										})
									]
								})
							}),
							profileError && activeTab !== "password" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "rounded-xl bg-[#EF4444]/10 border border-[#EF4444]/30 px-3 py-2 text-xs font-medium text-[#DC2626] dark:text-[#F28B82]",
								children: profileError
							})
						]
					}, activeTab)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "shrink-0 px-5 pt-4 pb-[calc(1.125rem+var(--ca-inset-bottom))] sm:pb-4 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] flex items-center justify-end gap-2 bg-white dark:bg-[var(--dark-surface)]",
					children: activeTab !== "password" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						className: "min-h-[44px] px-4 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white whitespace-nowrap touch-manipulation",
						children: "Cancel"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						disabled: savingProfile,
						onClick: () => void handleSaveProfile(),
						className: "min-h-[44px] px-5 py-2 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] disabled:opacity-50 text-xs font-semibold text-white whitespace-nowrap touch-manipulation",
						children: savingProfile ? "Saving..." : "Save Profile"
					})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						className: "min-h-[44px] px-5 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] whitespace-nowrap touch-manipulation",
						children: "Done"
					})
				})
			]
		}, "profile-edit-dialog")
	}, "profile-edit-backdrop") });
	if (typeof document === "undefined") return null;
	return (0, import_react_dom.createPortal)(modalContent, document.body);
});
// src/components/ProfileSetupModal.tsx
var MAX_BIO_LENGTH = 120;
var QUICK_COLLECTIONS = [
	"vibrent",
	"3d",
	"memo",
	"toon"
];
var ProfileSetupModal = (0, import_react.memo)(function ProfileSetupModal({ open, onComplete }) {
	const { authUser, profileName, userPhone, userBio, userPhotoUrl, biometricAvailable, pinEnabled, updateUserProfile, setAppPin } = useCalls();
	useLockBodyScroll(open);
	const prefersReducedMotion = useReducedMotion();
	const prevOpenRef = (0, import_react.useRef)(false);
	const resolvedName = profileName?.trim() || authUser?.displayName?.trim() || authUser?.email?.split("@")[0] || "";
	const needsPinStep = !biometricAvailable && !pinEnabled;
	const steps = (0, import_react.useMemo)(() => needsPinStep ? [
		"identity",
		"bio",
		"avatar",
		"pin"
	] : [
		"identity",
		"bio",
		"avatar"
	], [needsPinStep]);
	const [stepIdx, setStepIdx] = (0, import_react.useState)(0);
	const [username, setUsername] = (0, import_react.useState)("");
	const [phone, setPhone] = (0, import_react.useState)("");
	const [bio, setBio] = (0, import_react.useState)("");
	const [selectedPhotoUrl, setSelectedPhotoUrl] = (0, import_react.useState)(null);
	const [avatarCollection, setAvatarCollection] = (0, import_react.useState)("vibrent");
	const [pin, setPin] = (0, import_react.useState)("");
	const [confirmPin, setConfirmPin] = (0, import_react.useState)("");
	const [saving, setSaving] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		const wasOpen = prevOpenRef.current;
		prevOpenRef.current = open;
		if (!open || wasOpen) return;
		setStepIdx(0);
		setUsername(resolvedName);
		setPhone(userPhone ?? "");
		setBio(userBio?.trim() || "");
		setSelectedPhotoUrl(userPhotoUrl ?? null);
		setAvatarCollection("vibrent");
		setPin("");
		setConfirmPin("");
		setError(null);
	}, [
		open,
		resolvedName,
		userPhone,
		userBio,
		userPhotoUrl
	]);
	useBackHandler({
		id: "profile-setup-modal",
		active: open,
		priority: 52,
		onBack: () => {
			if (stepIdx > 0) {
				setError(null);
				setStepIdx((prev) => Math.max(0, prev - 1));
			} else onComplete();
		}
	});
	const currentStep = steps[Math.min(stepIdx, steps.length - 1)] ?? "identity";
	const isLastStep = stepIdx >= steps.length - 1;
	const filteredAvatars = (0, import_react.useMemo)(() => ALOHE_AVATARS.filter((item) => item.collection === avatarCollection).slice(0, 16), [avatarCollection]);
	const initials = (username || resolvedName || authUser?.email || "U").trim().slice(0, 2).toUpperCase();
	const saveProfileDraft = async () => {
		const cleanName = username.trim() || resolvedName || authUser?.email?.split("@")[0] || "User";
		setSaving(true);
		try {
			const res = await updateUserProfile({
				displayName: cleanName,
				phone: phone.trim() || null,
				bio: bio.trim() || null,
				photoURL: selectedPhotoUrl
			});
			if (!res.ok) {
				setError(res.error || "Could not save profile.");
				return false;
			}
			return true;
		} finally {
			setSaving(false);
		}
	};
	const handleNextOrDone = async () => {
		setError(null);
		triggerHaptic("tap");
		if (currentStep === "identity") {
			if (!username.trim()) {
				setError("Enter your username (e.g. Tesfish) or tap Skip.");
				return;
			}
			setStepIdx((prev) => Math.min(steps.length - 1, prev + 1));
			return;
		}
		if (currentStep === "bio") {
			setStepIdx((prev) => Math.min(steps.length - 1, prev + 1));
			return;
		}
		if (currentStep === "avatar") {
			if (!await saveProfileDraft()) return;
			if (isLastStep) onComplete();
			else setStepIdx((prev) => Math.min(steps.length - 1, prev + 1));
			return;
		}
		if (currentStep === "pin") {
			if (!/^\d{4}$/.test(pin)) {
				setError("Enter a 4-digit PIN or tap Skip.");
				return;
			}
			if (pin !== confirmPin) {
				setError("Both 4-digit PIN fields must match.");
				return;
			}
			setSaving(true);
			try {
				await setAppPin(pin);
				onComplete();
			} finally {
				setSaving(false);
			}
		}
	};
	const handleSkipStep = async () => {
		setError(null);
		triggerHaptic("tap");
		if (isLastStep) {
			if (username.trim() !== resolvedName || phone.trim() !== (userPhone ?? "") || bio.trim() !== (userBio?.trim() || "") || selectedPhotoUrl !== (userPhotoUrl ?? null)) saveProfileDraft();
			onComplete();
			return;
		}
		if (currentStep === "avatar") {
			if (username.trim() !== resolvedName || phone.trim() !== (userPhone ?? "") || bio.trim() !== (userBio?.trim() || "")) saveProfileDraft();
		}
		setStepIdx((prev) => Math.min(steps.length - 1, prev + 1));
	};
	const meta = {
		identity: {
			title: "Set up your profile",
			subtitle: "Add your username and phone number for quick sharing and future Call ID.",
			icon: User
		},
		bio: {
			title: "Add a short BIO",
			subtitle: "A quick one-liner shown on your profile card.",
			icon: FileText
		},
		avatar: {
			title: "Choose your avatar",
			subtitle: "Pick a look for your profile — you can change it anytime.",
			icon: Sparkles
		},
		pin: {
			title: "Enable 5-min App Lock PIN",
			subtitle: "This device has no fingerprint lock. Set a 4-digit PIN to protect your call log automatically after 5 minutes.",
			icon: ShieldCheck
		}
	}[currentStep];
	const StepIcon = meta.icon;
	const progressPct = Math.round((stepIdx + 1) / steps.length * 100);
	const modalContent = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		initial: { opacity: 0 },
		animate: { opacity: 1 },
		exit: { opacity: 0 },
		transition: { duration: prefersReducedMotion ? .08 : .14 },
		className: "fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#08246B]/55 dark:bg-black/75 p-0 sm:p-4 overscroll-contain",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
			initial: prefersReducedMotion ? { opacity: 0 } : {
				opacity: 0,
				y: 14,
				scale: .985
			},
			animate: prefersReducedMotion ? { opacity: 1 } : {
				opacity: 1,
				y: 0,
				scale: 1
			},
			exit: prefersReducedMotion ? { opacity: 0 } : {
				opacity: 0,
				y: 10,
				scale: .985
			},
			transition: {
				duration: prefersReducedMotion ? .08 : .16,
				ease: [
					.16,
					1,
					.3,
					1
				]
			},
			className: "w-full sm:max-w-lg rounded-t-3xl sm:rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] flex flex-col h-[76vh] h-[76dvh] sm:h-[550px] max-h-[88vh] max-h-[88dvh] overflow-hidden shadow-xl will-change-transform",
			role: "dialog",
			"aria-modal": "true",
			"aria-label": "Profile setup",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shrink-0 p-5 pb-4 border-b border-[#DDE4EA] dark:border-[var(--dark-border)] space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-10 h-10 rounded-xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StepIcon, { size: 19 })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] font-semibold text-[#FF6A00] tabular-nums",
										children: [
											"Step ",
											stepIdx + 1,
											" of ",
											steps.length
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "text-base font-bold text-[#08246B] dark:text-white leading-snug",
										children: meta.title
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: onComplete,
								"aria-label": "Close profile setup",
								className: "min-h-[40px] min-w-[40px] rounded-xl text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center justify-center shrink-0 touch-manipulation",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 18 })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-1.5 w-full rounded-full bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] overflow-hidden",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-full rounded-full bg-[#FF6A00] transition-[width] duration-200 ease-out",
								style: { width: `${progressPct}%` }
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-relaxed",
							children: meta.subtitle
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex-1 min-h-0 overflow-y-auto overscroll-contain p-5",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
						initial: prefersReducedMotion ? { opacity: 0 } : {
							opacity: 0,
							x: 10
						},
						animate: {
							opacity: 1,
							x: 0
						},
						transition: {
							duration: prefersReducedMotion ? .06 : .14,
							ease: [
								.16,
								1,
								.3,
								1
							]
						},
						className: "space-y-4",
						children: [
							currentStep === "identity" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
									children: "Username"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: username,
									onChange: (e) => setUsername(e.target.value),
									maxLength: 120,
									placeholder: "e.g. Tesfish",
									autoFocus: true,
									className: "w-full min-h-[46px] rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3.5 py-2.5 text-sm text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, {
										size: 13,
										className: "text-[#FF6A00]"
									}), "Phone number"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "tel",
									value: phone,
									onChange: (e) => setPhone(e.target.value),
									maxLength: 40,
									placeholder: "+251 9XX XXX XXX",
									className: "w-full min-h-[46px] rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3.5 py-2.5 text-sm font-mono tabular-nums text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
								})]
							})] }),
							currentStep === "bio" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
										children: "Short BIO"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[11px] font-mono tabular-nums text-[#8A93A0]",
										children: [
											bio.length,
											"/",
											MAX_BIO_LENGTH
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									rows: 3,
									value: bio,
									onChange: (e) => setBio(e.target.value.slice(0, MAX_BIO_LENGTH)),
									maxLength: MAX_BIO_LENGTH,
									placeholder: "e.g. Business owner · Addis Ababa",
									autoFocus: true,
									className: "w-full rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3.5 py-2.5 text-sm text-[#08246B] dark:text-white resize-none focus:outline-none focus:border-[#FF6A00]"
								})]
							}),
							currentStep === "avatar" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-3.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2.5 min-w-0",
											children: [selectedPhotoUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: selectedPhotoUrl,
												alt: "Selected avatar",
												referrerPolicy: "no-referrer",
												decoding: "async",
												className: "w-11 h-11 rounded-full object-cover border border-[#FF6A00]/60 bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] shrink-0"
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "w-11 h-11 rounded-full bg-[#FFF0E6] dark:bg-[#FF6A00]/20 text-[#FF6A00] font-bold text-sm flex items-center justify-center shrink-0",
												children: initials
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs font-semibold text-[#08246B] dark:text-white truncate",
													children: username.trim() || resolvedName || "Your avatar"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
													children: selectedPhotoUrl ? "Custom avatar selected" : "Using initials"
												})]
											})]
										}), selectedPhotoUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setSelectedPhotoUrl(null),
											className: "min-h-[34px] px-2.5 py-1 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] whitespace-nowrap touch-manipulation",
											children: "Use initials"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex items-center gap-1.5 overflow-x-auto pb-0.5",
										children: AVATAR_COLLECTIONS.filter((c) => QUICK_COLLECTIONS.includes(c.key)).map((col) => {
											const active = avatarCollection === col.key;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setAvatarCollection(col.key),
												className: `min-h-[34px] px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap touch-manipulation transition-colors ${active ? "bg-[#FF6A00] text-white" : "bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] text-[#4B5563] dark:text-[var(--dark-text-secondary)]"}`,
												children: col.label
											}, col.key);
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-4 gap-2",
										children: filteredAvatars.map((avatar) => {
											const selected = selectedPhotoUrl === avatar.url;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => setSelectedPhotoUrl(avatar.url),
												"aria-label": `Select ${avatar.label}`,
												className: `relative aspect-square rounded-2xl p-1 border transition-colors bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] touch-manipulation ${selected ? "border-[#FF6A00] ring-2 ring-[#FF6A00]/30" : "border-[#DDE4EA] dark:border-[var(--dark-border)]"}`,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
													src: avatar.url,
													alt: avatar.label,
													loading: "lazy",
													decoding: "async",
													referrerPolicy: "no-referrer",
													className: "w-full h-full rounded-xl object-cover"
												}), selected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "absolute top-1 right-1 w-5 h-5 rounded-full bg-[#FF6A00] text-white flex items-center justify-center shadow",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 12 })
												})]
											}, avatar.id);
										})
									})
								]
							}),
							currentStep === "pin" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-3.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 gap-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "block space-y-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] flex items-center gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
												size: 13,
												className: "text-[#FF6A00]"
											}), "4-Digit PIN"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "password",
											inputMode: "numeric",
											maxLength: 4,
											value: pin,
											onChange: (e) => setPin(e.target.value.replace(/\D/g, "").slice(0, 4)),
											placeholder: "••••",
											autoFocus: true,
											className: "w-full min-h-[46px] rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3.5 py-2.5 text-center text-base font-mono tracking-[0.35em] text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "block space-y-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
											children: "Confirm PIN"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "password",
											inputMode: "numeric",
											maxLength: 4,
											value: confirmPin,
											onChange: (e) => setConfirmPin(e.target.value.replace(/\D/g, "").slice(0, 4)),
											placeholder: "••••",
											className: "w-full min-h-[46px] rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3.5 py-2.5 text-center text-base font-mono tracking-[0.35em] text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
									children: "Auto-lock is set to 5 minutes of inactivity. You can change or remove it anytime in Settings → Security."
								})]
							}),
							error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "rounded-xl bg-[#EF4444]/10 border border-[#EF4444]/30 px-3 py-2 text-xs font-medium text-[#DC2626] dark:text-[#F28B82]",
								children: error
							})
						]
					}, currentStep)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shrink-0 px-5 pt-4 pb-[calc(1.125rem+var(--ca-inset-bottom))] sm:pb-4 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] flex items-center justify-between gap-2 bg-white dark:bg-[var(--dark-surface)]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [stepIdx > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: saving,
							onClick: () => {
								setError(null);
								setStepIdx((prev) => Math.max(0, prev - 1));
							},
							className: "min-h-[44px] px-3 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center gap-1 whitespace-nowrap touch-manipulation",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { size: 14 }), "Back"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: saving,
							onClick: () => void handleSkipStep(),
							className: "min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white whitespace-nowrap touch-manipulation",
							children: "Skip"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						disabled: saving,
						onClick: () => void handleNextOrDone(),
						className: "min-h-[44px] px-5 py-2 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] disabled:opacity-50 text-xs font-semibold text-white flex items-center gap-1.5 whitespace-nowrap touch-manipulation",
						children: saving ? "Saving..." : isLastStep ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 15 }), "Done"] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["Next", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 15 })] })
					})]
				})
			]
		}, "profile-setup-dialog")
	}, "profile-setup-backdrop") });
	if (typeof document === "undefined") return null;
	return (0, import_react_dom.createPortal)(modalContent, document.body);
});
// src/components/PWAInstallButton.tsx
function PWAInstallButton({ compact = false }) {
	const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
	const [showIOSGuide, setShowIOSGuide] = (0, import_react.useState)(false);
	if (isInstalled) return null;
	if (isInstallable) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick: () => void install(),
		"aria-label": "Install Call Analyzer - ETH web app",
		className: `rounded-xl bg-[#08246B] hover:bg-[#0C318E] text-white font-semibold inline-flex items-center gap-1.5 whitespace-nowrap transition-colors ${compact ? "min-h-[38px] px-2.5 py-1.5 text-xs" : "min-h-[40px] px-3 py-1.5 text-xs"}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
			size: 14,
			className: "text-[#FF6A00]"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Install App" })]
	});
	if (isIOS) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick: () => setShowIOSGuide(true),
		"aria-label": "Install on iPhone or iPad",
		className: `rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-[#08246B] dark:text-white hover:border-[#FF6A00] font-semibold inline-flex items-center gap-1.5 whitespace-nowrap transition-colors ${compact ? "min-h-[38px] px-2.5 py-1.5 text-xs" : "min-h-[40px] px-3 py-1.5 text-xs"}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, {
			size: 14,
			className: "text-[#FF6A00]"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Install" })]
	}), showIOSGuide && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		role: "dialog",
		"aria-modal": "true",
		"aria-label": "Install on iPhone or iPad",
		onClick: () => setShowIOSGuide(false),
		className: "fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			onClick: (e) => e.stopPropagation(),
			className: "w-full max-w-sm rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-5 space-y-3 shadow-xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-sm font-bold text-[#08246B] dark:text-white",
						children: "Install Call Analyzer - ETH"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setShowIOSGuide(false),
						"aria-label": "Close install instructions",
						className: "w-8 h-8 rounded-lg flex items-center justify-center text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 16 })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs leading-relaxed text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
					children: [
						"1. Tap the ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Share" }),
						" icon in Safari.",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
						"2. Tap ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Add to Home Screen" }),
						" for instant offline launch."
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setShowIOSGuide(false),
					className: "w-full min-h-[40px] rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-xs font-semibold text-white transition-colors",
					children: "Got it"
				})
			]
		})
	})] });
	return null;
}
// src/preview/VersionSwitcherBar.tsx
var UNSLOP_PASSES = [
	"1. Spacing: Generous editorial rhythm, consistent padding, calmer 12px radii",
	"2. Color (60-30-10): Warm alabaster/obsidian canvas, charcoal ink, restrained saffron accent",
	"3. Icons: Removed loud orange tinting from secondary controls & toast dots",
	"4. Copy & Hierarchy: Editorial numbered landing ledger, tighter headings",
	"5. Typography: Bricolage Grotesque display paired with Plus Jakarta Sans & JetBrains Mono",
	"6. Layout: Quiet paper-segmented category tabs & unboxed sidebar utility rows",
	"7. Details: Crisp hairline rules, clean focus rings, frosted mobile bottom bar",
	"8. Visuals: Single-elevation cards & cleaner chart/modal framing",
	"9. Motion: Crisp 160ms deceleration curves with subtle press feedback"
];
var V106_HIGHLIGHTS = [
	"Simple 5-tab layout: Calls, People, Insights, Calendar, Settings (no duplicate sub-tabs)",
	"Upgraded Trend Chart: 7D / 14D / 30D / 90D / All with Daily/Weekly/Monthly auto-grouping",
	"Switch chart between Talk Time, Calls, and ETB Spend + previous-period comparison",
	"Cleaner Call rows: 4 calm scannable items + slide-up Filter bottom sheet",
	"Unified People hub: Contacts, VIPs, Quiet friends, and Birthdays in one place",
	"Plain-English Insights: Monthly spend budget bar, talk time, and top person up front"
];
var V107_HIGHLIGHTS = [
	"Work vs Personal split: Business SIM scope, working days/hours & personal contact exclusion",
	"Lead Queue & SLA: Unreturned missed leads, First-Time New Inquiries, avg callback speed & SLA %",
	"Phone-First Mini-CRM: Pipeline stages (New Lead → Follow-Up → Active → Won), ETB deal values & outcomes",
	"Business Analytics: Answer rate %, 24h peak customer hours, 7D–All trend chart & business airtime spend",
	"Executive Reports: 1-tap WhatsApp/Telegram summary copy, sanitized Business CSV & printable HTML report"
];
var V110_HIGHLIGHTS = [
	"Emil Kowalski Design Eng: critically damped spring indicators on tabs & segmented filters",
	"Tactile press physics: immediate scale(0.97) on pointerdown with touch-safe hover gating",
	"UI Cheatsheet details: relative-to-absolute timestamps after 7d, tabular-nums & Intl.PluralRules",
	"Mobile-native craft: 100dvh safe-area shell, Vaul-style filter sheet & concentric nested radii",
	"Instant keyboard shortcuts: press / to search or 1–6 to jump tabs with zero artificial delay"
];
function VersionSwitcherBar() {
	const { isAdmin } = useCalls();
	const version = useDesignVersion();
	const [notesOpen, setNotesOpen] = (0, import_react.useState)(false);
	const [minimized, setMinimized] = (0, import_react.useState)(false);
	if (!isAdmin || version === "v1.0.3") return null;
	const handleSelect = (next) => {
		setDesignVersion(next);
	};
	if (minimized) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-version-switcher": "true",
		className: "fixed bottom-[calc(4.75rem+var(--ca-inset-bottom))] md:bottom-4 right-3 sm:right-4 z-50 flex items-center gap-1.5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick: () => handleSelect("v1.0.3"),
			"aria-label": "Exit UI preview and return to v1.0.4",
			className: "h-9 px-2.5 rounded-lg bg-[#FF6A00] hover:bg-[#E65F00] text-white text-[11px] font-semibold shadow-md flex items-center gap-1 transition-colors",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { size: 12 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Exit" })]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick: () => setMinimized(false),
			"aria-label": "Open admin preview switcher",
			className: "h-9 px-3 rounded-lg border border-[#D8D4CB] dark:border-white/[0.14] bg-white/95 dark:bg-[#16191E]/95 backdrop-blur-md text-[11px] font-mono font-semibold text-[#16181D] dark:text-[#F3F2EE] shadow-md flex items-center gap-1.5 hover:border-[#D95B16] transition-colors",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, {
				size: 13,
				className: "text-[#D95B16] dark:text-[#F0742B]"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: version })]
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-version-switcher": "true",
		className: "fixed bottom-[calc(4.75rem+var(--ca-inset-bottom))] md:bottom-4 right-3 sm:right-4 z-50 flex flex-col items-end gap-2 max-w-[calc(100vw-1.5rem)]",
		children: [notesOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-[310px] sm:w-[340px] rounded-xl border border-[#E6E3DC] dark:border-white/[0.12] bg-white/98 dark:bg-[#16191E]/98 backdrop-blur-md shadow-xl p-3.5 space-y-2.5 text-left",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-2 pb-2 border-b border-[#E6E3DC] dark:border-white/[0.08]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-semibold text-[#16181D] dark:text-[#F3F2EE]",
					children: version === "v1.1.0" ? "Craft V1.1.0 — Emil Design Eng" : version === "v1.0.7" ? "Business Call Analysis V1.0.7" : version === "v1.0.6" ? "Simple & Modern V1.0.6 Preview" : "Unslop V1.0.5 — 9 Passes"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[11px] text-[#5D626E] dark:text-[#989DA8]",
					children: "Admin Preview Lab · hidden from regular users"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setNotesOpen(false),
					"aria-label": "Close preview notes",
					className: "w-7 h-7 rounded-md text-[#5D626E] dark:text-[#989DA8] hover:bg-[#EFECE6] dark:hover:bg-white/[0.08] flex items-center justify-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 14 })
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "space-y-1.5 max-h-60 overflow-y-auto pr-1",
				children: (version === "v1.1.0" ? V110_HIGHLIGHTS : version === "v1.0.7" ? V107_HIGHLIGHTS : version === "v1.0.6" ? V106_HIGHLIGHTS : UNSLOP_PASSES).map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "text-[11px] leading-snug text-[#3F444E] dark:text-[#C5C9D1]",
					children: ["• ", line]
				}, line))
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "inline-flex items-center gap-1 p-1 rounded-xl border border-[#D8D4CB] dark:border-white/[0.14] bg-white/95 dark:bg-[#16191E]/95 backdrop-blur-md shadow-lg",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => handleSelect("v1.0.3"),
					title: "Return to Main v1.0.4",
					className: "h-8 px-2.5 rounded-lg bg-[#FF6A00] hover:bg-[#E65F00] text-[11px] font-semibold text-white flex items-center gap-1 whitespace-nowrap transition-colors",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { size: 12 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "v1.0.4" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setNotesOpen((v) => !v),
					"aria-expanded": notesOpen,
					title: "View preview changes",
					className: "h-8 px-2 rounded-lg text-[11px] font-medium text-[#5D626E] dark:text-[#989DA8] hover:text-[#16181D] dark:hover:text-[#F3F2EE] hover:bg-[#EFECE6] dark:hover:bg-white/[0.06] flex items-center gap-1 whitespace-nowrap transition-colors",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, { size: 12 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "hidden sm:inline",
						children: "Notes"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					role: "group",
					"aria-label": "Admin preview design version",
					className: "inline-flex items-center gap-0.5 p-0.5 rounded-lg bg-[#EFECE6] dark:bg-[#0E1013]",
					children: [
						"v1.0.5",
						"v1.0.6",
						"v1.0.7",
						"v1.1.0"
					].map((ver) => {
						const active = version === ver;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => handleSelect(ver),
							"aria-pressed": active,
							className: `h-7 px-2 rounded-md text-[11px] font-mono font-semibold whitespace-nowrap transition-colors ${active ? ver === "v1.1.0" ? "bg-[#111214] dark:bg-[#F5F6F8] text-white dark:text-[#111214] shadow-xs" : ver === "v1.0.7" ? "bg-[#0F2544] dark:bg-[#F4762C] text-white shadow-xs" : ver === "v1.0.6" ? "bg-[#E45A0D] text-white shadow-xs" : "bg-[#16181D] dark:bg-[#F3F2EE] text-white dark:text-[#16181D] shadow-xs" : "text-[#5D626E] dark:text-[#989DA8] hover:text-[#16181D] dark:hover:text-[#F3F2EE]"}`,
							children: ver
						}, ver);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => {
						setNotesOpen(false);
						setMinimized(true);
					},
					"aria-label": "Minimize preview bar",
					className: "w-7 h-8 rounded-lg text-[#5D626E] dark:text-[#989DA8] hover:text-[#16181D] dark:hover:text-[#F3F2EE] hover:bg-[#EFECE6] dark:hover:bg-white/[0.06] flex items-center justify-center transition-colors",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { size: 13 })
				})
			]
		})]
	});
}
// node_modules/@capacitor/app/dist/esm/index.js
var App$1 = registerPlugin("App", { web: () => __vitePreload(() => import("./web-DQdbodmb.js").then((m) => new m.AppWeb()), []) });
// src/components/DiscardChangesModal.tsx
function DiscardChangesModal({ prompt }) {
	const open = Boolean(prompt?.open);
	useLockBodyScroll(open);
	const prefersReducedMotion = useReducedMotion();
	(0, import_react.useEffect)(() => {
		if (!prompt?.open) return;
		const onKey = (e) => {
			if (e.key === "Escape") prompt.onCancel();
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [prompt]);
	const content = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: prompt?.open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		initial: { opacity: 0 },
		animate: { opacity: 1 },
		exit: { opacity: 0 },
		transition: { duration: prefersReducedMotion ? .1 : .15 },
		onClick: prompt.onCancel,
		className: "fixed inset-0 z-[80] flex items-end sm:items-center justify-center bg-[#08246B]/55 dark:bg-black/75 p-0 sm:p-4 overscroll-contain",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
			role: "alertdialog",
			"aria-modal": "true",
			"aria-labelledby": "discard-changes-title",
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
				y: 10,
				scale: .985
			},
			transition: { duration: prefersReducedMotion ? .1 : .18 },
			onClick: (e) => e.stopPropagation(),
			className: "w-full sm:max-w-sm rounded-t-3xl sm:rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-5 pb-[calc(1.25rem+var(--ca-inset-bottom))] sm:pb-5 shadow-xl space-y-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3 min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-10 h-10 rounded-xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { size: 19 })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							id: "discard-changes-title",
							className: "text-sm font-bold text-[#08246B] dark:text-white",
							children: "Discard unsaved changes?"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] mt-0.5 leading-relaxed",
							children: prompt.message
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: prompt.onCancel,
					"aria-label": "Keep editing",
					className: "min-h-[38px] min-w-[38px] rounded-xl text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center justify-center shrink-0",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 17 })
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-end gap-2 pt-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: prompt.onCancel,
					className: "min-h-[42px] px-4 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] transition-colors",
					children: "Keep editing"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: prompt.onConfirm,
					className: "min-h-[42px] px-4 py-2 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-xs font-semibold text-white transition-colors",
					children: "Discard changes"
				})]
			})]
		}, "discard-changes-dialog")
	}, "discard-changes-backdrop") });
	if (typeof document === "undefined") return content;
	return (0, import_react_dom.createPortal)(content, document.body);
}
// src/lib/supportChat.ts
function toMillis(val) {
	if (val instanceof Timestamp) return val.toMillis();
	if (val && typeof val.toMillis === "function") return val.toMillis();
	return typeof val === "number" ? val : Date.now();
}
function parseThreadDoc(docId, raw) {
	const status = raw.status === "resolved" ? "resolved" : "open";
	const lastMessageSender = raw.lastMessageSender === "admin" ? "admin" : "user";
	return {
		uid: typeof raw.uid === "string" && raw.uid ? raw.uid : docId,
		userName: typeof raw.userName === "string" && raw.userName ? raw.userName : "App User",
		userEmail: typeof raw.userEmail === "string" ? raw.userEmail : "",
		userPhotoUrl: typeof raw.userPhotoUrl === "string" ? raw.userPhotoUrl : null,
		status,
		lastMessageText: typeof raw.lastMessageText === "string" ? raw.lastMessageText : "",
		lastMessageSender,
		lastMessageAtMs: toMillis(raw.lastMessageAt),
		unreadByAdmin: Boolean(raw.unreadByAdmin),
		unreadByUser: Boolean(raw.unreadByUser),
		createdAtMs: toMillis(raw.createdAt),
		updatedAtMs: toMillis(raw.updatedAt)
	};
}
function parseMessageDoc(docId, raw) {
	const senderRole = raw.senderRole === "admin" ? "admin" : "user";
	return {
		id: typeof raw.id === "string" && raw.id ? raw.id : docId,
		threadUid: typeof raw.threadUid === "string" ? raw.threadUid : "",
		senderUid: typeof raw.senderUid === "string" ? raw.senderUid : "",
		senderRole,
		senderName: typeof raw.senderName === "string" ? raw.senderName : senderRole === "admin" ? "Admin" : "User",
		text: typeof raw.text === "string" ? raw.text : "",
		createdAtMs: toMillis(raw.createdAt)
	};
}
function subscribeUserSupportThread(userUid, onChange) {
	const ref = doc(db, "supportThreads", userUid);
	return onSnapshot(ref, (snap) => {
		if (!snap.exists()) {
			onChange(null);
			return;
		}
		onChange(parseThreadDoc(snap.id, snap.data()));
	}, () => {
		onChange(null);
	});
}
function subscribeAdminSupportThreads(onChange, onError) {
	const colRef = collection(db, "supportThreads");
	return onSnapshot(colRef, (snap) => {
		onChange(snap.docs.map((d) => parseThreadDoc(d.id, d.data())).sort((a, b) => b.lastMessageAtMs - a.lastMessageAtMs));
	}, (error) => {
		onError?.(error);
	});
}
function subscribeSupportMessages(threadUid, options, onChange, onError) {
	const colRef = collection(db, "supportThreads", threadUid, "messages");
	const q = options.asAdmin ? colRef : query(colRef, where("threadUid", "==", threadUid));
	return onSnapshot(q, (snap) => {
		onChange(snap.docs.map((d) => parseMessageDoc(d.id, d.data())).sort((a, b) => a.createdAtMs - b.createdAtMs));
	}, (error) => {
		onError?.(error);
	});
}
async function sendUserSupportMessage(input) {
	const user = auth.currentUser;
	if (!user || !user.emailVerified || !user.email) throw new Error("Please sign in with a verified account to message Admin.");
	const cleanText = clampStr(input.text, 800);
	if (!cleanText) throw new Error("Please enter a message.");
	const threadUid = user.uid;
	const senderName = clampStr(input.userName || user.displayName || user.email.split("@")[0] || "User", 120) || "User";
	const userEmail = clampStr(user.email, 254);
	const rawPhoto = input.userPhotoUrl || user.photoURL || null;
	const userPhotoUrl = rawPhoto ? rawPhoto.slice(0, 500) : null;
	const preview = clampStr(cleanText, 300);
	const threadRef = doc(db, "supportThreads", threadUid);
	const msgId = `msg_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
	const msgRef = doc(db, "supportThreads", threadUid, "messages", msgId);
	const path = `supportThreads/${threadUid}`;
	try {
		const existing = await getDoc(threadRef);
		const batch = writeBatch(db);
		if (!existing.exists()) batch.set(threadRef, {
			uid: threadUid,
			userName: senderName,
			userEmail,
			userPhotoUrl,
			status: "open",
			lastMessageText: preview,
			lastMessageSender: "user",
			lastMessageAt: serverTimestamp(),
			unreadByAdmin: true,
			unreadByUser: false,
			createdAt: serverTimestamp(),
			updatedAt: serverTimestamp()
		});
		else batch.update(threadRef, {
			userName: senderName,
			userEmail,
			userPhotoUrl,
			status: "open",
			lastMessageText: preview,
			lastMessageSender: "user",
			lastMessageAt: serverTimestamp(),
			unreadByAdmin: true,
			unreadByUser: false,
			updatedAt: serverTimestamp()
		});
		batch.set(msgRef, {
			id: msgId,
			threadUid,
			senderUid: user.uid,
			senderRole: "user",
			senderName,
			text: cleanText,
			createdAt: serverTimestamp()
		});
		await batch.commit();
	} catch (error) {
		if (isFirestoreOfflineError(error)) throw new Error("You are offline. Reconnect to send a support message.");
		handleFirestoreError(error, OperationType.WRITE, path);
	}
}
async function sendAdminSupportReply(input) {
	const user = auth.currentUser;
	if (!user || !user.emailVerified) throw new Error("Admin authentication required.");
	const cleanText = clampStr(input.text, 800);
	if (!cleanText) throw new Error("Please enter a reply.");
	const threadRef = doc(db, "supportThreads", input.threadUid);
	const msgId = `msg_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
	const msgRef = doc(db, "supportThreads", input.threadUid, "messages", msgId);
	const senderName = clampStr(input.adminName || "Admin Support", 120) || "Admin Support";
	const preview = clampStr(cleanText, 300);
	const path = `supportThreads/${input.threadUid}`;
	try {
		const batch = writeBatch(db);
		batch.update(threadRef, {
			status: "open",
			lastMessageText: preview,
			lastMessageSender: "admin",
			lastMessageAt: serverTimestamp(),
			unreadByAdmin: false,
			unreadByUser: true,
			updatedAt: serverTimestamp()
		});
		batch.set(msgRef, {
			id: msgId,
			threadUid: input.threadUid,
			senderUid: user.uid,
			senderRole: "admin",
			senderName,
			text: cleanText,
			createdAt: serverTimestamp()
		});
		await batch.commit();
	} catch (error) {
		if (isFirestoreOfflineError(error)) throw new Error("You are offline. Reconnect to send a reply.");
		handleFirestoreError(error, OperationType.WRITE, path);
	}
}
async function markThreadReadByUser(userUid) {
	`${userUid}`;
	try {
		await updateDoc(doc(db, "supportThreads", userUid), {
			unreadByUser: false,
			updatedAt: serverTimestamp()
		});
	} catch {}
}
async function markThreadReadByAdmin(threadUid) {
	const path = `supportThreads/${threadUid}`;
	try {
		await updateDoc(doc(db, "supportThreads", threadUid), {
			unreadByAdmin: false,
			updatedAt: serverTimestamp()
		});
	} catch (error) {
		if (isFirestoreOfflineError(error)) return;
		handleFirestoreError(error, OperationType.UPDATE, path);
	}
}
async function setSupportThreadStatus(threadUid, status) {
	const path = `supportThreads/${threadUid}`;
	try {
		await updateDoc(doc(db, "supportThreads", threadUid), {
			status,
			unreadByAdmin: false,
			updatedAt: serverTimestamp()
		});
	} catch (error) {
		if (isFirestoreOfflineError(error)) throw new Error("You are offline. Reconnect to update thread status.");
		handleFirestoreError(error, OperationType.UPDATE, path);
	}
}
// src/App.tsx
var CHUNK_RELOAD_KEY = "ca_eth_chunk_reload_at";
function lazyWithRetry(factory, retries = 2) {
	return (0, import_react.lazy)(async () => {
		let lastError;
		for (let attempt = 0; attempt <= retries; attempt++) try {
			return await factory();
		} catch (err) {
			lastError = err;
			if (attempt < retries) await new Promise((resolve) => window.setTimeout(resolve, 250 * (attempt + 1)));
		}
		const msg = lastError instanceof Error ? lastError.message : String(lastError ?? "");
		if (typeof window !== "undefined" && /Failed to fetch dynamically imported module|Importing a module script failed|Loading chunk/i.test(msg)) try {
			const lastReload = Number(window.sessionStorage.getItem(CHUNK_RELOAD_KEY) || "0");
			if (Date.now() - lastReload > 1e4) {
				window.sessionStorage.setItem(CHUNK_RELOAD_KEY, String(Date.now()));
				window.location.reload();
				return new Promise(() => {});
			}
		} catch {}
		throw lastError;
	});
}
var AdminTab = lazyWithRetry(() => __vitePreload(() => import("./AdminTab-CxeaB6VR.js").then((m) => ({ default: m.AdminTab })), __vite__mapDeps([12,1,2,5,4,6,7,8])));
var AnalyticsTab = lazyWithRetry(() => __vitePreload(() => import("./AnalyticsTab-D2SsrciV.js").then((m) => ({ default: m.AnalyticsTab })), __vite__mapDeps([13,1,2,14,4,5,6,7,8,15,3,16,17])));
var EthiopianCalendarView = lazyWithRetry(() => __vitePreload(() => import("./EthiopianCalendarView-jCoVDUEb.js").then((m) => ({ default: m.EthiopianCalendarView })), __vite__mapDeps([18,1,2,6,7,8,4,19])));
var SettingsTab = lazyWithRetry(() => __vitePreload(() => import("./SettingsTab-Bf7CkpRU.js").then((n) => n.n).then((m) => ({ default: m.SettingsTab })), __vite__mapDeps([20,1,2,4,5,6,7,8,17])));
var UsageTab = lazyWithRetry(() => __vitePreload(() => import("./UsageTab-BCcvhvYW.js").then((m) => ({ default: m.UsageTab })), __vite__mapDeps([21,1,2,4,5,14,6,7,8,15,3,16,22,11])));
var LandingHeroV105 = lazyWithRetry(() => __vitePreload(() => import("./LandingHeroV105-C-cy3Tnd.js").then((m) => ({ default: m.LandingHeroV105 })), __vite__mapDeps([23,4,1,2,5,6,7,8])));
var AppShellV106 = lazyWithRetry(() => __vitePreload(() => import("./AppShellV106-CAeoVdIH.js").then((m) => ({ default: m.AppShellV106 })), __vite__mapDeps([24,1,2,12,5,4,6,7,8,18,19,20,17,25,26])));
var AppShellV107 = lazyWithRetry(() => __vitePreload(() => import("./AppShellV107-DT2Mvcxw.js").then((m) => ({ default: m.AppShellV107 })), __vite__mapDeps([27,1,2,12,5,4,6,7,8,18,19,26,20,17])));
var AppShellV110 = lazyWithRetry(() => __vitePreload(() => import("./AppShellV110-DbsNIqGb.js").then((m) => ({ default: m.AppShellV110 })), __vite__mapDeps([28,1,2,4,5,12,6,7,8,18,19,20,17,25,26])));
var AndroidPermissionsModal = lazyWithRetry(() => __vitePreload(() => import("./AndroidPermissionsModal-iTsiwbSL.js").then((m) => ({ default: m.AndroidPermissionsModal })), __vite__mapDeps([29,1,2,3,6,7,8,4,11])));
var AppGuideModal = lazyWithRetry(() => __vitePreload(() => import("./AppGuideModal-CfiMGEdo.js").then((m) => ({ default: m.AppGuideModal })), __vite__mapDeps([30,1,2,3,4,5,8,11,6,7])));
var CallDetailModal = lazyWithRetry(() => __vitePreload(() => import("./CallDetailModal-D1xdvqjv.js").then((m) => ({ default: m.CallDetailModal })), __vite__mapDeps([31,1,2,3,4,5,6,7,8,19,11])));
var ContactDetailModal = lazyWithRetry(() => __vitePreload(() => import("./ContactDetailModal-bo4Z49JB.js").then((m) => ({ default: m.ContactDetailModal })), __vite__mapDeps([32,1,2,3,4,5,22,6,7,8,9,10,19,11])));
var ContactMilestoneModal = lazyWithRetry(() => __vitePreload(() => import("./ContactMilestoneModal-DW2a1gIU.js").then((m) => ({ default: m.ContactMilestoneModal })), __vite__mapDeps([33,1,2,3,4,5,6,7,8,9,10,11])));
var HelpSupportModal = lazyWithRetry(() => __vitePreload(() => import("./HelpSupportModal-7L5ADY8D.js").then((m) => ({ default: m.HelpSupportModal })), __vite__mapDeps([34,1,2,3,4,5,8,6,7,11])));
var RemindersModal = lazyWithRetry(() => __vitePreload(() => import("./RemindersModal-Civs5059.js").then((m) => ({ default: m.RemindersModal })), __vite__mapDeps([35,1,2,3,4,5,6,7,8,17,19,11])));
var UpdateNoticeModal = lazyWithRetry(() => __vitePreload(() => import("./UpdateNoticeModal-BMGpvqU8.js").then((m) => ({ default: m.UpdateNoticeModal })), __vite__mapDeps([36,1,2,3,4,5,8,11])));
var WhatsNewModal = lazyWithRetry(() => __vitePreload(() => import("./WhatsNewModal-CF0YjxoW.js").then((m) => ({ default: m.WhatsNewModal })), __vite__mapDeps([37,1,2,3,4,5,8,11,6,7])));
var WishComposerModal = lazyWithRetry(() => __vitePreload(() => import("./WishComposerModal-CrZoHS_S.js").then((m) => ({ default: m.WishComposerModal })), __vite__mapDeps([38,1,2,3,10,5,4,8,6,7,11])));
var ANDROID_SETUP_SEEN_KEY = "callanalyzer.androidSetupSeen.v1";
var PROFILE_SETUP_DONE_PREFIX = "callanalyzer.profileSetupDone.v1.";
var TABS = [
	{
		key: "calls",
		label: "Calls",
		icon: Phone
	},
	{
		key: "analytics",
		label: "Analytics",
		icon: ChartColumn
	},
	{
		key: "usage",
		label: "Usage",
		icon: Smartphone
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
function TabLoadingFallback({ label = "Loading view..." }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "py-12 flex flex-col items-center justify-center gap-2 text-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-6 h-6 rounded-full border-2 border-[#FF6A00]/30 border-t-[#FF6A00] animate-spin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-xs font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
			children: label
		})]
	});
}
function AppShell() {
	const { calls, contacts, scheduledCalls, favorites, dismissedMissedIds, mutedAlertSet, alertTypePrefs, isAlertsSnoozedToday, readAlertSet, calendarPrefs, uiLang, t, guideSeen, whatsNewSeenVersion, seenMetaReady, markGuideSeen, markWhatsNewSeen, theme, themePreference, setThemeMode, toggleTheme, dateHeaderStyle, expandedSettingsSections, setExpandedSettingsSections, pinEnabled, isLocked, pinLockoutUntil, setAppPin, unlockWithPin, clearAppPin, lockApp, verifyIdentityForPinReset, sendPasswordReset, biometricUnlockEnabled, unlockWithBiometric, authUser, cachedSession, authProvider, authLoading, skipOfflineBootWait, isGuest, profileName, userPhotoUrl, userBio, userPhone, needsEmailVerification, notificationActionTarget, clearNotificationActionTarget, authPromptMode, authPromptReason, openAuthPrompt, closeAuthPrompt, exitGuestMode, resendVerificationEmail, checkEmailVerification, signOutAccount, isAdmin, notificationsEnabled, deliverSystemNotification, popNotifications, pushPopNotification, dismissPopNotification, setPendingAdminChatThreadUid, syncStatus, syncNow, callLogSyncEnabled, syncCallLogsWithCloud, canSyncPhoneCalls, syncPhoneCalls, syncPhoneContacts, toggleFavorite, patchCall, removeCall, unseenNewCallIds, markCallsTabOpened, clearSessionNewCalls, pendingMilestoneCelebration, markContactMilestoneCelebrated, activeBroadcasts, refreshActiveBroadcasts, notice, showNotice } = useCalls();
	const isDark = theme === "dark-gray";
	const rawDesignVersion = useDesignVersion();
	const designVersion = isAdmin ? rawDesignVersion : "v1.0.3";
	(0, import_react.useEffect)(() => {
		document.documentElement.dataset.designVersion = designVersion;
	}, [designVersion]);
	const prefersReducedMotion = useReducedMotion();
	useLockBodyScroll(authPromptMode !== "closed");
	const [activeTab, setActiveTab] = (0, import_react.useState)("calls");
	const [visitedTabs, setVisitedTabs] = (0, import_react.useState)(() => /* @__PURE__ */ new Set(["calls"]));
	const [detailId, setDetailId] = (0, import_react.useState)(null);
	const [selectedContactNumber, setSelectedContactNumber] = (0, import_react.useState)(null);
	const [manualMilestone, setManualMilestone] = (0, import_react.useState)(null);
	const [remindersOpen, setRemindersOpen] = (0, import_react.useState)(false);
	const [remindersInitialCategory, setRemindersInitialCategory] = (0, import_react.useState)("action");
	const [guideOpen, setGuideOpen] = (0, import_react.useState)(false);
	const [whatsNewOpen, setWhatsNewOpen] = (0, import_react.useState)(false);
	const [helpSupportOpen, setHelpSupportOpen] = (0, import_react.useState)(false);
	const [helpSupportTab, setHelpSupportTab] = (0, import_react.useState)("bot");
	const [hasUnreadAdminReply, setHasUnreadAdminReply] = (0, import_react.useState)(false);
	const [unreadAdminSupportCount, setUnreadAdminSupportCount] = (0, import_react.useState)(0);
	const [androidSetupOpen, setAndroidSetupOpen] = (0, import_react.useState)(false);
	const [profileEditOpen, setProfileEditOpen] = (0, import_react.useState)(false);
	const [profileSetupOpen, setProfileSetupOpen] = (0, import_react.useState)(false);
	const [updateNotice, setUpdateNotice] = (0, import_react.useState)(null);
	const [refreshPillPhase, setRefreshPillPhase] = (0, import_react.useState)("idle");
	const [pullDistance, setPullDistance] = (0, import_react.useState)(0);
	const hardRefreshingRef = (0, import_react.useRef)(false);
	const refreshPillTimerRef = (0, import_react.useRef)(null);
	const [checkingVerify, setCheckingVerify] = (0, import_react.useState)(false);
	const [resendingVerify, setResendingVerify] = (0, import_react.useState)(false);
	const mainContentRef = (0, import_react.useRef)(null);
	const discardPrompt = useDiscardPrompt();
	const tabHistoryRef = (0, import_react.useRef)(["calls"]);
	const activeTabRef = (0, import_react.useRef)(activeTab);
	activeTabRef.current = activeTab;
	const isLockedRef = (0, import_react.useRef)(isLocked);
	isLockedRef.current = isLocked;
	const activeAccount = authUser ?? (cachedSession?.emailVerified ? cachedSession : null);
	const [bootOfflineActionReady, setBootOfflineActionReady] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (!authLoading) {
			setBootOfflineActionReady(false);
			return;
		}
		const timer = window.setTimeout(() => setBootOfflineActionReady(true), 350);
		return () => window.clearTimeout(timer);
	}, [authLoading]);
	const canUseMainTabs = Boolean(!authLoading && !needsEmailVerification && !isLocked && (activeAccount || isGuest));
	const canUseMainTabsRef = (0, import_react.useRef)(canUseMainTabs);
	canUseMainTabsRef.current = canUseMainTabs;
	const exitingWebRef = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => {
		if (!canUseMainTabs) return;
		const prefetch = () => {
			__vitePreload(() => import("./RemindersModal-Civs5059.js"), __vite__mapDeps([35,1,2,3,4,5,6,7,8,17,19,11]));
			__vitePreload(() => import("./HelpSupportModal-7L5ADY8D.js"), __vite__mapDeps([34,1,2,3,4,5,8,6,7,11]));
			__vitePreload(() => import("./CallDetailModal-D1xdvqjv.js"), __vite__mapDeps([31,1,2,3,4,5,6,7,8,19,11]));
			__vitePreload(() => import("./ContactDetailModal-bo4Z49JB.js"), __vite__mapDeps([32,1,2,3,4,5,22,6,7,8,9,10,19,11]));
			__vitePreload(() => import("./WishComposerModal-CrZoHS_S.js"), __vite__mapDeps([38,1,2,3,10,5,4,8,6,7,11]));
			__vitePreload(() => import("./ContactMilestoneModal-DW2a1gIU.js"), __vite__mapDeps([33,1,2,3,4,5,6,7,8,9,10,11]));
		};
		const w = window;
		if (typeof w.requestIdleCallback === "function") {
			const id = w.requestIdleCallback(prefetch, { timeout: 1800 });
			return () => w.cancelIdleCallback?.(id);
		}
		const timer = window.setTimeout(prefetch, 900);
		return () => window.clearTimeout(timer);
	}, [canUseMainTabs]);
	const notifiedUpdateVersionsRef = (0, import_react.useRef)(/* @__PURE__ */ new Set());
	const [analyticsLaunchRequest, setAnalyticsLaunchRequest] = (0, import_react.useState)(null);
	const notifyUpdateAvailableSystem = (0, import_react.useCallback)((notice) => {
		if (!notificationsEnabledRef.current || !isNativeCapacitor()) return;
		if (notifiedUpdateVersionsRef.current.has(notice.versionCode)) return;
		notifiedUpdateVersionsRef.current.add(notice.versionCode);
		deliverSystemNotification(`update-v${notice.versionCode}`, `Update Available: v${notice.versionName}`, notice.notes?.trim() || "Tap to download and install the latest version.", { category: "update" });
	}, [deliverSystemNotification]);
	(0, import_react.useEffect)(() => {
		let cancelled = false;
		const runCheck = async (force = false) => {
			const result = await checkForAppUpdate({ force });
			if (!cancelled && result) {
				setUpdateNotice(result);
				notifyUpdateAvailableSystem(result);
			}
		};
		runCheck(false);
		const intervalId = window.setInterval(() => {
			if (isUpdateCheckDue()) runCheck(false);
		}, UPDATE_CHECK_INTERVAL_MS);
		const onVisible = () => {
			if (document.visibilityState === "visible" && isUpdateCheckDue()) runCheck(false);
		};
		document.addEventListener("visibilitychange", onVisible);
		return () => {
			cancelled = true;
			window.clearInterval(intervalId);
			document.removeEventListener("visibilitychange", onVisible);
		};
	}, [
		authUser?.uid,
		authUser?.emailVerified,
		notifyUpdateAvailableSystem
	]);
	const handleDismissUpdate = (0, import_react.useCallback)(() => {
		setUpdateNotice((prev) => {
			if (!prev || prev.mandatory) return prev;
			dismissUpdateVersionCode(prev.versionCode);
			return null;
		});
	}, []);
	(0, import_react.useEffect)(() => {
		if (typeof window === "undefined") return;
		let timer = null;
		const onOnline = () => {
			if (timer !== null) window.clearTimeout(timer);
			timer = window.setTimeout(() => {
				timer = null;
				if (navigator.onLine === false) return;
				const tasks = [refreshActiveBroadcasts().catch(() => []), checkForAppUpdateDetailed({ force: true }).then((res) => {
					if (res.status === "update-available") {
						setUpdateNotice(res.notice);
						notifyUpdateAvailableSystem(res.notice);
					}
				}).catch(() => void 0)];
				if (authUser && !needsEmailVerification) {
					tasks.push(syncNow({ silent: true }).catch(() => false));
					if (callLogSyncEnabled) tasks.push(syncCallLogsWithCloud({ silent: true }).catch(() => void 0));
				}
				Promise.all(tasks);
			}, 280);
		};
		window.addEventListener("online", onOnline);
		return () => {
			window.removeEventListener("online", onOnline);
			if (timer !== null) window.clearTimeout(timer);
		};
	}, [
		authUser,
		needsEmailVerification,
		callLogSyncEnabled,
		refreshActiveBroadcasts,
		syncNow,
		syncCallLogsWithCloud
	]);
	const handleHardRefreshAll = (0, import_react.useCallback)(async () => {
		if (hardRefreshingRef.current) return;
		if (typeof navigator !== "undefined" && navigator.onLine === false) {
			showNotice(t("common.offlineSyncNotice"), "warning");
			return;
		}
		hardRefreshingRef.current = true;
		if (refreshPillTimerRef.current !== null) {
			window.clearTimeout(refreshPillTimerRef.current);
			refreshPillTimerRef.current = null;
		}
		setRefreshPillPhase("refreshing");
		triggerHaptic("tap");
		const minDuration = new Promise((resolve) => {
			window.setTimeout(resolve, 420);
		});
		let foundUpdate = null;
		try {
			const tasks = [
				minDuration,
				refreshActiveBroadcasts().catch(() => []),
				checkForAppUpdateDetailed({ force: true }).then((res) => {
					if (res.status === "update-available") foundUpdate = res.notice;
				}).catch(() => void 0)
			];
			if (authUser && !needsEmailVerification) {
				if (canSyncPhoneCalls) tasks.push(syncPhoneCalls({
					fullResync: false,
					silent: true
				}).catch(() => void 0));
				tasks.push(syncNow({ silent: true }).catch(() => false));
				if (callLogSyncEnabled) tasks.push(syncCallLogsWithCloud({ silent: true }).catch(() => void 0));
			}
			await Promise.all(tasks);
		} finally {
			hardRefreshingRef.current = false;
			setRefreshPillPhase("refreshed");
			triggerHaptic("success");
			if (foundUpdate) {
				setUpdateNotice(foundUpdate);
				notifyUpdateAvailableSystem(foundUpdate);
			}
			refreshPillTimerRef.current = window.setTimeout(() => {
				refreshPillTimerRef.current = null;
				setRefreshPillPhase("idle");
			}, 1500);
		}
	}, [
		authUser,
		needsEmailVerification,
		canSyncPhoneCalls,
		callLogSyncEnabled,
		refreshActiveBroadcasts,
		syncPhoneCalls,
		syncNow,
		syncCallLogsWithCloud,
		showNotice
	]);
	(0, import_react.useEffect)(() => {
		return () => {
			if (refreshPillTimerRef.current !== null) window.clearTimeout(refreshPillTimerRef.current);
		};
	}, []);
	const handleManualUpdateCheck = (0, import_react.useCallback)(async () => {
		if (typeof navigator !== "undefined" && navigator.onLine === false) {
			showNotice("You are offline. Connect to the internet to check for updates.", "warning");
			return;
		}
		const [result, refreshed] = await Promise.all([checkForAppUpdateDetailed({
			force: true,
			ignoreDismissed: true
		}), refreshActiveBroadcasts().catch(() => activeBroadcasts)]);
		if (result.status === "update-available") {
			setUpdateNotice(result.notice);
			showNotice(`Update v${result.notice.versionName} is available!`, "success");
			return;
		}
		if (result.status === "up-to-date") {
			showNotice(`You're up to date (v${APP_VERSION}).`, "success");
			return;
		}
		if (result.status === "offline") {
			showNotice("You are offline. Connect to the internet to check for updates.", "warning");
			return;
		}
		const updateBroadcast = (refreshed.length > 0 ? refreshed : activeBroadcasts).find((b) => b.kind === "update") ?? null;
		if (updateBroadcast) {
			const safeActionUrl = updateBroadcast.actionUrl && /^https:\/\/[^\s]+$/i.test(updateBroadcast.actionUrl.trim()) ? updateBroadcast.actionUrl.trim() : APP_TELEGRAM_URL;
			setUpdateNotice({
				versionCode: 22,
				versionName: APP_VERSION,
				apkUrl: safeActionUrl,
				notes: updateBroadcast.message,
				mandatory: false,
				fromBroadcast: true,
				broadcastTitle: updateBroadcast.title,
				actionLabel: updateBroadcast.actionLabel?.trim() || (updateBroadcast.actionUrl ? "Open Update" : "Open Telegram")
			});
			return;
		}
		showNotice(`You're up to date (v${APP_VERSION}).`, "success");
	}, [
		activeBroadcasts,
		refreshActiveBroadcasts,
		showNotice
	]);
	const visibleTabs = (0, import_react.useMemo)(() => {
		const labelMap = {
			calls: t("nav.calls"),
			analytics: t("nav.analytics"),
			usage: t("nav.usage"),
			calendar: t("nav.calendar"),
			settings: t("nav.settings"),
			admin: t("nav.admin")
		};
		const base = TABS.map((tab) => ({
			...tab,
			label: labelMap[tab.key]
		}));
		return isAdmin ? [...base, {
			key: "admin",
			label: labelMap.admin,
			icon: ShieldCheck
		}] : base;
	}, [
		isAdmin,
		t,
		uiLang
	]);
	const activeAccountUid = activeAccount?.uid ?? null;
	(0, import_react.useEffect)(() => {
		setDetailId(null);
		setSelectedContactNumber(null);
		setManualMilestone(null);
		setRemindersOpen(false);
		setProfileEditOpen(false);
		setProfileSetupOpen(false);
		setActiveTab("calls");
		setVisitedTabs(/* @__PURE__ */ new Set(["calls"]));
		tabHistoryRef.current = ["calls"];
		resetExitBackTimer();
	}, [activeAccountUid, isGuest]);
	const verifiedUserUid = authUser && authUser.emailVerified ? authUser.uid : null;
	const helpSupportOpenRef = (0, import_react.useRef)(helpSupportOpen);
	helpSupportOpenRef.current = helpSupportOpen;
	const helpSupportTabRef = (0, import_react.useRef)(helpSupportTab);
	helpSupportTabRef.current = helpSupportTab;
	const notificationsEnabledRef = (0, import_react.useRef)(notificationsEnabled);
	notificationsEnabledRef.current = notificationsEnabled;
	const prevUserReplyAtRef = (0, import_react.useRef)(0);
	const seenAdminThreadAtRef = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	const adminThreadsSeededRef = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => {
		prevUserReplyAtRef.current = 0;
		if (!verifiedUserUid) {
			setHasUnreadAdminReply(false);
			return;
		}
		const unsub = subscribeUserSupportThread(verifiedUserUid, (thread) => {
			const hasUnread = Boolean(thread?.unreadByUser);
			setHasUnreadAdminReply(hasUnread);
			if (thread && thread.unreadByUser && thread.lastMessageSender === "admin" && thread.lastMessageAtMs > prevUserReplyAtRef.current) {
				prevUserReplyAtRef.current = thread.lastMessageAtMs;
				if (!(helpSupportOpenRef.current && helpSupportTabRef.current === "admin")) {
					const preview = thread.lastMessageText || "New reply from Admin Support";
					pushPopNotification({
						id: `inbox-user-${thread.lastMessageAtMs}`,
						kind: "inbox-user",
						badgeLabel: "Admin Reply",
						title: "Admin Support",
						body: preview,
						actionLabel: "Reply"
					});
					if (notificationsEnabledRef.current) deliverSystemNotification(`support-reply-${thread.lastMessageAtMs}`, "Admin Support", preview, { category: "support" });
				}
			}
		});
		return () => unsub();
	}, [
		verifiedUserUid,
		pushPopNotification,
		deliverSystemNotification
	]);
	(0, import_react.useEffect)(() => {
		seenAdminThreadAtRef.current.clear();
		adminThreadsSeededRef.current = false;
		if (!isAdmin || !verifiedUserUid) {
			setUnreadAdminSupportCount(0);
			return;
		}
		const unsub = subscribeAdminSupportThreads((threads) => {
			setUnreadAdminSupportCount(threads.filter((t) => t.unreadByAdmin).length);
			if (!adminThreadsSeededRef.current) {
				adminThreadsSeededRef.current = true;
				for (const t of threads) seenAdminThreadAtRef.current.set(t.uid, t.lastMessageAtMs);
				const newestUnread = threads.filter((t) => t.unreadByAdmin && t.lastMessageSender === "user").sort((a, b) => b.lastMessageAtMs - a.lastMessageAtMs)[0];
				if (newestUnread && activeTabRef.current !== "admin") {
					const sender = newestUnread.userName || "User Message";
					const preview = newestUnread.lastMessageText || "New message in Support Inbox";
					pushPopNotification({
						id: `inbox-admin-${newestUnread.uid}-${newestUnread.lastMessageAtMs}`,
						kind: "inbox-admin",
						badgeLabel: "Support Inbox",
						title: sender,
						body: preview,
						senderPhotoUrl: newestUnread.userPhotoUrl,
						actionLabel: "Reply",
						threadUid: newestUnread.uid
					});
				}
				return;
			}
			for (const t of threads) {
				const prevAt = seenAdminThreadAtRef.current.get(t.uid) ?? 0;
				if (t.unreadByAdmin && t.lastMessageSender === "user" && t.lastMessageAtMs > prevAt) {
					seenAdminThreadAtRef.current.set(t.uid, t.lastMessageAtMs);
					const sender = t.userName || "User Message";
					const preview = t.lastMessageText || "New message in Support Inbox";
					pushPopNotification({
						id: `inbox-admin-${t.uid}-${t.lastMessageAtMs}`,
						kind: "inbox-admin",
						badgeLabel: "Support Inbox",
						title: sender,
						body: preview,
						senderPhotoUrl: t.userPhotoUrl,
						actionLabel: "Reply",
						threadUid: t.uid
					});
					if (notificationsEnabledRef.current) deliverSystemNotification(`support-admin-${t.uid}-${t.lastMessageAtMs}`, `${sender} · Support Inbox`, preview, { category: "support" });
				} else if (t.lastMessageAtMs > prevAt) seenAdminThreadAtRef.current.set(t.uid, t.lastMessageAtMs);
			}
		}, () => {});
		return () => unsub();
	}, [
		isAdmin,
		verifiedUserUid,
		pushPopNotification,
		deliverSystemNotification
	]);
	const handleOpenHelpSupport = (0, import_react.useCallback)((initialTab = "bot") => {
		triggerHaptic("tap");
		setHelpSupportTab(initialTab);
		setHelpSupportOpen(true);
	}, []);
	const handleHelpNavigate = (0, import_react.useCallback)((action) => {
		if (action.kind === "guide") {
			setGuideOpen(true);
			return;
		}
		if (!canUseMainTabsRef.current) {
			openAuthPrompt("signin", "Sign in or try Guest preview to open app sections.");
			return;
		}
		if (action.kind === "reminders") {
			setRemindersInitialCategory("action");
			setRemindersOpen(true);
			return;
		}
		if (action.kind === "tab" && action.tab) {
			setActiveTab(action.tab);
			setVisitedTabs((prev) => prev.has(action.tab) ? prev : new Set(prev).add(action.tab));
			return;
		}
		if (action.kind === "settings-section" && action.settingsSection) {
			if (!expandedSettingsSections.includes(action.settingsSection)) setExpandedSettingsSections([...expandedSettingsSections, action.settingsSection]);
			setActiveTab("settings");
			setVisitedTabs((prev) => prev.has("settings") ? prev : new Set(prev).add("settings"));
		}
	}, [
		expandedSettingsSections,
		openAuthPrompt,
		setExpandedSettingsSections
	]);
	const handleCloseGuide = (0, import_react.useCallback)(() => {
		setGuideOpen(false);
		markGuideSeen();
		markWhatsNewSeen(APP_VERSION);
	}, [markGuideSeen, markWhatsNewSeen]);
	const handleCloseWhatsNew = (0, import_react.useCallback)(() => {
		setWhatsNewOpen(false);
		markWhatsNewSeen(APP_VERSION);
	}, [markWhatsNewSeen]);
	(0, import_react.useEffect)(() => {
		if (!seenMetaReady || authLoading || needsEmailVerification || isLocked) return;
		if (!activeAccount && !isGuest) return;
		if (!guideSeen) {
			setGuideOpen(true);
			markGuideSeen();
			markWhatsNewSeen(APP_VERSION);
		} else if (whatsNewSeenVersion !== "1.0.10") {
			setWhatsNewOpen(true);
			markWhatsNewSeen(APP_VERSION);
		}
	}, [
		seenMetaReady,
		authLoading,
		needsEmailVerification,
		isLocked,
		activeAccount,
		isGuest,
		guideSeen,
		whatsNewSeenVersion,
		markGuideSeen,
		markWhatsNewSeen
	]);
	(0, import_react.useEffect)(() => {
		if (authLoading || needsEmailVerification || isLocked || !activeAccount) return;
		if (!isNativeCapacitor() || !hasNativeCallLogSyncPlugin()) return;
		let cancelled = false;
		const checkAndroidSetup = async () => {
			try {
				const seen = localStorage.getItem(ANDROID_SETUP_SEEN_KEY) === "1";
				const status = await getCallLogSyncPermissionStatus();
				if (cancelled) return;
				if (!seen || status && !status.allCoreGranted) setAndroidSetupOpen(true);
			} catch {}
		};
		checkAndroidSetup();
		return () => {
			cancelled = true;
		};
	}, [
		authLoading,
		needsEmailVerification,
		isLocked,
		activeAccount
	]);
	const handleCompleteProfileSetup = (0, import_react.useCallback)(() => {
		setProfileSetupOpen(false);
		if (authUser?.uid) try {
			localStorage.setItem(`${PROFILE_SETUP_DONE_PREFIX}${authUser.uid}`, "1");
		} catch {}
	}, [authUser?.uid]);
	(0, import_react.useEffect)(() => {
		if (!seenMetaReady || authLoading || needsEmailVerification || isLocked || !authUser || isGuest || guideOpen || whatsNewOpen || androidSetupOpen || profileEditOpen) return;
		const uid = authUser.uid;
		try {
			if (localStorage.getItem(`${PROFILE_SETUP_DONE_PREFIX}${uid}`) === "1") return;
		} catch {}
		if (!(!userPhone?.trim() || !userBio?.trim())) {
			try {
				localStorage.setItem(`${PROFILE_SETUP_DONE_PREFIX}${uid}`, "1");
			} catch {}
			return;
		}
		const timer = window.setTimeout(() => {
			setProfileSetupOpen(true);
		}, 320);
		return () => window.clearTimeout(timer);
	}, [
		seenMetaReady,
		authLoading,
		needsEmailVerification,
		isLocked,
		authUser,
		isGuest,
		guideOpen,
		whatsNewOpen,
		androidSetupOpen,
		profileEditOpen,
		userPhone,
		userBio
	]);
	(0, import_react.useEffect)(() => {
		if (authPromptMode === "closed") return;
		const onKey = (e) => {
			if (e.key === "Escape") closeAuthPrompt();
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [authPromptMode, closeAuthPrompt]);
	useBackHandler({
		id: "auth-prompt-modal",
		active: authPromptMode !== "closed",
		priority: 60,
		onBack: closeAuthPrompt
	});
	(0, import_react.useEffect)(() => {
		if (activeTab === "admin" && !isAdmin) {
			tabHistoryRef.current = ["calls"];
			setActiveTab("calls");
		}
	}, [activeTab, isAdmin]);
	const handleSwitchTab = (0, import_react.useCallback)((nextTab, options) => {
		triggerHaptic("tap");
		resetExitBackTimer();
		if (!options?.fromBack) {
			const hist = tabHistoryRef.current;
			if (hist[hist.length - 1] !== nextTab) {
				hist.push(nextTab);
				if (hist.length > 20) hist.splice(0, hist.length - 20);
			}
		}
		setVisitedTabs((prev) => {
			if (prev.has(nextTab)) return prev;
			const next = new Set(prev);
			next.add(nextTab);
			return next;
		});
		setActiveTab(nextTab);
		window.scrollTo({
			top: 0,
			behavior: "auto"
		});
	}, []);
	(0, import_react.useEffect)(() => {
		if (!isNativeCapacitor()) return;
		const listenerPromise = App$1.addListener("backButton", () => {
			dispatchBackNavigation({
				isLocked: isLockedRef.current,
				onMinimizeApp: () => {
					App$1.minimizeApp();
				},
				canStepBackTab: () => canUseMainTabsRef.current && (tabHistoryRef.current.length > 1 || activeTabRef.current !== "calls"),
				stepBackTab: () => {
					const history = tabHistoryRef.current;
					if (history.length > 1) {
						history.pop();
						const prevTab = history[history.length - 1] ?? "calls";
						handleSwitchTab(prevTab, { fromBack: true });
					} else if (activeTabRef.current !== "calls") {
						tabHistoryRef.current = ["calls"];
						handleSwitchTab("calls", { fromBack: true });
					}
				},
				showExitToast: () => showNotice(t("common.exitToast"), "tap"),
				onExitApp: () => {
					App$1.exitApp();
				}
			});
		});
		return () => {
			listenerPromise.then((handle) => handle.remove());
		};
	}, [
		handleSwitchTab,
		showNotice,
		t
	]);
	(0, import_react.useEffect)(() => {
		if (isNativeCapacitor() || typeof window === "undefined") return;
		const ensureSentinel = () => {
			if (exitingWebRef.current) return;
			if (window.history.state?.__caSentinel !== true) try {
				window.history.pushState({ __caSentinel: true }, "");
			} catch {}
		};
		if (canUseMainTabs || guideOpen || whatsNewOpen || authPromptMode !== "closed") ensureSentinel();
		const onPopState = () => {
			if (exitingWebRef.current) {
				exitingWebRef.current = false;
				return;
			}
			if (dispatchBackNavigation({
				isLocked: isLockedRef.current,
				onMinimizeApp: () => showNotice("Enter your 4-digit PIN to unlock.", "tap"),
				canStepBackTab: () => canUseMainTabsRef.current && (tabHistoryRef.current.length > 1 || activeTabRef.current !== "calls"),
				stepBackTab: () => {
					const history = tabHistoryRef.current;
					if (history.length > 1) {
						history.pop();
						const prevTab = history[history.length - 1] ?? "calls";
						handleSwitchTab(prevTab, { fromBack: true });
					} else if (activeTabRef.current !== "calls") {
						tabHistoryRef.current = ["calls"];
						handleSwitchTab("calls", { fromBack: true });
					}
				},
				showExitToast: () => showNotice("Press back again to exit", "tap"),
				onExitApp: () => {
					exitingWebRef.current = true;
				}
			}) !== "exit-now") ensureSentinel();
		};
		window.addEventListener("popstate", onPopState);
		return () => {
			window.removeEventListener("popstate", onPopState);
		};
	}, [
		canUseMainTabs,
		guideOpen,
		whatsNewOpen,
		authPromptMode,
		handleSwitchTab,
		showNotice
	]);
	const prevActiveTabRef = (0, import_react.useRef)(activeTab);
	(0, import_react.useEffect)(() => {
		const prev = prevActiveTabRef.current;
		prevActiveTabRef.current = activeTab;
		if (activeTab === "calls") markCallsTabOpened();
		else if (prev === "calls") clearSessionNewCalls();
	}, [
		activeTab,
		markCallsTabOpened,
		clearSessionNewCalls
	]);
	(0, import_react.useEffect)(() => {
		if (!notificationActionTarget || authLoading || !activeAccount && !isGuest) return;
		if (notificationActionTarget.openUpdateCheck) handleManualUpdateCheck();
		else if (notificationActionTarget.openHelpSupport) {
			setHelpSupportTab(notificationActionTarget.openHelpSupport);
			setHelpSupportOpen(true);
		} else if (notificationActionTarget.contactNumber) {
			setRemindersOpen(false);
			setSelectedContactNumber(notificationActionTarget.contactNumber);
		} else if (notificationActionTarget.openReminders) {
			setDetailId(null);
			setSelectedContactNumber(null);
			setRemindersInitialCategory(notificationActionTarget.openReminders);
			setRemindersOpen(true);
		} else if (notificationActionTarget.tab) {
			setDetailId(null);
			setSelectedContactNumber(null);
			setRemindersOpen(false);
			if (notificationActionTarget.analyticsRange) setAnalyticsLaunchRequest({
				range: notificationActionTarget.analyticsRange,
				highlight: Boolean(notificationActionTarget.analyticsHighlight),
				nonce: Date.now()
			});
			handleSwitchTab(notificationActionTarget.tab);
		}
		clearNotificationActionTarget();
	}, [
		notificationActionTarget,
		authLoading,
		activeAccount,
		isGuest,
		clearNotificationActionTarget,
		handleManualUpdateCheck,
		handleSwitchTab
	]);
	(0, import_react.useEffect)(() => {
		if (authLoading || needsEmailVerification || isLocked) return;
		if (!activeAccount && !isGuest) return;
		if (Boolean(detailId) || Boolean(selectedContactNumber) || remindersOpen || helpSupportOpen || guideOpen || whatsNewOpen || androidSetupOpen || profileEditOpen || profileSetupOpen || Boolean(updateNotice) || authPromptMode !== "closed") {
			setPullDistance(0);
			return;
		}
		const PULL_THRESHOLD = 64;
		const PULL_MAX = 92;
		let startX = 0;
		let startY = 0;
		let pulling = false;
		let pulledDist = 0;
		let thresholdHapticFired = false;
		const isBlockedByOverlay = (target) => {
			if (document.body.style.overflow === "hidden" || document.body.style.position === "fixed") return true;
			if (target instanceof Element && target.closest("[role=\"dialog\"], [aria-modal=\"true\"], input, textarea, select")) return true;
			return false;
		};
		const onTouchStart = (e) => {
			if (e.touches.length !== 1 || hardRefreshingRef.current) return;
			if (window.scrollY > 2 || isBlockedByOverlay(e.target)) {
				pulling = false;
				return;
			}
			startX = e.touches[0].clientX;
			startY = e.touches[0].clientY;
			pulling = true;
			pulledDist = 0;
			thresholdHapticFired = false;
		};
		const onTouchMove = (e) => {
			if (!pulling || e.touches.length !== 1 || hardRefreshingRef.current) return;
			if (window.scrollY > 2 || isBlockedByOverlay(e.target)) {
				pulling = false;
				pulledDist = 0;
				setPullDistance(0);
				return;
			}
			const dx = e.touches[0].clientX - startX;
			const dy = e.touches[0].clientY - startY;
			if (dy <= 6 || Math.abs(dx) > Math.abs(dy) * 1.15) {
				if (pulledDist === 0 && Math.abs(dx) > 14) pulling = false;
				return;
			}
			const damped = Math.min(PULL_MAX, Math.round(Math.pow(dy, .82) * 1.15));
			pulledDist = damped;
			setPullDistance(damped);
			if (damped >= PULL_THRESHOLD && !thresholdHapticFired) {
				thresholdHapticFired = true;
				triggerHaptic("tap");
			}
		};
		const onTouchEnd = () => {
			if (!pulling) return;
			const finalDist = pulledDist;
			pulling = false;
			pulledDist = 0;
			thresholdHapticFired = false;
			setPullDistance(0);
			if (finalDist >= PULL_THRESHOLD && !hardRefreshingRef.current) handleHardRefreshAll();
		};
		window.addEventListener("touchstart", onTouchStart, { passive: true });
		window.addEventListener("touchmove", onTouchMove, { passive: true });
		window.addEventListener("touchend", onTouchEnd, { passive: true });
		window.addEventListener("touchcancel", onTouchEnd, { passive: true });
		return () => {
			window.removeEventListener("touchstart", onTouchStart);
			window.removeEventListener("touchmove", onTouchMove);
			window.removeEventListener("touchend", onTouchEnd);
			window.removeEventListener("touchcancel", onTouchEnd);
		};
	}, [
		authLoading,
		needsEmailVerification,
		isLocked,
		activeAccount,
		isGuest,
		detailId,
		selectedContactNumber,
		remindersOpen,
		helpSupportOpen,
		guideOpen,
		whatsNewOpen,
		androidSetupOpen,
		profileEditOpen,
		profileSetupOpen,
		updateNotice,
		authPromptMode,
		handleHardRefreshAll
	]);
	const handleSelectCall = (0, import_react.useCallback)((call) => {
		triggerHaptic("tap");
		setDetailId(call.id);
	}, []);
	const handleSelectContact = (0, import_react.useCallback)((number) => {
		triggerHaptic("tap");
		setSelectedContactNumber(number);
	}, []);
	const handleOpenReminders = (0, import_react.useCallback)(() => {
		triggerHaptic("tap");
		setRemindersInitialCategory("action");
		setRemindersOpen(true);
	}, []);
	const handleOpenWishes = (0, import_react.useCallback)(() => {
		triggerHaptic("tap");
		setRemindersInitialCategory("wishes");
		setRemindersOpen(true);
	}, []);
	const handleOpenAnalytics = (0, import_react.useCallback)(() => {
		handleSwitchTab("analytics");
	}, [handleSwitchTab]);
	const handleOpenGuide = (0, import_react.useCallback)(() => {
		triggerHaptic("tap");
		setGuideOpen(true);
	}, []);
	const handleOpenWhatsNew = (0, import_react.useCallback)(() => {
		triggerHaptic("tap");
		setWhatsNewOpen(true);
	}, []);
	const handleOpenProfileEdit = (0, import_react.useCallback)(() => {
		setProfileEditOpen(true);
	}, []);
	const pendingFollowUps = (0, import_react.useMemo)(() => {
		if (isAlertsSnoozedToday) return 0;
		const missedCount = alertTypePrefs.missedCalls ? unreturnedMissedCalls(calls, dismissedMissedIds).filter((m) => !mutedAlertSet.has(`missed:${getContactKey(m.number)}`) && !readAlertSet.has(`missed:${m.id}`)).length : 0;
		const scheduledCount = alertTypePrefs.scheduledCalls ? scheduledCalls.filter((s) => s.status === "pending" && !mutedAlertSet.has(`sched:${s.id}`) && !readAlertSet.has(`sched:${s.id}:${s.scheduledFor}`)).length : 0;
		const longGapCount = alertTypePrefs.longGapCalls !== false ? findLongGapReturnCalls(calls, {
			contacts,
			favorites: Array.from(favorites),
			minGapDays: alertTypePrefs.longGapDays ?? 30,
			maxAgeDays: 7
		}).filter((item) => !dismissedMissedIds.has(`longgap:${item.id}`) && !mutedAlertSet.has(`longgap:${item.contactKey}`) && !readAlertSet.has(`longgap:${item.id}`)).length : 0;
		return missedCount + scheduledCount + longGapCount;
	}, [
		isAlertsSnoozedToday,
		alertTypePrefs.missedCalls,
		alertTypePrefs.scheduledCalls,
		alertTypePrefs.longGapCalls,
		alertTypePrefs.longGapDays,
		calls,
		contacts,
		favorites,
		scheduledCalls,
		dismissedMissedIds,
		mutedAlertSet,
		readAlertSet
	]);
	const detailCall = (0, import_react.useMemo)(() => detailId ? calls.find((c) => c.id === detailId) ?? null : null, [calls, detailId]);
	const handleCallBack = (0, import_react.useCallback)((number) => {
		if (isHiddenCallerNumber(number)) {
			showNotice("Private or unknown numbers cannot be dialed back.", "warning");
			return;
		}
		triggerHaptic("tap");
		markNativeMissedCallReturned(number);
		window.location.href = `tel:${number}`;
		showNotice(`Dialing ${number}...`, false);
	}, [showNotice]);
	const headerDates = (0, import_react.useMemo)(() => {
		const now = /* @__PURE__ */ new Date();
		const isAmUi = uiLang === "am";
		const ecLang = isAmUi ? "amharic" : calendarPrefs.defaultLang;
		const ec = `${formatEthiopianShort(now, ecLang)} ${isAmUi || ecLang === "amharic" ? "ዓ.ም" : "EC"}`;
		const gc = now.toLocaleDateString("en-US", {
			month: "short",
			day: "numeric",
			year: "numeric"
		});
		return {
			ec,
			gc: calendarPrefs.dateDisplay === "both" ? gc : null
		};
	}, [
		calendarPrefs.defaultLang,
		calendarPrefs.dateDisplay,
		uiLang
	]);
	if (authLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		role: "status",
		"aria-live": "polite",
		"aria-busy": "true",
		className: "min-h-screen bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] text-[#08246B] dark:text-white flex flex-col items-center justify-center px-6 ca-safe-pt ca-safe-pb",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "ca-boot-enter flex flex-col items-center text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative w-24 h-24 flex items-center justify-center mb-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": "true",
							className: "ca-boot-ripple absolute inset-2 rounded-[26%] border border-[#FF6A00]/45 dark:border-[#FF6A00]/40 pointer-events-none"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": "true",
							className: "ca-boot-ripple-delay absolute inset-2 rounded-[26%] border border-[#08246B]/25 dark:border-white/20 pointer-events-none"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
							"aria-hidden": "true",
							viewBox: "0 0 88 88",
							className: "ca-boot-orbit absolute inset-0 w-full h-full pointer-events-none",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
								cx: "44",
								cy: "44",
								r: "40",
								fill: "none",
								stroke: "currentColor",
								strokeWidth: "2",
								className: "text-[#DDE4EA] dark:text-white/10"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
								cx: "44",
								cy: "44",
								r: "40",
								fill: "none",
								stroke: "#FF6A00",
								strokeWidth: "2.5",
								strokeLinecap: "round",
								strokeDasharray: "68 184"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandLogo, {
							size: 54,
							className: "relative z-10 shadow-md"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-base font-bold tracking-tight text-[#08246B] dark:text-white",
					children: "Call Analyzer - ETH"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-xs font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
					children: "Verifying your account session..."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					"aria-hidden": "true",
					className: "mt-4 w-36 h-[3px] rounded-full bg-[#DDE4EA] dark:bg-white/10 overflow-hidden",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "ca-boot-sweep h-full w-1/2 rounded-full bg-[#FF6A00]" })
				}),
				bootOfflineActionReady && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: skipOfflineBootWait,
					className: "mt-5 min-h-[38px] px-4 py-1.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-xs font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] transition-colors",
					children: "Open offline"
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OfflineIndicator, {
			isOfflineOverride: syncStatus === "offline",
			onRetry: () => void handleHardRefreshAll(),
			reconnecting: refreshPillPhase === "refreshing"
		})]
	});
	if (authUser && needsEmailVerification) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] text-[#08246B] dark:text-white flex flex-col ca-safe-pt ca-safe-pb",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "px-4 sm:px-6 py-4 flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2.5 min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandLogo, { size: 34 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-base font-bold tracking-tight text-[#08246B] dark:text-white leading-snug",
						children: "Call Analyzer - ETH"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DarkModeToggle, {
					isDark,
					mode: themePreference,
					onToggle: toggleTheme,
					compact: true
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				className: "flex-1 flex items-center justify-center px-4 pb-10",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-md rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-6 sm:p-7 space-y-5 shadow-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-11 h-11 rounded-2xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { size: 22 })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "text-lg font-bold text-[#08246B] dark:text-white",
									children: "Verify your email"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] break-all",
									children: authUser.email
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs leading-relaxed text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
							children: "We sent a verification link to your inbox. Confirm your email address so your private call logs and contacts stay strictly protected under your verified account."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: checkingVerify,
									onClick: async () => {
										setCheckingVerify(true);
										try {
											await checkEmailVerification();
										} finally {
											setCheckingVerify(false);
										}
									},
									className: "w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] disabled:opacity-50 text-sm font-semibold text-white flex items-center justify-center gap-2 transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
										size: 16,
										className: checkingVerify ? "animate-spin" : ""
									}), checkingVerify ? "Checking status..." : "I've verified — Continue"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: resendingVerify,
									onClick: async () => {
										setResendingVerify(true);
										try {
											await resendVerificationEmail();
										} finally {
											setResendingVerify(false);
										}
									},
									className: "w-full min-h-[44px] px-4 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] disabled:opacity-50 text-xs font-semibold text-[#08246B] dark:text-white transition-colors",
									children: resendingVerify ? "Sending..." : "Resend verification email"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => void signOutAccount(),
									className: "w-full min-h-[44px] px-4 py-2 rounded-xl text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white flex items-center justify-center gap-1.5 transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { size: 14 }), "Use another login option"]
								})
							]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: notice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				role: "alert",
				initial: prefersReducedMotion ? { opacity: 0 } : {
					opacity: 0,
					y: 10,
					scale: .96
				},
				animate: prefersReducedMotion ? { opacity: 1 } : {
					opacity: 1,
					y: 0,
					scale: 1
				},
				exit: prefersReducedMotion ? { opacity: 0 } : {
					opacity: 0,
					y: 8,
					scale: .96
				},
				transition: { duration: .16 },
				className: "fixed bottom-6 left-1/2 -translate-x-1/2 z-50 pointer-events-none max-w-[calc(100vw-2rem)]",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"data-unslop-toast": "true",
					className: "inline-flex items-center gap-2 rounded-2xl bg-white dark:bg-[var(--dark-elevated)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3.5 py-2 text-xs font-medium text-[#08246B] dark:text-white shadow-md",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						"data-unslop-toast-dot": "true",
						className: "w-1.5 h-1.5 rounded-full bg-[#FF6A00] shrink-0"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "leading-snug break-words",
						children: notice
					})]
				})
			}) })
		]
	});
	if (!activeAccount && !isGuest) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-dvh bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] text-[#08246B] dark:text-white flex flex-col ca-safe-pt ca-safe-pb",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "w-full max-w-6xl mx-auto px-4 sm:px-6 py-2.5 sm:py-3.5 flex items-center justify-between gap-2.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandLogo, { size: 30 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[14px] sm:text-base font-bold tracking-tight text-[#08246B] dark:text-white leading-tight whitespace-nowrap",
						children: "Call Analyzer - ETH"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 shrink-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PWAInstallButton, { compact: true }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setGuideOpen(true),
							"aria-label": uiLang === "am" ? "የመተግበሪያ መመሪያ ክፈት" : "Open app guide",
							className: "min-h-[38px] px-2.5 sm:px-3 py-1.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-xs font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] flex items-center gap-1.5 whitespace-nowrap transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, {
								size: 14,
								className: "text-[#FF6A00]"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: uiLang === "am" ? "መመሪያ" : "Guide" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DarkModeToggle, {
							isDark,
							mode: themePreference,
							onToggle: toggleTheme,
							compact: true
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				className: "flex-1 flex items-center justify-center pb-[calc(1.25rem+max(env(safe-area-inset-bottom,0px),var(--safe-area-inset-bottom,0px)))] sm:pb-8",
				children: designVersion === "v1.0.5" || designVersion === "v1.0.6" || designVersion === "v1.0.7" || designVersion === "v1.1.0" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
					fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabLoadingFallback, {}),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LandingHeroV105, { onOpenGuide: () => setGuideOpen(true) })
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LandingHero, { onOpenGuide: () => setGuideOpen(true) })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"aria-hidden": "true",
				className: "md:hidden fixed bottom-0 inset-x-0 z-30 pointer-events-none ca-safe-pb bg-[#F5F7FA]/95 dark:bg-[var(--dark-canvas)]/95"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_react.Suspense, {
				fallback: null,
				children: [guideOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppGuideModal, {
					open: guideOpen,
					onClose: handleCloseGuide
				}), updateNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UpdateNoticeModal, {
					update: updateNotice,
					onDismiss: handleDismissUpdate
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OfflineIndicator, {
				isOfflineOverride: syncStatus === "offline",
				onRetry: () => void handleHardRefreshAll(),
				reconnecting: refreshPillPhase === "refreshing"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: notice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				role: "alert",
				initial: prefersReducedMotion ? { opacity: 0 } : {
					opacity: 0,
					y: 10,
					scale: .96
				},
				animate: prefersReducedMotion ? { opacity: 1 } : {
					opacity: 1,
					y: 0,
					scale: 1
				},
				exit: prefersReducedMotion ? { opacity: 0 } : {
					opacity: 0,
					y: 8,
					scale: .96
				},
				transition: { duration: .16 },
				className: "fixed bottom-6 left-1/2 -translate-x-1/2 z-50 pointer-events-none max-w-[calc(100vw-2rem)]",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"data-unslop-toast": "true",
					className: "inline-flex items-center gap-2 rounded-2xl bg-white dark:bg-[var(--dark-elevated)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3.5 py-2 text-xs font-medium text-[#08246B] dark:text-white shadow-md",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						"data-unslop-toast-dot": "true",
						className: "w-1.5 h-1.5 rounded-full bg-[#FF6A00] shrink-0"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "leading-snug break-words",
						children: notice
					})]
				})
			}) })
		]
	});
	if (isLocked) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppLockOverlay, {
		onVerifyPin: unlockWithPin,
		onResetPin: clearAppPin,
		onSetNewPin: setAppPin,
		onVerifyAccountPassword: (pwd) => verifyIdentityForPinReset(pwd),
		onVerifyGoogleAccount: () => verifyIdentityForPinReset(),
		onSendPasswordReset: sendPasswordReset,
		authEmail: activeAccount?.email ?? null,
		authProvider,
		lockUntil: pinLockoutUntil,
		pinEnabled,
		biometricEnabled: biometricUnlockEnabled,
		onVerifyBiometric: unlockWithBiometric,
		onSignOut: () => void signOutAccount()
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		designVersion === "v1.1.0" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
			fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabLoadingFallback, {}),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShellV110, {
				headerDates,
				pendingFollowUps,
				onSelectCall: handleSelectCall,
				onSelectContact: handleSelectContact,
				onCallBack: handleCallBack,
				onOpenReminders: handleOpenReminders,
				onOpenWishes: handleOpenWishes,
				onOpenGuide: handleOpenGuide,
				onOpenWhatsNew: handleOpenWhatsNew,
				onOpenAndroidSetup: () => setAndroidSetupOpen(true),
				onCheckForUpdates: handleManualUpdateCheck
			})
		}) : designVersion === "v1.0.7" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
			fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabLoadingFallback, {}),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShellV107, {
				headerDates,
				pendingFollowUps,
				onSelectCall: handleSelectCall,
				onSelectContact: handleSelectContact,
				onCallBack: handleCallBack,
				onOpenReminders: handleOpenReminders,
				onOpenWishes: handleOpenWishes,
				onOpenGuide: handleOpenGuide,
				onOpenWhatsNew: handleOpenWhatsNew,
				onOpenAndroidSetup: () => setAndroidSetupOpen(true),
				onCheckForUpdates: handleManualUpdateCheck
			})
		}) : designVersion === "v1.0.6" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
			fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabLoadingFallback, {}),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShellV106, {
				headerDates,
				pendingFollowUps,
				onSelectCall: handleSelectCall,
				onSelectContact: handleSelectContact,
				onCallBack: handleCallBack,
				onOpenReminders: handleOpenReminders,
				onOpenWishes: handleOpenWishes,
				onOpenGuide: handleOpenGuide,
				onOpenWhatsNew: handleOpenWhatsNew,
				onOpenAndroidSetup: () => setAndroidSetupOpen(true),
				onCheckForUpdates: handleManualUpdateCheck
			})
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-h-screen bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] text-[#08246B] dark:text-white flex flex-col md:flex-row",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
					"data-unslop-sidebar": "true",
					className: "hidden md:sticky md:top-0 md:flex md:h-screen md:w-56 lg:w-64 md:shrink-0 md:flex-col md:overflow-y-auto border-r border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] p-4 justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-1 pt-1 space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandLogo, { size: 34 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-base font-bold tracking-tight text-[#08246B] dark:text-white leading-tight",
									children: "Call Analyzer - ETH"
								})]
							}), dateHeaderStyle !== "hidden" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => handleSwitchTab("calendar"),
								className: "pl-[44px] space-y-0.5 text-left hover:opacity-80 transition-opacity",
								"aria-label": "Open Ethiopian Calendar",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] font-mono font-semibold tabular-nums text-[#FF6A00] leading-tight",
									children: headerDates.ec
								}), headerDates.gc && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[10px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-tight",
									children: headerDates.gc
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
							className: "space-y-1",
							"aria-label": "Primary navigation",
							children: visibleTabs.map((tab) => {
								const Icon = tab.icon;
								const active = activeTab === tab.key;
								const showNewBadge = tab.key === "calls" && unseenNewCallIds.length > 0 && activeTab !== "calls";
								const showAdminUnreadBadge = tab.key === "admin" && unreadAdminSupportCount > 0 && activeTab !== "admin";
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									"data-unslop-nav-active": active ? "true" : void 0,
									onClick: () => handleSwitchTab(tab.key),
									className: `w-full min-h-[44px] px-3 py-2.5 rounded-xl flex items-center gap-3 text-sm font-semibold whitespace-nowrap transition-colors ${active ? "bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00]" : "text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] hover:text-[#08246B] dark:hover:text-white"}`,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
											size: 18,
											className: "shrink-0"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tab.label }),
										showNewBadge && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "ml-auto px-1.5 py-0.5 rounded bg-[#FF6A00] text-white text-[9px] font-bold uppercase tracking-wider leading-none shrink-0",
											children: "NEW"
										}),
										showAdminUnreadBadge && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "ml-auto px-1.5 py-0.5 rounded bg-[#FF6A00] text-white text-[10px] font-mono font-bold tabular-nums leading-none shrink-0",
											children: unreadAdminSupportCount
										})
									]
								}, tab.key);
							})
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						"data-unslop-sidebar-footer": "true",
						className: "space-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DarkModeToggle, {
								isDark,
								mode: themePreference,
								onToggle: toggleTheme,
								onSelectAuto: () => setThemeMode("system"),
								label: themePreference === "system" ? isDark ? "Auto · Dark" : "Auto · Bright" : isDark ? "Dark" : "Bright"
							}),
							(pinEnabled || biometricUnlockEnabled) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: lockApp,
								"aria-label": "Lock screen",
								title: "Lock screen",
								className: "w-full min-h-[40px] px-3 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center justify-center gap-2 transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
									size: 14,
									className: "text-[#FF6A00]"
								}), "Lock screen"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: handleOpenReminders,
								className: "w-full min-h-[44px] px-3 py-2.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center justify-between gap-2 whitespace-nowrap transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex items-center gap-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, {
										size: 16,
										className: "text-[#FF6A00]"
									}), "Wishes & Alerts"]
								}), pendingFollowUps > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-mono text-xs tabular-nums text-[#FF6A00]",
									children: pendingFollowUps
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => handleOpenHelpSupport(hasUnreadAdminReply ? "admin" : "bot"),
								className: "w-full min-h-[40px] px-3 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center justify-between gap-2 whitespace-nowrap transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex items-center gap-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlaticonIcon, {
										name: "fi-rr-chatbot-speech-bubble",
										className: "text-[16px] text-[#FF6A00]"
									}), "Help Bot & Support"]
								}), hasUnreadAdminReply && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2 h-2 rounded-full bg-[#FF6A00] shrink-0" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setGuideOpen(true),
								className: "w-full min-h-[40px] px-3 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center gap-2.5 whitespace-nowrap transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, {
									size: 15,
									className: "text-[#FF6A00]"
								}), "App Guide & About"]
							}),
							activeAccount ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => handleSwitchTab("settings"),
								className: "w-full min-h-[44px] px-3 py-2 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] flex items-center gap-2.5 text-left hover:border-[#FF6A00] transition-colors",
								children: [userPhotoUrl || activeAccount.photoURL ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: userPhotoUrl || activeAccount.photoURL || "",
									alt: profileName || activeAccount.displayName || "Account",
									referrerPolicy: "no-referrer",
									decoding: "async",
									className: "w-7 h-7 rounded-full object-cover shrink-0"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "w-7 h-7 rounded-full bg-[#FF6A00] text-white text-xs font-bold flex items-center justify-center shrink-0",
									children: firstGraphemes(profileName || activeAccount.displayName || activeAccount.email || "U", 1).toLocaleUpperCase()
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-semibold text-[#08246B] dark:text-white leading-snug break-words",
										children: profileName || activeAccount.displayName || activeAccount.email?.split("@")[0] || "Account"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[10px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] break-all leading-snug",
										children: activeAccount.email
									})]
								})]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => openAuthPrompt("signin"),
									className: "w-full min-h-[44px] px-3 py-2 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-xs font-semibold text-white flex items-center justify-center gap-2 whitespace-nowrap transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogIn, { size: 15 }), uiLang === "am" ? "ግባ / መለያ ፍጠር" : "Login / Create Account"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: exitGuestMode,
									className: "w-full min-h-[36px] px-3 py-1 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white transition-colors",
									children: uiLang === "am" ? "ከእንግዳ ሙከራ ውጣ" : "Exit Guest Preview"
								})]
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
					"data-unslop-mobile-header": "true",
					className: `md:hidden sticky top-0 z-30 ca-safe-pt border-b border-[#DDE4EA] dark:border-[var(--dark-border)] ${isDark ? "bg-[#111214]" : "bg-white dark:bg-[var(--dark-surface)]"}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-h-[56px] px-3 sm:px-4 py-1.5 flex items-center justify-between gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandLogo, { size: 32 }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-[14px] font-bold tracking-tight text-[#08246B] dark:text-white leading-tight",
									children: "Call Analyzer - ETH"
								}), dateHeaderStyle === "header" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-[10.5px] font-mono font-semibold tabular-nums text-[#FF6A00] leading-tight break-words",
									children: headerDates.ec
								}), headerDates.gc && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-[10px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-tight break-words",
									children: headerDates.gc
								})] })]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-0.5 shrink-0",
							children: [
								(pinEnabled || biometricUnlockEnabled) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: lockApp,
									"aria-label": "Lock screen",
									className: "min-h-[44px] min-w-[38px] flex items-center justify-center rounded-xl text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)]",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { size: 16 })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => handleSwitchTab("settings"),
									"aria-label": activeAccount ? "Account settings" : "Sign in or open settings",
									className: "min-h-[44px] min-w-[38px] flex items-center justify-center rounded-xl text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)]",
									children: userPhotoUrl || activeAccount?.photoURL ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: userPhotoUrl || activeAccount?.photoURL || "",
										alt: profileName || activeAccount?.displayName || "Account",
										referrerPolicy: "no-referrer",
										decoding: "async",
										className: "w-6 h-6 rounded-full object-cover border border-[#DDE4EA] dark:border-[var(--dark-border)]"
									}) : activeAccount ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "w-6 h-6 rounded-full bg-[#FF6A00] text-white text-[11px] font-bold flex items-center justify-center",
										children: firstGraphemes(profileName || activeAccount.displayName || activeAccount.email || "U", 1).toLocaleUpperCase()
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogIn, {
										size: 17,
										className: "text-[#4B5563] dark:text-[var(--dark-text-secondary)]"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => handleOpenHelpSupport(hasUnreadAdminReply ? "admin" : "bot"),
									"aria-label": "Help Bot and Chat with Admin",
									className: "relative min-h-[44px] min-w-[38px] flex items-center justify-center rounded-xl text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] shrink-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlaticonIcon, {
										name: "fi-rr-chatbot-speech-bubble",
										className: "text-[18px]"
									}), hasUnreadAdminReply && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute top-2 right-1.5 w-2 h-2 rounded-full bg-[#FF6A00]" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: handleOpenReminders,
									"aria-label": "Notifications, wishes, and follow-ups",
									className: "min-h-[44px] px-2 flex items-center justify-center gap-1 rounded-xl text-[#FF6A00] hover:bg-[#FFF0E6] dark:hover:bg-[#FF6A00]/15 shrink-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { size: 18 }), pendingFollowUps > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-mono font-bold tabular-nums",
										children: pendingFollowUps
									})]
								})
							]
						})]
					}), dateHeaderStyle === "sub-bar" && activeTab === "calls" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => handleSwitchTab("calendar"),
						"aria-label": "Open Ethiopian Calendar",
						className: "w-full px-4 py-1.5 border-t border-[#EEF2F6] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)]/70 flex items-center justify-between gap-2 text-left active:opacity-80 transition-opacity",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex flex-wrap items-center gap-x-2 gap-y-0.5 min-w-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, {
									size: 13,
									className: "text-[#FF6A00] shrink-0"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] font-mono font-semibold tabular-nums text-[#FF6A00]",
									children: headerDates.ec
								}),
								headerDates.gc && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[#CBD5E1] dark:text-[var(--dark-border)] text-[10px]",
									children: "•"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
									children: headerDates.gc
								})] })
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
							size: 13,
							className: "text-[#8A93A0] shrink-0"
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
					className: "flex-1 min-w-0 ca-main-pb md:pb-8 overflow-x-clip",
					children: [pullDistance > 8 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						"aria-hidden": "true",
						style: { height: `${Math.min(52, Math.round(pullDistance * .65))}px` },
						className: "flex items-center justify-center overflow-hidden transition-[height] duration-75",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "inline-flex items-center gap-1.5 rounded-full bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-1 text-[11px] font-semibold text-[#08246B] dark:text-white shadow-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
								size: 12,
								className: "text-[#FF6A00]",
								style: { transform: `rotate(${Math.min(270, pullDistance * 3)}deg)` }
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: pullDistance >= 64 ? uiLang === "am" ? "ለማደስ ይልቀቁ" : "Release to refresh" : uiLang === "am" ? "ለማደስ ወደ ታች ይጎትቱ" : "Pull to refresh" })]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						ref: mainContentRef,
						className: "max-w-5xl mx-auto px-4 sm:px-6 py-5 sm:py-7",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BroadcastBanners, {}),
							isGuest && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mb-4 rounded-2xl bg-[#FFF0E6] dark:bg-[#FF6A00]/12 border border-[#FF6A00]/35 px-4 py-3 flex flex-wrap items-center justify-between gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-semibold text-[#08246B] dark:text-white",
										children: uiLang === "am" ? "የእንግዳ ሙከራ · ጊዜያዊ ማሳያ" : "Guest Preview · Temporary demo"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
										children: uiLang === "am" ? "ሲገቡ የሙከራ ጥሪዎች በራስ-ሰር ይጠፋሉ — ምንም የናሙና እውቂያ አይቀመጥም።" : "Demo calls clear automatically when you sign in — no sample contacts are ever saved."
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 shrink-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => openAuthPrompt("signin"),
										className: "min-h-[38px] px-3 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-xs font-semibold text-white flex items-center gap-1.5 whitespace-nowrap transition-colors",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogIn, { size: 13 }), uiLang === "am" ? "ግባ" : "Login"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => openAuthPrompt("signup"),
										className: "min-h-[38px] px-3 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-xs font-semibold text-[#08246B] dark:text-white flex items-center gap-1.5 whitespace-nowrap transition-colors",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { size: 13 }), uiLang === "am" ? "መለያ ፍጠር" : "Create account"]
									})]
								})]
							}),
							visitedTabs.has("calls") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: activeTab === "calls" ? "block" : "hidden",
								children: [dateHeaderStyle === "calls-strip" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => handleSwitchTab("calendar"),
									"aria-label": "Open Ethiopian Calendar",
									className: "md:hidden mb-3 w-full px-3.5 py-2 rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#FF6A00]/60 flex items-center justify-between gap-2 text-left transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex flex-wrap items-center gap-x-2 gap-y-0.5 min-w-0",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, {
												size: 14,
												className: "text-[#FF6A00] shrink-0"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-mono font-semibold tabular-nums text-[#08246B] dark:text-white",
												children: headerDates.ec
											}),
											headerDates.gc && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[#CBD5E1] dark:text-[var(--dark-border)] text-xs",
												children: "·"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[11px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
												children: headerDates.gc
											})] })
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
										size: 14,
										className: "text-[#8A93A0] shrink-0"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CallsTab, {
									isActive: activeTab === "calls",
									onSelectCall: handleSelectCall,
									onSelectContact: handleSelectContact,
									onCallBack: handleCallBack,
									onOpenReminders: handleOpenReminders,
									onOpenAnalytics: handleOpenAnalytics
								})]
							}),
							visitedTabs.has("analytics") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: activeTab === "analytics" ? "block" : "hidden",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
									fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabLoadingFallback, {}),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnalyticsTab, {
										onSelectContact: handleSelectContact,
										onSelectCall: handleSelectCall,
										onCallBack: handleCallBack,
										launchRequest: analyticsLaunchRequest
									})
								})
							}),
							visitedTabs.has("usage") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: activeTab === "usage" ? "block" : "hidden",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
									fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabLoadingFallback, {}),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UsageTab, {
										onSelectCall: handleSelectCall,
										onSelectContact: handleSelectContact
									})
								})
							}),
							visitedTabs.has("calendar") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: activeTab === "calendar" ? "block" : "hidden",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
									fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabLoadingFallback, {}),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EthiopianCalendarView, {
										onSelectContact: handleSelectContact,
										onOpenWishes: handleOpenWishes
									})
								})
							}),
							visitedTabs.has("settings") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: activeTab === "settings" ? "block" : "hidden",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
									fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabLoadingFallback, {}),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsTab, {
										onOpenReminders: handleOpenReminders,
										onOpenGuide: handleOpenGuide,
										onOpenWhatsNew: handleOpenWhatsNew,
										onOpenHelpSupport: handleOpenHelpSupport,
										onOpenAndroidSetup: () => setAndroidSetupOpen(true),
										onOpenProfileEdit: handleOpenProfileEdit,
										onSelectContact: handleSelectContact,
										onCheckForUpdates: handleManualUpdateCheck,
										onHardRefresh: handleHardRefreshAll,
										isHardRefreshing: refreshPillPhase === "refreshing"
									})
								})
							}),
							isAdmin && visitedTabs.has("admin") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: activeTab === "admin" ? "block" : "hidden",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
									fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabLoadingFallback, {}),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminTab, {})
								})
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					"data-unslop-bottom-nav": "true",
					"aria-label": "Mobile navigation",
					className: `md:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] ca-safe-pb ${isDark ? "bg-[#111214]" : "bg-white dark:bg-[var(--dark-surface)]"}`,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: `h-16 grid items-center px-0.5 ${visibleTabs.length === 6 ? "grid-cols-6" : "grid-cols-5"}`,
						children: visibleTabs.map((tab) => {
							const Icon = tab.icon;
							const active = activeTab === tab.key;
							const showNewBadge = tab.key === "calls" && unseenNewCallIds.length > 0 && activeTab !== "calls";
							const showAdminUnreadBadge = tab.key === "admin" && unreadAdminSupportCount > 0 && activeTab !== "admin";
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => handleSwitchTab(tab.key),
								className: `relative h-14 min-w-0 px-0.5 flex flex-col items-center justify-center gap-1 rounded-xl transition-colors ${active ? "text-[#FF6A00]" : "text-[#4B5563] dark:text-[var(--dark-text-secondary)]"}`,
								children: [
									active && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										"aria-hidden": "true",
										className: "pointer-events-none absolute top-0 left-2.5 right-2.5 h-[3px] max-h-[3px] rounded-full bg-[#FF6A00]"
									}),
									showNewBadge && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "pointer-events-none absolute top-1.5 right-1.5 px-1 py-[1px] rounded bg-[#FF6A00] text-white text-[8px] font-bold uppercase tracking-wider leading-none",
										children: "NEW"
									}),
									showAdminUnreadBadge && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "pointer-events-none absolute top-1.5 right-1.5 min-w-[16px] px-1 py-[1px] rounded bg-[#FF6A00] text-white text-[9px] font-mono font-bold tabular-nums leading-none text-center",
										children: unreadAdminSupportCount
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
										size: 18,
										className: "shrink-0"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `${visibleTabs.length === 6 ? "text-[9px] tracking-tight" : "text-[10px]"} font-semibold leading-none whitespace-nowrap max-w-full`,
										children: tab.label
									})
								]
							}, tab.key);
						})
					})
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_react.Suspense, {
			fallback: null,
			children: [
				detailCall && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CallDetailModal, {
					call: detailCall,
					isFavorite: favorites.has(detailCall.number),
					onToggleFavorite: () => toggleFavorite(detailCall.number),
					onClose: () => setDetailId(null),
					onSave: (patch, options) => {
						patchCall(detailCall.id, patch, options);
						showNotice("Saved.");
					},
					onDelete: () => {
						removeCall(detailCall.id);
						setDetailId(null);
						showNotice("Call deleted.");
					},
					onCallBack: () => handleCallBack(detailCall.number),
					onOpenContact: handleSelectContact
				}),
				(manualMilestone || pendingMilestoneCelebration) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactMilestoneModal, {
					milestone: manualMilestone ?? pendingMilestoneCelebration,
					onClose: () => {
						if (manualMilestone) setManualMilestone(null);
						else if (pendingMilestoneCelebration) markContactMilestoneCelebrated(pendingMilestoneCelebration.id);
					}
				}),
				remindersOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RemindersModal, {
					open: remindersOpen,
					onClose: () => setRemindersOpen(false),
					onCallBack: (number) => {
						setRemindersOpen(false);
						handleCallBack(number);
					},
					onSelectContact: handleSelectContact,
					initialCategory: remindersInitialCategory
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WishComposerModal, {}),
				guideOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppGuideModal, {
					open: guideOpen,
					onClose: handleCloseGuide
				}),
				whatsNewOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsNewModal, {
					open: whatsNewOpen,
					onClose: handleCloseWhatsNew,
					onOpenGuide: handleOpenGuide
				}),
				androidSetupOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AndroidPermissionsModal, {
					open: androidSetupOpen,
					onClose: () => setAndroidSetupOpen(false),
					onCompleted: () => {
						try {
							localStorage.setItem(ANDROID_SETUP_SEEN_KEY, "1");
						} catch {}
						syncPhoneCalls({ fullResync: false });
						syncPhoneContacts();
					}
				}),
				updateNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UpdateNoticeModal, {
					update: updateNotice,
					onDismiss: handleDismissUpdate
				}),
				helpSupportOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HelpSupportModal, {
					open: helpSupportOpen,
					initialTab: helpSupportTab,
					onClose: () => setHelpSupportOpen(false),
					onNavigate: handleHelpNavigate
				})
			]
		}),
		selectedContactNumber && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
			fallback: null,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactDetailModal, {
				contactNumber: selectedContactNumber,
				onClose: () => setSelectedContactNumber(null),
				onSelectCall: (call) => {
					setSelectedContactNumber(null);
					handleSelectCall(call);
				},
				onCallBack: handleCallBack,
				onOpenContact: handleSelectContact,
				onShareMilestone: (m) => {
					setSelectedContactNumber(null);
					setManualMilestone(m);
				}
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProfileEditModal, {
			open: profileEditOpen,
			onClose: () => setProfileEditOpen(false)
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProfileSetupModal, {
			open: profileSetupOpen,
			onComplete: handleCompleteProfileSetup
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BroadcastPopupModal, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NotificationPopToast, {
			item: popNotifications[0] ?? null,
			onDismiss: dismissPopNotification,
			onAction: (item) => {
				dismissPopNotification(item.id);
				if (item.kind === "inbox-user") handleOpenHelpSupport("admin");
				else if (item.kind === "inbox-admin") {
					setPendingAdminChatThreadUid(item.threadUid ?? null);
					handleSwitchTab("admin");
				} else if (item.kind === "holiday") {
					setDetailId(null);
					setSelectedContactNumber(null);
					setRemindersInitialCategory("wishes");
					setRemindersOpen(true);
				} else if (item.kind === "morning-summary") {
					setDetailId(null);
					setSelectedContactNumber(null);
					setRemindersOpen(false);
					setAnalyticsLaunchRequest({
						range: "yesterday",
						highlight: true,
						nonce: Date.now()
					});
					handleSwitchTab("analytics");
				}
			}
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OfflineIndicator, {
			isOfflineOverride: syncStatus === "offline",
			onRetry: () => void handleHardRefreshAll(),
			reconnecting: refreshPillPhase === "refreshing"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: refreshPillPhase !== "idle" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
			role: "status",
			"aria-live": "polite",
			initial: prefersReducedMotion ? { opacity: 0 } : {
				opacity: 0,
				y: -10,
				scale: .96
			},
			animate: prefersReducedMotion ? { opacity: 1 } : {
				opacity: 1,
				y: 0,
				scale: 1
			},
			exit: prefersReducedMotion ? { opacity: 0 } : {
				opacity: 0,
				y: -8,
				scale: .96
			},
			transition: {
				duration: .14,
				ease: [
					.16,
					1,
					.3,
					1
				]
			},
			className: "fixed top-[calc(4rem+var(--ca-inset-top))] md:top-4 left-1/2 -translate-x-1/2 z-50 pointer-events-none",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "inline-flex items-center gap-1.5 rounded-full bg-white dark:bg-[var(--dark-elevated)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-1.5 text-[11px] font-semibold text-[#08246B] dark:text-white shadow-md",
				children: refreshPillPhase === "refreshing" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
					size: 12,
					className: "text-[#FF6A00] animate-spin shrink-0"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Refreshing..." })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
					size: 12,
					className: "text-[#10B981] shrink-0"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Refreshed!" })] })
			})
		}, "global-refresh-status-pill") }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: authPromptMode !== "closed" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
			initial: { opacity: 0 },
			animate: { opacity: 1 },
			exit: { opacity: 0 },
			transition: { duration: prefersReducedMotion ? .1 : .16 },
			onClick: closeAuthPrompt,
			className: "fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 ca-safe-pt ca-safe-pb overflow-y-auto overscroll-contain",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				initial: prefersReducedMotion ? { opacity: 0 } : {
					opacity: 0,
					y: 12,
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
				className: "w-full max-w-[408px] my-auto flex justify-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthForm, {
					allowGuest: false,
					initialMode: authPromptMode === "signup" ? "signup" : "signin",
					reason: authPromptReason,
					onClose: closeAuthPrompt,
					onOpenGuide: () => {
						closeAuthPrompt();
						setGuideOpen(true);
					}
				})
			})
		}, "auth-prompt-modal") }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DiscardChangesModal, { prompt: discardPrompt }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: notice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
			role: "alert",
			initial: prefersReducedMotion ? { opacity: 0 } : {
				opacity: 0,
				y: 10,
				scale: .96
			},
			animate: prefersReducedMotion ? { opacity: 1 } : {
				opacity: 1,
				y: 0,
				scale: 1
			},
			exit: prefersReducedMotion ? { opacity: 0 } : {
				opacity: 0,
				y: 8,
				scale: .96
			},
			transition: { duration: .16 },
			className: "fixed bottom-[calc(5rem+var(--ca-inset-bottom))] md:bottom-6 left-1/2 -translate-x-1/2 z-50 pointer-events-none max-w-[calc(100vw-2rem)]",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-unslop-toast": "true",
				className: "inline-flex items-center gap-2 rounded-2xl bg-white dark:bg-[var(--dark-elevated)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3.5 py-2 text-xs font-medium text-[#08246B] dark:text-white shadow-md",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					"data-unslop-toast-dot": "true",
					className: "w-1.5 h-1.5 rounded-full bg-[#FF6A00] shrink-0"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "leading-snug break-words",
					children: notice
				})]
			})
		}) })
	] });
}
function App() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorBoundary, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CallsProvider, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VersionSwitcherBar, {})] }) });
}
// src/main.tsx
try {
	initDesignVersion();
	const rootEl = document.getElementById("root");
	if (!rootEl) throw new Error("Missing #root element");
	(0, import_client.createRoot)(rootEl).render(/* @__PURE__ */ (0, import_jsx_runtime.jsx)(App, {}));
	window.__markAppMounted?.();
} catch (err) {
	window.__reportBootError?.(err);
	throw err;
}
if (typeof window !== "undefined" && !isNativeCapacitor() && (window.location.protocol === "https:" || window.location.protocol === "http:") && "serviceWorker" in navigator) __vitePreload(async () => {
	const { registerSW } = await import("./virtual_pwa-register-B-jdpD_s.js");
	return { registerSW };
}, []).then(({ registerSW }) => {
	registerSW({ immediate: false });
}).catch(() => {});
export { ContactAvatar as A, PrivacyPolicyModal as B, setDesignVersion as C, QuickReplyModal as D, SimpleScheduleTimePicker as E, BroadcastBanners as F, BroadcastRibbonCard as I, BroadcastTickerCard as L, CategoryPanel as M, CategoryTabs as N, ImportPreviewModal as O, BroadcastBannerCard as P, FlaticonIcon as R, __vitePreload as S, QuickScheduleModal as T, BrandLogo as V, Encoding as _, setSupportThreadStatus as a, registerPlugin as b, subscribeUserSupportThread as c, callsToHtmlReport as d, downloadTextFile as f, Directory as g, Filesystem as h, sendUserSupportMessage as i, CarrierUssdModal as j, CustomSelect as k, buildVersionedBackupJson as l, shareContactVcard as m, markThreadReadByUser as n, subscribeAdminSupportThreads as o, saveAndShareBytes as p, sendAdminSupportReply as r, subscribeSupportMessages as s, markThreadReadByAdmin as t, callsToCsv as u, WebPlugin as v, useDesignVersion as w, DarkModeToggle as x, buildRequestInit as y, AuthForm as z };
