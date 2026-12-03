import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { An as require_react } from "./vendor-icons-DkXSjauP.js";
// src/lib/appInfo.ts
var APP_NAME = "Call Analyzer - ETH";
var APP_VERSION_NAME = "1.0.10";
var APP_VERSION = APP_VERSION_NAME;
var APP_RELEASE_LABEL = "Auto Dual-SIM, Multi-Number Contacts, Savings Advisor & Spam Guard";
var APP_CONTACT_EMAIL = "tesfutilahun33@gmail.com";
var APP_TELEGRAM_HANDLE = "t.me/callanalyzer_eth";
var APP_TELEGRAM_URL = "https://t.me/callanalyzer_eth";
var GUIDE_SEEN_KEY = "callanalyzer.guideSeen.v1";
var WHATS_NEW_SEEN_KEY = "callanalyzer.whatsNewVersion.v1";
var UPDATE_VERSION_URL = "https://youthful-limiter-kjk7s.web.app/version.json";
var UPDATE_CHECK_INTERVAL_MS = 864e5;
var APP_PRIVACY_NOTE = "Call logs, contacts, schedules, wishes, and notes stay strictly local on your device.";
var LATEST_RELEASE_NOTES = [
	{
		id: "multi-number-contacts",
		title: "Multi-Number Contacts & Auto Dual-SIM",
		detail: "Add, edit, delete, and set Primary or Secondary numbers per contact with automatic SIM call detection and 1-tap dialing."
	},
	{
		id: "duplicate-contact-merger",
		title: "Smart Duplicate Contact Merger",
		detail: "Automatically detects carrier or suffix duplicates (like \"Abebe\" + \"Abebe SFC\") and merges them cleanly in one tap."
	},
	{
		id: "best-time-and-savings",
		title: "Best Time to Call & Airtime Savings Advisor",
		detail: "See each contact’s peak answer window and preferred carrier line, plus 30-day Ethio Telecom & Safaricom bundle savings."
	},
	{
		id: "spam-flash-guard",
		title: "Spam & Flash-Ring Guard",
		detail: "Keeps spam-tagged callers out of missed-call triage & Work Reports and adds a 1-tap Hide Spam & Flash filter in Calls."
	}
];
var ADMIN_RELEASE_NOTES = [{
	id: "admin-test-lab",
	title: "Admin-Only Test Lab",
	detail: "UI test versions (v1.0.4–v1.1.0), 10s background alarm test, and per-category notification icon testers."
}, {
	id: "promo-studio-scenes",
	title: "Streamlined Promo Studio",
	detail: "Collapsible story hooks, script scenes, and cleaner optional auto-captions."
}];
var APP_FEATURES = [
	{
		title: "Dual-SIM Auto Sync & Backups",
		detail: "Auto-sync Android calls & contacts, import CSV/JSON/vCard, and backup."
	},
	{
		title: "Usage Charts & PDF Reports",
		detail: "Inspect call volume, ETB spend, and carrier splits with PDF export."
	},
	{
		title: "Voice Bundles & Carrier USSD",
		detail: "Track SIM minute packages, expiry, and dial USSD shortcodes fast."
	},
	{
		title: "Ethiopian Calendar & Privacy",
		detail: "Track holidays, birthdays, and follow-ups with 4-digit PIN lock."
	}
];
// src/lib/backNavigation.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var backStack = [];
var discardListeners = /* @__PURE__ */ new Set();
var stackCountListeners = /* @__PURE__ */ new Set();
var nextOrder = 1;
var activeDiscardPrompt = null;
var lastExitAttemptAt = 0;
function notifyStackCount() {
	const count = backStack.length;
	stackCountListeners.forEach((listener) => listener(count));
}
function setDiscardPrompt(next) {
	activeDiscardPrompt = next;
	discardListeners.forEach((listener) => listener(next));
}
function upsertBackEntry(id, opts) {
	const existingIdx = backStack.findIndex((entry) => entry.id === id);
	const priority = opts.priority ?? 50;
	if (existingIdx >= 0) backStack[existingIdx] = {
		...backStack[existingIdx],
		priority,
		onBack: opts.onBack,
		hasUnsavedChanges: opts.hasUnsavedChanges,
		unsavedMessage: opts.unsavedMessage
	};
	else {
		backStack.push({
			id,
			priority,
			order: nextOrder++,
			onBack: opts.onBack,
			hasUnsavedChanges: opts.hasUnsavedChanges,
			unsavedMessage: opts.unsavedMessage
		});
		notifyStackCount();
	}
}
function removeBackEntry(id) {
	const idx = backStack.findIndex((entry) => entry.id === id);
	if (idx >= 0) {
		backStack.splice(idx, 1);
		notifyStackCount();
	}
}
function getTopBackEntry() {
	if (backStack.length === 0) return null;
	let top = backStack[0];
	for (let i = 1; i < backStack.length; i++) {
		const candidate = backStack[i];
		if (candidate.priority > top.priority || candidate.priority === top.priority && candidate.order > top.order) top = candidate;
	}
	return top;
}
function useBackHandler({ id, active, onBack, hasUnsavedChanges, unsavedMessage = "You have unsaved changes. Discard them and go back?", priority = 50 }) {
	const onBackRef = (0, import_react.useRef)(onBack);
	const hasUnsavedRef = (0, import_react.useRef)(hasUnsavedChanges);
	const messageRef = (0, import_react.useRef)(unsavedMessage);
	(0, import_react.useEffect)(() => {
		onBackRef.current = onBack;
		hasUnsavedRef.current = hasUnsavedChanges;
		messageRef.current = unsavedMessage;
	}, [
		onBack,
		hasUnsavedChanges,
		unsavedMessage
	]);
	(0, import_react.useEffect)(() => {
		if (!active) {
			removeBackEntry(id);
			return;
		}
		upsertBackEntry(id, {
			priority,
			onBack: () => onBackRef.current(),
			hasUnsavedChanges: () => Boolean(hasUnsavedRef.current?.()),
			unsavedMessage: messageRef.current
		});
		return () => {
			removeBackEntry(id);
		};
	}, [
		active,
		id,
		priority
	]);
}
function useDiscardPrompt() {
	const [prompt, setPrompt] = (0, import_react.useState)(activeDiscardPrompt);
	(0, import_react.useEffect)(() => {
		discardListeners.add(setPrompt);
		return () => {
			discardListeners.delete(setPrompt);
		};
	}, []);
	return prompt;
}
function dispatchBackNavigation({ isLocked, onMinimizeApp, canStepBackTab, stepBackTab, showExitToast, onExitApp }) {
	if (activeDiscardPrompt) {
		activeDiscardPrompt.onCancel();
		return "handled";
	}
	if (isLocked) {
		onMinimizeApp();
		return "handled";
	}
	const top = getTopBackEntry();
	if (top) {
		if (top.hasUnsavedChanges?.()) {
			const targetBack = top.onBack;
			setDiscardPrompt({
				open: true,
				message: top.unsavedMessage || "You have unsaved changes. Discard them and go back?",
				onConfirm: () => {
					setDiscardPrompt(null);
					targetBack();
				},
				onCancel: () => {
					setDiscardPrompt(null);
				}
			});
			return "handled";
		}
		top.onBack();
		return "handled";
	}
	if (canStepBackTab()) {
		stepBackTab();
		return "handled";
	}
	const now = Date.now();
	if (now - lastExitAttemptAt <= 2e3) {
		lastExitAttemptAt = 0;
		onExitApp();
		return "exit-now";
	}
	lastExitAttemptAt = now;
	showExitToast();
	return "exit-warning";
}
function resetExitBackTimer() {
	lastExitAttemptAt = 0;
}
export { UPDATE_CHECK_INTERVAL_MS as _, ADMIN_RELEASE_NOTES as a, APP_NAME as c, APP_TELEGRAM_HANDLE as d, APP_TELEGRAM_URL as f, LATEST_RELEASE_NOTES as g, GUIDE_SEEN_KEY as h, useDiscardPrompt as i, APP_PRIVACY_NOTE as l, APP_VERSION_NAME as m, resetExitBackTimer as n, APP_CONTACT_EMAIL as o, APP_VERSION as p, useBackHandler as r, APP_FEATURES as s, dispatchBackNavigation as t, APP_RELEASE_LABEL as u, UPDATE_VERSION_URL as v, WHATS_NEW_SEEN_KEY as y };
