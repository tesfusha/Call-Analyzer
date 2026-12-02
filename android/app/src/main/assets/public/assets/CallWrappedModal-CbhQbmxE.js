import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { B as Send, Ht as EyeOff, L as Share2, Wt as Download, in as ChevronLeft, k as Sparkles, kn as require_react, n as X, rn as ChevronRight } from "./vendor-icons-At451lDK.js";
import { n as require_react_dom } from "./vendor-react-B3nnVqPt.js";
import { f as require_jsx_runtime, t as motion } from "./vendor-motion-CBtZrsnJ.js";
import { n as AnimatePresence, t as useReducedMotion } from "./use-reduced-motion-CezKle_Y.js";
import { c as APP_NAME, r as useBackHandler } from "./backNavigation-BjfGU8pn.js";
import { At as getEthiopianMonthName, Jt as normaliseEthPhone, Nt as toEthiopianDate, V as getContactKey, Vt as detectCarrier, _n as triggerHaptic, _t as formatDuration, bt as isPhoneLikeName, kt as getEthiopianMonthGregorianBounds, n as useCalls, qt as isHiddenCallerNumber } from "./CallsContext-UF-rIQMN.js";
import { a as looksLikePhoneNumber, n as downloadMilestoneCardPng, o as shareMilestoneCardImage } from "./milestoneShare-Do5py-wa.js";
import { t as useLockBodyScroll } from "./useLockBodyScroll-IPRZoXCu.js";
// src/lib/callWrapped.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_react_dom = require_react_dom();
var WEEKDAYS_EN = [
	"Sunday",
	"Monday",
	"Tuesday",
	"Wednesday",
	"Thursday",
	"Friday",
	"Saturday"
];
var WEEKDAYS_AM = [
	"እሁድ",
	"ሰኞ",
	"ማክሰኞ",
	"ረቡዕ",
	"ሐሙስ",
	"ዓርብ",
	"ቅዳሜ"
];
function parseIsoDayStartMs(iso) {
	const [y, m, d] = iso.split("-").map(Number);
	return new Date(y, (m || 1) - 1, d || 1, 0, 0, 0, 0).getTime();
}
function parseIsoDayEndMs(iso) {
	const [y, m, d] = iso.split("-").map(Number);
	return new Date(y, (m || 1) - 1, d || 1, 23, 59, 59, 999).getTime();
}
function stepEthiopianMonth(ethYear, ethMonth, delta) {
	let m = ethMonth + delta;
	let y = ethYear;
	if (m < 1) {
		m = 13;
		y -= 1;
	} else if (m > 13) {
		m = 1;
		y += 1;
	}
	return {
		ethYear: y,
		ethMonth: m
	};
}
function buildMonthlyCallWrapped(calls, contacts, streak, options = {}) {
	const now = options.now ?? /* @__PURE__ */ new Date();
	const currentEc = toEthiopianDate(now);
	const ethYear = options.ethYear ?? currentEc.year;
	const ethMonth = options.ethMonth ?? currentEc.month;
	const maskTopCaller = options.maskTopCaller ?? true;
	const bounds = getEthiopianMonthGregorianBounds(ethYear, ethMonth);
	const startMs = parseIsoDayStartMs(bounds.start);
	const endMs = parseIsoDayEndMs(bounds.end);
	const monthCalls = calls.filter((c) => c.timestamp >= startMs && c.timestamp <= endMs);
	let incomingCalls = 0;
	let outgoingCalls = 0;
	let missedCalls = 0;
	let answeredCalls = 0;
	let totalTalkSeconds = 0;
	let etcCount = 0;
	let sfcCount = 0;
	const weekdayCounts = [
		0,
		0,
		0,
		0,
		0,
		0,
		0
	];
	const activeDaySet = /* @__PURE__ */ new Set();
	const answeredByContact = /* @__PURE__ */ new Map();
	const durationByContact = /* @__PURE__ */ new Map();
	const callbackWindowEnd = endMs + 6048e5;
	calls.forEach((c) => {
		if (c.timestamp < startMs || c.timestamp > callbackWindowEnd) return;
		if (isHiddenCallerNumber(c.number)) return;
		if (c.direction === "outgoing" || c.direction === "incoming" && c.duration > 0) {
			const k = normaliseEthPhone(c.number);
			if (!k) return;
			const arr = answeredByContact.get(k) ?? [];
			arr.push(c.timestamp);
			answeredByContact.set(k, arr);
		}
	});
	monthCalls.forEach((c) => {
		const d = new Date(c.timestamp);
		weekdayCounts[d.getDay()] += 1;
		activeDaySet.add(`${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`);
		if (c.direction === "incoming") incomingCalls += 1;
		else if (c.direction === "outgoing") outgoingCalls += 1;
		else if (c.direction === "missed") missedCalls += 1;
		if (c.duration > 0) {
			answeredCalls += 1;
			totalTalkSeconds += c.duration;
		}
		const carrier = detectCarrier(c.number);
		if (carrier === "ETC") etcCount += 1;
		else if (carrier === "SFC") sfcCount += 1;
		if (!isHiddenCallerNumber(c.number) && c.duration > 0) {
			const key = getContactKey(c.number);
			const profile = contacts[key];
			const existing = durationByContact.get(key) ?? {
				seconds: 0,
				name: "",
				tag: ""
			};
			existing.seconds += c.duration;
			if (!existing.name) {
				const candidateName = profile?.name?.trim() || c.name?.trim() || "";
				if (candidateName && !isPhoneLikeName(candidateName, c.number) && !looksLikePhoneNumber(candidateName)) existing.name = candidateName;
			}
			if (!existing.tag) {
				const candidateTag = profile?.tag?.trim() || c.tag?.trim() || "";
				if (candidateTag && !looksLikePhoneNumber(candidateTag)) existing.tag = candidateTag;
			}
			durationByContact.set(key, existing);
		}
	});
	let returnedMissedCalls = 0;
	monthCalls.forEach((c) => {
		if (c.direction !== "missed" || isHiddenCallerNumber(c.number)) return;
		const k = normaliseEthPhone(c.number);
		const answeredList = answeredByContact.get(k);
		if (!answeredList) return;
		if (answeredList.some((ts) => ts > c.timestamp && ts - c.timestamp <= 6048e5)) returnedMissedCalls += 1;
	});
	const callbackRatePercent = missedCalls > 0 ? Math.round(returnedMissedCalls / missedCalls * 100) : monthCalls.length > 0 ? 100 : 0;
	let busiestIdx = 0;
	for (let i = 1; i < 7; i += 1) if (weekdayCounts[i] > weekdayCounts[busiestIdx]) busiestIdx = i;
	const mobileTotal = etcCount + sfcCount;
	const etcSharePercent = mobileTotal > 0 ? Math.round(etcCount / mobileTotal * 100) : 0;
	const sfcSharePercent = mobileTotal > 0 ? 100 - etcSharePercent : 0;
	let topEntry = null;
	durationByContact.forEach((entry) => {
		if (!topEntry || entry.seconds > topEntry.seconds) topEntry = entry;
	});
	let topCallerSafeLabelEn = "Private Top Contact";
	let topCallerSafeLabelAm = "የቅርብ ግንኙነት";
	let topCallerTalkSeconds = 0;
	if (topEntry) {
		const picked = topEntry;
		topCallerTalkSeconds = picked.seconds;
		if (!maskTopCaller && picked.name) {
			topCallerSafeLabelEn = picked.name;
			topCallerSafeLabelAm = picked.name;
		} else if (picked.tag) {
			topCallerSafeLabelEn = `${picked.tag} Circle`;
			topCallerSafeLabelAm = `${picked.tag} ግንኙነት`;
		}
	} else {
		topCallerSafeLabelEn = "No talk time yet";
		topCallerSafeLabelAm = "ገና ጥሪ የለም";
	}
	const longestStreakDays = Math.max(streak?.longestStreak ?? 0, streak?.currentStreak ?? 0, activeDaySet.size > 0 ? 1 : 0);
	return {
		ethYear,
		ethMonth,
		monthLabelEn: `${getEthiopianMonthName(ethMonth, "english")} ${ethYear} EC`,
		monthLabelAm: `${getEthiopianMonthName(ethMonth, "amharic")} ${ethYear} ዓ.ም`,
		totalCalls: monthCalls.length,
		incomingCalls,
		outgoingCalls,
		missedCalls,
		returnedMissedCalls,
		callbackRatePercent,
		totalTalkSeconds,
		avgTalkSeconds: answeredCalls > 0 ? Math.round(totalTalkSeconds / answeredCalls) : 0,
		activeDaysCount: activeDaySet.size,
		longestStreakDays,
		busiestDayEn: monthCalls.length > 0 ? WEEKDAYS_EN[busiestIdx] : "—",
		busiestDayAm: monthCalls.length > 0 ? WEEKDAYS_AM[busiestIdx] : "—",
		etcSharePercent,
		sfcSharePercent,
		topCallerSafeLabelEn,
		topCallerSafeLabelAm,
		topCallerTalkSeconds
	};
}
function buildCallWrappedCaption(data, lang) {
	const talk = formatDuration(data.totalTalkSeconds);
	if (lang === "am") return `${data.monthLabelAm} የጥሪ ማጠቃለያ — ${data.totalCalls} ጥሪዎች · ${talk} የንግግር ጊዜ · ${data.callbackRatePercent}% መልሶ መደወል · ${data.longestStreakDays} ቀን ተከታታይ። #CallAnalyzerETH`;
	return `My ${data.monthLabelEn} Call Wrapped — ${data.totalCalls} calls · ${talk} talk time · ${data.callbackRatePercent}% callback rate · ${data.longestStreakDays}d streak. #CallAnalyzerETH`;
}
function drawRoundedRect(ctx, x, y, w, h, r) {
	const radius = Math.min(r, w / 2, h / 2);
	ctx.beginPath();
	ctx.moveTo(x + radius, y);
	ctx.arcTo(x + w, y, x + w, y + h, radius);
	ctx.arcTo(x + w, y + h, x, y + h, radius);
	ctx.arcTo(x, y + h, x, y, radius);
	ctx.arcTo(x, y, x + w, y, radius);
	ctx.closePath();
}
function drawCallWrappedCanvas(canvas, data, lang) {
	const W = 1080;
	const H = 1350;
	canvas.width = W;
	canvas.height = H;
	const ctx = canvas.getContext("2d");
	if (!ctx) return;
	const fontSans = "'Noto Sans Ethiopic', system-ui, -apple-system, 'Segoe UI', sans-serif";
	const fontMono = "ui-monospace, SFMono-Regular, Menlo, monospace";
	const bg = ctx.createLinearGradient(0, 0, W, H);
	bg.addColorStop(0, "#08246B");
	bg.addColorStop(.55, "#0D1B3E");
	bg.addColorStop(1, "#111214");
	ctx.fillStyle = bg;
	ctx.fillRect(0, 0, W, H);
	const glow = ctx.createRadialGradient(W * .78, 280, 30, W * .78, 280, 480);
	glow.addColorStop(0, "rgba(255, 106, 0, 0.28)");
	glow.addColorStop(.55, "rgba(255, 106, 0, 0.08)");
	glow.addColorStop(1, "rgba(255, 106, 0, 0)");
	ctx.fillStyle = glow;
	ctx.fillRect(0, 0, W, H);
	ctx.save();
	ctx.strokeStyle = "rgba(255, 255, 255, 0.14)";
	ctx.lineWidth = 2;
	drawRoundedRect(ctx, 44, 44, 992, 1262, 42);
	ctx.stroke();
	ctx.restore();
	ctx.save();
	ctx.fillStyle = "#FF6A00";
	drawRoundedRect(ctx, 88, 92, 14, 46, 7);
	ctx.fill();
	ctx.fillStyle = "#FFFFFF";
	ctx.font = `700 32px ${fontSans}`;
	ctx.textBaseline = "middle";
	ctx.textAlign = "left";
	ctx.fillText(APP_NAME, 120, 115);
	ctx.fillStyle = "#FF8A33";
	ctx.font = `700 26px ${fontSans}`;
	ctx.textAlign = "right";
	ctx.fillText(lang === "am" ? data.monthLabelAm : data.monthLabelEn, 992, 115);
	ctx.restore();
	ctx.save();
	ctx.textAlign = "left";
	ctx.textBaseline = "top";
	ctx.fillStyle = "rgba(255, 255, 255, 0.65)";
	ctx.font = `600 26px ${fontSans}`;
	ctx.fillText(lang === "am" ? "ወርሃዊ የጥሪ ማጠቃለያ" : "MONTHLY CALL WRAPPED", 88, 196);
	ctx.fillStyle = "#FFFFFF";
	ctx.font = `800 148px ${fontMono}`;
	ctx.fillText(String(data.totalCalls), 84, 244);
	ctx.fillStyle = "#FF8A33";
	ctx.font = `700 40px ${fontSans}`;
	ctx.fillText(lang === "am" ? `ጥሪዎች · ${formatDuration(data.totalTalkSeconds)} ንግግር` : `calls · ${formatDuration(data.totalTalkSeconds)} talk time`, 88, 414, 904);
	ctx.restore();
	ctx.save();
	ctx.strokeStyle = "rgba(255, 255, 255, 0.14)";
	ctx.lineWidth = 1.5;
	ctx.beginPath();
	ctx.moveTo(88, 496);
	ctx.lineTo(992, 496);
	ctx.stroke();
	ctx.restore();
	const cards = lang === "am" ? [
		{
			label: "መልሶ የመደወል ምጣኔ",
			value: `${data.callbackRatePercent}%`,
			sub: `${data.returnedMissedCalls}/${data.missedCalls} ያመለጡ ተመልሰዋል`,
			accent: true
		},
		{
			label: "ረጅሙ ተከታታይ ቀናት",
			value: `${data.longestStreakDays} ቀን`,
			sub: `${data.activeDaysCount} ንቁ ቀናት በዚህ ወር`
		},
		{
			label: "በጣም ንቁ ቀን",
			value: data.busiestDayAm,
			sub: `አማካይ ጥሪ ${formatDuration(data.avgTalkSeconds)}`
		},
		{
			label: "ቀዳሚ ግንኙነት (ግላዊ)",
			value: data.topCallerSafeLabelAm,
			sub: data.topCallerTalkSeconds > 0 ? `${formatDuration(data.topCallerTalkSeconds)} የንግግር ጊዜ` : "ስልክ ቁጥር አይታይም"
		}
	] : [
		{
			label: "Callback Rate",
			value: `${data.callbackRatePercent}%`,
			sub: `${data.returnedMissedCalls}/${data.missedCalls} missed returned`,
			accent: true
		},
		{
			label: "Longest Streak",
			value: `${data.longestStreakDays} days`,
			sub: `${data.activeDaysCount} active days this month`
		},
		{
			label: "Busiest Day",
			value: data.busiestDayEn,
			sub: `Avg call ${formatDuration(data.avgTalkSeconds)}`
		},
		{
			label: "Top Connection",
			value: data.topCallerSafeLabelEn,
			sub: data.topCallerTalkSeconds > 0 ? `${formatDuration(data.topCallerTalkSeconds)} talk time` : "Phone numbers stay hidden"
		}
	];
	const gridTop = 540;
	const colW = 438;
	const rowH = 220;
	cards.forEach((card, idx) => {
		const col = idx % 2;
		const row = Math.floor(idx / 2);
		const x = 88 + col * 466;
		const y = gridTop + row * 248;
		ctx.save();
		drawRoundedRect(ctx, x, y, colW, rowH, 28);
		ctx.fillStyle = "rgba(255, 255, 255, 0.06)";
		ctx.fill();
		ctx.strokeStyle = "rgba(255, 255, 255, 0.14)";
		ctx.lineWidth = 1.5;
		ctx.stroke();
		ctx.textAlign = "left";
		ctx.textBaseline = "top";
		ctx.fillStyle = "rgba(255, 255, 255, 0.65)";
		ctx.font = `600 22px ${fontSans}`;
		ctx.fillText(card.label, x + 32, y + 30, 374);
		ctx.fillStyle = card.accent ? "#FF8A33" : "#FFFFFF";
		ctx.font = `800 48px ${fontSans}`;
		ctx.fillText(card.value, x + 32, y + 74, 374);
		ctx.fillStyle = "rgba(255, 255, 255, 0.68)";
		ctx.font = `500 21px ${fontSans}`;
		ctx.fillText(card.sub, x + 32, y + 154, 374);
		ctx.restore();
	});
	const barY = 1044;
	ctx.save();
	drawRoundedRect(ctx, 88, barY, 904, 134, 26);
	ctx.fillStyle = "rgba(255, 255, 255, 0.05)";
	ctx.fill();
	ctx.strokeStyle = "rgba(255, 255, 255, 0.12)";
	ctx.lineWidth = 1.5;
	ctx.stroke();
	ctx.textAlign = "left";
	ctx.textBaseline = "middle";
	ctx.fillStyle = "rgba(255, 255, 255, 0.72)";
	ctx.font = `600 22px ${fontSans}`;
	ctx.fillText(lang === "am" ? "የኔትወርክ ክፍፍል (09x / 07x)" : "Network Split (09x / 07x)", 120, 1082);
	ctx.textAlign = "right";
	ctx.fillStyle = "#FFFFFF";
	ctx.font = `700 22px ${fontMono}`;
	ctx.fillText(`ETC ${data.etcSharePercent}% · SFC ${data.sfcSharePercent}%`, 960, 1082);
	const trackX = 120;
	const trackY = 1120;
	const trackW = 840;
	const trackH = 22;
	drawRoundedRect(ctx, trackX, trackY, trackW, trackH, 11);
	ctx.fillStyle = "rgba(255, 255, 255, 0.14)";
	ctx.fill();
	const etcW = Math.round(trackW * data.etcSharePercent / 100);
	if (etcW > 0) {
		drawRoundedRect(ctx, trackX, trackY, Math.max(22, etcW), trackH, 11);
		ctx.fillStyle = "#FF6A00";
		ctx.fill();
	}
	if (data.sfcSharePercent > 0 && etcW < trackW) {
		const sfcX = trackX + etcW;
		const sfcW = trackW - etcW;
		drawRoundedRect(ctx, sfcX, trackY, Math.max(16, sfcW), trackH, 11);
		ctx.fillStyle = "#4FA3F7";
		ctx.fill();
	}
	ctx.restore();
	ctx.save();
	ctx.textAlign = "center";
	ctx.textBaseline = "middle";
	ctx.fillStyle = "rgba(255, 255, 255, 0.52)";
	ctx.font = `500 21px ${fontSans}`;
	ctx.fillText(lang === "am" ? "የግል መረጃ የተጠበቀ · ስልክ ቁጥር አይጋራም · Call Analyzer - ETH" : "Privacy-safe recap · No phone numbers exposed · Call Analyzer - ETH", W / 2, 1244);
	ctx.restore();
}
// src/components/CallWrappedModal.tsx
var import_jsx_runtime = require_jsx_runtime();
function CallWrappedModal({ open, onClose }) {
	const { calls, contacts, effectiveStreaks, calendarPrefs, showNotice } = useCalls();
	useLockBodyScroll(open);
	const prefersReducedMotion = useReducedMotion();
	const canvasRef = (0, import_react.useRef)(null);
	const todayEc = (0, import_react.useMemo)(() => toEthiopianDate(/* @__PURE__ */ new Date()), []);
	const [ethYear, setEthYear] = (0, import_react.useState)(todayEc.year);
	const [ethMonth, setEthMonth] = (0, import_react.useState)(todayEc.month);
	const [lang, setLang] = (0, import_react.useState)(calendarPrefs.defaultLang === "amharic" ? "am" : "en");
	const [maskNames, setMaskNames] = (0, import_react.useState)(true);
	const [busy, setBusy] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		const ec = toEthiopianDate(/* @__PURE__ */ new Date());
		setEthYear(ec.year);
		setEthMonth(ec.month);
		setLang(calendarPrefs.defaultLang === "amharic" ? "am" : "en");
	}, [open, calendarPrefs.defaultLang]);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		const onKey = (e) => {
			if (e.key === "Escape") onClose();
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [open, onClose]);
	useBackHandler({
		id: "call-wrapped-modal",
		active: open,
		priority: 56,
		onBack: onClose
	});
	const wrapped = (0, import_react.useMemo)(() => buildMonthlyCallWrapped(calls, contacts, effectiveStreaks, {
		ethYear,
		ethMonth,
		maskTopCaller: maskNames
	}), [
		calls,
		contacts,
		effectiveStreaks,
		ethYear,
		ethMonth,
		maskNames
	]);
	(0, import_react.useEffect)(() => {
		if (!open || !canvasRef.current) return;
		drawCallWrappedCanvas(canvasRef.current, wrapped, lang);
	}, [
		open,
		wrapped,
		lang
	]);
	const isCurrentMonth = ethYear === todayEc.year && ethMonth === todayEc.month;
	const caption = (0, import_react.useMemo)(() => buildCallWrappedCaption(wrapped, lang), [wrapped, lang]);
	const filename = `call-wrapped-${wrapped.ethYear}-${String(wrapped.ethMonth).padStart(2, "0")}-${lang}.png`;
	const handleShare = async () => {
		if (!canvasRef.current || busy) return;
		setBusy(true);
		try {
			drawCallWrappedCanvas(canvasRef.current, wrapped, lang);
			const res = await shareMilestoneCardImage(canvasRef.current, {
				filename,
				title: `${wrapped.monthLabelEn} Call Wrapped`,
				text: caption
			});
			if (res === "downloaded") showNotice("Call Wrapped image saved to your device.", "success");
			else if (res !== "cancelled") {
				triggerHaptic("success");
				showNotice("Ready to share your Call Wrapped card!", "success");
			}
		} catch {
			showNotice("Could not share Call Wrapped image.");
		} finally {
			setBusy(false);
		}
	};
	const handleDownload = async () => {
		if (!canvasRef.current || busy) return;
		setBusy(true);
		try {
			drawCallWrappedCanvas(canvasRef.current, wrapped, lang);
			await downloadMilestoneCardPng(canvasRef.current, filename);
			triggerHaptic("success");
			showNotice("Call Wrapped PNG saved.", "success");
		} catch {
			showNotice("Could not save Call Wrapped image.");
		} finally {
			setBusy(false);
		}
	};
	const telegramShareHref = `https://t.me/share/url?url=&text=${encodeURIComponent(caption)}`;
	const whatsappShareHref = `https://wa.me/?text=${encodeURIComponent(caption)}`;
	const modalContent = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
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
			className: "w-full sm:max-w-lg rounded-t-3xl sm:rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-5 pb-[calc(1.25rem+var(--ca-inset-bottom))] sm:pb-5 space-y-4 max-h-[92dvh] overflow-y-auto overscroll-contain shadow-xl",
			onClick: (e) => e.stopPropagation(),
			role: "dialog",
			"aria-modal": "true",
			"aria-label": "Monthly Call Wrapped Share Card",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5 min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-9 h-9 rounded-xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 17 })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-sm font-bold text-[#08246B] dark:text-white",
								children: "Monthly Call Wrapped"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
								children: "Privacy-safe Ethiopian month recap · Zero phone numbers"
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						"aria-label": "Close Call Wrapped",
						className: "min-h-[36px] min-w-[36px] rounded-xl text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center justify-center shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 16 })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": "Previous Ethiopian month",
								onClick: () => {
									triggerHaptic("tap");
									const prev = stepEthiopianMonth(ethYear, ethMonth, -1);
									setEthYear(prev.ethYear);
									setEthMonth(prev.ethMonth);
								},
								className: "min-h-[34px] min-w-[34px] rounded-lg flex items-center justify-center text-[#08246B] dark:text-white hover:bg-white dark:hover:bg-[var(--dark-surface)]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { size: 15 })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "px-2 text-xs font-semibold text-[#08246B] dark:text-white tabular-nums whitespace-nowrap",
								children: lang === "am" ? wrapped.monthLabelAm : wrapped.monthLabelEn
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: isCurrentMonth,
								"aria-label": "Next Ethiopian month",
								onClick: () => {
									triggerHaptic("tap");
									const next = stepEthiopianMonth(ethYear, ethMonth, 1);
									setEthYear(next.ethYear);
									setEthMonth(next.ethMonth);
								},
								className: "min-h-[34px] min-w-[34px] rounded-lg flex items-center justify-center text-[#08246B] dark:text-white hover:bg-white dark:hover:bg-[var(--dark-surface)] disabled:opacity-35",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { size: 15 })
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-2 gap-1 p-1 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)]",
						children: [{
							key: "en",
							label: "EN"
						}, {
							key: "am",
							label: "አማርኛ"
						}].map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								triggerHaptic("tap");
								setLang(opt.key);
							},
							className: `min-h-[34px] px-3 rounded-lg text-xs font-semibold transition-colors ${lang === opt.key ? "bg-[#08246B] dark:bg-[#FF6A00] text-white" : "text-[#4B5563] dark:text-[var(--dark-text-secondary)]"}`,
							children: opt.label
						}, opt.key))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-[#F7F9FB] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] cursor-pointer",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "flex items-center gap-2 text-xs font-semibold text-[#08246B] dark:text-white",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, {
							size: 14,
							className: "text-[#FF6A00] shrink-0"
						}), "Mask top contact name (recommended)"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "checkbox",
						checked: maskNames,
						onChange: (e) => {
							triggerHaptic("tap");
							setMaskNames(e.target.checked);
						},
						className: "w-4 h-4 accent-[#FF6A00] rounded"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex justify-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
						ref: canvasRef,
						className: "w-full max-w-[300px] aspect-[4/5] rounded-2xl border border-[#DDE4EA] dark:border-[var(--dark-border)] shadow-md"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						disabled: busy,
						onClick: () => void handleShare(),
						className: "min-h-[44px] px-3.5 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] disabled:opacity-50 text-white text-xs font-semibold flex items-center justify-center gap-1.5 whitespace-nowrap active:scale-[0.97] transition-transform duration-150",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { size: 14 }), busy ? "Preparing..." : "Share Card"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						disabled: busy,
						onClick: () => void handleDownload(),
						className: "min-h-[44px] px-3.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-canvas)] hover:border-[#FF6A00] text-[#08246B] dark:text-white text-xs font-semibold flex items-center justify-center gap-1.5 whitespace-nowrap active:scale-[0.97] transition-transform duration-150",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
							size: 14,
							className: "text-[#FF6A00]"
						}), "Save PNG"]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: telegramShareHref,
						target: "_blank",
						rel: "noopener noreferrer",
						onClick: () => triggerHaptic("tap"),
						className: "min-h-[40px] px-3 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] flex items-center justify-center gap-1.5 whitespace-nowrap",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, {
							size: 13,
							className: "text-[#2563EB] dark:text-[#4FA3F7]"
						}), "Post to Telegram"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: whatsappShareHref,
						target: "_blank",
						rel: "noopener noreferrer",
						onClick: () => triggerHaptic("tap"),
						className: "min-h-[40px] px-3 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] flex items-center justify-center gap-1.5 whitespace-nowrap",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, {
							size: 13,
							className: "text-[#16A34A]"
						}), "Share to WhatsApp"]
					})]
				})
			]
		}, "call-wrapped-dialog")
	}, "call-wrapped-backdrop") });
	if (typeof document === "undefined") return null;
	return (0, import_react_dom.createPortal)(modalContent, document.body);
}
export { CallWrappedModal };
