import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { En as require_react, Gt as Copy, V as RotateCcw, dn as Cake, lt as MessageSquare, n as X, pn as BookmarkCheck, rn as Check, ut as MessageCircle, wt as Instagram, y as TriangleAlert, z as Send } from "./vendor-icons-B_cDp4zM.js";
import { p as require_react_dom } from "./vendor-recharts-B9g5bEKa.js";
import { t as Share } from "./esm-BBDW_Ahq.js";
import { n as AnimatePresence, t as useReducedMotion } from "./use-reduced-motion-DomjTKOp.js";
import { f as require_jsx_runtime, t as motion } from "./vendor-motion-B5ZiYs55.js";
import { D as FlaticonIcon, _ as CustomSelect } from "./index-Bw7BIser.js";
import { r as useBackHandler } from "./backNavigation-lj1lO847.js";
import { It as toWhatsAppPhoneDigits, Kt as isNativeCapacitor, P as getContactKey, Rt as getInstalledMessagingApps, bt as getHolidaysInGregorianYearOrUpcoming, gt as getDefaultWishTemplate, n as useCalls, rn as triggerHaptic, ut as OTHER_WISH_PRESETS, xt as resolveWishTemplatePlaceholders } from "./CallsContext-lI8Ir9lj.js";
import { t as useLockBodyScroll } from "./useLockBodyScroll-DTQw-sNe.js";
// src/lib/smsUtils.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_react_dom = require_react_dom();
var GSM7_BASIC_CHARS = /* @__PURE__ */ new Set([
	"@",
	"£",
	"$",
	"¥",
	"è",
	"é",
	"ù",
	"ì",
	"ò",
	"Ç",
	"\n",
	"Ø",
	"ø",
	"\r",
	"Å",
	"å",
	"Δ",
	"_",
	"Φ",
	"Γ",
	"Λ",
	"Ω",
	"Π",
	"Ψ",
	"Σ",
	"Θ",
	"Ξ",
	"Æ",
	"æ",
	"ß",
	"É",
	" ",
	"!",
	"\"",
	"#",
	"¤",
	"%",
	"&",
	"'",
	"(",
	")",
	"*",
	"+",
	",",
	"-",
	".",
	"/",
	"0",
	"1",
	"2",
	"3",
	"4",
	"5",
	"6",
	"7",
	"8",
	"9",
	":",
	";",
	"<",
	"=",
	">",
	"?",
	"¡",
	"A",
	"B",
	"C",
	"D",
	"E",
	"F",
	"G",
	"H",
	"I",
	"J",
	"K",
	"L",
	"M",
	"N",
	"O",
	"P",
	"Q",
	"R",
	"S",
	"T",
	"U",
	"V",
	"W",
	"X",
	"Y",
	"Z",
	"Ä",
	"Ö",
	"Ñ",
	"Ü",
	"§",
	"¿",
	"a",
	"b",
	"c",
	"d",
	"e",
	"f",
	"g",
	"h",
	"i",
	"j",
	"k",
	"l",
	"m",
	"n",
	"o",
	"p",
	"q",
	"r",
	"s",
	"t",
	"u",
	"v",
	"w",
	"x",
	"y",
	"z",
	"ä",
	"ö",
	"ñ",
	"ü",
	"à"
]);
var GSM7_EXT_CHARS = /* @__PURE__ */ new Set([
	"^",
	"{",
	"}",
	"\\",
	"[",
	"~",
	"]",
	"|",
	"€"
]);
function measureSmsLength(text) {
	if (!text) return {
		charCount: 0,
		encoding: "GSM-7",
		smsSegments: 0,
		charsPerSegment: 160,
		remainingInSegment: 160,
		isMultiSmsUnicode: false
	};
	let isGsm7 = true;
	let gsm7Septets = 0;
	for (let i = 0; i < text.length; i += 1) {
		const ch = text[i];
		if (GSM7_BASIC_CHARS.has(ch)) gsm7Septets += 1;
		else if (GSM7_EXT_CHARS.has(ch)) gsm7Septets += 2;
		else {
			isGsm7 = false;
			break;
		}
	}
	if (isGsm7) {
		const singleLimit = 160;
		const concatLimit = 153;
		const smsSegments = gsm7Septets <= singleLimit ? 1 : Math.ceil(gsm7Septets / concatLimit);
		const charsPerSegment = smsSegments <= 1 ? singleLimit : concatLimit;
		const maxForSegments = smsSegments * charsPerSegment;
		return {
			charCount: gsm7Septets,
			encoding: "GSM-7",
			smsSegments,
			charsPerSegment,
			remainingInSegment: Math.max(0, maxForSegments - gsm7Septets),
			isMultiSmsUnicode: false
		};
	}
	const ucs2Units = text.length;
	const singleLimit = 70;
	const concatLimit = 67;
	const smsSegments = ucs2Units <= singleLimit ? 1 : Math.ceil(ucs2Units / concatLimit);
	const charsPerSegment = smsSegments <= 1 ? singleLimit : concatLimit;
	const maxForSegments = smsSegments * charsPerSegment;
	return {
		charCount: ucs2Units,
		encoding: "UCS-2",
		smsSegments,
		charsPerSegment,
		remainingInSegment: Math.max(0, maxForSegments - ucs2Units),
		isMultiSmsUnicode: smsSegments > 1
	};
}
// src/components/WishComposerModal.tsx
var import_jsx_runtime = require_jsx_runtime();
function getTemplateCategory(tag) {
	const lower = (tag ?? "").trim().toLowerCase();
	if (lower.includes("family")) return "family";
	if (lower.includes("business") || lower.includes("work") || lower.includes("coworker")) return "business";
	return "general";
}
function buildTemplateKey(category, tag, lang, otherPreset) {
	if (category === "other" && otherPreset) return `other:${otherPreset}:${getTemplateCategory(tag)}:${lang}`;
	return `${category}:${getTemplateCategory(tag)}:${lang}`;
}
function getInitials(name) {
	const clean = name.trim();
	if (!clean) return "?";
	const words = clean.split(/\s+/).filter(Boolean);
	if (words.length >= 2) return `${words[0][0] ?? ""}${words[1][0] ?? ""}`.toUpperCase();
	return clean.slice(0, 2).toUpperCase();
}
function toComposerCategory(t) {
	if (t === "birthday") return "birthday";
	if (t === "holiday") return "holiday";
	return "other";
}
function WishComposerModal() {
	const { wishComposerRequest, closeWishComposer, calendarPrefs, wishTemplates, sentWishes, contacts, saveWishTemplate, recordWishOpened, recordQuietReconnect, showNotice } = useCalls();
	const isOpen = Boolean(wishComposerRequest);
	useLockBodyScroll(isOpen);
	const prefersReducedMotion = useReducedMotion();
	const [lang, setLang] = (0, import_react.useState)(calendarPrefs.defaultLang);
	const [category, setCategory] = (0, import_react.useState)("holiday");
	const [selectedHolidayUid, setSelectedHolidayUid] = (0, import_react.useState)("");
	const [otherPreset, setOtherPreset] = (0, import_react.useState)("greeting");
	const [customOccasionTitle, setCustomOccasionTitle] = (0, import_react.useState)("");
	const [message, setMessage] = (0, import_react.useState)("");
	const [baselineMessage, setBaselineMessage] = (0, import_react.useState)("");
	const [isDirty, setIsDirty] = (0, import_react.useState)(false);
	const [confirmDiscardOpen, setConfirmDiscardOpen] = (0, import_react.useState)(false);
	const [copiedBanner, setCopiedBanner] = (0, import_react.useState)(null);
	const [savedTemplateFeedback, setSavedTemplateFeedback] = (0, import_react.useState)(false);
	const [installedApps, setInstalledApps] = (0, import_react.useState)({
		whatsapp: true,
		telegram: true,
		instagram: true
	});
	const currentYear = (/* @__PURE__ */ new Date()).getFullYear();
	const holidays = (0, import_react.useMemo)(() => getHolidaysInGregorianYearOrUpcoming(/* @__PURE__ */ new Date(), 366, lang), [lang]);
	const holidayUid = (h) => `${h.key}-${h.ethiopian.year}-${h.ethiopian.month}-${h.ethiopian.day}`;
	const activeHoliday = (0, import_react.useMemo)(() => holidays.find((h) => holidayUid(h) === selectedHolidayUid) ?? holidays[0] ?? null, [holidays, selectedHolidayUid]);
	const contactKey = (0, import_react.useMemo)(() => {
		if (!wishComposerRequest) return "";
		return wishComposerRequest.contactKey || getContactKey(wishComposerRequest.contactNumber);
	}, [wishComposerRequest]);
	const matchedProfile = contactKey ? contacts[contactKey] : void 0;
	const resolvedTag = wishComposerRequest?.tag || matchedProfile?.tag || "";
	const telegramUsername = wishComposerRequest?.telegramUsername || matchedProfile?.telegramUsername || "";
	const instagramUsername = wishComposerRequest?.instagramUsername || matchedProfile?.instagramUsername || "";
	const activeOtherMeta = (0, import_react.useMemo)(() => OTHER_WISH_PRESETS.find((p) => p.key === otherPreset) ?? OTHER_WISH_PRESETS[0], [otherPreset]);
	const effectiveOccasionName = (0, import_react.useMemo)(() => {
		if (category === "holiday") return activeHoliday?.name || wishComposerRequest?.occasionName || "Holiday";
		if (category === "birthday") return wishComposerRequest?.occasionType === "birthday" && wishComposerRequest.occasionName ? wishComposerRequest.occasionName : "Birthday";
		if (otherPreset === "custom") return customOccasionTitle.trim() || (lang === "amharic" ? activeOtherMeta.occasionAm : activeOtherMeta.occasionEn);
		return lang === "amharic" ? activeOtherMeta.occasionAm : activeOtherMeta.occasionEn;
	}, [
		activeHoliday,
		activeOtherMeta,
		category,
		customOccasionTitle,
		lang,
		otherPreset,
		wishComposerRequest
	]);
	const effectiveOccasionKey = (0, import_react.useMemo)(() => {
		if (category === "holiday") return activeHoliday?.key || wishComposerRequest?.occasionKey || "holiday";
		if (category === "birthday") return wishComposerRequest?.occasionType === "birthday" ? wishComposerRequest.occasionKey : `bday-${contactKey || "wish"}`;
		if (otherPreset === "checkin" && wishComposerRequest?.occasionType === "reconnect") return wishComposerRequest.occasionKey;
		return `other:${otherPreset}`;
	}, [
		activeHoliday,
		category,
		contactKey,
		otherPreset,
		wishComposerRequest
	]);
	const templateKey = (0, import_react.useMemo)(() => {
		if (!wishComposerRequest) return "";
		return buildTemplateKey(category, resolvedTag, lang, category === "other" ? otherPreset : void 0);
	}, [
		wishComposerRequest,
		category,
		resolvedTag,
		lang,
		otherPreset
	]);
	const resolveAutoText = (0, import_react.useCallback)((opts) => {
		if (!wishComposerRequest) return "";
		const { targetCategory, targetLang, targetHolidayName, targetOtherPreset = "greeting", targetCustomTitle = "", preferExplicitInitial = false } = opts;
		const key = buildTemplateKey(targetCategory, resolvedTag, targetLang, targetCategory === "other" ? targetOtherPreset : void 0);
		const savedTpl = wishTemplates[key];
		const occasionLabel = targetCategory === "holiday" ? targetHolidayName || "Holiday" : targetCategory === "birthday" ? wishComposerRequest.occasionType === "birthday" && wishComposerRequest.occasionName ? wishComposerRequest.occasionName : "Birthday" : targetOtherPreset === "custom" && targetCustomTitle.trim() ? targetCustomTitle.trim() : (() => {
			const p = OTHER_WISH_PRESETS.find((x) => x.key === targetOtherPreset) ?? OTHER_WISH_PRESETS[0];
			return targetLang === "amharic" ? p.occasionAm : p.occasionEn;
		})();
		const tpl = savedTpl || (preferExplicitInitial && wishComposerRequest.initialText?.trim() ? wishComposerRequest.initialText.trim() : getDefaultWishTemplate({
			occasionType: targetCategory,
			tag: resolvedTag,
			lang: targetLang,
			otherPreset: targetOtherPreset
		}));
		return resolveWishTemplatePlaceholders(tpl, {
			name: wishComposerRequest.contactName,
			occasion: occasionLabel
		});
	}, [
		resolvedTag,
		wishComposerRequest,
		wishTemplates
	]);
	(0, import_react.useEffect)(() => {
		if (!wishComposerRequest) return;
		const startLang = calendarPrefs.defaultLang;
		const startCat = toComposerCategory(wishComposerRequest.occasionType);
		const startOtherPreset = wishComposerRequest.occasionType === "reconnect" ? "checkin" : "greeting";
		const langHolidays = getHolidaysInGregorianYearOrUpcoming(/* @__PURE__ */ new Date(), 366, startLang);
		const matchedHoliday = langHolidays.find((h) => h.key === wishComposerRequest.occasionKey || h.name.toLowerCase() === wishComposerRequest.occasionName.toLowerCase()) ?? langHolidays[0];
		setLang(startLang);
		setCategory(startCat);
		setSelectedHolidayUid(matchedHoliday ? holidayUid(matchedHoliday) : "");
		setOtherPreset(startOtherPreset);
		setCustomOccasionTitle("");
		const initial = resolveAutoText({
			targetCategory: startCat,
			targetLang: startLang,
			targetHolidayName: matchedHoliday?.name ?? wishComposerRequest.occasionName,
			targetOtherPreset: startOtherPreset,
			preferExplicitInitial: true
		});
		setMessage(initial);
		setBaselineMessage(initial);
		setIsDirty(false);
		setConfirmDiscardOpen(false);
		setCopiedBanner(null);
		setSavedTemplateFeedback(false);
		if (isNativeCapacitor()) getInstalledMessagingApps().then(setInstalledApps);
		else setInstalledApps({
			whatsapp: true,
			telegram: true,
			instagram: true
		});
	}, [wishComposerRequest]);
	const requestClose = (0, import_react.useCallback)(() => {
		if (isDirty) {
			setConfirmDiscardOpen(true);
			return;
		}
		closeWishComposer();
	}, [closeWishComposer, isDirty]);
	(0, import_react.useEffect)(() => {
		if (!isOpen) return;
		const onKey = (e) => {
			if (e.key === "Escape") {
				if (confirmDiscardOpen) setConfirmDiscardOpen(false);
				else requestClose();
			}
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [
		confirmDiscardOpen,
		isOpen,
		requestClose
	]);
	useBackHandler({
		id: "wish-composer-modal",
		active: isOpen,
		priority: 72,
		onBack: closeWishComposer,
		hasUnsavedChanges: () => isDirty,
		unsavedMessage: "Discard your edited wish message?"
	});
	const handleCategoryChange = (nextCat) => {
		if (nextCat === category) return;
		triggerHaptic("tap");
		setCategory(nextCat);
		const nextText = resolveAutoText({
			targetCategory: nextCat,
			targetLang: lang,
			targetHolidayName: activeHoliday?.name,
			targetOtherPreset: otherPreset,
			targetCustomTitle: customOccasionTitle
		});
		setMessage(nextText);
		setBaselineMessage(nextText);
		setIsDirty(false);
	};
	const handleHolidayChange = (uid) => {
		triggerHaptic("tap");
		setSelectedHolidayUid(uid);
		const found = holidays.find((h) => holidayUid(h) === uid);
		const nextText = resolveAutoText({
			targetCategory: "holiday",
			targetLang: lang,
			targetHolidayName: found?.name ?? "Holiday"
		});
		setMessage(nextText);
		setBaselineMessage(nextText);
		setIsDirty(false);
	};
	const handleOtherPresetChange = (presetKey) => {
		triggerHaptic("tap");
		setOtherPreset(presetKey);
		const nextText = resolveAutoText({
			targetCategory: "other",
			targetLang: lang,
			targetOtherPreset: presetKey,
			targetCustomTitle: customOccasionTitle
		});
		setMessage(nextText);
		setBaselineMessage(nextText);
		setIsDirty(false);
	};
	const handleCustomTitleChange = (title) => {
		setCustomOccasionTitle(title);
		if (!isDirty && category === "other" && otherPreset === "custom") {
			const nextText = resolveAutoText({
				targetCategory: "other",
				targetLang: lang,
				targetOtherPreset: "custom",
				targetCustomTitle: title
			});
			setMessage(nextText);
			setBaselineMessage(nextText);
		}
	};
	const handleLangChange = (nextLang) => {
		if (nextLang === lang) return;
		triggerHaptic("tap");
		setLang(nextLang);
		const nextHolidays = getHolidaysInGregorianYearOrUpcoming(/* @__PURE__ */ new Date(), 366, nextLang);
		const matched = (activeHoliday ? nextHolidays.find((h) => h.key === activeHoliday.key) : void 0) ?? nextHolidays[0];
		if (matched) setSelectedHolidayUid(holidayUid(matched));
		if (!isDirty) {
			const nextText = resolveAutoText({
				targetCategory: category,
				targetLang: nextLang,
				targetHolidayName: matched?.name ?? activeHoliday?.name,
				targetOtherPreset: otherPreset,
				targetCustomTitle: customOccasionTitle
			});
			setMessage(nextText);
			setBaselineMessage(nextText);
		}
	};
	const handleResetTemplate = () => {
		if (!wishComposerRequest) return;
		triggerHaptic("tap");
		const resetText = resolveWishTemplatePlaceholders(getDefaultWishTemplate({
			occasionType: category,
			tag: resolvedTag,
			lang,
			otherPreset
		}), {
			name: wishComposerRequest.contactName,
			occasion: effectiveOccasionName
		});
		setMessage(resetText);
		setBaselineMessage(resetText);
		setIsDirty(false);
	};
	const handleSaveTemplate = () => {
		if (!wishComposerRequest || !templateKey || !message.trim()) return;
		const nameClean = wishComposerRequest.contactName.trim();
		const firstName = nameClean.split(/\s+/)[0] || "";
		const occasionClean = effectiveOccasionName.trim();
		let tokenized = message.trim();
		if (nameClean) tokenized = tokenized.split(nameClean).join("{name}");
		if (firstName && firstName.length >= 2 && firstName !== nameClean) tokenized = tokenized.split(firstName).join("{name}");
		if (occasionClean && occasionClean.length >= 2) tokenized = tokenized.split(occasionClean).join("{occasion}");
		saveWishTemplate(templateKey, tokenized);
		setSavedTemplateFeedback(true);
		setBaselineMessage(message);
		setIsDirty(false);
		window.setTimeout(() => setSavedTemplateFeedback(false), 2200);
	};
	const existingWishThisYear = (0, import_react.useMemo)(() => {
		if (!wishComposerRequest || !contactKey) return null;
		return sentWishes.find((w) => w.contactKey === contactKey && w.occasionKey === effectiveOccasionKey && w.year === currentYear) ?? null;
	}, [
		contactKey,
		currentYear,
		effectiveOccasionKey,
		sentWishes,
		wishComposerRequest
	]);
	const smsStats = (0, import_react.useMemo)(() => measureSmsLength(message), [message]);
	const waDigits = wishComposerRequest ? toWhatsAppPhoneDigits(wishComposerRequest.contactNumber) : "";
	const hasSavedCustomTemplate = Boolean(templateKey && wishTemplates[templateKey]);
	const finalizeChannelTap = (channel) => {
		if (!wishComposerRequest) return;
		const wishRes = recordWishOpened({
			contactKey,
			occasionKey: effectiveOccasionKey,
			year: currentYear,
			channel,
			occasionName: effectiveOccasionName,
			contactName: wishComposerRequest.contactName
		});
		let reconnectAward = 0;
		if (wishComposerRequest.occasionType === "reconnect" || category === "other" && otherPreset === "checkin") reconnectAward = recordQuietReconnect(contactKey, wishComposerRequest.contactName).awardedPoints;
		const totalAward = wishRes.awardedPoints + reconnectAward;
		if (totalAward > 0) showNotice(`+${totalAward} pts earned!`, "success");
	};
	const copyToClipboard = async (text) => {
		try {
			await navigator.clipboard.writeText(text);
			return true;
		} catch {
			return false;
		}
	};
	const handleSmsSend = () => {
		if (!wishComposerRequest || !message.trim()) return;
		finalizeChannelTap("sms");
		const url = `sms:${wishComposerRequest.contactNumber}?body=${encodeURIComponent(message)}`;
		window.location.href = url;
		closeWishComposer();
	};
	const handleWhatsAppSend = () => {
		if (!wishComposerRequest || !waDigits || !message.trim()) return;
		finalizeChannelTap("whatsapp");
		const url = `https://wa.me/${waDigits}?text=${encodeURIComponent(message)}`;
		window.open(url, "_blank", "noopener,noreferrer");
		closeWishComposer();
	};
	const handleTelegramSend = async () => {
		if (!wishComposerRequest || !message.trim()) return;
		finalizeChannelTap("telegram");
		await copyToClipboard(message);
		if (telegramUsername) {
			setCopiedBanner("Text copied, paste it in the chat");
			window.open(`https://t.me/${telegramUsername}`, "_blank", "noopener,noreferrer");
			return;
		}
		if (isNativeCapacitor()) try {
			await Share.share({
				title: effectiveOccasionName,
				text: message,
				dialogTitle: "Share wish via Telegram"
			});
			return;
		} catch {}
		setCopiedBanner("Text copied, paste it in the chat");
		showNotice("Wish text copied — open Telegram and paste it in chat.");
	};
	const handleInstagramSend = async () => {
		if (!wishComposerRequest || !message.trim()) return;
		finalizeChannelTap("instagram");
		await copyToClipboard(message);
		setCopiedBanner("Text copied, paste it in the chat");
		if (instagramUsername) {
			window.open(`https://ig.me/m/${instagramUsername}`, "_blank", "noopener,noreferrer");
			return;
		}
		if (isNativeCapacitor()) try {
			await Share.share({
				title: effectiveOccasionName,
				text: message,
				dialogTitle: "Share wish via Instagram"
			});
			return;
		} catch {}
		showNotice("Text copied, paste it in the chat.");
	};
	const handleCopyOnly = async () => {
		if (!wishComposerRequest || !message.trim()) return;
		const ok = await copyToClipboard(message);
		finalizeChannelTap("copy");
		if (ok) {
			setCopiedBanner("Wish copied to clipboard!");
			showNotice(`Copied message for ${wishComposerRequest.contactName}.`, "success");
		} else showNotice("Clipboard unavailable in this browser.", "warning");
	};
	const modalContent = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: wishComposerRequest && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		initial: { opacity: 0 },
		animate: { opacity: 1 },
		exit: { opacity: 0 },
		transition: { duration: prefersReducedMotion ? .1 : .18 },
		className: "fixed inset-0 z-[70] flex items-end sm:items-center justify-center bg-[#08246B]/50 dark:bg-black/75 backdrop-blur-sm p-0 sm:p-4 overscroll-contain",
		onClick: requestClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
			initial: prefersReducedMotion ? { opacity: 0 } : {
				opacity: 0,
				y: 20,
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
			className: "w-full sm:max-w-lg rounded-t-3xl sm:rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] sm:pb-5 space-y-4 max-h-[92dvh] overflow-y-auto overscroll-contain shadow-2xl",
			onClick: (e) => e.stopPropagation(),
			role: "dialog",
			"aria-modal": "true",
			"aria-label": `Compose wish for ${wishComposerRequest.contactName}`,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3 min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-11 h-11 rounded-2xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0 font-bold text-sm",
							children: getInitials(wishComposerRequest.contactName)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 flex-wrap",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-base font-bold text-[#08246B] dark:text-white leading-snug break-words",
									children: wishComposerRequest.contactName
								}), existingWishThisYear && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1 rounded-md bg-emerald-500/12 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 11 }),
										"Sent · ",
										currentYear
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-words",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono tabular-nums",
										children: wishComposerRequest.contactNumber
									}),
									resolvedTag ? ` · ${resolvedTag}` : "",
									` · ${effectiveOccasionName}`
								]
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: requestClose,
						"aria-label": "Close wish composer",
						className: "min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 18 })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					role: "tablist",
					"aria-label": "Wish occasion type",
					className: "grid grid-cols-3 gap-1 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] p-1 border border-[#DDE4EA] dark:border-[var(--dark-border)]",
					children: [
						{
							key: "holiday",
							label: "Holiday",
							icon: null,
							flaticon: "fi-rr-calendar-star"
						},
						{
							key: "birthday",
							label: "Birthday",
							icon: Cake,
							flaticon: null
						},
						{
							key: "other",
							label: "Other",
							icon: MessageSquare,
							flaticon: null
						}
					].map(({ key, label, icon: Icon, flaticon }) => {
						const active = category === key;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							role: "tab",
							"aria-selected": active,
							onClick: () => handleCategoryChange(key),
							className: `min-h-[40px] px-2.5 py-1.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors ${active ? "bg-[#FF6A00] text-white shadow-sm" : "text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white"}`,
							children: [flaticon ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlaticonIcon, {
								name: flaticon,
								className: "text-[13px] shrink-0"
							}) : Icon && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
								size: 13,
								className: "shrink-0"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label })]
						}, key);
					})
				}),
				category === "holiday" && holidays.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block text-xs font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
						children: "Select holiday"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomSelect, {
						ariaLabel: "Choose Ethiopian holiday",
						value: activeHoliday ? holidayUid(activeHoliday) : "",
						variant: "inset",
						fullWidth: true,
						options: holidays.map((h) => ({
							value: holidayUid(h),
							label: h.name,
							sublabel: h.isToday ? "Today" : `In ${h.daysUntil}d`
						})),
						onChange: handleHolidayChange
					})]
				}),
				category === "other" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap items-center gap-1.5",
						children: OTHER_WISH_PRESETS.map((preset) => {
							const active = otherPreset === preset.key;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => handleOtherPresetChange(preset.key),
								className: `min-h-[34px] px-3 py-1 rounded-xl border text-xs font-semibold whitespace-nowrap transition-colors ${active ? "bg-[#FFF0E6] dark:bg-[#FF6A00]/15 border-[#FF6A00] text-[#FF6A00]" : "bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#08246B] dark:text-white hover:border-[#FF6A00]/70"}`,
								children: preset.label
							}, preset.key);
						})
					}), otherPreset === "custom" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "text",
						value: customOccasionTitle,
						onChange: (e) => handleCustomTitleChange(e.target.value),
						placeholder: "Occasion name (e.g. Graduation, New Baby, Safe Trip)",
						"aria-label": "Custom occasion name",
						className: "w-full min-h-[40px] rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-2 text-xs text-[#08246B] dark:text-white placeholder:text-[#8A93A0] focus:outline-none focus:border-[#FF6A00]"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						role: "tablist",
						"aria-label": "Message language",
						className: "inline-flex rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] p-1 border border-[#DDE4EA] dark:border-[var(--dark-border)]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							role: "tab",
							"aria-selected": lang === "english",
							onClick: () => handleLangChange("english"),
							className: `px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${lang === "english" ? "bg-white dark:bg-[var(--dark-surface)] text-[#08246B] dark:text-white shadow-sm" : "text-[#4B5563] dark:text-[var(--dark-text-secondary)]"}`,
							children: "English"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							role: "tab",
							"aria-selected": lang === "amharic",
							onClick: () => handleLangChange("amharic"),
							className: `px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${lang === "amharic" ? "bg-white dark:bg-[var(--dark-surface)] text-[#08246B] dark:text-white shadow-sm" : "text-[#4B5563] dark:text-[var(--dark-text-secondary)]"}`,
							children: "አማርኛ"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: handleResetTemplate,
							className: "inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)]",
							title: "Restore default message template",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { size: 13 }), "Default"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: handleSaveTemplate,
							disabled: !message.trim(),
							className: "inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] disabled:opacity-50",
							children: savedTemplateFeedback ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
								size: 13,
								className: "text-emerald-600"
							}), "Saved"] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookmarkCheck, {
								size: 13,
								className: "text-[#FF6A00]"
							}), "Save template"] })
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-1 font-medium",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlaticonIcon, {
									name: "fi-rr-envelope-heart",
									className: "text-[12px] text-[#FF6A00]"
								}), hasSavedCustomTemplate ? "Using your saved template" : "Default text · edit freely"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-mono tabular-nums",
								children: [
									smsStats.charCount,
									" chars · ",
									smsStats.smsSegments,
									" SMS (",
									smsStats.encoding,
									")"
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							rows: 4,
							value: message,
							onChange: (e) => {
								const nextVal = e.target.value;
								setMessage(nextVal);
								setIsDirty(nextVal !== baselineMessage);
							},
							placeholder: "Write or edit your wish message...",
							className: "w-full rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3.5 py-3 text-sm text-[#08246B] dark:text-white leading-relaxed resize-y focus:outline-none focus:border-[#FF6A00]"
						}),
						smsStats.isMultiSmsUnicode && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-2 rounded-xl border border-amber-500/35 bg-amber-500/10 px-3 py-2 text-xs text-amber-800 dark:text-amber-300",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
								size: 15,
								className: "shrink-0 mt-0.5"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								"Unicode / Amharic SMS splits at 67 chars per part. Sending as SMS will use",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [smsStats.smsSegments, " SMS segments"] }),
								" (",
								smsStats.remainingInSegment,
								" ",
								"chars left in current segment)."
							] })]
						}),
						copiedBanner && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-3 py-2 text-xs font-medium text-emerald-700 dark:text-emerald-300",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
								size: 14,
								className: "shrink-0"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: copiedBanner })]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
							children: "Choose how to send (+5 pts once per occasion/year)"
						}), (telegramUsername || instagramUsername) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[10px] font-mono text-[#8A93A0] dark:text-[var(--dark-text-muted)] break-all leading-snug",
							children: [telegramUsername ? `TG @${telegramUsername}` : "", instagramUsername ? `IG @${instagramUsername}` : ""].filter(Boolean).join(" · ")
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1.5 w-full",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: handleSmsSend,
								disabled: !message.trim(),
								title: "Send via SMS",
								"aria-label": "Send via SMS",
								className: "flex-1 sm:flex-none sm:w-[74px] min-w-0 min-h-[44px] px-1 py-1.5 rounded-lg bg-[#FF6A00] hover:bg-[#E65F00] text-white text-[9.5px] sm:text-[10px] font-semibold flex flex-col items-center justify-center gap-1 disabled:opacity-50 transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, {
									size: 15,
									className: "shrink-0"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "leading-none whitespace-nowrap",
									children: "SMS"
								})]
							}),
							installedApps.whatsapp && waDigits && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: handleWhatsAppSend,
								disabled: !message.trim(),
								title: "Send via WhatsApp",
								"aria-label": "Send via WhatsApp",
								className: "flex-1 sm:flex-none sm:w-[74px] min-w-0 min-h-[44px] px-1 py-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/12 hover:bg-emerald-500/20 text-[9.5px] sm:text-[10px] font-semibold text-emerald-700 dark:text-emerald-300 flex flex-col items-center justify-center gap-1 disabled:opacity-50 transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, {
									size: 15,
									className: "shrink-0"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "leading-none whitespace-nowrap",
									children: "WhatsApp"
								})]
							}),
							installedApps.telegram && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => void handleTelegramSend(),
								disabled: !message.trim(),
								title: telegramUsername ? `Telegram (@${telegramUsername})` : "Send via Telegram",
								"aria-label": telegramUsername ? `Telegram (@${telegramUsername})` : "Send via Telegram",
								className: "flex-1 sm:flex-none sm:w-[74px] min-w-0 min-h-[44px] px-1 py-1.5 rounded-lg border border-sky-500/40 bg-sky-500/10 hover:bg-sky-500/20 text-[9.5px] sm:text-[10px] font-semibold text-sky-700 dark:text-sky-300 flex flex-col items-center justify-center gap-1 disabled:opacity-50 transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, {
									size: 15,
									className: "shrink-0"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "leading-none whitespace-nowrap",
									children: "Telegram"
								})]
							}),
							installedApps.instagram && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => void handleInstagramSend(),
								disabled: !message.trim(),
								title: instagramUsername ? `Instagram (@${instagramUsername})` : "Send via Instagram",
								"aria-label": instagramUsername ? `Instagram (@${instagramUsername})` : "Send via Instagram",
								className: "flex-1 sm:flex-none sm:w-[74px] min-w-0 min-h-[44px] px-1 py-1.5 rounded-lg border border-pink-500/40 bg-pink-500/10 hover:bg-pink-500/20 text-[9.5px] sm:text-[10px] font-semibold text-pink-700 dark:text-pink-300 flex flex-col items-center justify-center gap-1 disabled:opacity-50 transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Instagram, {
									size: 15,
									className: "shrink-0"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "leading-none whitespace-nowrap",
									children: "Instagram"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => void handleCopyOnly(),
								disabled: !message.trim(),
								title: "Copy wish text",
								"aria-label": "Copy wish text",
								className: "flex-1 sm:flex-none sm:w-[74px] min-w-0 min-h-[44px] px-1 py-1.5 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] text-[9.5px] sm:text-[10px] font-semibold text-[#08246B] dark:text-white flex flex-col items-center justify-center gap-1 disabled:opacity-50 transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, {
									size: 15,
									className: "shrink-0"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "leading-none whitespace-nowrap",
									children: "Copy"
								})]
							})
						]
					})]
				}),
				confirmDiscardOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl border border-amber-500/40 bg-amber-500/10 p-3 flex items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium text-amber-900 dark:text-amber-200",
						children: "Discard your edited wish message?"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setConfirmDiscardOpen(false),
							className: "px-3 py-1.5 rounded-lg text-xs font-semibold border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-[#08246B] dark:text-white",
							children: "Keep editing"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: closeWishComposer,
							className: "px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-600 text-white",
							children: "Discard"
						})]
					})]
				})
			]
		}, "wish-composer-dialog")
	}, "wish-composer-backdrop") });
	if (typeof document === "undefined") return modalContent;
	return (0, import_react_dom.createPortal)(modalContent, document.body);
}
export { WishComposerModal };
