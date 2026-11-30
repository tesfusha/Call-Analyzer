const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/web-CCiAV7xz.js","assets/dist-guMUs3Y3.js","assets/definitions-CNm_Q92W.js"])))=>i.map(i=>d[i]);
import { r as registerPlugin } from "./dist-guMUs3Y3.js";
import { t as Directory } from "./definitions-CNm_Q92W.js";
import { t as __vitePreload } from "./preload-helper-BhofnfyO.js";
import { p as APP_VERSION } from "./backNavigation-ChKrJuNw.js";
import { $t as runNativeChunkedFileExport, At as estimateCallCostEtb, G as carrierStats, K as computeTotals, Kt as isNativeCapacitor, Nt as formatSimDisplay, Ut as hasNativeChunkedFileExportPlugin, Wt as hasNativeFileExportPlugin, at as formatDateTime, en as runNativeFileExport, et as totalSpendEtb, g as computeScoreFromHistory, jt as formatEtb, mt as formatEthiopianShort, ot as formatDuration, p as formatDisplayNameOrPhone, q as contactStats } from "./CallsContext-eALckPl2.js";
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
// node_modules/@capacitor/filesystem/dist/esm/index.js
var Filesystem = registerPlugin("Filesystem", { web: () => __vitePreload(() => import("./web-CCiAV7xz.js").then((m) => new m.FilesystemWeb()), __vite__mapDeps([0,1,2])) });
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
export { saveAndShareBytes as a, downloadTextFile as i, callsToCsv as n, shareContactVcard as o, callsToHtmlReport as r, Filesystem as s, buildVersionedBackupJson as t };
