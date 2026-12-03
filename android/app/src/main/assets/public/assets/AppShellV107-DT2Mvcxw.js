import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { $ as PhoneIncoming, An as require_react, Dn as ArrowRight, E as Tag, F as ShieldCheck, H as Search, It as Flame, Q as PhoneMissed, Vt as FileDown, W as RefreshCw, X as PhoneOutgoing, Y as Phone, Yt as Copy, Z as PhoneOff, dn as Calendar, dt as MessageSquare, en as CircleQuestionMark, g as Upload, gn as Briefcase, ln as ChartColumn, n as X, p as UserPlus, sn as Check, tt as Pencil, vt as LogIn, yn as Bell, yt as Lock, z as Settings, zt as FileText } from "./vendor-icons-DkXSjauP.js";
import { AdminTab } from "./AdminTab-CxeaB6VR.js";
import { A as ContactAvatar, F as BroadcastBanners, O as ImportPreviewModal, V as BrandLogo, f as downloadTextFile, x as DarkModeToggle } from "./index-6dL4IE0d.js";
import { EthiopianCalendarView } from "./EthiopianCalendarView-jCoVDUEb.js";
import { D as formatDisplayNameOrPhone, G as getContactKey, S as quietContacts, St as formatTime, Xt as formatEtb, Yt as estimateCallCostEtb, _t as dayKey, bt as formatDateTime, c as parseBackupImport, ct as contactStats, n as useCalls, s as buildImportPreview, tn as normaliseEthPhone, tt as readUploadedTextFile, un as hasNativeCallLogSyncPlugin, vt as dayLabel, w as quietMessage, xt as formatDuration, yt as firstGraphemes } from "./CallsContext-DgoWYCJ-.js";
import { f as require_jsx_runtime } from "./vendor-motion-TnwEVXu1.js";
import { n as filterCallsForInsightsRange, t as TrendChartV106 } from "./TrendChartV106-DYLudcpX.js";
import { t as SettingsTab } from "./SettingsTab-Bf7CkpRU.js";
// src/preview/v107/businessStore.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var BUSINESS_STAGES = [
	{
		key: "lead",
		label: "New Lead",
		shortLabel: "Lead",
		accentClass: "text-[#2563EB] dark:text-[#60A5FA]"
	},
	{
		key: "followup",
		label: "Follow-Up",
		shortLabel: "Follow-Up",
		accentClass: "text-[#D97706] dark:text-[#FBBF24]"
	},
	{
		key: "client",
		label: "Active Client",
		shortLabel: "Client",
		accentClass: "text-[#0F766E] dark:text-[#2DD4BF]"
	},
	{
		key: "won",
		label: "Closed / Won",
		shortLabel: "Won",
		accentClass: "text-[#16A34A] dark:text-[#4ADE80]"
	},
	{
		key: "supplier",
		label: "Supplier",
		shortLabel: "Supplier",
		accentClass: "text-[#7C3AED] dark:text-[#A78BFA]"
	},
	{
		key: "personal",
		label: "Personal",
		shortLabel: "Personal",
		accentClass: "text-[#626874] dark:text-[#989EA9]"
	}
];
var QUICK_CALL_OUTCOMES = [
	"Price quote",
	"Order placed",
	"Callback needed",
	"Support issue",
	"Not interested"
];
var DEFAULT_BUSINESS_CONFIG = {
	businessName: "My Business",
	businessSim: "all",
	workDays: [
		1,
		2,
		3,
		4,
		5,
		6
	],
	workStartHour: 8,
	workEndHour: 18,
	slaTargetMinutes: 30
};
function storageKeyFor(uid) {
	return `callanalyzer.v107.business.${uid || "guest"}.v1`;
}
function loadBusinessState(uid) {
	const fallback = {
		config: { ...DEFAULT_BUSINESS_CONFIG },
		crm: {},
		callOutcomes: {}
	};
	if (typeof window === "undefined") return fallback;
	try {
		const raw = window.localStorage.getItem(storageKeyFor(uid));
		if (!raw) return fallback;
		const parsed = JSON.parse(raw);
		return {
			config: {
				...DEFAULT_BUSINESS_CONFIG,
				...parsed.config ?? {},
				workDays: Array.isArray(parsed.config?.workDays) ? parsed.config.workDays.filter((d) => Number.isInteger(d) && d >= 0 && d <= 6) : DEFAULT_BUSINESS_CONFIG.workDays
			},
			crm: parsed.crm && typeof parsed.crm === "object" ? parsed.crm : {},
			callOutcomes: parsed.callOutcomes && typeof parsed.callOutcomes === "object" ? parsed.callOutcomes : {}
		};
	} catch {
		return fallback;
	}
}
function saveBusinessState(uid, state) {
	if (typeof window === "undefined") return;
	try {
		window.localStorage.setItem(storageKeyFor(uid), JSON.stringify(state));
	} catch {}
}
function isWithinBusinessHours(ts, config) {
	const d = new Date(ts);
	if (!config.workDays.includes(d.getDay())) return false;
	const h = d.getHours();
	return h >= config.workStartHour && h < config.workEndHour;
}
function isBusinessCall(call, config, crm) {
	if (crm[getContactKey(call.number)]?.stage === "personal") return false;
	if (config.businessSim !== "all" && call.sim && call.sim !== config.businessSim) return false;
	return true;
}
function formatHourShort(h) {
	const normalized = (h % 24 + 24) % 24;
	if (normalized === 0) return "12 AM";
	if (normalized === 12) return "12 PM";
	return normalized < 12 ? `${normalized} AM` : `${normalized - 12} PM`;
}
function formatMinutesCompact(minutes) {
	if (minutes === null || !Number.isFinite(minutes)) return "–";
	if (minutes < 1) return "<1m";
	if (minutes < 60) return `${Math.round(minutes)}m`;
	const h = Math.floor(minutes / 60);
	const m = Math.round(minutes % 60);
	if (h >= 24) {
		const d = Math.floor(h / 24);
		const remH = h % 24;
		return remH > 0 ? `${d}d ${remH}h` : `${d}d`;
	}
	return m > 0 ? `${h}h ${m}m` : `${h}h`;
}
function computeBusinessMetrics(allCalls, scopedCalls, config, tariffs, crm, nowMs = Date.now()) {
	const earliestByKey = /* @__PURE__ */ new Map();
	for (const c of allCalls) {
		const k = normaliseEthPhone(c.number) || c.number.trim();
		const prev = earliestByKey.get(k);
		if (prev === void 0 || c.timestamp < prev) earliestByKey.set(k, c.timestamp);
	}
	const businessCalls = [];
	let personalCallsCount = 0;
	let businessSpendEtb = 0;
	let personalSpendEtb = 0;
	for (const c of scopedCalls) {
		const cost = estimateCallCostEtb(c, tariffs);
		if (isBusinessCall(c, config, crm)) {
			businessCalls.push(c);
			businessSpendEtb += cost;
		} else {
			personalCallsCount += 1;
			personalSpendEtb += cost;
		}
	}
	let inHoursCount = 0;
	let afterHoursCount = 0;
	let incomingTotal = 0;
	let incomingAnswered = 0;
	let incomingMissed = 0;
	let inHoursIncomingTotal = 0;
	let inHoursIncomingAnswered = 0;
	let afterHoursMissedCount = 0;
	let totalTalkSeconds = 0;
	const hourlyCounts = new Array(24).fill(0);
	const minScopedTs = scopedCalls.length > 0 ? scopedCalls.reduce((m, c) => c.timestamp < m ? c.timestamp : m, Infinity) : 0;
	for (const c of businessCalls) {
		totalTalkSeconds += c.duration;
		const inHours = isWithinBusinessHours(c.timestamp, config);
		if (inHours) inHoursCount += 1;
		else afterHoursCount += 1;
		const hr = new Date(c.timestamp).getHours();
		hourlyCounts[hr] += 1;
		if (c.direction === "incoming" || c.direction === "missed" || c.direction === "rejected") {
			incomingTotal += 1;
			if (inHours) inHoursIncomingTotal += 1;
			if (c.direction === "incoming" && c.duration > 0) {
				incomingAnswered += 1;
				if (inHours) inHoursIncomingAnswered += 1;
			} else {
				incomingMissed += 1;
				if (!inHours) afterHoursMissedCount += 1;
			}
		}
	}
	const allBizSorted = allCalls.filter((c) => isBusinessCall(c, config, crm)).sort((a, b) => a.timestamp - b.timestamp);
	const callsByContact = /* @__PURE__ */ new Map();
	for (const c of allBizSorted) {
		const k = normaliseEthPhone(c.number) || c.number.trim();
		const list = callsByContact.get(k);
		if (list) list.push(c);
		else callsByContact.set(k, [c]);
	}
	const scopedIdSet = new Set(businessCalls.map((c) => c.id));
	const callbackDurationsMin = [];
	let returnedWithinSlaCount = 0;
	const unreturnedMap = /* @__PURE__ */ new Map();
	for (const [normKey, timeline] of callsByContact.entries()) {
		let pendingMissed = null;
		let missedBurst = 0;
		for (const c of timeline) {
			const isMissedLike = c.direction === "missed" || c.direction === "rejected";
			const isAnsweredOrOut = c.direction === "outgoing" || c.direction === "incoming" && c.duration > 0;
			if (isMissedLike) {
				if (!pendingMissed) {
					pendingMissed = c;
					missedBurst = 1;
				} else missedBurst += 1;
			} else if (isAnsweredOrOut && pendingMissed) {
				if (scopedIdSet.has(pendingMissed.id)) {
					const waitMin = Math.max(.5, (c.timestamp - pendingMissed.timestamp) / 6e4);
					if (waitMin <= 2880) {
						callbackDurationsMin.push(waitMin);
						if (waitMin <= config.slaTargetMinutes) returnedWithinSlaCount += 1;
					}
				}
				pendingMissed = null;
				missedBurst = 0;
			}
		}
		if (pendingMissed && scopedIdSet.has(pendingMissed.id)) {
			const isNew = (earliestByKey.get(normKey) ?? pendingMissed.timestamp) >= minScopedTs;
			unreturnedMap.set(normKey, {
				call: pendingMissed,
				contactKey: getContactKey(pendingMissed.number),
				displayName: formatDisplayNameOrPhone(pendingMissed.name, pendingMissed.number),
				isNewInquiry: isNew,
				afterHours: !isWithinBusinessHours(pendingMissed.timestamp, config),
				waitMinutes: Math.max(1, Math.round((nowMs - pendingMissed.timestamp) / 6e4)),
				missedAttempts: missedBurst
			});
		}
	}
	const newInquiryMap = /* @__PURE__ */ new Map();
	const scopedBizSorted = [...businessCalls].sort((a, b) => a.timestamp - b.timestamp);
	for (const c of scopedBizSorted) {
		const normKey = normaliseEthPhone(c.number) || c.number.trim();
		if ((earliestByKey.get(normKey) ?? c.timestamp) < minScopedTs) continue;
		const existing = newInquiryMap.get(normKey);
		const answered = c.direction === "outgoing" || c.direction === "incoming" && c.duration > 0;
		if (!existing) newInquiryMap.set(normKey, {
			contactKey: getContactKey(c.number),
			number: c.number,
			displayName: formatDisplayNameOrPhone(c.name, c.number),
			firstCall: c,
			totalCallsInPeriod: 1,
			totalDurationInPeriod: c.duration,
			wasAnswered: answered
		});
		else {
			existing.totalCallsInPeriod += 1;
			existing.totalDurationInPeriod += c.duration;
			if (answered) existing.wasAnswered = true;
		}
	}
	let bestStart = 9;
	let bestPairSum = -1;
	for (let h = 0; h < 23; h += 1) {
		const sum = hourlyCounts[h] + hourlyCounts[h + 1];
		if (sum > bestPairSum) {
			bestPairSum = sum;
			bestStart = h;
		}
	}
	const peakWindowLabel = bestPairSum > 0 ? `${formatHourShort(bestStart)} – ${formatHourShort(bestStart + 2)}` : "Not enough data";
	let pipelineValueEtb = 0;
	let wonValueEtb = 0;
	let activeLeadCount = 0;
	for (const meta of Object.values(crm)) {
		const val = Number.isFinite(meta.dealValueEtb) && meta.dealValueEtb > 0 ? meta.dealValueEtb : 0;
		if (meta.stage === "lead" || meta.stage === "followup" || meta.stage === "client") {
			pipelineValueEtb += val;
			if (meta.stage === "lead" || meta.stage === "followup") activeLeadCount += 1;
		} else if (meta.stage === "won") wonValueEtb += val;
	}
	const avgCallbackMinutes = callbackDurationsMin.length > 0 ? callbackDurationsMin.reduce((a, b) => a + b, 0) / callbackDurationsMin.length : null;
	const slaHitRatePct = callbackDurationsMin.length > 0 ? Math.round(returnedWithinSlaCount / callbackDurationsMin.length * 100) : null;
	const unreturnedLeads = [...unreturnedMap.values()].sort((a, b) => Number(b.isNewInquiry) - Number(a.isNewInquiry) || b.call.timestamp - a.call.timestamp);
	const newInquiries = [...newInquiryMap.values()].sort((a, b) => b.firstCall.timestamp - a.firstCall.timestamp);
	return {
		businessCalls,
		personalCallsCount,
		inHoursCount,
		afterHoursCount,
		incomingTotal,
		incomingAnswered,
		incomingMissed,
		answerRatePct: incomingTotal > 0 ? Math.round(incomingAnswered / incomingTotal * 100) : 100,
		inHoursAnswerRatePct: inHoursIncomingTotal > 0 ? Math.round(inHoursIncomingAnswered / inHoursIncomingTotal * 100) : 100,
		afterHoursMissedCount,
		returnedCount: callbackDurationsMin.length,
		returnedWithinSlaCount,
		slaHitRatePct,
		avgCallbackMinutes,
		unreturnedLeads,
		newInquiries,
		hourlyCounts,
		peakWindowLabel,
		peakHourCount: Math.max(...hourlyCounts, 0),
		businessSpendEtb: Number(businessSpendEtb.toFixed(2)),
		personalSpendEtb: Number(personalSpendEtb.toFixed(2)),
		totalTalkSeconds,
		pipelineValueEtb,
		wonValueEtb,
		activeLeadCount
	};
}
function buildWhatsAppExecutiveSummary(metrics, config, rangeLabel) {
	const lines = [
		`*${config.businessName || "Business"} — Call Report (${rangeLabel})*`,
		`• Business Calls: ${metrics.businessCalls.length} (${metrics.inHoursCount} in-hours · ${metrics.afterHoursCount} after-hours)`,
		`• Answer Rate: ${metrics.answerRatePct}% (${metrics.incomingAnswered}/${metrics.incomingTotal} answered)`,
		`• New Inquiries: ${metrics.newInquiries.length} first-time callers`,
		`• Avg Callback Speed: ${formatMinutesCompact(metrics.avgCallbackMinutes)}${metrics.slaHitRatePct !== null ? ` (${metrics.slaHitRatePct}% within ${config.slaTargetMinutes}m goal)` : ""}`,
		`• Unreturned Missed Leads: ${metrics.unreturnedLeads.length}`,
		`• Peak Customer Hours: ${metrics.peakWindowLabel}`,
		`• Talk Time: ${formatDuration(metrics.totalTalkSeconds)} · Airtime Cost: ${formatEtb(metrics.businessSpendEtb)}`
	];
	if (metrics.pipelineValueEtb > 0 || metrics.wonValueEtb > 0) lines.push(`• CRM Pipeline: ${formatEtb(metrics.pipelineValueEtb)} active · ${formatEtb(metrics.wonValueEtb)} won`);
	return lines.join("\n");
}
function safeCsvCell(raw) {
	const neutralized = /^[=+\-@\t\r]/.test(raw) && !/^\+\d/.test(raw) ? `'${raw}` : raw;
	if (/[",\n\r]/.test(neutralized)) return `"${neutralized.replace(/"/g, "\"\"")}"`;
	return neutralized;
}
function buildBusinessCsvReport(metrics, config, tariffs, crm, callOutcomes) {
	const rows = [[
		"date_time",
		"caller_name",
		"phone",
		"direction",
		"sim",
		"hours_window",
		"duration_sec",
		"estimated_cost_etb",
		"crm_stage",
		"deal_value_etb",
		"call_outcome"
	].join(",")];
	const sorted = [...metrics.businessCalls].sort((a, b) => b.timestamp - a.timestamp);
	for (const c of sorted) {
		const meta = crm[getContactKey(c.number)];
		const row = [
			new Date(c.timestamp).toISOString(),
			formatDisplayNameOrPhone(c.name, c.number),
			c.number,
			c.direction,
			c.sim ?? "",
			isWithinBusinessHours(c.timestamp, config) ? "Business Hours" : "After Hours",
			String(c.duration),
			String(estimateCallCostEtb(c, tariffs)),
			meta?.stage ?? "",
			meta?.dealValueEtb ? String(meta.dealValueEtb) : "",
			callOutcomes[c.id] ?? meta?.lastOutcome ?? ""
		];
		rows.push(row.map(safeCsvCell).join(","));
	}
	return `\uFEFF${rows.join("\n")}`;
}
function escapeHtml(raw) {
	return raw.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function buildBusinessHtmlReport(metrics, config, rangeLabel) {
	const title = `${config.businessName || "Business"} — Call Analysis Report (${rangeLabel})`;
	const leadRows = metrics.unreturnedLeads.slice(0, 20).map((l) => `<tr><td>${escapeHtml(l.displayName)}</td><td>${escapeHtml(l.call.number)}</td><td>${l.isNewInquiry ? "New Inquiry" : "Returning"}</td><td>${escapeHtml(formatMinutesCompact(l.waitMinutes))} ago</td></tr>`).join("");
	return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>${escapeHtml(title)}</title>
<style>
  body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; color: #14161A; max-width: 820px; margin: 32px auto; padding: 0 20px; line-height: 1.5; }
  h1 { font-size: 22px; margin-bottom: 4px; }
  .sub { color: #626874; font-size: 13px; margin-bottom: 24px; }
  .grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-bottom: 24px; }
  .card { border: 1px solid #E2E5EA; border-radius: 10px; padding: 14px; }
  .label { font-size: 11px; color: #626874; margin-bottom: 4px; }
  .val { font-size: 20px; font-weight: 700; font-variant-numeric: tabular-nums; }
  table { width: 100%; border-collapse: collapse; margin-top: 12px; font-size: 13px; }
  th, td { text-align: left; padding: 10px 8px; border-bottom: 1px solid #ECEEF2; }
  th { color: #626874; font-weight: 600; font-size: 12px; }
  @media print { body { margin: 0; } }
</style>
</head>
<body>
  <h1>${escapeHtml(title)}</h1>
  <div class="sub">Generated ${escapeHtml((/* @__PURE__ */ new Date()).toLocaleString())} · Working hours ${escapeHtml(formatHourShort(config.workStartHour))} – ${escapeHtml(formatHourShort(config.workEndHour))}</div>
  <div class="grid">
    <div class="card"><div class="label">Business Calls</div><div class="val">${metrics.businessCalls.length}</div></div>
    <div class="card"><div class="label">Answer Rate</div><div class="val">${metrics.answerRatePct}%</div></div>
    <div class="card"><div class="label">Avg Callback</div><div class="val">${escapeHtml(formatMinutesCompact(metrics.avgCallbackMinutes))}</div></div>
    <div class="card"><div class="label">Business Airtime</div><div class="val">${escapeHtml(formatEtb(metrics.businessSpendEtb))}</div></div>
  </div>
  <h2>Executive Summary</h2>
  <p>New first-time inquiries: <strong>${metrics.newInquiries.length}</strong> · Unreturned missed leads: <strong>${metrics.unreturnedLeads.length}</strong> · Peak customer hours: <strong>${escapeHtml(metrics.peakWindowLabel)}</strong> · Total talk time: <strong>${escapeHtml(formatDuration(metrics.totalTalkSeconds))}</strong>.</p>
  ${metrics.unreturnedLeads.length > 0 ? `<h2>Unreturned Missed Leads</h2><table><thead><tr><th>Caller</th><th>Number</th><th>Type</th><th>Waiting</th></tr></thead><tbody>${leadRows}</tbody></table>` : "<p><strong>All missed business leads have been returned.</strong></p>"}
</body>
</html>`;
}
// src/preview/v107/BusinessCallsV107.tsx
var import_jsx_runtime = require_jsx_runtime();
function BusinessCallsV107({ config, crm, callOutcomes, onSetCallOutcome, onSelectCall, onSelectContact, onCallBack }) {
	const { calls, contacts, availableTags, scheduledCalls, authUser, cachedSession, openAuthPrompt, syncPhoneCalls, importBackupPackage, showNotice } = useCalls();
	const activeAccount = authUser ?? (cachedSession?.emailVerified ? cachedSession : null);
	const [query, setQuery] = (0, import_react.useState)("");
	const [filter, setFilter] = (0, import_react.useState)("all");
	const [visibleCount, setVisibleCount] = (0, import_react.useState)(60);
	const [syncing, setSyncing] = (0, import_react.useState)(false);
	const [taggingCall, setTaggingCall] = (0, import_react.useState)(null);
	const [pendingImport, setPendingImport] = (0, import_react.useState)(null);
	const fileInputRef = (0, import_react.useRef)(null);
	const isNativeAndroid = hasNativeCallLogSyncPlugin();
	const earliestCallIdByContact = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		for (const c of calls) {
			const k = normaliseEthPhone(c.number) || c.number.trim();
			const prev = map.get(k);
			if (!prev || c.timestamp < prev.ts) map.set(k, {
				id: c.id,
				ts: c.timestamp
			});
		}
		return new Set([...map.values()].map((v) => v.id));
	}, [calls]);
	const filtered = (0, import_react.useMemo)(() => {
		const q = query.trim().toLowerCase();
		return calls.filter((c) => {
			if (!isBusinessCall(c, config, crm)) return false;
			if (filter === "missed" && c.direction !== "missed" && c.direction !== "rejected") return false;
			if (filter === "afterHours" && isWithinBusinessHours(c.timestamp, config)) return false;
			if (filter === "newCallers" && !earliestCallIdByContact.has(c.id)) return false;
			if (!q) return true;
			const outcome = callOutcomes[c.id] ?? "";
			return `${c.name ?? ""} ${c.number} ${c.note ?? ""} ${outcome}`.toLowerCase().includes(q);
		}).sort((a, b) => b.timestamp - a.timestamp);
	}, [
		calls,
		config,
		crm,
		filter,
		query,
		earliestCallIdByContact,
		callOutcomes
	]);
	const grouped = (0, import_react.useMemo)(() => {
		const now = /* @__PURE__ */ new Date();
		const groups = [];
		const byDay = /* @__PURE__ */ new Map();
		for (const c of filtered.slice(0, visibleCount)) {
			const k = dayKey(c.timestamp);
			let grp = byDay.get(k);
			if (!grp) {
				grp = {
					key: k,
					label: dayLabel(c.timestamp, now),
					items: []
				};
				byDay.set(k, grp);
				groups.push(grp);
			}
			grp.items.push(c);
		}
		return groups;
	}, [filtered, visibleCount]);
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-2xl font-bold tracking-tight text-[#14161A] dark:text-[#F4F4F1]",
					style: { fontFamily: "\"Bricolage Grotesque\", \"Plus Jakarta Sans\", sans-serif" },
					children: "Business Calls"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs text-[#626874] dark:text-[#989EA9] tabular-nums",
					children: [filtered.length.toLocaleString(), " business calls · tap Tag to log outcome"]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "shrink-0",
					children: isNativeAndroid ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: handleSync,
						disabled: syncing,
						className: "min-h-[40px] px-4 rounded-xl bg-[#0F2544] dark:bg-[#F4F4F1] text-white dark:text-[#14161A] text-xs font-semibold flex items-center gap-2 whitespace-nowrap",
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
						className: "min-h-[40px] px-4 rounded-xl bg-[#0F2544] dark:bg-[#F4F4F1] text-white dark:text-[#14161A] text-xs font-semibold flex items-center gap-2 whitespace-nowrap",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { size: 14 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Import file" })]
					})] })
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
						size: 16,
						className: "pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8B92A0]"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "search",
						value: query,
						onChange: (e) => setQuery(e.target.value),
						placeholder: "Search caller, number, or call outcome…",
						"aria-label": "Search business calls",
						className: "w-full h-11 pl-10 pr-9 rounded-xl bg-white dark:bg-[#151921] border border-[#E2E5EA] dark:border-white/[0.08] text-sm text-[#14161A] dark:text-[#F4F4F1] placeholder:text-[#8B92A0] focus:outline-none focus:border-[#E45A0D]"
					}),
					query && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setQuery(""),
						"aria-label": "Clear search",
						className: "absolute right-2.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-lg text-[#8B92A0] flex items-center justify-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 14 })
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				role: "group",
				"aria-label": "Business call filter",
				className: "inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#EAECEF] dark:bg-[#151921]",
				children: [
					{
						key: "all",
						label: "All business"
					},
					{
						key: "missed",
						label: "Missed"
					},
					{
						key: "afterHours",
						label: "After hours"
					},
					{
						key: "newCallers",
						label: "First-time callers"
					}
				].map((item) => {
					const active = filter === item.key;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							setFilter(item.key);
							setVisibleCount(60);
						},
						className: `min-h-[34px] px-3 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${active ? "bg-white dark:bg-[#232936] text-[#14161A] dark:text-[#F4F4F1] shadow-xs" : "text-[#626874] dark:text-[#989EA9] hover:text-[#14161A] dark:hover:text-[#F4F4F1]"}`,
						children: item.label
					}, item.key);
				})
			}),
			grouped.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-2xl bg-white dark:bg-[#151921] border border-[#E2E5EA] dark:border-white/[0.08] p-10 text-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-semibold text-[#14161A] dark:text-[#F4F4F1]",
					children: "No business calls match this filter"
				})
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
						className: "rounded-2xl bg-white dark:bg-[#151921] border border-[#E2E5EA] dark:border-white/[0.08] divide-y divide-[#EEF0F4] dark:divide-white/[0.06] overflow-hidden",
						children: group.items.map((call) => {
							const displayName = formatDisplayNameOrPhone(call.name, call.number);
							const outcome = callOutcomes[call.id];
							const afterHours = !isWithinBusinessHours(call.timestamp, config);
							const isFirst = earliestCallIdByContact.has(call.id);
							const DirIcon = call.direction === "incoming" ? PhoneIncoming : call.direction === "outgoing" ? PhoneOutgoing : call.direction === "missed" ? PhoneMissed : PhoneOff;
							const dirColor = call.direction === "incoming" ? "text-[#2563EB] dark:text-[#60A5FA]" : call.direction === "outgoing" ? "text-[#E45A0D] dark:text-[#F4762C]" : call.direction === "missed" ? "text-[#DC2626] dark:text-[#F87171]" : "text-[#626874]";
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3 px-4 py-3 hover:bg-[#FAFBFC] dark:hover:bg-white/[0.02]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => onSelectContact(call.number),
										className: "rounded-full shrink-0",
										"aria-label": `Open contact ${displayName}`,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactAvatar, {
											name: call.name,
											number: call.number,
											size: "md"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => onSelectCall(call),
										className: "flex-1 min-w-0 text-left",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm font-semibold text-[#14161A] dark:text-[#F4F4F1] truncate",
											children: displayName
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-0.5 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs text-[#626874] dark:text-[#989EA9]",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DirIcon, {
													size: 12,
													className: `${dirColor} shrink-0`
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-mono tabular-nums",
													children: formatTime(call.timestamp)
												}),
												call.duration > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													"aria-hidden": "true",
													children: "·"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-mono tabular-nums",
													children: formatDuration(call.duration)
												})] }),
												isFirst && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													"aria-hidden": "true",
													children: "·"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-medium text-[#2563EB] dark:text-[#60A5FA]",
													children: "New caller"
												})] }),
												afterHours && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													"aria-hidden": "true",
													children: "·"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "After hours" })] }),
												outcome && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													"aria-hidden": "true",
													children: "·"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-medium text-[#0F766E] dark:text-[#2DD4BF]",
													children: outcome
												})] })
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setTaggingCall(call),
										"aria-label": `Log call outcome for ${displayName}`,
										title: "Log call outcome",
										className: `w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${outcome ? "text-[#0F766E] dark:text-[#2DD4BF] bg-[#F0FDFA] dark:bg-[#0F766E]/15" : "text-[#8B92A0] hover:text-[#14161A] dark:hover:text-white hover:bg-[#EAECEF] dark:hover:bg-white/[0.06]"}`,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, { size: 15 })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => onCallBack(call.number),
										"aria-label": `Call ${displayName}`,
										className: "w-10 h-10 rounded-full text-[#626874] dark:text-[#989EA9] hover:text-[#E45A0D] hover:bg-[#FFF5EE] dark:hover:bg-[#E45A0D]/12 flex items-center justify-center shrink-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { size: 16 })
									})
								]
							}, call.id);
						})
					})]
				}, group.key)), filtered.length > visibleCount && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setVisibleCount((c) => c + 80),
						className: "min-h-[42px] px-5 rounded-xl border border-[#E2E5EA] dark:border-white/[0.1] bg-white dark:bg-[#151921] text-xs font-semibold text-[#14161A] dark:text-[#F4F4F1]",
						children: [
							"Show more (",
							filtered.length - visibleCount,
							" remaining)"
						]
					})
				})]
			}),
			taggingCall && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 bg-black/55 flex items-end sm:items-center justify-center",
				onClick: () => setTaggingCall(null),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					role: "dialog",
					"aria-modal": "true",
					"aria-label": "Log call outcome",
					onClick: (e) => e.stopPropagation(),
					className: "w-full sm:max-w-sm rounded-t-3xl sm:rounded-2xl bg-white dark:bg-[#151921] border-t sm:border border-[#E2E5EA] dark:border-white/[0.1] p-5 pb-[calc(1.5rem+var(--ca-inset-bottom))] sm:pb-5 space-y-4 shadow-2xl",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-sm font-bold text-[#14161A] dark:text-[#F4F4F1]",
							children: "Log call outcome"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-[#626874] dark:text-[#989EA9]",
							children: formatDisplayNameOrPhone(taggingCall.name, taggingCall.number)
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setTaggingCall(null),
							"aria-label": "Close",
							className: "w-8 h-8 rounded-lg text-[#626874] flex items-center justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 15 })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-1 gap-2",
						children: QUICK_CALL_OUTCOMES.map((outcome) => {
							const active = callOutcomes[taggingCall.id] === outcome;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									onSetCallOutcome(taggingCall.id, getContactKey(taggingCall.number), active ? "" : outcome);
									setTaggingCall(null);
								},
								className: `min-h-[42px] px-4 rounded-xl border text-left text-xs font-semibold transition-colors ${active ? "border-[#E45A0D] bg-[#FFF5EE] dark:bg-[#E45A0D]/15 text-[#E45A0D] dark:text-[#F4762C]" : "border-[#E2E5EA] dark:border-white/[0.08] text-[#14161A] dark:text-[#F4F4F1] hover:border-[#C5CBD6]"}`,
								children: outcome
							}, outcome);
						})
					})]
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
// src/preview/v107/BusinessLeadsV107.tsx
function buildSmsHref(rawNumber, text) {
	return `sms:${rawNumber.replace(/[^\d+]/g, "")}?body=${encodeURIComponent(text)}`;
}
function BusinessLeadsV107({ config, crm, onSetStage, onCallBack, onSelectContact }) {
	const { calls, tariffs, reminderPrefs } = useCalls();
	const [tab, setTab] = (0, import_react.useState)("unreturned");
	const last30Calls = (0, import_react.useMemo)(() => filterCallsForInsightsRange(calls, "30d"), [calls]);
	const metrics = (0, import_react.useMemo)(() => computeBusinessMetrics(calls, last30Calls, config, tariffs, crm), [
		calls,
		last30Calls,
		config,
		tariffs,
		crm
	]);
	const coolingClients = (0, import_react.useMemo)(() => {
		const bizCalls = calls.filter((c) => isBusinessCall(c, config, crm));
		return quietContacts(bizCalls, /* @__PURE__ */ new Date(), reminderPrefs.quietContactDays || 30);
	}, [
		calls,
		config,
		crm,
		reminderPrefs.quietContactDays
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-2xl font-bold tracking-tight text-[#14161A] dark:text-[#F4F4F1]",
				style: { fontFamily: "\"Bricolage Grotesque\", \"Plus Jakarta Sans\", sans-serif" },
				children: "Lead Queue"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-[#626874] dark:text-[#989EA9]",
				children: "Missed leads to call back, first-time inquiries (30d), and cooling regular clients"
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				role: "group",
				"aria-label": "Lead queue category",
				className: "inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#EAECEF] dark:bg-[#151921]",
				children: [
					{
						key: "unreturned",
						label: `Unreturned (${metrics.unreturnedLeads.length})`
					},
					{
						key: "inquiries",
						label: `New inquiries (${metrics.newInquiries.length})`
					},
					{
						key: "cooling",
						label: `Cooling clients (${coolingClients.length})`
					}
				].map((item) => {
					const active = tab === item.key;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setTab(item.key),
						className: `min-h-[36px] px-3.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${active ? "bg-white dark:bg-[#232936] text-[#14161A] dark:text-[#F4F4F1] shadow-xs" : "text-[#626874] dark:text-[#989EA9] hover:text-[#14161A] dark:hover:text-[#F4F4F1]"}`,
						children: item.label
					}, item.key);
				})
			}),
			tab === "unreturned" && (metrics.unreturnedLeads.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl bg-white dark:bg-[#151921] border border-[#E2E5EA] dark:border-white/[0.08] p-10 text-center space-y-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-semibold text-[#16A34A] dark:text-[#4ADE80]",
					children: "Zero unreturned leads"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-[#626874] dark:text-[#989EA9]",
					children: "Every missed business call in the last 30 days has been returned."
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-2xl bg-white dark:bg-[#151921] border border-[#E2E5EA] dark:border-white/[0.08] divide-y divide-[#EEF0F4] dark:divide-white/[0.06] overflow-hidden",
				children: metrics.unreturnedLeads.map((lead) => {
					const currentStage = crm[lead.contactKey]?.stage ?? "lead";
					const followUpMsg = `Hello, we noticed your missed call to ${config.businessName || "us"}. How can we help you today?`;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[#FAFBFC] dark:hover:bg-white/[0.02]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => onSelectContact(lead.call.number),
								className: "rounded-full shrink-0",
								"aria-label": `Open contact ${lead.displayName}`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactAvatar, {
									name: lead.call.name,
									number: lead.call.number,
									size: "md"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => onSelectContact(lead.call.number),
									className: "text-sm font-semibold text-[#14161A] dark:text-[#F4F4F1] hover:text-[#E45A0D] truncate block text-left",
									children: lead.displayName
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-[#626874] dark:text-[#989EA9] truncate tabular-nums",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-semibold text-[#DC2626] dark:text-[#F87171]",
											children: ["Waiting ", formatMinutesCompact(lead.waitMinutes)]
										}),
										" · ",
										lead.isNewInquiry ? "First-time inquiry" : "Repeat caller",
										lead.missedAttempts > 1 ? ` · ${lead.missedAttempts} missed` : "",
										lead.afterHours ? " · After hours" : ""
									]
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 shrink-0 pl-13 sm:pl-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									"aria-label": `CRM stage for ${lead.displayName}`,
									value: currentStage,
									onChange: (e) => onSetStage(lead.contactKey, e.target.value),
									className: "h-9 px-2.5 rounded-xl border border-[#E2E5EA] dark:border-white/[0.1] bg-[#F6F7F8] dark:bg-[#0D1014] text-xs font-medium text-[#14161A] dark:text-[#F4F4F1]",
									children: BUSINESS_STAGES.map((st) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: st.key,
										children: st.label
									}, st.key))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: buildSmsHref(lead.call.number, followUpMsg),
									"aria-label": `Send SMS to ${lead.displayName}`,
									className: "w-9 h-9 rounded-xl border border-[#E2E5EA] dark:border-white/[0.1] text-[#626874] dark:text-[#989EA9] hover:text-[#14161A] dark:hover:text-white flex items-center justify-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { size: 15 })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => onCallBack(lead.call.number),
									className: "h-9 px-3.5 rounded-xl bg-[#E45A0D] hover:bg-[#C94D09] text-white text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { size: 13 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Call" })]
								})
							]
						})]
					}, lead.call.id);
				})
			})),
			tab === "inquiries" && (metrics.newInquiries.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl bg-white dark:bg-[#151921] border border-[#E2E5EA] dark:border-white/[0.08] p-10 text-center space-y-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-semibold text-[#14161A] dark:text-[#F4F4F1]",
					children: "No first-time callers in the last 30 days"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-[#626874] dark:text-[#989EA9]",
					children: "Brand-new numbers calling your business line will appear here automatically."
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-2xl bg-white dark:bg-[#151921] border border-[#E2E5EA] dark:border-white/[0.08] divide-y divide-[#EEF0F4] dark:divide-white/[0.06] overflow-hidden",
				children: metrics.newInquiries.slice(0, 60).map((inq) => {
					const currentStage = crm[inq.contactKey]?.stage ?? "lead";
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[#FAFBFC] dark:hover:bg-white/[0.02]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => onSelectContact(inq.number),
								className: "rounded-full shrink-0",
								"aria-label": `Open contact ${inq.displayName}`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactAvatar, {
									name: inq.displayName,
									number: inq.number,
									size: "md"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => onSelectContact(inq.number),
									className: "text-sm font-semibold text-[#14161A] dark:text-[#F4F4F1] hover:text-[#E45A0D] truncate block text-left",
									children: inq.displayName
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-[#626874] dark:text-[#989EA9] truncate tabular-nums",
									children: [
										"First call ",
										formatDateTime(inq.firstCall.timestamp),
										" · ",
										inq.totalCallsInPeriod,
										" ",
										inq.totalCallsInPeriod === 1 ? "call" : "calls",
										" ·",
										" ",
										inq.wasAnswered ? formatDuration(inq.totalDurationInPeriod) : "Not answered yet"
									]
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 shrink-0 pl-13 sm:pl-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								"aria-label": `CRM stage for ${inq.displayName}`,
								value: currentStage,
								onChange: (e) => onSetStage(inq.contactKey, e.target.value),
								className: "h-9 px-2.5 rounded-xl border border-[#E2E5EA] dark:border-white/[0.1] bg-[#F6F7F8] dark:bg-[#0D1014] text-xs font-medium text-[#14161A] dark:text-[#F4F4F1]",
								children: BUSINESS_STAGES.map((st) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: st.key,
									children: st.label
								}, st.key))
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => onCallBack(inq.number),
								"aria-label": `Call ${inq.displayName}`,
								className: "w-9 h-9 rounded-xl bg-[#0F2544] dark:bg-[#F4F4F1] text-white dark:text-[#14161A] flex items-center justify-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { size: 14 })
							})]
						})]
					}, inq.contactKey);
				})
			})),
			tab === "cooling" && (coolingClients.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl bg-white dark:bg-[#151921] border border-[#E2E5EA] dark:border-white/[0.08] p-10 text-center space-y-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-semibold text-[#14161A] dark:text-[#F4F4F1]",
					children: "No cooling clients right now"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-[#626874] dark:text-[#989EA9]",
					children: "Repeat customers who normally call regularly and have gone silent will appear here for win-back follow-up."
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-2xl bg-white dark:bg-[#151921] border border-[#E2E5EA] dark:border-white/[0.08] divide-y divide-[#EEF0F4] dark:divide-white/[0.06] overflow-hidden",
				children: coolingClients.map((client) => {
					const displayName = formatDisplayNameOrPhone(client.name, client.number);
					const cKey = getContactKey(normaliseEthPhone(client.number) || client.number);
					const winBackMsg = `Hello ${displayName.split(" ")[0]}, checking in from ${config.businessName || "our team"}! Let us know if you need anything this week.`;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-4 flex items-center justify-between gap-3 hover:bg-[#FAFBFC] dark:hover:bg-white/[0.02]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => onSelectContact(client.number),
								className: "rounded-full shrink-0",
								"aria-label": `Open contact ${displayName}`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactAvatar, {
									name: client.name,
									number: client.number,
									size: "md"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => onSelectContact(client.number),
								className: "min-w-0 text-left",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-semibold text-[#14161A] dark:text-[#F4F4F1] truncate",
									children: displayName
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-[#626874] dark:text-[#989EA9] truncate",
									children: quietMessage(client)
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: buildSmsHref(client.number, winBackMsg),
								"aria-label": `Message ${displayName}`,
								className: "w-9 h-9 rounded-xl border border-[#E2E5EA] dark:border-white/[0.1] text-[#626874] dark:text-[#989EA9] flex items-center justify-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { size: 15 })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => onCallBack(client.number),
								className: "h-9 px-3.5 rounded-xl bg-[#E45A0D] hover:bg-[#C94D09] text-white text-xs font-semibold whitespace-nowrap",
								children: "Check in"
							})]
						})]
					}, cKey);
				})
			}))
		]
	});
}
// src/preview/v107/BusinessOverviewV107.tsx
var RANGES = [
	{
		key: "7d",
		label: "7D",
		full: "Last 7 days"
	},
	{
		key: "14d",
		label: "14D",
		full: "Last 14 days"
	},
	{
		key: "30d",
		label: "30D",
		full: "Last 30 days"
	},
	{
		key: "90d",
		label: "90D",
		full: "Last 90 days"
	},
	{
		key: "all",
		label: "All",
		full: "All time"
	}
];
function BusinessOverviewV107({ config, crm, callOutcomes, onCallBack, onOpenLeadsTab, onSelectContact }) {
	const { calls, tariffs, showNotice } = useCalls();
	const [range, setRange] = (0, import_react.useState)("30d");
	const [copiedSummary, setCopiedSummary] = (0, import_react.useState)(false);
	const scoped = (0, import_react.useMemo)(() => filterCallsForInsightsRange(calls, range), [calls, range]);
	const allBusinessCalls = (0, import_react.useMemo)(() => calls.filter((c) => isBusinessCall(c, config, crm)), [
		calls,
		config,
		crm
	]);
	const metrics = (0, import_react.useMemo)(() => computeBusinessMetrics(calls, scoped, config, tariffs, crm), [
		calls,
		scoped,
		config,
		tariffs,
		crm
	]);
	const rangeFullLabel = RANGES.find((r) => r.key === range)?.full ?? "Selected period";
	const handleCopyWhatsAppSummary = async () => {
		const text = buildWhatsAppExecutiveSummary(metrics, config, rangeFullLabel);
		try {
			await navigator.clipboard.writeText(text);
			setCopiedSummary(true);
			showNotice("Executive summary copied for WhatsApp / Telegram.", "success");
			window.setTimeout(() => setCopiedSummary(false), 2200);
		} catch {
			showNotice("Could not copy to clipboard on this browser.");
		}
	};
	const handleExportCsv = async () => {
		const csv = buildBusinessCsvReport(metrics, config, tariffs, crm, callOutcomes);
		const slug = (config.businessName || "business").toLowerCase().replace(/[^a-z0-9]+/g, "-");
		await downloadTextFile(`${slug}-calls-${range}.csv`, csv, "text/csv;charset=utf-8");
		showNotice("Business CSV report exported.", "success");
	};
	const handleExportHtml = async () => {
		const html = buildBusinessHtmlReport(metrics, config, rangeFullLabel);
		const slug = (config.businessName || "business").toLowerCase().replace(/[^a-z0-9]+/g, "-");
		await downloadTextFile(`${slug}-executive-report-${range}.html`, html, "text/html;charset=utf-8");
		showNotice("Printable business report exported.", "success");
	};
	if (calls.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "text-2xl font-bold tracking-tight text-[#14161A] dark:text-[#F4F4F1]",
			style: { fontFamily: "\"Bricolage Grotesque\", \"Plus Jakarta Sans\", sans-serif" },
			children: config.businessName || "Business Overview"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "rounded-2xl bg-white dark:bg-[#151921] border border-[#E2E5EA] dark:border-white/[0.08] p-10 text-center space-y-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-base font-semibold text-[#14161A] dark:text-[#F4F4F1]",
				children: "No business call data yet"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-[#626874] dark:text-[#989EA9] max-w-md mx-auto",
				children: "Sync your Android call log or import a CSV/JSON file in the Calls tab to unlock answer rates, callback SLA speed, new inquiries, and airtime expense reports."
			})]
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs font-medium text-[#626874] dark:text-[#989EA9]",
					children: [
						config.businessSim === "all" ? "All SIMs" : `${config.businessSim} Business Line`,
						" ·",
						" ",
						formatHourShort(config.workStartHour),
						" – ",
						formatHourShort(config.workEndHour)
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-2xl font-bold tracking-tight text-[#14161A] dark:text-[#F4F4F1]",
					style: { fontFamily: "\"Bricolage Grotesque\", \"Plus Jakarta Sans\", sans-serif" },
					children: config.businessName || "Business Overview"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					role: "group",
					"aria-label": "Business report range",
					className: "inline-flex items-center gap-1 p-1 rounded-xl bg-[#EAECEF] dark:bg-[#151921] self-start",
					children: RANGES.map((item) => {
						const active = range === item.key;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setRange(item.key),
							className: `min-h-[34px] px-3 rounded-lg text-xs font-mono font-semibold whitespace-nowrap transition-colors ${active ? "bg-white dark:bg-[#232936] text-[#14161A] dark:text-[#F4F4F1] shadow-xs" : "text-[#626874] dark:text-[#989EA9] hover:text-[#14161A] dark:hover:text-[#F4F4F1]"}`,
							children: item.label
						}, item.key);
					})
				})]
			}),
			metrics.unreturnedLeads.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl bg-white dark:bg-[#151921] border border-[#FECACA] dark:border-[#DC2626]/35 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-0.5 min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm font-semibold text-[#DC2626] dark:text-[#F87171]",
						children: [
							metrics.unreturnedLeads.length,
							" unreturned business",
							" ",
							metrics.unreturnedLeads.length === 1 ? "lead" : "leads",
							" waiting"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-[#626874] dark:text-[#989EA9] truncate",
						children: [
							"Most urgent:",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => onSelectContact(metrics.unreturnedLeads[0].call.number),
								className: "font-semibold text-[#14161A] dark:text-[#F4F4F1] hover:underline",
								children: metrics.unreturnedLeads[0].displayName
							}),
							" ",
							"· ",
							metrics.unreturnedLeads[0].isNewInquiry ? "First-time caller" : "Repeat caller",
							" · waiting ",
							formatMinutesCompact(metrics.unreturnedLeads[0].waitMinutes)
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => onCallBack(metrics.unreturnedLeads[0].call.number),
						className: "min-h-[38px] px-3.5 rounded-xl bg-[#E45A0D] hover:bg-[#C94D09] text-white text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { size: 13 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Call back now" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: onOpenLeadsTab,
						className: "min-h-[38px] px-3 rounded-xl border border-[#E2E5EA] dark:border-white/[0.1] text-xs font-semibold text-[#14161A] dark:text-[#F4F4F1] flex items-center gap-1 whitespace-nowrap",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Queue" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 13 })]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 lg:grid-cols-4 gap-3.5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl bg-white dark:bg-[#151921] border border-[#E2E5EA] dark:border-white/[0.08] p-4 sm:p-5 space-y-1.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-[#626874] dark:text-[#989EA9]",
								children: "Answer rate"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: `text-2xl font-bold font-mono tabular-nums ${metrics.answerRatePct >= 80 ? "text-[#16A34A] dark:text-[#4ADE80]" : metrics.answerRatePct >= 60 ? "text-[#D97706] dark:text-[#FBBF24]" : "text-[#DC2626] dark:text-[#F87171]"}`,
								children: [metrics.answerRatePct, "%"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] text-[#626874] dark:text-[#989EA9] tabular-nums",
								children: [
									metrics.inHoursAnswerRatePct,
									"% in-hours · ",
									metrics.incomingMissed,
									" missed"
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl bg-white dark:bg-[#151921] border border-[#E2E5EA] dark:border-white/[0.08] p-4 sm:p-5 space-y-1.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-[#626874] dark:text-[#989EA9]",
								children: "Avg callback speed"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-2xl font-bold font-mono tabular-nums text-[#14161A] dark:text-[#F4F4F1]",
								children: formatMinutesCompact(metrics.avgCallbackMinutes)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-[#626874] dark:text-[#989EA9] tabular-nums",
								children: metrics.slaHitRatePct !== null ? `${metrics.slaHitRatePct}% under ${config.slaTargetMinutes}m goal` : `Goal: under ${config.slaTargetMinutes}m`
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl bg-white dark:bg-[#151921] border border-[#E2E5EA] dark:border-white/[0.08] p-4 sm:p-5 space-y-1.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-[#626874] dark:text-[#989EA9]",
								children: "New inquiries"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-2xl font-bold font-mono tabular-nums text-[#14161A] dark:text-[#F4F4F1]",
								children: metrics.newInquiries.length
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] text-[#626874] dark:text-[#989EA9] tabular-nums",
								children: [
									"First-time callers · ",
									metrics.businessCalls.length,
									" biz calls"
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl bg-white dark:bg-[#151921] border border-[#E2E5EA] dark:border-white/[0.08] p-4 sm:p-5 space-y-1.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-[#626874] dark:text-[#989EA9]",
								children: "Business airtime"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-2xl font-bold font-mono tabular-nums text-[#14161A] dark:text-[#F4F4F1]",
								children: formatEtb(metrics.businessSpendEtb)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] text-[#626874] dark:text-[#989EA9] tabular-nums",
								children: [
									formatDuration(metrics.totalTalkSeconds),
									" talk ·",
									" ",
									metrics.personalCallsCount > 0 ? `${metrics.personalCallsCount} personal excl.` : "All calls incl."
								]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendChartV106, {
				allCalls: allBusinessCalls,
				scopedCalls: metrics.businessCalls,
				range,
				tariffs
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 lg:grid-cols-2 gap-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-2xl bg-white dark:bg-[#151921] border border-[#E2E5EA] dark:border-white/[0.08] p-5 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-sm font-semibold text-[#14161A] dark:text-[#F4F4F1]",
								children: "Peak customer hours"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-[#626874] dark:text-[#989EA9]",
								children: [
									"Busiest window:",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold text-[#14161A] dark:text-[#F4F4F1]",
										children: metrics.peakWindowLabel
									})
								]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-right text-[11px] text-[#626874] dark:text-[#989EA9] tabular-nums",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [metrics.inHoursCount, " in-hours"] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [metrics.afterHoursCount, " after-hours"] })]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-32 flex items-end gap-1 pt-2",
							"aria-label": "Hourly call distribution",
							children: metrics.hourlyCounts.map((count, hour) => {
								const pct = metrics.peakHourCount > 0 ? Math.max(4, Math.round(count / metrics.peakHourCount * 100)) : 4;
								const inHours = hour >= config.workStartHour && hour < config.workEndHour;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									title: `${formatHourShort(hour)}: ${count} calls (${inHours ? "Business hours" : "After hours"})`,
									className: "flex-1 flex flex-col items-center justify-end h-full",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: `w-full rounded-t-sm transition-[height] ${count === 0 ? "bg-[#EAECEF] dark:bg-white/[0.06]" : inHours ? "bg-[#0F2544] dark:bg-[#F4762C]" : "bg-[#CBD5E1] dark:bg-white/25"}`,
										style: { height: `${count === 0 ? 4 : pct}%` }
									})
								}, hour);
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between text-[10px] font-mono text-[#7A808C] dark:text-[#8B92A0]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "12 AM" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "6 AM" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "12 PM" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "6 PM" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "11 PM" })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-[#626874] dark:text-[#989EA9]",
							children: metrics.afterHoursMissedCount > 0 ? `${metrics.afterHoursMissedCount} missed calls came in after business hours — check Leads each morning.` : "No missed calls outside your configured business hours."
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-2xl bg-white dark:bg-[#151921] border border-[#E2E5EA] dark:border-white/[0.08] p-5 flex flex-col justify-between gap-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-sm font-semibold text-[#14161A] dark:text-[#F4F4F1]",
							children: "Pipeline & shareable reports"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl bg-[#F6F7F8] dark:bg-[#0D1014] p-3.5 space-y-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-[#626874] dark:text-[#989EA9]",
										children: "Active pipeline"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-lg font-bold font-mono tabular-nums text-[#14161A] dark:text-[#F4F4F1]",
										children: formatEtb(metrics.pipelineValueEtb)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] text-[#626874] dark:text-[#989EA9] tabular-nums",
										children: [metrics.activeLeadCount, " open leads"]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl bg-[#F6F7F8] dark:bg-[#0D1014] p-3.5 space-y-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-[#626874] dark:text-[#989EA9]",
										children: "Closed / Won"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-lg font-bold font-mono tabular-nums text-[#16A34A] dark:text-[#4ADE80]",
										children: formatEtb(metrics.wonValueEtb)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-[#626874] dark:text-[#989EA9]",
										children: "Tracked in CRM"
									})
								]
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-[#626874] dark:text-[#989EA9]",
							children: "Send a clean summary to your manager, team, or accountant:"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: handleCopyWhatsAppSummary,
									className: "min-h-[40px] px-3.5 rounded-xl bg-[#0F2544] dark:bg-[#F4F4F1] text-white dark:text-[#14161A] text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap hover:opacity-90 transition-opacity",
									children: [copiedSummary ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 14 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { size: 14 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: copiedSummary ? "Copied summary" : "Copy WhatsApp summary" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: handleExportCsv,
									className: "min-h-[40px] px-3.5 rounded-xl border border-[#E2E5EA] dark:border-white/[0.1] text-xs font-semibold text-[#14161A] dark:text-[#F4F4F1] hover:border-[#E45A0D] flex items-center gap-1.5 whitespace-nowrap transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileDown, { size: 14 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "CSV" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: handleExportHtml,
									className: "min-h-[40px] px-3.5 rounded-xl border border-[#E2E5EA] dark:border-white/[0.1] text-xs font-semibold text-[#14161A] dark:text-[#F4F4F1] hover:border-[#E45A0D] flex items-center gap-1.5 whitespace-nowrap transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { size: 14 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Print report" })]
								})
							]
						})]
					})]
				})]
			})
		]
	});
}
// src/preview/v107/BusinessPipelineV107.tsx
function BusinessPipelineV107({ config, crm, onUpdateCrm, onSelectContact, onCallBack }) {
	const { calls, contacts: savedProfiles } = useCalls();
	const [stageFilter, setStageFilter] = (0, import_react.useState)("all");
	const [query, setQuery] = (0, import_react.useState)("");
	const [editing, setEditing] = (0, import_react.useState)(null);
	const [draftStage, setDraftStage] = (0, import_react.useState)("lead");
	const [draftDeal, setDraftDeal] = (0, import_react.useState)("");
	const [draftCompany, setDraftCompany] = (0, import_react.useState)("");
	const [draftOutcome, setDraftOutcome] = (0, import_react.useState)("");
	const people = (0, import_react.useMemo)(() => {
		const bizCalls = calls.filter((c) => isBusinessCall(c, config, crm) || Boolean(crm[getContactKey(c.number)]));
		const stats = contactStats(bizCalls);
		const map = /* @__PURE__ */ new Map();
		for (const s of stats) {
			const k = getContactKey(s.number);
			const prof = savedProfiles[k];
			const meta = crm[k] ?? {
				stage: "lead",
				dealValueEtb: 0,
				company: "",
				lastOutcome: "",
				updatedAt: 0
			};
			map.set(k, {
				key: k,
				number: s.number,
				name: prof?.name?.trim() || formatDisplayNameOrPhone(s.name, s.number),
				count: s.count,
				duration: s.duration,
				lastTimestamp: s.lastTimestamp,
				meta
			});
		}
		return [...map.values()].sort((a, b) => (b.meta.dealValueEtb || 0) - (a.meta.dealValueEtb || 0) || b.count - a.count);
	}, [
		calls,
		config,
		crm,
		savedProfiles
	]);
	const stageCounts = (0, import_react.useMemo)(() => {
		const counts = {
			all: 0,
			lead: 0,
			followup: 0,
			client: 0,
			won: 0,
			supplier: 0,
			personal: 0
		};
		for (const p of people) {
			counts[p.meta.stage] += 1;
			if (p.meta.stage !== "personal") counts.all += 1;
		}
		return counts;
	}, [people]);
	const totals = (0, import_react.useMemo)(() => {
		let openValue = 0;
		let wonValue = 0;
		for (const p of people) {
			const val = p.meta.dealValueEtb || 0;
			if (p.meta.stage === "won") wonValue += val;
			else if (p.meta.stage !== "personal" && p.meta.stage !== "supplier") openValue += val;
		}
		return {
			openValue,
			wonValue
		};
	}, [people]);
	const filtered = (0, import_react.useMemo)(() => {
		const q = query.trim().toLowerCase();
		return people.filter((p) => {
			if (stageFilter === "all" && p.meta.stage === "personal") return false;
			if (stageFilter !== "all" && p.meta.stage !== stageFilter) return false;
			if (!q) return true;
			return p.name.toLowerCase().includes(q) || p.number.toLowerCase().includes(q) || p.meta.company.toLowerCase().includes(q) || p.meta.lastOutcome.toLowerCase().includes(q);
		});
	}, [
		people,
		stageFilter,
		query
	]);
	const openEditor = (p) => {
		setEditing({
			key: p.key,
			name: p.name,
			number: p.number
		});
		setDraftStage(p.meta.stage);
		setDraftDeal(p.meta.dealValueEtb > 0 ? String(p.meta.dealValueEtb) : "");
		setDraftCompany(p.meta.company);
		setDraftOutcome(p.meta.lastOutcome);
	};
	const saveEditor = () => {
		if (!editing) return;
		const numericDeal = Math.max(0, Number(draftDeal.replace(/[^\d.]/g, "")) || 0);
		onUpdateCrm(editing.key, {
			stage: draftStage,
			dealValueEtb: numericDeal,
			company: draftCompany.trim().slice(0, 60),
			lastOutcome: draftOutcome.trim().slice(0, 80),
			updatedAt: Date.now()
		});
		setEditing(null);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col sm:flex-row sm:items-end justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-2xl font-bold tracking-tight text-[#14161A] dark:text-[#F4F4F1]",
					style: { fontFamily: "\"Bricolage Grotesque\", \"Plus Jakarta Sans\", sans-serif" },
					children: "Sales Pipeline"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-[#626874] dark:text-[#989EA9]",
					children: "Phone-first mini-CRM — track lead stage, deal value (ETB), and call outcomes"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-4 text-xs font-mono tabular-nums",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[#626874] dark:text-[#989EA9]",
						children: "Open: "
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-bold text-[#14161A] dark:text-[#F4F4F1]",
						children: formatEtb(totals.openValue)
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[#626874] dark:text-[#989EA9]",
						children: "Won: "
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-bold text-[#16A34A] dark:text-[#4ADE80]",
						children: formatEtb(totals.wonValue)
					})] })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
						size: 16,
						className: "pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8B92A0]"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "search",
						value: query,
						onChange: (e) => setQuery(e.target.value),
						placeholder: "Search lead, company, number, or outcome…",
						"aria-label": "Search pipeline",
						className: "w-full h-11 pl-10 pr-9 rounded-xl bg-white dark:bg-[#151921] border border-[#E2E5EA] dark:border-white/[0.08] text-sm text-[#14161A] dark:text-[#F4F4F1] placeholder:text-[#8B92A0] focus:outline-none focus:border-[#E45A0D]"
					}),
					query && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setQuery(""),
						"aria-label": "Clear search",
						className: "absolute right-2.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-lg text-[#8B92A0] flex items-center justify-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 14 })
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "overflow-x-auto -mx-1 px-1",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					role: "group",
					"aria-label": "Filter pipeline by stage",
					className: "inline-flex items-center gap-1 p-1 rounded-xl bg-[#EAECEF] dark:bg-[#151921]",
					children: [{
						key: "all",
						label: `All (${stageCounts.all})`
					}, ...BUSINESS_STAGES.map((st) => ({
						key: st.key,
						label: `${st.shortLabel} (${stageCounts[st.key]})`
					}))].map((item) => {
						const active = stageFilter === item.key;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setStageFilter(item.key),
							className: `min-h-[34px] px-3 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${active ? "bg-white dark:bg-[#232936] text-[#14161A] dark:text-[#F4F4F1] shadow-xs" : "text-[#626874] dark:text-[#989EA9] hover:text-[#14161A] dark:hover:text-[#F4F4F1]"}`,
							children: item.label
						}, item.key);
					})
				})
			}),
			filtered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl bg-white dark:bg-[#151921] border border-[#E2E5EA] dark:border-white/[0.08] p-10 text-center space-y-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-semibold text-[#14161A] dark:text-[#F4F4F1]",
					children: "No contacts in this stage"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-[#626874] dark:text-[#989EA9]",
					children: "Assign stages or deal values to any business caller to build your sales pipeline."
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-2xl bg-white dark:bg-[#151921] border border-[#E2E5EA] dark:border-white/[0.08] divide-y divide-[#EEF0F4] dark:divide-white/[0.06] overflow-hidden",
				children: filtered.slice(0, 75).map((p) => {
					const stageInfo = BUSINESS_STAGES.find((s) => s.key === p.meta.stage) ?? BUSINESS_STAGES[0];
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[#FAFBFC] dark:hover:bg-white/[0.02]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => onSelectContact(p.number),
								className: "rounded-full shrink-0",
								"aria-label": `Open contact ${p.name}`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactAvatar, {
									name: p.name,
									number: p.number,
									size: "md"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => openEditor(p),
								className: "min-w-0 text-left",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-sm font-semibold text-[#14161A] dark:text-[#F4F4F1] truncate",
									children: [p.name, p.meta.company ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-normal text-[#626874] dark:text-[#989EA9]",
										children: [
											" ",
											"· ",
											p.meta.company
										]
									}) : null]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-[#626874] dark:text-[#989EA9] truncate tabular-nums",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `font-semibold ${stageInfo.accentClass}`,
											children: stageInfo.label
										}),
										p.meta.dealValueEtb > 0 ? ` · ${formatEtb(p.meta.dealValueEtb)}` : "",
										p.meta.lastOutcome ? ` · ${p.meta.lastOutcome}` : "",
										` · ${p.count} calls (${formatDuration(p.duration)})`
									]
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 shrink-0 pl-13 sm:pl-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									"aria-label": `Stage for ${p.name}`,
									value: p.meta.stage,
									onChange: (e) => onUpdateCrm(p.key, {
										stage: e.target.value,
										updatedAt: Date.now()
									}),
									className: "h-9 px-2.5 rounded-xl border border-[#E2E5EA] dark:border-white/[0.1] bg-[#F6F7F8] dark:bg-[#0D1014] text-xs font-medium text-[#14161A] dark:text-[#F4F4F1]",
									children: BUSINESS_STAGES.map((st) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: st.key,
										children: st.label
									}, st.key))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => openEditor(p),
									"aria-label": `Edit deal for ${p.name}`,
									className: "w-9 h-9 rounded-xl border border-[#E2E5EA] dark:border-white/[0.1] text-[#626874] dark:text-[#989EA9] hover:text-[#14161A] dark:hover:text-white flex items-center justify-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { size: 14 })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => onCallBack(p.number),
									"aria-label": `Call ${p.name}`,
									className: "w-9 h-9 rounded-xl bg-[#0F2544] dark:bg-[#F4F4F1] text-white dark:text-[#14161A] flex items-center justify-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { size: 14 })
								})
							]
						})]
					}, p.key);
				})
			}),
			editing && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 bg-black/55 flex items-end sm:items-center justify-center",
				onClick: () => setEditing(null),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					role: "dialog",
					"aria-modal": "true",
					"aria-label": "Edit business contact",
					onClick: (e) => e.stopPropagation(),
					className: "w-full sm:max-w-md rounded-t-3xl sm:rounded-2xl bg-white dark:bg-[#151921] border-t sm:border border-[#E2E5EA] dark:border-white/[0.1] p-5 pb-[calc(1.5rem+var(--ca-inset-bottom))] sm:pb-5 space-y-4 shadow-2xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Briefcase, {
									size: 16,
									className: "text-[#E45A0D] shrink-0"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "text-base font-bold text-[#14161A] dark:text-[#F4F4F1] truncate",
										children: editing.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-mono text-[#626874] dark:text-[#989EA9]",
										children: editing.number
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setEditing(null),
								"aria-label": "Close editor",
								className: "w-9 h-9 rounded-xl text-[#626874] hover:bg-[#EAECEF] dark:hover:bg-white/[0.06] flex items-center justify-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 16 })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs font-medium text-[#626874] dark:text-[#989EA9]",
										children: "Stage"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-3 gap-1.5",
										children: BUSINESS_STAGES.map((st) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setDraftStage(st.key),
											className: `min-h-[38px] px-2 rounded-xl border text-xs font-medium transition-colors ${draftStage === st.key ? "border-[#E45A0D] bg-[#FFF5EE] dark:bg-[#E45A0D]/15 text-[#E45A0D] dark:text-[#F4762C]" : "border-[#E2E5EA] dark:border-white/[0.08] text-[#14161A] dark:text-[#F4F4F1]"}`,
											children: st.shortLabel
										}, st.key))
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "text-xs font-medium text-[#626874] dark:text-[#989EA9]",
											children: "Deal value (ETB)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "number",
											min: "0",
											step: "100",
											value: draftDeal,
											onChange: (e) => setDraftDeal(e.target.value),
											placeholder: "e.g. 15000",
											className: "w-full h-10 px-3 rounded-xl bg-[#F6F7F8] dark:bg-[#0D1014] border border-[#E2E5EA] dark:border-white/[0.1] text-sm font-mono text-[#14161A] dark:text-[#F4F4F1] focus:outline-none focus:border-[#E45A0D]"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "text-xs font-medium text-[#626874] dark:text-[#989EA9]",
											children: "Company / Shop"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											value: draftCompany,
											onChange: (e) => setDraftCompany(e.target.value),
											placeholder: "Optional",
											className: "w-full h-10 px-3 rounded-xl bg-[#F6F7F8] dark:bg-[#0D1014] border border-[#E2E5EA] dark:border-white/[0.1] text-sm text-[#14161A] dark:text-[#F4F4F1] focus:outline-none focus:border-[#E45A0D]"
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "text-xs font-medium text-[#626874] dark:text-[#989EA9]",
											children: "Last call outcome"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex flex-wrap gap-1.5",
											children: QUICK_CALL_OUTCOMES.map((outcome) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setDraftOutcome(outcome),
												className: `px-2.5 py-1.5 rounded-lg border text-[11px] font-medium transition-colors ${draftOutcome === outcome ? "border-[#E45A0D] bg-[#FFF5EE] dark:bg-[#E45A0D]/15 text-[#E45A0D] dark:text-[#F4762C]" : "border-[#E2E5EA] dark:border-white/[0.08] text-[#626874] dark:text-[#989EA9]"}`,
												children: outcome
											}, outcome))
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											value: draftOutcome,
											onChange: (e) => setDraftOutcome(e.target.value),
											placeholder: "Or type custom outcome…",
											className: "w-full h-10 px-3 rounded-xl bg-[#F6F7F8] dark:bg-[#0D1014] border border-[#E2E5EA] dark:border-white/[0.1] text-sm text-[#14161A] dark:text-[#F4F4F1] focus:outline-none focus:border-[#E45A0D]"
										})
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2.5 pt-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setEditing(null),
								className: "flex-1 min-h-[44px] rounded-xl border border-[#E2E5EA] dark:border-white/[0.1] text-xs font-semibold text-[#14161A] dark:text-[#F4F4F1]",
								children: "Cancel"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: saveEditor,
								className: "flex-1 min-h-[44px] rounded-xl bg-[#0F2544] dark:bg-[#F4F4F1] text-white dark:text-[#14161A] text-xs font-semibold",
								children: "Save deal"
							})]
						})
					]
				})
			})
		]
	});
}
// src/preview/v107/BusinessSetupV107.tsx
var WEEKDAYS = [
	{
		day: 1,
		label: "Mon"
	},
	{
		day: 2,
		label: "Tue"
	},
	{
		day: 3,
		label: "Wed"
	},
	{
		day: 4,
		label: "Thu"
	},
	{
		day: 5,
		label: "Fri"
	},
	{
		day: 6,
		label: "Sat"
	},
	{
		day: 0,
		label: "Sun"
	}
];
var SLA_OPTIONS = [
	10,
	15,
	30,
	60
];
function BusinessSetupV107({ config, onUpdateConfig, onOpenReminders, onOpenGuide, onOpenWhatsNew, onOpenAndroidSetup, onSelectContact, onCheckForUpdates }) {
	const { simLabels } = useCalls();
	const toggleWorkDay = (day) => {
		const next = config.workDays.includes(day) ? config.workDays.filter((d) => d !== day) : [...config.workDays, day].sort((a, b) => a - b);
		if (next.length > 0) onUpdateConfig({ workDays: next });
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-2xl font-bold tracking-tight text-[#14161A] dark:text-[#F4F4F1]",
				style: { fontFamily: "\"Bricolage Grotesque\", \"Plus Jakarta Sans\", sans-serif" },
				children: "Business Setup"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-[#626874] dark:text-[#989EA9]",
				children: "Configure your work SIM, business hours, and callback speed goal (saved locally for V1.0.7 preview)"
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-2xl bg-white dark:bg-[#151921] border border-[#E2E5EA] dark:border-white/[0.08] p-5 space-y-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-xs font-medium text-[#626874] dark:text-[#989EA9]",
								children: "Business / Team Name (used on exported reports)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: config.businessName,
								onChange: (e) => onUpdateConfig({ businessName: e.target.value.slice(0, 60) }),
								placeholder: "e.g. Addis Trading Co.",
								className: "w-full h-10 px-3 rounded-xl bg-[#F6F7F8] dark:bg-[#0D1014] border border-[#E2E5EA] dark:border-white/[0.1] text-sm text-[#14161A] dark:text-[#F4F4F1] focus:outline-none focus:border-[#E45A0D]"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-xs font-medium text-[#626874] dark:text-[#989EA9]",
								children: "Business SIM line"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-3 gap-1.5",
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
									onClick: () => onUpdateConfig({ businessSim: opt.key }),
									className: `h-10 px-2.5 rounded-xl border text-xs font-medium truncate transition-colors ${config.businessSim === opt.key ? "border-[#E45A0D] bg-[#FFF5EE] dark:bg-[#E45A0D]/15 text-[#E45A0D] dark:text-[#F4762C]" : "border-[#E2E5EA] dark:border-white/[0.08] text-[#14161A] dark:text-[#F4F4F1]"}`,
									children: opt.label
								}, opt.key))
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-medium text-[#626874] dark:text-[#989EA9]",
							children: "Working days"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap gap-1.5",
							children: WEEKDAYS.map((w) => {
								const active = config.workDays.includes(w.day);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => toggleWorkDay(w.day),
									className: `min-h-[36px] px-3 rounded-xl border text-xs font-semibold transition-colors ${active ? "border-[#0F2544] dark:border-[#F4762C] bg-[#0F2544] dark:bg-[#F4762C] text-white" : "border-[#E2E5EA] dark:border-white/[0.08] text-[#626874] dark:text-[#989EA9]"}`,
									children: w.label
								}, w.day);
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 sm:grid-cols-3 gap-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-xs font-medium text-[#626874] dark:text-[#989EA9]",
									children: "Opens at"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									value: config.workStartHour,
									onChange: (e) => {
										const start = Number(e.target.value);
										onUpdateConfig({
											workStartHour: start,
											workEndHour: Math.max(start + 1, config.workEndHour)
										});
									},
									className: "w-full h-10 px-3 rounded-xl bg-[#F6F7F8] dark:bg-[#0D1014] border border-[#E2E5EA] dark:border-white/[0.1] text-sm font-mono text-[#14161A] dark:text-[#F4F4F1]",
									children: Array.from({ length: 23 }, (_, h) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: h,
										children: formatHourShort(h)
									}, h))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-xs font-medium text-[#626874] dark:text-[#989EA9]",
									children: "Closes at"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									value: config.workEndHour,
									onChange: (e) => onUpdateConfig({ workEndHour: Number(e.target.value) }),
									className: "w-full h-10 px-3 rounded-xl bg-[#F6F7F8] dark:bg-[#0D1014] border border-[#E2E5EA] dark:border-white/[0.1] text-sm font-mono text-[#14161A] dark:text-[#F4F4F1]",
									children: Array.from({ length: 24 - config.workStartHour }, (_, idx) => {
										const h = config.workStartHour + 1 + idx;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: h,
											children: h === 24 ? "12 AM (Midnight)" : formatHourShort(h)
										}, h);
									})
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-xs font-medium text-[#626874] dark:text-[#989EA9]",
									children: "Callback speed goal"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-4 gap-1.5",
									children: SLA_OPTIONS.map((mins) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => onUpdateConfig({ slaTargetMinutes: mins }),
										className: `h-10 rounded-xl border text-xs font-mono font-semibold transition-colors ${config.slaTargetMinutes === mins ? "border-[#E45A0D] bg-[#FFF5EE] dark:bg-[#E45A0D]/15 text-[#E45A0D] dark:text-[#F4762C]" : "border-[#E2E5EA] dark:border-white/[0.08] text-[#14161A] dark:text-[#F4F4F1]"}`,
										children: [mins, "m"]
									}, mins))
								})]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "pt-2 border-t border-[#E2E5EA] dark:border-white/[0.08]",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsTab, {
					onOpenReminders,
					onOpenGuide,
					onOpenWhatsNew,
					onOpenAndroidSetup,
					onSelectContact,
					onCheckForUpdates
				})
			})
		]
	});
}
// src/preview/v107/AppShellV107.tsx
var MOBILE_TABS = [
	{
		key: "overview",
		label: "Overview",
		icon: ChartColumn
	},
	{
		key: "leads",
		label: "Leads",
		icon: Flame
	},
	{
		key: "pipeline",
		label: "Pipeline",
		icon: Briefcase
	},
	{
		key: "calls",
		label: "Calls",
		icon: Phone
	},
	{
		key: "setup",
		label: "Setup",
		icon: Settings
	}
];
function AppShellV107({ headerDates, pendingFollowUps, onSelectCall, onSelectContact, onCallBack, onOpenReminders, onOpenWishes, onOpenGuide, onOpenWhatsNew, onOpenAndroidSetup, onCheckForUpdates }) {
	const { theme, themePreference, setThemeMode, toggleTheme, pinEnabled, biometricUnlockEnabled, lockApp, authUser, cachedSession, isGuest, profileName, userPhotoUrl, openAuthPrompt, exitGuestMode, isAdmin, pendingAdminChatThreadUid, showNotice } = useCalls();
	const activeAccount = authUser ?? (cachedSession?.emailVerified ? cachedSession : null);
	const uid = activeAccount?.uid ?? null;
	const [activeTab, setActiveTab] = (0, import_react.useState)("overview");
	const [bizState, setBizState] = (0, import_react.useState)(() => loadBusinessState(uid));
	(0, import_react.useEffect)(() => {
		setBizState(loadBusinessState(uid));
	}, [uid]);
	(0, import_react.useEffect)(() => {
		if (isAdmin && pendingAdminChatThreadUid) setActiveTab("admin");
	}, [isAdmin, pendingAdminChatThreadUid]);
	const updateBizState = (0, import_react.useCallback)((updater) => {
		setBizState((prev) => {
			const next = updater(prev);
			saveBusinessState(uid, next);
			return next;
		});
	}, [uid]);
	const handleUpdateConfig = (0, import_react.useCallback)((patch) => {
		updateBizState((prev) => ({
			...prev,
			config: {
				...prev.config,
				...patch
			}
		}));
	}, [updateBizState]);
	const handleUpdateCrm = (0, import_react.useCallback)((contactKey, patch) => {
		updateBizState((prev) => {
			const existing = prev.crm[contactKey] ?? {
				stage: "lead",
				dealValueEtb: 0,
				company: "",
				lastOutcome: "",
				updatedAt: Date.now()
			};
			return {
				...prev,
				crm: {
					...prev.crm,
					[contactKey]: {
						...existing,
						...patch,
						updatedAt: Date.now()
					}
				}
			};
		});
	}, [updateBizState]);
	const handleSetStage = (0, import_react.useCallback)((contactKey, stage) => {
		handleUpdateCrm(contactKey, { stage });
		showNotice(`Stage updated to ${stage}.`);
	}, [handleUpdateCrm, showNotice]);
	const handleSetCallOutcome = (0, import_react.useCallback)((callId, contactKey, outcome) => {
		updateBizState((prev) => {
			const nextOutcomes = { ...prev.callOutcomes };
			if (outcome) nextOutcomes[callId] = outcome;
			else delete nextOutcomes[callId];
			const existingCrm = prev.crm[contactKey];
			const nextCrm = outcome ? {
				...prev.crm,
				[contactKey]: {
					stage: existingCrm?.stage ?? "lead",
					dealValueEtb: existingCrm?.dealValueEtb ?? 0,
					company: existingCrm?.company ?? "",
					lastOutcome: outcome,
					updatedAt: Date.now()
				}
			} : prev.crm;
			return {
				...prev,
				callOutcomes: nextOutcomes,
				crm: nextCrm
			};
		});
		showNotice(outcome ? `Logged outcome: ${outcome}` : "Call outcome cleared.");
	}, [updateBizState, showNotice]);
	const isDark = theme === "dark-gray";
	const desktopTabs = [
		...MOBILE_TABS,
		{
			key: "calendar",
			label: "Calendar",
			icon: Calendar
		},
		...isAdmin ? [{
			key: "admin",
			label: "Admin",
			icon: ShieldCheck
		}] : []
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-[#F6F7F8] dark:bg-[#0D1014] text-[#14161A] dark:text-[#F4F4F1] flex flex-col md:flex-row",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "hidden md:sticky md:top-0 md:flex md:h-screen md:w-60 md:shrink-0 md:flex-col md:overflow-y-auto border-r border-[#E2E5EA] dark:border-white/[0.08] bg-white dark:bg-[#151921] p-5 justify-between gap-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandLogo, { size: 32 }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-base font-bold tracking-tight text-[#14161A] dark:text-[#F4F4F1] whitespace-nowrap truncate leading-tight",
									style: { fontFamily: "\"Bricolage Grotesque\", \"Plus Jakarta Sans\", sans-serif" },
									children: "Call Analyzer"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-[11px] font-medium text-[#E45A0D] dark:text-[#F4762C]",
									children: "Business Suite"
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "pl-[42px] text-[11px] font-mono tabular-nums text-[#626874] dark:text-[#989EA9]",
							children: headerDates.ec
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
						className: "space-y-1",
						"aria-label": "Business navigation",
						children: desktopTabs.map((tab) => {
							const Icon = tab.icon;
							const active = activeTab === tab.key;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setActiveTab(tab.key),
								className: `w-full min-h-[42px] px-3 rounded-xl flex items-center gap-3 text-sm font-medium whitespace-nowrap transition-colors ${active ? "bg-[#0F2544] dark:bg-white/[0.1] text-white font-semibold" : "text-[#626874] dark:text-[#989EA9] hover:text-[#14161A] dark:hover:text-[#F4F4F1] hover:bg-[#F6F7F8] dark:hover:bg-white/[0.04]"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
									size: 17,
									className: active ? "text-[#F4762C] shrink-0" : "shrink-0"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tab.label })]
							}, tab.key);
						})
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1.5 pt-4 border-t border-[#E2E5EA] dark:border-white/[0.08]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onOpenReminders,
							className: "w-full min-h-[38px] px-3 rounded-xl text-xs font-medium text-[#14161A] dark:text-[#F4F4F1] hover:bg-[#F6F7F8] dark:hover:bg-white/[0.06] flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, {
									size: 14,
									className: "text-[#626874]"
								}), "Alerts & Wishes"]
							}), pendingFollowUps > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono text-xs font-semibold tabular-nums text-[#E45A0D]",
								children: pendingFollowUps
							})]
						}),
						(pinEnabled || biometricUnlockEnabled) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: lockApp,
							className: "w-full min-h-[38px] px-3 rounded-xl text-xs font-medium text-[#626874] dark:text-[#989EA9] hover:text-[#14161A] dark:hover:text-white hover:bg-[#F6F7F8] dark:hover:bg-white/[0.06] flex items-center gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { size: 14 }), "Lock screen"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onOpenGuide,
							className: "w-full min-h-[38px] px-3 rounded-xl text-xs font-medium text-[#626874] dark:text-[#989EA9] hover:text-[#14161A] dark:hover:text-white hover:bg-[#F6F7F8] dark:hover:bg-white/[0.06] flex items-center gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, { size: 14 }), "Guide"]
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
							onClick: () => setActiveTab("setup"),
							className: "w-full mt-2 px-2.5 py-2 rounded-xl hover:bg-[#F6F7F8] dark:hover:bg-white/[0.06] flex items-center gap-2.5 text-left",
							children: [userPhotoUrl || activeAccount.photoURL ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: userPhotoUrl || activeAccount.photoURL || "",
								alt: profileName || activeAccount.displayName || "Account",
								referrerPolicy: "no-referrer",
								className: "w-7 h-7 rounded-full object-cover shrink-0"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "w-7 h-7 rounded-full bg-[#0F2544] text-white text-xs font-bold flex items-center justify-center shrink-0",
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
								className: "w-full min-h-[40px] px-3 rounded-xl bg-[#E45A0D] hover:bg-[#C94D09] text-xs font-semibold text-white flex items-center justify-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogIn, { size: 14 }), "Sign in"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: exitGuestMode,
								className: "w-full min-h-[34px] px-3 rounded-xl text-[11px] font-medium text-[#626874] dark:text-[#989EA9]",
								children: "Exit demo"
							})]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "md:hidden sticky top-0 z-30 ca-safe-pt bg-[#F6F7F8]/92 dark:bg-[#0D1014]/92 backdrop-blur-md border-b border-[#E2E5EA] dark:border-white/[0.08]",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "h-[52px] px-4 flex items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5 min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandLogo, { size: 28 }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-sm font-bold tracking-tight text-[#14161A] dark:text-[#F4F4F1] truncate leading-tight",
								style: { fontFamily: "\"Bricolage Grotesque\", \"Plus Jakarta Sans\", sans-serif" },
								children: bizState.config.businessName || "Call Analyzer"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "block text-[10px] font-medium text-[#E45A0D] dark:text-[#F4762C] leading-tight truncate",
								children: ["Business · ", headerDates.ec]
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1 shrink-0",
						children: [
							(pinEnabled || biometricUnlockEnabled) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: lockApp,
								"aria-label": "Lock screen",
								className: "w-10 h-10 rounded-xl text-[#626874] dark:text-[#989EA9] flex items-center justify-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { size: 16 })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setActiveTab("calendar"),
								"aria-label": "Ethiopian calendar",
								className: `w-10 h-10 rounded-xl flex items-center justify-center ${activeTab === "calendar" ? "text-[#E45A0D]" : "text-[#626874] dark:text-[#989EA9]"}`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { size: 17 })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: onOpenReminders,
								"aria-label": "Alerts and wishes",
								className: "min-w-[40px] h-10 px-2 rounded-xl text-[#14161A] dark:text-[#F4F4F1] flex items-center justify-center gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { size: 17 }), pendingFollowUps > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-mono font-bold tabular-nums text-[#E45A0D]",
									children: pendingFollowUps
								})]
							})
						]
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
							className: "mb-5 rounded-2xl bg-white dark:bg-[#151921] border border-[#E2E5EA] dark:border-white/[0.08] px-4 py-3 flex flex-wrap items-center justify-between gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-semibold text-[#14161A] dark:text-[#F4F4F1]",
									children: "Business Demo Mode"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-[#626874] dark:text-[#989EA9]",
									children: "Sign in to analyze your own business calls and save CRM stages privately."
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => openAuthPrompt("signin"),
									className: "min-h-[36px] px-3.5 rounded-xl bg-[#0F2544] dark:bg-[#F4F4F1] text-white dark:text-[#14161A] text-xs font-semibold flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogIn, { size: 13 }), "Sign in"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => openAuthPrompt("signup"),
									className: "min-h-[36px] px-3 rounded-xl border border-[#E2E5EA] dark:border-white/[0.1] text-xs font-semibold text-[#14161A] dark:text-[#F4F4F1] flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { size: 13 }), "Sign up"]
								})]
							})]
						}),
						activeTab === "overview" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BusinessOverviewV107, {
							config: bizState.config,
							crm: bizState.crm,
							callOutcomes: bizState.callOutcomes,
							onCallBack,
							onOpenLeadsTab: () => setActiveTab("leads"),
							onSelectContact
						}),
						activeTab === "leads" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BusinessLeadsV107, {
							config: bizState.config,
							crm: bizState.crm,
							onSetStage: handleSetStage,
							onCallBack,
							onSelectContact
						}),
						activeTab === "pipeline" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BusinessPipelineV107, {
							config: bizState.config,
							crm: bizState.crm,
							onUpdateCrm: handleUpdateCrm,
							onSelectContact,
							onCallBack
						}),
						activeTab === "calls" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BusinessCallsV107, {
							config: bizState.config,
							crm: bizState.crm,
							callOutcomes: bizState.callOutcomes,
							onSetCallOutcome: handleSetCallOutcome,
							onSelectCall,
							onSelectContact,
							onCallBack
						}),
						activeTab === "calendar" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EthiopianCalendarView, {
							onSelectContact,
							onOpenWishes
						}),
						activeTab === "setup" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BusinessSetupV107, {
							config: bizState.config,
							onUpdateConfig: handleUpdateConfig,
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
				"aria-label": "Business mobile navigation",
				className: "md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/94 dark:bg-[#151921]/94 backdrop-blur-md border-t border-[#E2E5EA] dark:border-white/[0.08] ca-safe-pb",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-[60px] grid grid-cols-5 items-center px-1",
					children: MOBILE_TABS.map((tab) => {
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
export { AppShellV107 };
