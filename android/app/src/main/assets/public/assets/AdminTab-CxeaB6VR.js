const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/PromoVideoStudio-Kziyx15B.js","assets/rolldown-runtime-DQp2zzRu.js","assets/vendor-icons-DkXSjauP.js","assets/esm-DG3vrzQj.js","assets/index-6dL4IE0d.js","assets/vendor-react-DJT9Yrwq.js","assets/vendor-motion-TnwEVXu1.js","assets/use-reduced-motion-CelCPAVA.js","assets/CallsContext-DgoWYCJ-.js","assets/vendor-firebase-QkE8cfqz.js","assets/backNavigation-CCWT4frs.js","assets/useLockBodyScroll-DsbGnCTG.js","assets/DateTimePicker-D0UZ3GQW.js","assets/schedule-DSIY470d.js","assets/index-Bf9_80zQ.css"])))=>i.map(i=>d[i]);
import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { $t as Clock, A as Sparkles, An as require_react, F as ShieldCheck, Ft as FlaskConical, G as Radio, Gt as Download, H as Search, Ht as Eye, On as ArrowLeft, Pt as Gift, Q as PhoneMissed, Rt as Film, S as Trash2, St as Lightbulb, V as Send, W as RefreshCw, Wt as ExternalLink, Yt as Copy, a as Webhook, b as TrendingUp, bt as LoaderCircle, dt as MessageSquare, f as UserX, h as UserCheck, k as Square, kn as Activity, ln as ChartColumn, mn as CalendarDays, n as X, nn as CirclePause, on as ChevronDown, pt as Megaphone, rn as CircleCheck, tn as CirclePlay, tt as Pencil, u as Users, wt as Layers, y as TriangleAlert, yn as Bell } from "./vendor-icons-DkXSjauP.js";
import { C as setDesignVersion, I as BroadcastRibbonCard, L as BroadcastTickerCard, M as CategoryPanel, N as CategoryTabs, P as BroadcastBannerCard, R as FlaticonIcon, S as __vitePreload, a as setSupportThreadStatus, f as downloadTextFile, k as CustomSelect, o as subscribeAdminSupportThreads, r as sendAdminSupportReply, s as subscribeSupportMessages, t as markThreadReadByAdmin, w as useDesignVersion } from "./index-6dL4IE0d.js";
import { n as AnimatePresence, t as useReducedMotion } from "./use-reduced-motion-CelCPAVA.js";
import { f as require_jsx_runtime, t as motion } from "./vendor-motion-TnwEVXu1.js";
import { Dn as triggerHaptic, M as toEatDateString, bt as formatDateTime, h as buildYesterdayCallSummary, jt as formatEthiopianShort, mn as isNativeCapacitor, n as useCalls, u as auth, yt as firstGraphemes } from "./CallsContext-DgoWYCJ-.js";
import { f as APP_TELEGRAM_URL, m as APP_VERSION_NAME, p as APP_VERSION } from "./backNavigation-CCWT4frs.js";
// src/components/CollapsibleSection.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function CollapsibleSection({ title, summary, icon: Icon, flaticon, open, onToggle, rightHint, children, className = "", contentClassName = "" }) {
	const prefersReducedMotion = useReducedMotion();
	const baseId = (0, import_react.useId)();
	const headerId = `${baseId}-header`;
	const panelId = `${baseId}-panel`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: `rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] overflow-hidden ${className}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			id: headerId,
			type: "button",
			"aria-expanded": open,
			"aria-controls": panelId,
			onClick: () => {
				triggerHaptic("tap");
				onToggle();
			},
			className: "w-full min-h-[60px] px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-[#F8FAFC] dark:hover:bg-[var(--dark-elevated)]/60 transition-colors",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-3 min-w-0 flex-1",
				children: [(flaticon || Icon) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "w-9 h-9 rounded-xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0",
					children: flaticon ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlaticonIcon, {
						name: flaticon,
						className: "text-[17px]"
					}) : Icon && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { size: 17 })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 flex-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-sm font-semibold text-[#08246B] dark:text-white leading-snug break-words",
						children: title
					}), summary && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-words",
						children: summary
					})]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-1.5 text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] shrink-0",
				children: [rightHint && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "hidden sm:inline",
					children: rightHint
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
					size: 16,
					className: `transition-transform duration-200 ${open ? "rotate-180 text-[#FF6A00]" : ""}`
				})]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
			initial: false,
			children: open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				id: panelId,
				role: "region",
				"aria-labelledby": headerId,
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
					duration: prefersReducedMotion ? .08 : .14,
					ease: [
						.16,
						1,
						.3,
						1
					]
				},
				className: "overflow-hidden",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: `border-t border-[#DDE4EA] dark:border-[var(--dark-border)] ${contentClassName}`,
					children
				})
			})
		})]
	});
}
// src/lib/apiBase.ts
var API_BASE_STORAGE_KEY = "callanalyzer.apiBaseUrl.v1";
/**
* Validates and normalizes a remote backend origin URL.
* Strictly permits HTTPS origins only (no javascript:, data:, or cleartext http:).
*/
function normalizeApiBaseUrl(raw) {
	const trimmed = (raw ?? "").trim();
	if (!trimmed) return "";
	const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
	try {
		const parsed = new URL(candidate);
		if (parsed.protocol !== "https:") return "";
		if (!parsed.hostname || parsed.hostname === "localhost" || parsed.hostname === "127.0.0.1") return "";
		return parsed.origin;
	} catch {
		return "";
	}
}
/**
* Returns true when running inside the Capacitor Android APK or a static-only
* hosting origin (e.g. Firebase Hosting) that does not run Express `/api/*` routes.
*/
function isStaticOnlyClient() {
	if (isNativeCapacitor()) return true;
	if (typeof window === "undefined") return false;
	const host = (window.location.hostname || "").toLowerCase();
	return host.endsWith(".web.app") || host.endsWith(".firebaseapp.com");
}
function getEnvApiBaseUrl() {
	try {
		return normalizeApiBaseUrl(void 0);
	} catch {
		return "";
	}
}
function getSavedApiBaseUrl() {
	if (typeof window === "undefined") return "";
	try {
		return normalizeApiBaseUrl(window.localStorage.getItem(API_BASE_STORAGE_KEY));
	} catch {
		return "";
	}
}
function getConfiguredApiBaseUrl() {
	return getSavedApiBaseUrl() || getEnvApiBaseUrl();
}
function setConfiguredApiBaseUrl(raw) {
	const normalized = normalizeApiBaseUrl(raw);
	if (!normalized) throw new Error("Enter a valid HTTPS server URL (for example: https://your-service.run.app).");
	if (typeof window !== "undefined") try {
		window.localStorage.setItem(API_BASE_STORAGE_KEY, normalized);
	} catch {}
	return normalized;
}
function clearConfiguredApiBaseUrl() {
	if (typeof window === "undefined") return;
	try {
		window.localStorage.removeItem(API_BASE_STORAGE_KEY);
	} catch {}
}
/**
* Resolves a backend `/api/...` path against the configured HTTPS backend origin
* (when set, such as inside the Android APK or static hosting), or leaves it
* relative on full-stack web deployments.
*/
function resolveApiUrl(path) {
	const cleanPath = path.startsWith("/") ? path : `/${path}`;
	const base = getConfiguredApiBaseUrl();
	if (!base) return cleanPath;
	return `${base}${cleanPath}`;
}
async function testApiServerHealth(rawUrl) {
	const origin = normalizeApiBaseUrl(rawUrl);
	if (!origin) return {
		ok: false,
		origin: "",
		error: "Enter a valid HTTPS server URL (for example: https://your-service.run.app)."
	};
	try {
		const res = await fetch(`${origin}/api/health`, {
			method: "GET",
			cache: "no-store"
		});
		if (!(res.headers.get("content-type") ?? "").toLowerCase().includes("application/json")) return {
			ok: false,
			origin,
			error: `Server at ${origin} returned HTML/non-JSON (${res.status}). Make sure it runs the Node backend (server.ts), not static hosting.`
		};
		const data = await res.json();
		if (!res.ok || data.ok !== true) return {
			ok: false,
			origin,
			error: `Server health check failed (${res.status}).`
		};
		return {
			ok: true,
			origin,
			ttsConfigured: {
				gemini: Boolean(data.ttsConfigured?.gemini),
				elevenlabs: Boolean(data.ttsConfigured?.elevenlabs),
				easyvoice: Boolean(data.ttsConfigured?.easyvoice),
				addis: Boolean(data.ttsConfigured?.addis)
			}
		};
	} catch (err) {
		return {
			ok: false,
			origin,
			error: `Could not reach ${origin}/api/health (${err instanceof Error ? err.message : "Network error"}). Verify the URL is live and allows HTTPS requests.`
		};
	}
}
// src/components/TelegramBotAdminCard.tsx
var CLOUD_RUN_CMD = "gcloud run deploy call-analyzer-eth --source . --region europe-west1 --allow-unauthenticated --set-env-vars \"APP_URL=https://YOUR_SERVICE_URL,TELEGRAM_ADMIN_CHAT_ID=YOUR_CHAT_ID\" --set-secrets \"TELEGRAM_BOT_TOKEN=TELEGRAM_BOT_TOKEN:latest\"";
function TelegramBotAdminCard({ onNotice }) {
	const [status, setStatus] = (0, import_react.useState)(null);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [busyAction, setBusyAction] = (0, import_react.useState)(null);
	const [copiedCmd, setCopiedCmd] = (0, import_react.useState)(false);
	const authedFetch = (0, import_react.useCallback)(async (path, init) => {
		const token = await auth.currentUser?.getIdToken();
		if (!token) throw new Error("Admin sign-in is required.");
		const res = await fetch(resolveApiUrl(path), {
			...init,
			headers: {
				"Content-Type": "application/json",
				Authorization: `Bearer ${token}`,
				...init?.headers ?? {}
			}
		});
		if (!(res.headers.get("content-type") ?? "").toLowerCase().includes("application/json")) throw new Error("Backend server not connected. Open Promo Studio → Voice Server or deploy your Cloud Run backend URL.");
		const data = await res.json();
		if (!res.ok) throw new Error(typeof data.error === "string" ? data.error : `Request failed (${res.status})`);
		return data;
	}, []);
	const refreshStatus = (0, import_react.useCallback)(async () => {
		setLoading(true);
		try {
			const data = await authedFetch("/api/telegram/status");
			setStatus(data);
		} catch (err) {
			const msg = err instanceof Error ? err.message : "Could not check Telegram bot status.";
			onNotice?.(msg, "error");
		} finally {
			setLoading(false);
		}
	}, [authedFetch, onNotice]);
	(0, import_react.useEffect)(() => {
		refreshStatus();
	}, [refreshStatus]);
	const handleActivateWebhook = async () => {
		triggerHaptic("tap");
		setBusyAction("webhook");
		try {
			const data = await authedFetch("/api/telegram/webhook/setup", {
				method: "POST",
				body: JSON.stringify({})
			});
			onNotice?.(`Telegram webhook activated (${Number(data.commandsRegistered ?? 8)} commands synced).`, "success");
			await refreshStatus();
		} catch (err) {
			onNotice?.(err instanceof Error ? err.message : "Could not set up webhook.", "error");
		} finally {
			setBusyAction(null);
		}
	};
	const handleTogglePolling = async () => {
		triggerHaptic("tap");
		setBusyAction("polling");
		const enable = !status?.pollingActive;
		try {
			await authedFetch("/api/telegram/polling/toggle", {
				method: "POST",
				body: JSON.stringify({ enable })
			});
			onNotice?.(enable ? "Telegram bot live polling started." : "Telegram bot polling stopped.", "success");
			await refreshStatus();
		} catch (err) {
			onNotice?.(err instanceof Error ? err.message : "Could not toggle polling.", "error");
		} finally {
			setBusyAction(null);
		}
	};
	const handleCopyCloudRunCmd = async () => {
		triggerHaptic("tap");
		try {
			await navigator.clipboard.writeText(CLOUD_RUN_CMD);
			setCopiedCmd(true);
			onNotice?.("Cloud Run deploy command copied.", "success");
			window.setTimeout(() => setCopiedCmd(false), 2e3);
		} catch {
			onNotice?.("Could not copy command.", "error");
		}
	};
	const rawUsername = status?.bot?.username?.trim() ?? "";
	const botUsername = /^[a-zA-Z0-9_]{3,64}$/.test(rawUsername) ? rawUsername : null;
	const activeWebhookUrl = status?.webhook?.url?.trim() ?? "";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-4 space-y-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2.5 min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-9 h-9 rounded-xl bg-[#EFF6FF] dark:bg-[#4FA3F7]/15 text-[#2563EB] dark:text-[#4FA3F7] flex items-center justify-center shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { size: 17 })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-sm font-bold text-[#08246B] dark:text-white leading-tight",
							children: "Telegram Support, Guide & Feedback Bot"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
							children: "Bilingual setup guides, smart FAQ, live APK info & two-way user feedback forwarding"
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					disabled: loading,
					onClick: () => void refreshStatus(),
					"aria-label": "Refresh Telegram bot status",
					className: "min-h-[34px] w-8 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white flex items-center justify-center shrink-0 transition-colors",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
						size: 13,
						className: loading ? "animate-spin" : ""
					})
				})]
			}),
			!status?.configured ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-xl bg-[#FFF7ED] dark:bg-[#FF6A00]/10 border border-[#FED7AA] dark:border-[#FF6A00]/30 p-3 space-y-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs font-semibold text-[#9A3412] dark:text-[#FDBA74]",
					children: [
						"Add ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
							className: "font-mono",
							children: "TELEGRAM_BOT_TOKEN"
						}),
						" in Settings → Secrets"
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[11px] text-[#7C2D12] dark:text-[var(--dark-text-secondary)] leading-relaxed",
					children: "Keep your bot token strictly in server secrets (never in code). Once saved, refresh here to activate Webhook mode or start Live Polling for instant testing."
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3 flex flex-wrap items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-0.5 min-w-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5 text-xs font-bold text-[#08246B] dark:text-white",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
									size: 14,
									className: "text-[#10B981] shrink-0"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: botUsername ? `@${botUsername}` : status.bot?.firstName ?? "Bot connected" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] break-all",
								children: status.pollingActive ? "Mode: Live Polling (Dev testing active)" : activeWebhookUrl ? `Mode: Webhook (${activeWebhookUrl})` : "Mode: Idle — activate Webhook or Live Polling below"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
								children: status.adminForwardingConfigured ? "Admin feedback inbox: Connected (reply in Telegram to answer users)" : "Admin feedback inbox: Send /myid to your bot & add TELEGRAM_ADMIN_CHAT_ID in Secrets"
							}),
							status.webhook?.lastErrorMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] text-[#EF4444]",
								children: ["Last webhook note: ", status.webhook.lastErrorMessage]
							})
						]
					}), botUsername && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: `https://t.me/${botUsername}`,
						target: "_blank",
						rel: "noopener noreferrer",
						className: "min-h-[34px] px-3 rounded-lg bg-[#08246B] hover:bg-[#0B308F] text-[11px] font-semibold text-white inline-flex items-center gap-1.5 shrink-0 transition-colors",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Open @", botUsername] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { size: 12 })]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						disabled: busyAction !== null || !status.recommendedWebhookUrl,
						onClick: () => void handleActivateWebhook(),
						className: "min-h-[36px] px-3.5 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] disabled:opacity-50 text-xs font-semibold text-white inline-flex items-center gap-1.5 transition-colors",
						children: [busyAction === "webhook" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
							size: 13,
							className: "animate-spin"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Webhook, { size: 13 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Activate Webhook" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						disabled: busyAction !== null,
						onClick: () => void handleTogglePolling(),
						className: `min-h-[36px] px-3.5 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 transition-colors disabled:opacity-50 ${status.pollingActive ? "border-[#EF4444] bg-[#FEF2F2] dark:bg-[#EF4444]/15 text-[#DC2626] dark:text-[#FCA5A5]" : "border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] hover:border-[#FF6A00] text-[#08246B] dark:text-white"}`,
						children: [busyAction === "polling" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
							size: 13,
							className: "animate-spin"
						}) : status.pollingActive ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, { size: 12 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, { size: 13 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: status.pollingActive ? "Stop Polling" : "Start Live Polling" })]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3 space-y-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[11px] font-semibold text-[#08246B] dark:text-white",
						children: "Google Cloud Run Deploy Command"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => void handleCopyCloudRunCmd(),
						className: "min-h-[28px] px-2 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-[11px] font-semibold text-[#08246B] dark:text-white inline-flex items-center gap-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { size: 11 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: copiedCmd ? "Copied" : "Copy" })]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
					className: "block text-[10px] font-mono text-[#4B5563] dark:text-[var(--dark-text-secondary)] break-all leading-relaxed",
					children: CLOUD_RUN_CMD
				})]
			})
		]
	});
}
// src/components/AdminTab.tsx
var PromoVideoStudio = (0, import_react.lazy)(() => __vitePreload(() => import("./PromoVideoStudio-Kziyx15B.js").then((m) => ({ default: m.PromoVideoStudio })), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14])));
var PREVIEW_VARIANTS = [
	{
		version: "v1.0.3",
		label: "Main v1.0.4",
		tag: "Live Production",
		note: "Default layout seen by all Android APK & web users"
	},
	{
		version: "v1.0.5",
		label: "Unslop v1.0.5",
		tag: "Editorial UI",
		note: "Warm palette, refined typography & calmer card rhythm"
	},
	{
		version: "v1.0.6",
		label: "Simple v1.0.6",
		tag: "5-Tab Modern",
		note: "Streamlined Calls, People, Insights, Calendar & Settings"
	},
	{
		version: "v1.0.7",
		label: "Business v1.0.7",
		tag: "CRM & Lead SLA",
		note: "Work vs personal split, lead queue, callback SLA & deals"
	},
	{
		version: "v1.1.0",
		label: "Craft v1.1.0",
		tag: "Emil Design Eng",
		note: "Spring motion, tactile scale(0.97), smart dates, Vaul filter sheet & shortcuts"
	}
];
var BROADCAST_SAMPLES = [
	{
		id: "telegram-channel",
		chipLabel: "Telegram Channel",
		kind: "announcement",
		displayMode: "banner",
		audience: "all",
		title: "Join Our Official Telegram Channel",
		message: "Follow @callanalyzer_eth on Telegram for new APK releases, carrier tariff tips, and instant feature updates.",
		actionLabel: "Join Telegram",
		actionUrl: APP_TELEGRAM_URL
	},
	{
		id: "app-update-ticker",
		chipLabel: "APK Update Ticker",
		kind: "update",
		displayMode: "ticker",
		audience: "android",
		title: `Call Analyzer v${APP_VERSION_NAME} Update`,
		message: "Faster session startup, biometric auto-lock, 5 modern fonts, and streak cards are live — download the latest build on Telegram.",
		actionLabel: "Get APK on Telegram",
		actionUrl: APP_TELEGRAM_URL
	},
	{
		id: "security-tip",
		chipLabel: "Quick Tip Strip",
		kind: "tip",
		displayMode: "ribbon",
		audience: "all",
		title: "Keep Call History Private",
		message: "Turn on Fingerprint or 4-digit PIN lock with 5-minute auto-lock in Settings → Security.",
		actionLabel: "",
		actionUrl: ""
	}
];
var ADMIN_QUICK_REPLIES = [
	"Thanks for reaching out! Looking into this right now.",
	"Please make sure you are on the latest APK version and try again.",
	"Glad that worked! Let me know if you need anything else."
];
var MS_DAY = 864e5;
function startOfDay(date) {
	return new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
}
function eatDateOffsetFromToday(daysAgo, now) {
	return toEatDateString(now.getTime() - daysAgo * MS_DAY);
}
function formatRelativeAgo(ms, nowMs) {
	const diff = Math.max(0, nowMs - ms);
	const mins = Math.floor(diff / 6e4);
	if (mins < 1) return "just now";
	if (mins < 60) return `${mins}m ago`;
	const hrs = Math.floor(mins / 60);
	if (hrs < 24) return `${hrs}h ago`;
	const days = Math.floor(hrs / 24);
	if (days === 1) return "yesterday";
	if (days < 30) return `${days}d ago`;
	return `${Math.floor(days / 30)}mo ago`;
}
function formatActiveDuration(totalSeconds) {
	const sec = Math.max(0, Math.round(totalSeconds));
	if (sec < 60) return `${sec}s`;
	const mins = Math.floor(sec / 60);
	if (mins < 60) return `${mins}m`;
	const hrs = Math.floor(mins / 60);
	const remMins = mins % 60;
	return remMins > 0 ? `${hrs}h ${remMins}m` : `${hrs}h`;
}
var ONLINE_WINDOW_MS = 18e4;
function countDistinctActiveUidsInRange(records, startEatDate, endEatDateInclusive) {
	const uids = /* @__PURE__ */ new Set();
	for (const rec of records) if (rec.date >= startEatDate && rec.date <= endEatDateInclusive) uids.add(rec.uid);
	return uids.size;
}
function buildBuckets(users, dailyActive, granularity, now) {
	const buckets = [];
	if (granularity === "daily") {
		const todayStart = startOfDay(now);
		for (let i = 13; i >= 0; i -= 1) {
			const start = todayStart - i * MS_DAY;
			const end = start + MS_DAY;
			const d = new Date(start);
			const eatDate = eatDateOffsetFromToday(i, now);
			const newUsers = users.filter((u) => u.registeredAtMs >= start && u.registeredAtMs < end).length;
			const activeUsers = countDistinctActiveUidsInRange(dailyActive, eatDate, eatDate);
			buckets.push({
				key: `d-${eatDate}`,
				label: d.toLocaleDateString("en-US", {
					month: "short",
					day: "numeric"
				}),
				subLabel: formatEthiopianShort(d, "english"),
				newUsers,
				activeUsers
			});
		}
		return buckets;
	}
	if (granularity === "weekly") {
		const todayStart = startOfDay(now);
		for (let i = 7; i >= 0; i -= 1) {
			const end = todayStart + MS_DAY - i * 7 * MS_DAY;
			const start = end - 7 * MS_DAY;
			const dStart = new Date(start);
			const dEnd = /* @__PURE__ */ new Date(end - MS_DAY);
			const endEat = eatDateOffsetFromToday(i * 7, now);
			const startEat = eatDateOffsetFromToday(i * 7 + 6, now);
			const newUsers = users.filter((u) => u.registeredAtMs >= start && u.registeredAtMs < end).length;
			const activeUsers = countDistinctActiveUidsInRange(dailyActive, startEat, endEat);
			buckets.push({
				key: `w-${startEat}`,
				label: dStart.toLocaleDateString("en-US", {
					month: "short",
					day: "numeric"
				}),
				subLabel: `to ${dEnd.toLocaleDateString("en-US", {
					month: "short",
					day: "numeric"
				})}`,
				newUsers,
				activeUsers
			});
		}
		return buckets;
	}
	for (let i = 5; i >= 0; i -= 1) {
		const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
		const start = d.getTime();
		const end = new Date(d.getFullYear(), d.getMonth() + 1, 1).getTime();
		const monthPrefix = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
		const newUsers = users.filter((u) => u.registeredAtMs >= start && u.registeredAtMs < end).length;
		const monthUids = /* @__PURE__ */ new Set();
		for (const rec of dailyActive) if (rec.date.startsWith(monthPrefix)) monthUids.add(rec.uid);
		buckets.push({
			key: `m-${monthPrefix}`,
			label: d.toLocaleDateString("en-US", { month: "short" }),
			subLabel: String(d.getFullYear()),
			newUsers,
			activeUsers: monthUids.size
		});
	}
	return buckets;
}
function parseFirestoreReason(reason) {
	const raw = reason instanceof Error ? reason.message : String(reason || "");
	try {
		const parsed = JSON.parse(raw);
		if (parsed?.error) {
			const target = parsed.path ? ` (${parsed.operationType || "read"} ${parsed.path})` : "";
			return `${parsed.error}${target}`;
		}
	} catch {}
	return raw || "Unknown error";
}
function safeCsvCell(value) {
	const neutralized = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
	if (/[",\n\r]/.test(neutralized)) return `"${neutralized.replace(/"/g, "\"\"")}"`;
	return neutralized;
}
function broadcastKindMeta(kind) {
	switch (kind) {
		case "update": return {
			label: "App Update",
			icon: null,
			flaticon: "fi-rr-rocket-lunch",
			tileClass: "bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] border-[#FF6A00]/30",
			textClass: "text-[#FF6A00]"
		};
		case "tip": return {
			label: "Tip",
			icon: Lightbulb,
			flaticon: null,
			tileClass: "bg-[#ECFDF5] dark:bg-[#10B981]/15 text-[#10B981] border-[#10B981]/30",
			textClass: "text-[#059669] dark:text-[#10B981]"
		};
		case "urgent": return {
			label: "Urgent",
			icon: TriangleAlert,
			flaticon: null,
			tileClass: "bg-[#FEF2F2] dark:bg-[#EF4444]/15 text-[#EF4444] border-[#EF4444]/35",
			textClass: "text-[#EF4444]"
		};
		default: return {
			label: "Announcement",
			icon: Megaphone,
			flaticon: null,
			tileClass: "bg-[#EFF6FF] dark:bg-[#4FA3F7]/15 text-[#2563EB] dark:text-[#4FA3F7] border-[#4FA3F7]/35",
			textClass: "text-[#2563EB] dark:text-[#4FA3F7]"
		};
	}
}
function AdminTab() {
	const { isAdmin, serverClockOffsetMs, profileName, calls, tariffs, notificationPermission, requestAlertPermissions, deliverSystemNotification, sendTestAlertNotification, pushPopNotification, fetchRegisteredUsers, subscribeRegisteredUsers, fetchDailyActiveRecords, subscribeDailyActiveRecords, fetchAllBroadcasts, createBroadcast, updateBroadcast, toggleBroadcastActive, deleteBroadcast, fetchLatestReleaseConfig, saveLatestReleaseConfig, calendarPrefs, pendingAdminChatThreadUid, setPendingAdminChatThreadUid, showNotice } = useCalls();
	const designVersion = useDesignVersion();
	const [activeCategory, setActiveCategory] = (0, import_react.useState)("stats");
	const [granularity, setGranularity] = (0, import_react.useState)("daily");
	const [logExpanded, setLogExpanded] = (0, import_react.useState)(false);
	const [showAllDailyLogRows, setShowAllDailyLogRows] = (0, import_react.useState)(false);
	const [previewLabExpanded, setPreviewLabExpanded] = (0, import_react.useState)(true);
	const [notifTestLabExpanded, setNotifTestLabExpanded] = (0, import_react.useState)(true);
	const [notifSendingKey, setNotifSendingKey] = (0, import_react.useState)(null);
	const [users, setUsers] = (0, import_react.useState)([]);
	const [dailyActive, setDailyActive] = (0, import_react.useState)([]);
	const [broadcasts, setBroadcasts] = (0, import_react.useState)([]);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [loadError, setLoadError] = (0, import_react.useState)(null);
	const [searchQuery, setSearchQuery] = (0, import_react.useState)("");
	const [periodFilter, setPeriodFilter] = (0, import_react.useState)("all");
	const [statusFilter, setStatusFilter] = (0, import_react.useState)("all");
	const [sortBy, setSortBy] = (0, import_react.useState)("active");
	const [supportThreads, setSupportThreads] = (0, import_react.useState)([]);
	const [selectedThreadUid, setSelectedThreadUid] = (0, import_react.useState)(null);
	const [threadMessages, setThreadMessages] = (0, import_react.useState)([]);
	const [replyText, setReplyText] = (0, import_react.useState)("");
	const [sendingReply, setSendingReply] = (0, import_react.useState)(false);
	const [chatFilter, setChatFilter] = (0, import_react.useState)("all");
	const chatScrollRef = (0, import_react.useRef)(null);
	const [bcEditingId, setBcEditingId] = (0, import_react.useState)(null);
	const [bcEditingActive, setBcEditingActive] = (0, import_react.useState)(true);
	const [bcTitle, setBcTitle] = (0, import_react.useState)("");
	const [bcMessage, setBcMessage] = (0, import_react.useState)("");
	const [bcKind, setBcKind] = (0, import_react.useState)("update");
	const [bcDisplayMode, setBcDisplayMode] = (0, import_react.useState)("banner");
	const [bcAudience, setBcAudience] = (0, import_react.useState)("all");
	const [bcActionLabel, setBcActionLabel] = (0, import_react.useState)("");
	const [bcActionUrl, setBcActionUrl] = (0, import_react.useState)("");
	const [bcSubmitting, setBcSubmitting] = (0, import_react.useState)(false);
	const [bcError, setBcError] = (0, import_react.useState)(null);
	const [bcBusyId, setBcBusyId] = (0, import_react.useState)(null);
	const [bcConfirmDeleteId, setBcConfirmDeleteId] = (0, import_react.useState)(null);
	const bcComposerRef = (0, import_react.useRef)(null);
	const [relVersionName, setRelVersionName] = (0, import_react.useState)(APP_VERSION);
	const [relVersionCode, setRelVersionCode] = (0, import_react.useState)(String(22));
	const [relApkUrl, setRelApkUrl] = (0, import_react.useState)(APP_TELEGRAM_URL);
	const [relNotes, setRelNotes] = (0, import_react.useState)("");
	const [relMandatory, setRelMandatory] = (0, import_react.useState)(false);
	const [relUpdatedAt, setRelUpdatedAt] = (0, import_react.useState)(null);
	const [relUpdatedBy, setRelUpdatedBy] = (0, import_react.useState)(null);
	const [relLoadedFromCloud, setRelLoadedFromCloud] = (0, import_react.useState)(false);
	const [relSaving, setRelSaving] = (0, import_react.useState)(false);
	const [relError, setRelError] = (0, import_react.useState)(null);
	const [releaseManagerOpen, setReleaseManagerOpen] = (0, import_react.useState)(false);
	const [bcComposerOpen, setBcComposerOpen] = (0, import_react.useState)(false);
	const [bcListOpen, setBcListOpen] = (0, import_react.useState)(true);
	const loadAdminData = (0, import_react.useCallback)(async () => {
		if (!isAdmin) return;
		setLoading(true);
		setLoadError(null);
		try {
			const [usersRes, activeRes, broadcastsRes, releaseRes] = await Promise.allSettled([
				fetchRegisteredUsers(),
				fetchDailyActiveRecords(),
				fetchAllBroadcasts(),
				fetchLatestReleaseConfig()
			]);
			if (usersRes.status === "fulfilled") setUsers(usersRes.value);
			if (activeRes.status === "fulfilled") setDailyActive(activeRes.value);
			if (broadcastsRes.status === "fulfilled") setBroadcasts(broadcastsRes.value);
			if (releaseRes.status === "fulfilled" && releaseRes.value) {
				const cfg = releaseRes.value;
				setRelVersionName(cfg.versionName);
				setRelVersionCode(String(cfg.versionCode));
				setRelApkUrl(cfg.apkUrl);
				setRelNotes(cfg.notes ?? "");
				setRelMandatory(Boolean(cfg.mandatory));
				setRelUpdatedAt(cfg.updatedAtMs ?? null);
				setRelUpdatedBy(cfg.updatedBy ?? null);
				setRelLoadedFromCloud(true);
			}
			if (usersRes.status === "rejected" || activeRes.status === "rejected" || broadcastsRes.status === "rejected") {
				const parts = [];
				if (usersRes.status === "rejected") parts.push(`userRegistry: ${parseFirestoreReason(usersRes.reason)}`);
				if (activeRes.status === "rejected") parts.push(`dailyActive: ${parseFirestoreReason(activeRes.reason)}`);
				if (broadcastsRes.status === "rejected") parts.push(`broadcasts: ${parseFirestoreReason(broadcastsRes.reason)}`);
				const msg = `Could not load full admin data (${parts.join("; ")}).`;
				setLoadError(msg);
				showNotice("Some admin data failed to load.");
			}
		} catch (err) {
			const msg = `Could not load admin analytics: ${parseFirestoreReason(err)}`;
			setLoadError(msg);
			showNotice("Could not load admin analytics right now.");
		} finally {
			setLoading(false);
		}
	}, [
		fetchAllBroadcasts,
		fetchDailyActiveRecords,
		fetchLatestReleaseConfig,
		fetchRegisteredUsers,
		isAdmin,
		showNotice
	]);
	const handleSaveLatestRelease = async (e) => {
		e.preventDefault();
		setRelError(null);
		const trimmedName = relVersionName.trim();
		const parsedCode = Number.parseInt(relVersionCode.trim(), 10);
		const trimmedUrl = relApkUrl.trim();
		if (!trimmedName) {
			setRelError("Version name is required (e.g. 1.0.10).");
			return;
		}
		if (!Number.isInteger(parsedCode) || parsedCode < 1 || parsedCode > 1e5) {
			setRelError("Build code must be a whole number (e.g. 22).");
			return;
		}
		if (!/^https?:\/\//i.test(trimmedUrl)) {
			setRelError("Telegram / APK URL must start with https:// or http://.");
			return;
		}
		setRelSaving(true);
		try {
			const saved = await saveLatestReleaseConfig({
				versionName: trimmedName,
				versionCode: parsedCode,
				apkUrl: trimmedUrl,
				notes: relNotes.trim(),
				mandatory: relMandatory
			});
			setRelVersionName(saved.versionName);
			setRelVersionCode(String(saved.versionCode));
			setRelApkUrl(saved.apkUrl);
			setRelNotes(saved.notes ?? "");
			setRelMandatory(Boolean(saved.mandatory));
			setRelUpdatedAt(saved.updatedAtMs);
			setRelUpdatedBy(saved.updatedBy);
			setRelLoadedFromCloud(true);
			triggerHaptic("success");
			showNotice(`Latest release saved: v${saved.versionName} (Build ${saved.versionCode}).`);
		} catch (err) {
			setRelError(`Failed to save release config: ${parseFirestoreReason(err)}`);
		} finally {
			setRelSaving(false);
		}
	};
	(0, import_react.useEffect)(() => {
		loadAdminData();
	}, [loadAdminData]);
	(0, import_react.useEffect)(() => {
		if (!isAdmin) return;
		const unsubUsers = subscribeRegisteredUsers((nextUsers) => {
			setUsers(nextUsers);
			setLiveNowMs(Date.now());
		}, (err) => {
			setLoadError(`Live user directory sync failed: ${parseFirestoreReason(err)}`);
		});
		const unsubDaily = subscribeDailyActiveRecords((nextDaily) => {
			setDailyActive(nextDaily);
			setLiveNowMs(Date.now());
		}, () => {});
		return () => {
			unsubUsers();
			unsubDaily();
		};
	}, [
		isAdmin,
		subscribeDailyActiveRecords,
		subscribeRegisteredUsers
	]);
	const [liveNowMs, setLiveNowMs] = (0, import_react.useState)(() => Date.now());
	(0, import_react.useEffect)(() => {
		setLiveNowMs(Date.now());
		const id = window.setInterval(() => {
			setLiveNowMs(Date.now());
		}, 1e4);
		return () => window.clearInterval(id);
	}, [
		users,
		dailyActive,
		supportThreads
	]);
	(0, import_react.useEffect)(() => {
		if (!isAdmin) return;
		const unsub = subscribeAdminSupportThreads((threads) => {
			setSupportThreads(threads);
		}, () => {});
		return () => unsub();
	}, [isAdmin]);
	(0, import_react.useEffect)(() => {
		if (!isAdmin || !pendingAdminChatThreadUid) return;
		setActiveCategory("chat");
		setSelectedThreadUid(pendingAdminChatThreadUid);
		setPendingAdminChatThreadUid(null);
	}, [
		isAdmin,
		pendingAdminChatThreadUid,
		setPendingAdminChatThreadUid
	]);
	(0, import_react.useEffect)(() => {
		if (!isAdmin || !selectedThreadUid) {
			setThreadMessages([]);
			return;
		}
		const unsub = subscribeSupportMessages(selectedThreadUid, { asAdmin: true }, (msgs) => {
			setThreadMessages(msgs);
		});
		return () => unsub();
	}, [isAdmin, selectedThreadUid]);
	const selectedThread = (0, import_react.useMemo)(() => supportThreads.find((t) => t.uid === selectedThreadUid) ?? null, [supportThreads, selectedThreadUid]);
	(0, import_react.useEffect)(() => {
		if (activeCategory === "chat" && selectedThread && selectedThread.unreadByAdmin) markThreadReadByAdmin(selectedThread.uid);
	}, [activeCategory, selectedThread]);
	(0, import_react.useEffect)(() => {
		if (activeCategory === "chat" && selectedThreadUid) chatScrollRef.current?.scrollTo({
			top: chatScrollRef.current.scrollHeight,
			behavior: "smooth"
		});
	}, [
		threadMessages,
		activeCategory,
		selectedThreadUid
	]);
	const unreadSupportCount = (0, import_react.useMemo)(() => supportThreads.filter((t) => t.unreadByAdmin).length, [supportThreads]);
	const activeBroadcastCount = (0, import_react.useMemo)(() => broadcasts.filter((b) => b.active).length, [broadcasts]);
	const adminCategories = (0, import_react.useMemo)(() => [
		{
			key: "stats",
			label: "Stats",
			description: "Active clients, retention health, and daily growth trends",
			icon: ChartColumn
		},
		{
			key: "users",
			label: "Users",
			description: "Organized account directory with join timeline, activity status, and CSV export",
			icon: Users,
			count: users.length || void 0
		},
		{
			key: "chat",
			label: "Inbox",
			description: "Reply to user questions, bug reports, and feedback in real time",
			icon: MessageSquare,
			count: unreadSupportCount > 0 ? unreadSupportCount : void 0
		},
		{
			key: "broadcasts",
			label: "Broadcasts",
			description: "Publish in-app update notices, tips, and announcements to users",
			icon: Megaphone,
			count: activeBroadcastCount > 0 ? activeBroadcastCount : void 0
		},
		{
			key: "promo",
			label: "Promo",
			description: "Generate & export 9:16, 1:1, and 16:9 social promo animations",
			icon: Film
		},
		{
			key: "telegram",
			label: "Telegram",
			description: "Manage Telegram bot hosting, polling status, Cloud Run webhook, and admin test messages",
			icon: Send
		},
		{
			key: "test",
			label: "Test",
			description: "Admin-only UI test versions, Android notification icons, and deep-link tests",
			icon: FlaskConical
		}
	], [
		users.length,
		unreadSupportCount,
		activeBroadcastCount
	]);
	const nowMs = liveNowMs + serverClockOffsetMs;
	const now = (0, import_react.useMemo)(() => new Date(nowMs), [nowMs]);
	const todayStart = (0, import_react.useMemo)(() => startOfDay(now), [now]);
	const yesterdayStart = todayStart - MS_DAY;
	const weekStart = (0, import_react.useMemo)(() => nowMs - 7 * MS_DAY, [nowMs]);
	const monthStart = (0, import_react.useMemo)(() => nowMs - 30 * MS_DAY, [nowMs]);
	const todayEat = (0, import_react.useMemo)(() => toEatDateString(nowMs), [nowMs]);
	const sevenDaysAgoEat = (0, import_react.useMemo)(() => eatDateOffsetFromToday(6, now), [now]);
	const thirtyDaysAgoEat = (0, import_react.useMemo)(() => eatDateOffsetFromToday(29, now), [now]);
	const latestDailyActiveByUid = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		for (const rec of dailyActive) if (rec.openedAtMs > 0) {
			const prev = map.get(rec.uid) ?? 0;
			if (rec.openedAtMs > prev) map.set(rec.uid, rec.openedAtMs);
		}
		return map;
	}, [dailyActive]);
	const effectiveUsers = (0, import_react.useMemo)(() => users.map((u) => {
		const dailyMs = latestDailyActiveByUid.get(u.uid) ?? 0;
		return dailyMs > u.lastActiveAtMs ? {
			...u,
			lastActiveAtMs: dailyMs
		} : u;
	}), [users, latestDailyActiveByUid]);
	const activeTodayUids = (0, import_react.useMemo)(() => {
		const s = /* @__PURE__ */ new Set();
		for (const rec of dailyActive) if (rec.date === todayEat) s.add(rec.uid);
		for (const u of effectiveUsers) if (u.lastActiveAtMs >= todayStart || u.activeDateEat === todayEat) s.add(u.uid);
		return s;
	}, [
		dailyActive,
		effectiveUsers,
		todayEat,
		todayStart
	]);
	const active7dUids = (0, import_react.useMemo)(() => {
		const s = /* @__PURE__ */ new Set();
		for (const rec of dailyActive) if (rec.date >= sevenDaysAgoEat && rec.date <= todayEat) s.add(rec.uid);
		for (const u of effectiveUsers) if (u.lastActiveAtMs >= weekStart) s.add(u.uid);
		return s;
	}, [
		dailyActive,
		effectiveUsers,
		sevenDaysAgoEat,
		todayEat,
		weekStart
	]);
	const active30dUids = (0, import_react.useMemo)(() => {
		const s = /* @__PURE__ */ new Set();
		for (const rec of dailyActive) if (rec.date >= thirtyDaysAgoEat && rec.date <= todayEat) s.add(rec.uid);
		for (const u of effectiveUsers) if (u.lastActiveAtMs >= monthStart) s.add(u.uid);
		return s;
	}, [
		dailyActive,
		effectiveUsers,
		monthStart,
		thirtyDaysAgoEat,
		todayEat
	]);
	const getUserActivityBucket = (0, import_react.useCallback)((u) => {
		if (activeTodayUids.has(u.uid) || u.lastActiveAtMs >= todayStart) return "today";
		if (active7dUids.has(u.uid) || u.lastActiveAtMs >= weekStart) return "7d";
		return "inactive";
	}, [
		activeTodayUids,
		active7dUids,
		todayStart,
		weekStart
	]);
	const summary = (0, import_react.useMemo)(() => {
		const total = effectiveUsers.length;
		const newDaily = effectiveUsers.filter((u) => u.registeredAtMs >= todayStart).length;
		const newWeekly = effectiveUsers.filter((u) => u.registeredAtMs >= weekStart).length;
		const newMonthly = effectiveUsers.filter((u) => u.registeredAtMs >= monthStart).length;
		const activeToday = activeTodayUids.size;
		const active7d = active7dUids.size;
		const active30d = active30dUids.size;
		return {
			total,
			newDaily,
			activeToday,
			newWeekly,
			active7d,
			newMonthly,
			active30d,
			stickinessPct: active30d > 0 ? Math.min(100, Math.round(activeToday / active30d * 100)) : 0,
			active7dRatePct: total > 0 ? Math.min(100, Math.round(active7d / total * 100)) : 0,
			dormant30d: effectiveUsers.filter((u) => !active30dUids.has(u.uid) && u.lastActiveAtMs < monthStart).length
		};
	}, [
		effectiveUsers,
		todayStart,
		weekStart,
		monthStart,
		activeTodayUids,
		active7dUids,
		active30dUids
	]);
	const statusCounts = (0, import_react.useMemo)(() => {
		let today = 0;
		let week = 0;
		let inactive = 0;
		for (const u of effectiveUsers) {
			const b = getUserActivityBucket(u);
			if (b === "today") today += 1;
			else if (b === "7d") week += 1;
			else inactive += 1;
		}
		return {
			all: effectiveUsers.length,
			today,
			week,
			inactive
		};
	}, [effectiveUsers, getUserActivityBucket]);
	const onlineNowCount = (0, import_react.useMemo)(() => effectiveUsers.filter((u) => nowMs - u.lastActiveAtMs < ONLINE_WINDOW_MS).length, [effectiveUsers, nowMs]);
	const buckets = (0, import_react.useMemo)(() => buildBuckets(effectiveUsers, dailyActive, granularity, now), [
		effectiveUsers,
		dailyActive,
		granularity,
		now
	]);
	const maxBucketVal = (0, import_react.useMemo)(() => Math.max(1, ...buckets.map((b) => Math.max(b.newUsers, b.activeUsers))), [buckets]);
	const latestBucket = buckets[buckets.length - 1] ?? null;
	const filteredUsers = (0, import_react.useMemo)(() => {
		const q = searchQuery.trim().toLowerCase();
		return [...effectiveUsers.filter((u) => {
			if (periodFilter === "today" && u.registeredAtMs < todayStart) return false;
			if (periodFilter === "7d" && u.registeredAtMs < weekStart) return false;
			if (periodFilter === "30d" && u.registeredAtMs < monthStart) return false;
			if (statusFilter !== "all" && getUserActivityBucket(u) !== statusFilter) return false;
			if (!q) return true;
			return u.displayName.toLowerCase().includes(q) || u.email.toLowerCase().includes(q);
		})].sort((a, b) => {
			if (sortBy === "active") {
				const diff = b.lastActiveAtMs - a.lastActiveAtMs;
				if (diff !== 0) return diff;
				return b.registeredAtMs - a.registeredAtMs;
			}
			if (sortBy === "name") {
				const nameA = (a.displayName || a.email).toLowerCase();
				const nameB = (b.displayName || b.email).toLowerCase();
				return nameA.localeCompare(nameB);
			}
			return b.registeredAtMs - a.registeredAtMs;
		});
	}, [
		effectiveUsers,
		searchQuery,
		periodFilter,
		statusFilter,
		sortBy,
		todayStart,
		weekStart,
		monthStart,
		getUserActivityBucket
	]);
	const groupedUsers = (0, import_react.useMemo)(() => {
		if (sortBy === "name") return [{
			key: "flat",
			label: "Sorted A–Z",
			items: filteredUsers
		}];
		if (sortBy === "active") {
			const groups = [
				{
					key: "online",
					label: "Online Now",
					items: []
				},
				{
					key: "active-today",
					label: "Visited Earlier Today",
					items: []
				},
				{
					key: "active-yesterday",
					label: "Visited Yesterday",
					items: []
				},
				{
					key: "active-week",
					label: "Visited This Week (Last 7 Days)",
					items: []
				},
				{
					key: "active-month",
					label: "Visited This Month (Last 30 Days)",
					items: []
				},
				{
					key: "active-earlier",
					label: "Long Time Ago (30d+)",
					items: []
				}
			];
			for (const u of filteredUsers) if (nowMs - u.lastActiveAtMs < ONLINE_WINDOW_MS) groups[0].items.push(u);
			else if (u.lastActiveAtMs >= todayStart) groups[1].items.push(u);
			else if (u.lastActiveAtMs >= yesterdayStart) groups[2].items.push(u);
			else if (u.lastActiveAtMs >= weekStart) groups[3].items.push(u);
			else if (u.lastActiveAtMs >= monthStart) groups[4].items.push(u);
			else groups[5].items.push(u);
			return groups.filter((g) => g.items.length > 0);
		}
		const groups = [
			{
				key: "today",
				label: "Joined Today",
				items: []
			},
			{
				key: "yesterday",
				label: "Joined Yesterday",
				items: []
			},
			{
				key: "week",
				label: "This Week (Last 7 Days)",
				items: []
			},
			{
				key: "month",
				label: "This Month (Last 30 Days)",
				items: []
			},
			{
				key: "earlier",
				label: "Earlier",
				items: []
			}
		];
		for (const u of filteredUsers) if (u.registeredAtMs >= todayStart) groups[0].items.push(u);
		else if (u.registeredAtMs >= yesterdayStart) groups[1].items.push(u);
		else if (u.registeredAtMs >= weekStart) groups[2].items.push(u);
		else if (u.registeredAtMs >= monthStart) groups[3].items.push(u);
		else groups[4].items.push(u);
		return groups.filter((g) => g.items.length > 0);
	}, [
		filteredUsers,
		sortBy,
		nowMs,
		todayStart,
		yesterdayStart,
		weekStart,
		monthStart
	]);
	const filteredThreads = (0, import_react.useMemo)(() => {
		if (chatFilter === "all") return supportThreads;
		return supportThreads.filter((t) => t.status === chatFilter);
	}, [supportThreads, chatFilter]);
	const handleExportUsersCsv = async () => {
		if (filteredUsers.length === 0) {
			showNotice("No users to export.");
			return;
		}
		triggerHaptic("tap");
		const headers = [
			"Name",
			"Email",
			"Provider",
			"Platform",
			"App Version",
			"Active Status",
			"Today Active Time",
			"Total Active Time",
			"Joined (ISO)",
			"Last Active (ISO)"
		];
		const rows = filteredUsers.map((u) => {
			const status = getUserActivityBucket(u);
			const statusLabel = nowMs - u.lastActiveAtMs < ONLINE_WINDOW_MS ? "Online now" : status === "inactive" ? `Inactive (${formatRelativeAgo(u.lastActiveAtMs, nowMs)})` : `Active ${formatRelativeAgo(u.lastActiveAtMs, nowMs)}`;
			const todaySecs = u.activeDateEat === todayEat ? u.todayActiveSeconds ?? 0 : 0;
			const totalSecs = u.totalActiveSeconds ?? 0;
			const platformLabel = u.platform === "android" ? "Android" : u.platform === "web" ? "Web" : "";
			const versionLabel = u.appVersion ? `v${u.appVersion}` : "";
			return [
				safeCsvCell(u.displayName.trim() || "Registered User"),
				safeCsvCell(u.email),
				safeCsvCell(u.authProvider === "google" ? "Google" : "Email"),
				safeCsvCell(platformLabel),
				safeCsvCell(versionLabel),
				safeCsvCell(statusLabel),
				safeCsvCell(todaySecs > 0 ? formatActiveDuration(todaySecs) : "0m"),
				safeCsvCell(totalSecs > 0 ? formatActiveDuration(totalSecs) : "0m"),
				safeCsvCell(new Date(u.registeredAtMs).toISOString()),
				safeCsvCell(new Date(u.lastActiveAtMs).toISOString())
			].join(",");
		});
		const csv = `\uFEFF${headers.join(",")}\n${rows.join("\n")}`;
		const filename = `call-analyzer-users-${todayEat}.csv`;
		try {
			await downloadTextFile(filename, csv, "text/csv;charset=utf-8");
			showNotice(`Exported ${filteredUsers.length} user${filteredUsers.length === 1 ? "" : "s"} to CSV.`, "success");
		} catch {
			showNotice("Could not export users CSV.");
		}
	};
	const handleSendReply = async (e) => {
		e.preventDefault();
		if (!selectedThreadUid || !replyText.trim() || sendingReply) return;
		setSendingReply(true);
		try {
			await sendAdminSupportReply({
				threadUid: selectedThreadUid,
				text: replyText.trim(),
				adminName: profileName || "Admin Support"
			});
			setReplyText("");
			triggerHaptic("success");
		} catch (err) {
			showNotice(`Reply failed: ${parseFirestoreReason(err)}`);
		} finally {
			setSendingReply(false);
		}
	};
	const handleToggleThreadStatus = async (thread) => {
		const nextStatus = thread.status === "resolved" ? "open" : "resolved";
		try {
			await setSupportThreadStatus(thread.uid, nextStatus);
			showNotice(nextStatus === "resolved" ? "Marked thread as resolved." : "Reopened support thread.");
		} catch (err) {
			showNotice(`Failed to update status: ${parseFirestoreReason(err)}`);
		}
	};
	const applyBroadcastSample = (sample) => {
		triggerHaptic("tap");
		setBcKind(sample.kind);
		setBcDisplayMode(sample.displayMode);
		setBcAudience(sample.audience);
		setBcTitle(sample.title);
		setBcMessage(sample.message);
		setBcActionLabel(sample.actionLabel);
		setBcActionUrl(sample.actionUrl);
		setBcError(null);
	};
	const handleStartEditBroadcast = (item) => {
		triggerHaptic("tap");
		setBcEditingId(item.id);
		setBcEditingActive(item.active);
		setBcKind(item.kind);
		setBcDisplayMode(item.displayMode);
		setBcAudience(item.audience);
		setBcTitle(item.title);
		setBcMessage(item.message);
		setBcActionLabel(item.actionLabel ?? "");
		setBcActionUrl(item.actionUrl ?? "");
		setBcError(null);
		setBcConfirmDeleteId(null);
		setBcComposerOpen(true);
		window.setTimeout(() => {
			bcComposerRef.current?.scrollIntoView({
				behavior: "smooth",
				block: "nearest"
			});
		}, 120);
	};
	const handleCancelEditBroadcast = () => {
		triggerHaptic("tap");
		setBcEditingId(null);
		setBcEditingActive(true);
		setBcTitle("");
		setBcMessage("");
		setBcActionLabel("");
		setBcActionUrl("");
		setBcError(null);
	};
	const handlePublishBroadcast = async (e) => {
		e.preventDefault();
		setBcError(null);
		const title = bcTitle.trim();
		const message = bcMessage.trim();
		const actionLabel = bcActionLabel.trim();
		const actionUrl = bcActionUrl.trim();
		if (title.length < 2) {
			setBcError("Title must be at least 2 characters.");
			return;
		}
		if (message.length < 4) {
			setBcError("Message must be at least 4 characters.");
			return;
		}
		if (actionUrl && !/^https:\/\/\S+$/i.test(actionUrl)) {
			setBcError("Optional link must start with https://");
			return;
		}
		setBcSubmitting(true);
		try {
			if (bcEditingId) {
				await updateBroadcast(bcEditingId, {
					title,
					message,
					kind: bcKind,
					displayMode: bcDisplayMode,
					audience: bcAudience,
					actionLabel: actionLabel || null,
					actionUrl: actionUrl || null,
					active: bcEditingActive
				});
				const updatedAtMs = Date.now();
				setBroadcasts((prev) => prev.map((b) => b.id === bcEditingId ? {
					...b,
					title,
					message,
					kind: bcKind,
					displayMode: bcDisplayMode,
					audience: bcAudience,
					actionLabel: actionLabel || null,
					actionUrl: actionUrl || null,
					active: bcEditingActive,
					updatedAtMs
				} : b));
				setBcEditingId(null);
				setBcEditingActive(true);
				setBcTitle("");
				setBcMessage("");
				setBcActionLabel("");
				setBcActionUrl("");
				triggerHaptic("success");
				showNotice("Broadcast updated.", "success");
			} else {
				const created = await createBroadcast({
					title,
					message,
					kind: bcKind,
					displayMode: bcDisplayMode,
					audience: bcAudience,
					actionLabel: actionLabel || null,
					actionUrl: actionUrl || null,
					active: true
				});
				setBroadcasts((prev) => [created, ...prev]);
				setBcTitle("");
				setBcMessage("");
				setBcActionLabel("");
				setBcActionUrl("");
				triggerHaptic("success");
				showNotice("Broadcast published to users.", "success");
			}
		} catch (err) {
			setBcError(parseFirestoreReason(err));
		} finally {
			setBcSubmitting(false);
		}
	};
	const handleToggleBroadcast = async (item) => {
		setBcBusyId(item.id);
		try {
			const nextActive = !item.active;
			await toggleBroadcastActive(item.id, nextActive);
			setBroadcasts((prev) => prev.map((b) => b.id === item.id ? {
				...b,
				active: nextActive,
				updatedAtMs: Date.now()
			} : b));
			if (bcEditingId === item.id) setBcEditingActive(nextActive);
			showNotice(nextActive ? "Broadcast activated." : "Broadcast paused.");
		} catch (err) {
			showNotice(`Failed to update broadcast: ${parseFirestoreReason(err)}`);
		} finally {
			setBcBusyId(null);
		}
	};
	const handleDeleteBroadcast = async (id) => {
		setBcBusyId(id);
		try {
			await deleteBroadcast(id);
			setBroadcasts((prev) => prev.filter((b) => b.id !== id));
			setBcConfirmDeleteId(null);
			if (bcEditingId === id) handleCancelEditBroadcast();
			showNotice("Broadcast deleted.");
		} catch (err) {
			showNotice(`Failed to delete broadcast: ${parseFirestoreReason(err)}`);
		} finally {
			setBcBusyId(null);
		}
	};
	const activeMeta = adminCategories.find((cat) => cat.key === activeCategory) ?? adminCategories[0];
	if (!isAdmin) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-6 text-center text-sm text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
		children: "Admin access required."
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-xl font-bold text-[#08246B] dark:text-white",
						children: "Admin Insights"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
						children: activeMeta.description
					})] }), activeCategory !== "promo" && activeCategory !== "telegram" && activeCategory !== "chat" && activeCategory !== "test" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						disabled: loading,
						onClick: () => void loadAdminData(),
						className: "min-h-[40px] px-3.5 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] disabled:opacity-50 inline-flex items-center gap-1.5 whitespace-nowrap transition-colors",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
							size: 14,
							className: loading ? "animate-spin" : ""
						}), "Refresh"]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryTabs, {
					items: adminCategories,
					activeKey: activeCategory,
					onChange: setActiveCategory,
					showIcons: true,
					ariaLabel: "Admin categories"
				})]
			}),
			activeCategory !== "promo" && activeCategory !== "telegram" && activeCategory !== "test" && loadError && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl bg-[#FEF2F2] dark:bg-[#EF4444]/10 border border-[#EF4444]/35 px-4 py-3 flex items-center justify-between gap-2 text-xs text-[#B91C1C] dark:text-[#FCA5A5]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "break-words",
					children: loadError
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					disabled: loading,
					onClick: () => void loadAdminData(),
					className: "min-h-[32px] px-3 rounded-lg bg-[#EF4444] hover:bg-[#DC2626] disabled:opacity-50 text-white font-semibold whitespace-nowrap shrink-0 transition-colors",
					children: "Retry"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CategoryPanel, {
				activeKey: activeCategory,
				label: activeMeta.label,
				children: [
					activeCategory === "stats" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 lg:grid-cols-4 gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-4 space-y-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Registered Users" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, {
												size: 15,
												className: "text-[#FF6A00]"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-2xl font-bold font-mono tabular-nums text-[#08246B] dark:text-white",
											children: summary.total
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
											children: "Total in registry"
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-4 space-y-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Active Today" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, {
												size: 15,
												className: "text-[#10B981]"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-2xl font-bold font-mono tabular-nums text-[#08246B] dark:text-white",
											children: summary.activeToday
										}),
										onlineNowCount > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												triggerHaptic("tap");
												setActiveCategory("users");
											},
											className: "text-[11px] font-mono tabular-nums font-semibold text-[#059669] dark:text-[#6EE7B7] hover:underline inline-flex items-center gap-1.5 text-left",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
												onlineNowCount,
												" online now · +",
												summary.newDaily,
												" new"
											] })]
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
											children: [
												"+",
												summary.newDaily,
												" new today"
											]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-4 space-y-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Active (Last 7d)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, {
												size: 15,
												className: "text-[#4FA3F7]"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-2xl font-bold font-mono tabular-nums text-[#08246B] dark:text-white",
											children: summary.active7d
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
											children: [
												"+",
												summary.newWeekly,
												" new in 7d"
											]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-4 space-y-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Active (Last 30d)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, {
												size: 15,
												className: "text-[#FF6A00]"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-2xl font-bold font-mono tabular-nums text-[#08246B] dark:text-white",
											children: summary.active30d
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
											children: [
												"+",
												summary.newMonthly,
												" new in 30d"
											]
										})
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 sm:grid-cols-3 gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-4 py-3 flex items-center justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
											children: "Stickiness (DAU / MAU)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-lg font-bold font-mono tabular-nums text-[#08246B] dark:text-white",
											children: [summary.stickinessPct, "%"]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-9 h-9 rounded-xl bg-[#ECFDF5] dark:bg-[#10B981]/15 text-[#10B981] flex items-center justify-center shrink-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { size: 17 })
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-4 py-3 flex items-center justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
											children: "7-Day Active Rate"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-lg font-bold font-mono tabular-nums text-[#08246B] dark:text-white",
											children: [summary.active7dRatePct, "%"]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-9 h-9 rounded-xl bg-[#EFF6FF] dark:bg-[#4FA3F7]/15 text-[#4FA3F7] flex items-center justify-center shrink-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { size: 17 })
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-4 py-3 flex items-center justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
											children: "Dormant (30d+ inactive)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-lg font-bold font-mono tabular-nums text-[#08246B] dark:text-white",
											children: summary.dormant30d
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-9 h-9 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] text-[#4B5563] dark:text-[var(--dark-text-secondary)] flex items-center justify-center shrink-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserX, { size: 17 })
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-5 space-y-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "text-sm font-semibold text-[#08246B] dark:text-white",
										children: "Active Clients & Signups Trend"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
										children: granularity === "daily" ? "Last 14 EAT days (unique active clients & new signups)" : granularity === "weekly" ? "Last 8 weeks (unique active clients & new signups)" : "Last 6 months (unique active clients & new signups)"
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										role: "tablist",
										"aria-label": "Stats timeframe",
										className: "inline-flex items-center gap-1 p-1 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)]",
										children: [
											{
												key: "daily",
												label: "Daily"
											},
											{
												key: "weekly",
												label: "Weekly"
											},
											{
												key: "monthly",
												label: "Monthly"
											}
										].map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											role: "tab",
											"aria-selected": granularity === opt.key,
											onClick: () => setGranularity(opt.key),
											className: `min-h-[36px] px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${granularity === opt.key ? "bg-[#FF6A00] text-white" : "text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white"}`,
											children: opt.label
										}, opt.key))
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-4 text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2.5 h-2.5 rounded-sm bg-[#FF6A00]" }), "New signups"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2.5 h-2.5 rounded-sm bg-[#4FA3F7]" }), "Active clients"]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "overflow-x-auto pb-1",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid gap-2 items-end h-44 min-w-[440px]",
										style: { gridTemplateColumns: `repeat(${buckets.length}, minmax(0, 1fr))` },
										children: buckets.map((b) => {
											const newH = Math.round(b.newUsers / maxBucketVal * 100);
											const actH = Math.round(b.activeUsers / maxBucketVal * 100);
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-col items-center gap-1.5 h-full justify-end",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "w-full flex items-end justify-center gap-1 h-32",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														title: `${b.label}: ${b.newUsers} new signups`,
														className: "w-2.5 rounded-t bg-[#FF6A00] transition-[height]",
														style: {
															height: `${b.newUsers > 0 ? Math.max(8, newH) : 3}%`,
															opacity: b.newUsers > 0 ? 1 : .25
														}
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														title: `${b.label}: ${b.activeUsers} active clients`,
														className: "w-2.5 rounded-t bg-[#4FA3F7] transition-[height]",
														style: {
															height: `${b.activeUsers > 0 ? Math.max(8, actH) : 3}%`,
															opacity: b.activeUsers > 0 ? 1 : .25
														}
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-center leading-tight",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "block text-[10px] font-semibold text-[#08246B] dark:text-white whitespace-nowrap",
														children: b.label
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "block text-[9px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)] whitespace-nowrap",
														children: [
															"+",
															b.newUsers,
															"/",
															b.activeUsers
														]
													})]
												})]
											}, b.key);
										})
									})
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CollapsibleSection, {
							title: granularity === "daily" ? "Daily Log" : granularity === "weekly" ? "Weekly Log" : "Monthly Log",
							summary: latestBucket ? `${latestBucket.label}: +${latestBucket.newUsers} new · ${latestBucket.activeUsers} active · ${buckets.length} periods` : `${buckets.length} periods`,
							icon: CalendarDays,
							open: logExpanded,
							onToggle: () => setLogExpanded((v) => !v),
							rightHint: logExpanded ? "Collapse" : "Expand",
							contentClassName: "px-4 sm:px-5 pb-3",
							children: (() => {
								const orderedBuckets = [...buckets].reverse();
								const canTrimDaily = granularity === "daily" && orderedBuckets.length > 7;
								const displayedBuckets = canTrimDaily && !showAllDailyLogRows ? orderedBuckets.slice(0, 7) : orderedBuckets;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "divide-y divide-[#DDE4EA] dark:divide-[var(--dark-border)]",
									children: displayedBuckets.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "py-2.5 flex items-center justify-between gap-3 text-xs",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-semibold text-[#08246B] dark:text-white",
												children: b.label
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "ml-2 text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
												children: b.subLabel
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-3 font-mono tabular-nums shrink-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-[#FF6A00] font-semibold",
												children: [
													"+",
													b.newUsers,
													" new"
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
												children: [b.activeUsers, " active"]
											})]
										})]
									}, b.key))
								}), canTrimDaily && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "pt-2 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] flex justify-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => {
											triggerHaptic("tap");
											setShowAllDailyLogRows((v) => !v);
										},
										className: "min-h-[34px] px-3 py-1 rounded-lg text-xs font-semibold text-[#FF6A00] hover:bg-[#FFF0E6] dark:hover:bg-[#FF6A00]/15 transition-colors",
										children: showAllDailyLogRows ? "Show latest 7 days" : `Show all ${orderedBuckets.length} days`
									})
								})] });
							})()
						})
					] }),
					activeCategory === "users" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-4 sm:p-5 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#EEF2F6] dark:border-[var(--dark-border)]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2.5 min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-9 h-9 rounded-xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { size: 17 })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "text-sm font-bold text-[#08246B] dark:text-white leading-snug",
											children: "Registered Directory"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
											children: [
												"Showing ",
												filteredUsers.length,
												" of ",
												users.length,
												" account",
												users.length === 1 ? "" : "s",
												onlineNowCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-[#059669] dark:text-[#6EE7B7] font-semibold",
													children: [
														" ",
														"· ",
														onlineNowCount,
														" visiting now"
													]
												})
											]
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: filteredUsers.length === 0,
									onClick: () => void handleExportUsersCsv(),
									className: "min-h-[38px] px-3 py-1.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] hover:border-[#FF6A00] disabled:opacity-40 text-xs font-semibold text-[#08246B] dark:text-white inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
										size: 14,
										className: "text-[#FF6A00]"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Export CSV" })]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "relative",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
											size: 15,
											className: "absolute left-3 top-1/2 -translate-y-1/2 text-[#4B5563] dark:text-[var(--dark-text-secondary)] pointer-events-none"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											value: searchQuery,
											"aria-label": "Search registered users by name or email",
											onChange: (e) => setSearchQuery(e.target.value),
											placeholder: "Search registered name or email...",
											className: "w-full min-h-[42px] pl-9 pr-3 rounded-xl bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white placeholder:text-[#8A93A0] focus:outline-none focus:border-[#FF6A00]"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomSelect, {
											value: periodFilter,
											onChange: (v) => setPeriodFilter(v),
											ariaLabel: "Filter users by registration date",
											className: "w-full sm:w-auto",
											options: [
												{
													value: "all",
													label: "All time"
												},
												{
													value: "today",
													label: "Joined today"
												},
												{
													value: "7d",
													label: "Last 7 days"
												},
												{
													value: "30d",
													label: "Last 30 days"
												}
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomSelect, {
											value: sortBy,
											onChange: (v) => setSortBy(v),
											ariaLabel: "Sort registered users",
											className: "w-full sm:w-auto",
											options: [
												{
													value: "active",
													label: "Last visit activity"
												},
												{
													value: "newest",
													label: "Newest joined"
												},
												{
													value: "name",
													label: "Name A–Z"
												}
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex flex-wrap items-center gap-1.5",
										children: [
											{
												key: "all",
												label: "All",
												count: statusCounts.all
											},
											{
												key: "today",
												label: "Active Today",
												count: statusCounts.today
											},
											{
												key: "7d",
												label: "This Week",
												count: statusCounts.week
											},
											{
												key: "inactive",
												label: "Inactive",
												count: statusCounts.inactive
											}
										].map((chip) => {
											const selected = statusFilter === chip.key;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => {
													triggerHaptic("tap");
													setStatusFilter(chip.key);
												},
												className: `px-2.5 py-1 rounded-lg text-[11px] font-semibold inline-flex items-center gap-1.5 border transition-colors ${selected ? "bg-[#FF6A00] text-white border-[#FF6A00]" : "bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:border-[#FF6A00]/60"}`,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: chip.label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: `font-mono tabular-nums text-[10px] ${selected ? "text-white/90" : "text-[#8A93A0]"}`,
													children: chip.count
												})]
											}, chip.key);
										})
									})
								]
							}),
							loading && users.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "py-6 text-center text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
								children: "Loading registered accounts..."
							}) : filteredUsers.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "py-6 text-center text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
								children: "No registered users match this filter yet."
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-4",
								children: groupedUsers.map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2 px-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] font-bold uppercase tracking-wider text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
											children: group.label
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] font-mono tabular-nums font-semibold text-[#FF6A00]",
											children: group.items.length
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "space-y-2",
										children: group.items.map((u) => {
											const regDate = new Date(u.registeredAtMs);
											const ecShort = formatEthiopianShort(regDate, calendarPrefs.defaultLang);
											const gcShort = regDate.toLocaleDateString("en-US", {
												month: "short",
												day: "numeric",
												year: "numeric"
											});
											const display = u.displayName.trim() || "Registered User";
											const status = getUserActivityBucket(u);
											const isOnlineNow = nowMs - u.lastActiveAtMs < ONLINE_WINDOW_MS;
											const todaySecs = u.activeDateEat === todayEat ? u.todayActiveSeconds ?? 0 : 0;
											const totalSecs = u.totalActiveSeconds ?? 0;
											const statusTextClass = isOnlineNow || status === "today" ? "text-[#059669] dark:text-[#6EE7B7]" : status === "7d" ? "text-[#2563EB] dark:text-[#93C5FD]" : "text-[#6B7280] dark:text-[var(--dark-text-secondary)]";
											const statusLabel = isOnlineNow ? todaySecs >= 60 ? `Online now · ${formatActiveDuration(todaySecs)}` : "Online now" : status === "inactive" ? `Inactive · ${formatRelativeAgo(u.lastActiveAtMs, nowMs)}` : `Active ${formatRelativeAgo(u.lastActiveAtMs, nowMs)}`;
											const platformClientMeta = [
												u.authProvider ? u.authProvider === "google" ? "Google" : "Email" : null,
												u.platform === "android" ? "Android" : u.platform === "web" ? "Web" : null,
												u.appVersion ? `v${u.appVersion}` : null
											].filter(Boolean).join(" · ");
											const durationSummary = todaySecs > 0 && totalSecs > todaySecs ? `${formatActiveDuration(todaySecs)} today · ${formatActiveDuration(totalSecs)} total` : todaySecs > 0 ? `${formatActiveDuration(todaySecs)} today` : totalSecs > 0 ? `${formatActiveDuration(totalSecs)} total` : null;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] p-3 space-y-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex flex-wrap items-start justify-between gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center gap-2.5 min-w-0",
														children: [u.photoURL ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
															src: u.photoURL,
															alt: display,
															referrerPolicy: "no-referrer",
															className: "w-9 h-9 rounded-full object-cover border border-[#DDE4EA] dark:border-[var(--dark-border)] shrink-0"
														}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "w-9 h-9 rounded-full bg-[#FF6A00]/15 text-[#FF6A00] text-xs font-bold flex items-center justify-center shrink-0",
															children: firstGraphemes(display || u.email || "U", 1).toLocaleUpperCase()
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "min-w-0",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: "text-xs sm:text-sm font-semibold text-[#08246B] dark:text-white leading-snug break-words",
																children: display
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] break-all leading-snug",
																children: u.email
															})]
														})]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex flex-wrap items-center justify-end gap-x-1.5 gap-y-0.5 text-[11px] font-semibold",
														children: [platformClientMeta && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-[#4B5563] dark:text-[var(--dark-text-secondary)] font-medium",
															children: platformClientMeta
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															"aria-hidden": "true",
															className: "text-[#CBD5E1] dark:text-[#4B5563]",
															children: "·"
														})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: `inline-flex items-center gap-1.5 whitespace-nowrap ${statusTextClass}`,
															children: [isOnlineNow && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																"aria-hidden": "true",
																className: "w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse shrink-0"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: statusLabel })]
														})]
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "pt-2 border-t border-[#E5EBF1] dark:border-[var(--dark-border)]/70 grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-start gap-1.5 min-w-0",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, {
															size: 12,
															className: "text-[#FF6A00] shrink-0 mt-0.5"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "leading-snug break-words",
															children: [
																"Joined ",
																ecShort,
																" EC · ",
																gcShort,
																" (",
																formatRelativeAgo(u.registeredAtMs, nowMs),
																")"
															]
														})]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-start gap-1.5 sm:justify-end min-w-0",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {
															size: 12,
															className: "text-[#4FA3F7] shrink-0 mt-0.5"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "leading-snug break-words sm:text-right",
															children: [isOnlineNow ? `Visiting now · ${formatDateTime(u.lastActiveAtMs)}` : `Active ${formatRelativeAgo(u.lastActiveAtMs, nowMs)} · ${formatDateTime(u.lastActiveAtMs)}`, durationSummary ? ` · ${durationSummary}` : ""]
														})]
													})]
												})]
											}, u.uid);
										})
									})]
								}, group.key))
							})
						]
					}),
					activeCategory === "chat" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] overflow-hidden",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 lg:grid-cols-12 min-h-[480px]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `lg:col-span-5 border-b lg:border-b-0 lg:border-r border-[#DDE4EA] dark:border-[var(--dark-border)] flex flex-col ${selectedThreadUid ? "hidden lg:flex" : "flex"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-4 border-b border-[#EEF2F6] dark:border-[var(--dark-border)] space-y-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex items-center justify-between gap-2",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2.5 min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "w-9 h-9 rounded-xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { size: 17 })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
													className: "text-sm font-bold text-[#08246B] dark:text-white leading-snug",
													children: "User Support Inbox"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-[11px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
													children: [
														unreadSupportCount,
														" unread · ",
														supportThreads.length,
														" total"
													]
												})]
											})]
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex items-center gap-1.5",
										children: [
											{
												key: "all",
												label: "All"
											},
											{
												key: "open",
												label: "Open"
											},
											{
												key: "resolved",
												label: "Resolved"
											}
										].map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setChatFilter(f.key),
											className: `px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors ${chatFilter === f.key ? "bg-[#FF6A00] text-white" : "bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] text-[#4B5563] dark:text-[var(--dark-text-secondary)]"}`,
											children: f.label
										}, f.key))
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex-1 overflow-y-auto divide-y divide-[#EEF2F6] dark:divide-[var(--dark-border)] max-h-[500px]",
									children: filteredThreads.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-8 text-center space-y-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, {
												size: 22,
												className: "mx-auto text-[#8A93A0]"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs font-semibold text-[#08246B] dark:text-white",
												children: "No support messages yet"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
												children: "When users send a message via Chat with Admin, their thread appears here live."
											})
										]
									}) : filteredThreads.map((t) => {
										const active = t.uid === selectedThreadUid;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												triggerHaptic("tap");
												setSelectedThreadUid(t.uid);
											},
											className: `w-full p-3.5 text-left flex items-start gap-2.5 transition-colors ${active ? "bg-[#FFF0E6]/70 dark:bg-[#FF6A00]/12" : "hover:bg-[#F8FAFC] dark:hover:bg-[var(--dark-elevated)]/60"}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "relative shrink-0",
												children: [t.userPhotoUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
													src: t.userPhotoUrl,
													alt: t.userName,
													referrerPolicy: "no-referrer",
													className: "w-9 h-9 rounded-full object-cover border border-[#DDE4EA] dark:border-[var(--dark-border)]"
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "w-9 h-9 rounded-full bg-[#FF6A00]/15 text-[#FF6A00] text-xs font-bold flex items-center justify-center",
													children: firstGraphemes(t.userName || t.userEmail || "U", 1).toLocaleUpperCase()
												}), t.unreadByAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#FF6A00] ring-2 ring-white dark:ring-[var(--dark-surface)]" })]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0 flex-1 space-y-0.5",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-start justify-between gap-2",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-xs font-bold text-[#08246B] dark:text-white leading-snug break-words",
															children: t.userName
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-[10px] font-mono tabular-nums text-[#8A93A0] shrink-0",
															children: formatRelativeAgo(t.lastMessageAtMs, nowMs)
														})]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-words",
														children: [t.lastMessageSender === "admin" ? "You: " : "", t.lastMessageText || "Started a conversation"]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex flex-wrap items-center gap-1.5 pt-0.5",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: `px-1.5 py-0.5 rounded text-[9px] font-semibold ${t.status === "resolved" ? "bg-[#ECFDF5] dark:bg-[#10B981]/15 text-[#10B981]" : "bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00]"}`,
															children: t.status === "resolved" ? "Resolved" : "Open"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-[10px] text-[#8A93A0] break-all leading-snug",
															children: t.userEmail
														})]
													})
												]
											})]
										}, t.uid);
									})
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: `lg:col-span-7 flex flex-col ${selectedThreadUid ? "flex" : "hidden lg:flex"}`,
								children: !selectedThread ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex-1 flex flex-col items-center justify-center p-8 text-center space-y-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-11 h-11 rounded-2xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] text-[#8A93A0] flex items-center justify-center",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { size: 20 })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-semibold text-[#08246B] dark:text-white",
											children: "Select a conversation"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] max-w-xs",
											children: "Choose a user thread from the left to read messages and send a live reply."
										})
									]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "px-4 py-3 border-b border-[#EEF2F6] dark:border-[var(--dark-border)] flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2 min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setSelectedThreadUid(null),
												"aria-label": "Back to threads",
												className: "lg:hidden w-8 h-8 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] flex items-center justify-center text-[#08246B] dark:text-white shrink-0",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { size: 15 })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs font-bold text-[#08246B] dark:text-white leading-snug break-words",
													children: selectedThread.userName
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] break-all leading-snug",
													children: selectedThread.userEmail
												})]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => void handleToggleThreadStatus(selectedThread),
											className: `min-h-[34px] px-2.5 py-1 rounded-lg border text-[11px] font-semibold inline-flex items-center gap-1 shrink-0 transition-colors ${selectedThread.status === "resolved" ? "border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#08246B] dark:text-white hover:border-[#FF6A00]" : "border-[#10B981]/40 bg-[#ECFDF5] dark:bg-[#10B981]/15 text-[#059669] dark:text-[#6EE7B7]"}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { size: 13 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: selectedThread.status === "resolved" ? "Reopen" : "Resolve" })]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										ref: chatScrollRef,
										className: "flex-1 overflow-y-auto p-4 space-y-3 bg-[#F5F7FA]/60 dark:bg-[var(--dark-canvas)]/50 max-h-[360px]",
										children: threadMessages.map((m) => {
											const isAdminMsg = m.senderRole === "admin";
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: `flex flex-col ${isAdminMsg ? "items-end" : "items-start"}`,
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "mb-1 px-1 text-[10px] font-semibold text-[#8A93A0] inline-flex items-center gap-1",
														children: [isAdminMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {
															size: 10,
															className: "text-[#FF6A00]"
														}), isAdminMsg ? "Admin" : m.senderName]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: `max-w-[85%] rounded-2xl px-3.5 py-2 text-xs leading-relaxed whitespace-pre-wrap break-words shadow-xs ${isAdminMsg ? "rounded-br-sm bg-[#FF6A00] text-white" : "rounded-tl-sm bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#08246B] dark:text-white"}`,
														children: m.text
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "mt-1 px-1 text-[10px] font-mono tabular-nums text-[#8A93A0]",
														children: formatDateTime(m.createdAtMs)
													})
												]
											}, m.id);
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-3 border-t border-[#EEF2F6] dark:border-[var(--dark-border)] space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex flex-wrap items-center gap-1.5",
											children: ADMIN_QUICK_REPLIES.map((qr) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setReplyText(qr),
												className: "px-2.5 py-1 rounded-lg bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] hover:bg-[#FFF0E6] dark:hover:bg-[#FF6A00]/15 text-[10px] font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)] transition-colors",
												children: qr
											}, qr))
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
											onSubmit: handleSendReply,
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												maxLength: 800,
												value: replyText,
												"aria-label": `Reply to ${selectedThread.userName}`,
												onChange: (e) => setReplyText(e.target.value),
												placeholder: `Reply to ${selectedThread.userName}...`,
												className: "flex-1 min-h-[40px] px-3 rounded-xl bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white placeholder:text-[#8A93A0] focus:outline-none focus:border-[#FF6A00]"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "submit",
												disabled: sendingReply || !replyText.trim(),
												"aria-label": "Send admin reply",
												className: "min-h-[40px] px-3.5 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] disabled:opacity-40 text-xs font-semibold text-white inline-flex items-center gap-1.5 shrink-0 transition-colors",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { size: 14 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Send" })]
											})]
										})]
									})
								] })
							})]
						})
					}),
					activeCategory === "broadcasts" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CollapsibleSection, {
								title: "Latest App Release (Update Checker)",
								summary: relLoadedFromCloud ? `Live: v${relVersionName} (#${relVersionCode})${relMandatory ? " · Mandatory" : ""}` : `This build: v1.0.10 (#22)`,
								flaticon: "fi-rr-rocket-lunch",
								rightHint: relLoadedFromCloud ? "Live" : "Draft",
								open: releaseManagerOpen,
								onToggle: () => setReleaseManagerOpen((v) => !v),
								contentClassName: "p-4 sm:p-5",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
									onSubmit: handleSaveLatestRelease,
									className: "space-y-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
												children: "Only users on an older build code get prompted to update via Telegram."
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-[11px] font-mono tabular-nums px-2.5 py-1 rounded-lg bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#08246B] dark:text-white shrink-0",
												children: [
													"This build: v",
													"1.0.10",
													" (#",
													22,
													")"
												]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-1 sm:grid-cols-3 gap-2.5",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "space-y-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
														className: "text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
														children: "Version Name"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "text",
														value: relVersionName,
														onChange: (e) => setRelVersionName(e.target.value),
														placeholder: "1.0.10",
														maxLength: 32,
														className: "w-full min-h-[40px] px-3 rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-mono text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "space-y-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
														className: "text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
														children: "Build Code (integer)"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "number",
														min: 1,
														max: 1e5,
														step: 1,
														value: relVersionCode,
														onChange: (e) => setRelVersionCode(e.target.value),
														placeholder: "22",
														className: "w-full min-h-[40px] px-3 rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-mono tabular-nums text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "space-y-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
														className: "text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
														children: "Telegram / APK Link"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "url",
														value: relApkUrl,
														onChange: (e) => setRelApkUrl(e.target.value),
														placeholder: "https://t.me/callanalyzer_eth",
														maxLength: 300,
														className: "w-full min-h-[40px] px-3 rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
													})]
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
												children: "Release Notes (shown in update prompt)"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
												value: relNotes,
												onChange: (e) => setRelNotes(e.target.value),
												rows: 2,
												maxLength: 500,
												placeholder: "Optional short highlights for users updating from an older version...",
												className: "w-full px-3 py-2 rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00] resize-none"
											})]
										}),
										relError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-[#DC2626] dark:text-[#FCA5A5]",
											children: relError
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center justify-between gap-3 pt-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "inline-flex items-center gap-2 text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] cursor-pointer select-none",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "checkbox",
													checked: relMandatory,
													onChange: (e) => setRelMandatory(e.target.checked),
													className: "rounded border-[#CBD5E1] text-[#FF6A00] focus:ring-[#FF6A00]"
												}), "Mark as mandatory update"]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2.5",
												children: [relLoadedFromCloud && relUpdatedAt && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-[11px] text-[#64748B] dark:text-[var(--dark-text-muted)]",
													children: [
														"Live · ",
														formatDateTime(relUpdatedAt),
														relUpdatedBy ? ` by ${relUpdatedBy}` : ""
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "submit",
													disabled: relSaving,
													className: "min-h-[40px] px-4 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] disabled:opacity-50 text-xs font-semibold text-white inline-flex items-center gap-1.5 transition-colors",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { size: 14 }), relSaving ? "Saving..." : "Save Latest Release"]
												})]
											})]
										})
									]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CollapsibleSection, {
								title: bcEditingId ? "Edit Broadcast Message" : "New Broadcast Message",
								summary: bcEditingId ? `Editing: ${bcTitle.trim() || "Broadcast"}` : `${activeBroadcastCount} live · Tap to compose & publish`,
								icon: bcEditingId ? Pencil : Megaphone,
								rightHint: bcEditingId ? "Editing" : `${activeBroadcastCount} live`,
								open: bcComposerOpen,
								onToggle: () => setBcComposerOpen((v) => !v),
								className: bcEditingId ? "border-[#FF6A00] ring-1 ring-[#FF6A00]/25" : "",
								contentClassName: "p-4 sm:p-5",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
									ref: bcComposerRef,
									onSubmit: handlePublishBroadcast,
									className: "space-y-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
												children: bcEditingId ? "Update any field below and save your changes live" : "Users see active broadcasts on launch until they dismiss them"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2 shrink-0",
												children: [bcEditingId && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: handleCancelEditBroadcast,
													className: "min-h-[30px] px-2.5 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white inline-flex items-center gap-1 transition-colors",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 12 }), "Cancel Edit"]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-[11px] font-mono tabular-nums text-[#FF6A00] font-semibold shrink-0",
													children: [activeBroadcastCount, " live"]
												})]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#EEF2F6] dark:border-[var(--dark-border)] p-2.5 space-y-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#08246B] dark:text-white",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {
														size: 12,
														className: "text-[#FF6A00]"
													}), "Broadcast Samples (click to load & edit)"]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[10px] font-mono text-[#8A93A0]",
													children: "t.me/callanalyzer_eth"
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "flex flex-wrap items-center gap-1.5",
												children: BROADCAST_SAMPLES.map((sample) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => applyBroadcastSample(sample),
													className: "min-h-[30px] px-2.5 py-1 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] hover:border-[#FF6A00] hover:text-[#FF6A00] text-[11px] font-semibold text-[#08246B] dark:text-white inline-flex items-center gap-1.5 transition-colors",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: sample.chipLabel })
												}, sample.id))
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-1 sm:grid-cols-3 gap-2.5",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "space-y-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
														className: "text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
														children: "Category"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomSelect, {
														fullWidth: true,
														value: bcKind,
														onChange: (v) => setBcKind(v),
														ariaLabel: "Broadcast category",
														options: [
															{
																value: "update",
																label: "App Update"
															},
															{
																value: "announcement",
																label: "Announcement"
															},
															{
																value: "tip",
																label: "Helpful Tip"
															},
															{
																value: "urgent",
																label: "Urgent Notice"
															}
														]
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "space-y-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
														className: "text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
														children: "Display Style"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomSelect, {
														fullWidth: true,
														value: bcDisplayMode,
														onChange: (v) => setBcDisplayMode(v),
														ariaLabel: "Broadcast display style",
														options: [
															{
																value: "banner",
																label: "Top Banner"
															},
															{
																value: "ticker",
																label: "Scrolling Ticker Bar"
															},
															{
																value: "ribbon",
																label: "Compact Accent Strip"
															},
															{
																value: "popup",
																label: "Popup Modal"
															}
														]
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "space-y-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
														className: "text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
														children: "Target Audience"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomSelect, {
														fullWidth: true,
														value: bcAudience,
														onChange: (v) => setBcAudience(v),
														ariaLabel: "Broadcast audience",
														options: [
															{
																value: "all",
																label: "All Users"
															},
															{
																value: "android",
																label: "Android APK Only"
															},
															{
																value: "web",
																label: "Web Only"
															}
														]
													})]
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between text-[11px]",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													htmlFor: "admin-bc-title",
													className: "font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
													children: "Title"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "font-mono tabular-nums text-[#8A93A0]",
													children: [bcTitle.length, "/100"]
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												id: "admin-bc-title",
												type: "text",
												maxLength: 100,
												value: bcTitle,
												onChange: (e) => setBcTitle(e.target.value),
												placeholder: `e.g. Call Analyzer v1.0.10 is now available`,
												className: "w-full min-h-[42px] px-3 rounded-xl bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white placeholder:text-[#8A93A0] focus:outline-none focus:border-[#FF6A00]"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between text-[11px]",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													htmlFor: "admin-bc-message",
													className: "font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
													children: "Message"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "font-mono tabular-nums text-[#8A93A0]",
													children: [bcMessage.length, "/500"]
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
												id: "admin-bc-message",
												rows: 3,
												maxLength: 500,
												value: bcMessage,
												onChange: (e) => setBcMessage(e.target.value),
												placeholder: "Write a concise update or announcement for your users...",
												className: "w-full p-3 rounded-xl bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white placeholder:text-[#8A93A0] focus:outline-none focus:border-[#FF6A00] resize-y"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													htmlFor: "admin-bc-action-label",
													className: "text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
													children: "Action Button Label (optional)"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													id: "admin-bc-action-label",
													type: "text",
													maxLength: 40,
													value: bcActionLabel,
													onChange: (e) => setBcActionLabel(e.target.value),
													placeholder: "e.g. Download APK / Join Telegram",
													className: "w-full min-h-[40px] px-3 rounded-xl bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white placeholder:text-[#8A93A0] focus:outline-none focus:border-[#FF6A00]"
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex flex-wrap items-center justify-between gap-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
														htmlFor: "admin-bc-action-url",
														className: "text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
														children: "Action Link (optional, https:// only)"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => {
															triggerHaptic("tap");
															setBcActionUrl("https://t.me/callanalyzer_eth");
															if (!bcActionLabel.trim()) setBcActionLabel("Join Telegram");
														},
														className: "text-[10px] font-semibold text-[#FF6A00] hover:underline",
														children: ["Use ", "t.me/callanalyzer_eth"]
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													id: "admin-bc-action-url",
													type: "url",
													maxLength: 300,
													value: bcActionUrl,
													onChange: (e) => setBcActionUrl(e.target.value),
													placeholder: "https://t.me/callanalyzer_eth",
													className: "w-full min-h-[40px] px-3 rounded-xl bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white placeholder:text-[#8A93A0] focus:outline-none focus:border-[#FF6A00]"
												})]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2 pt-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "flex items-center justify-between text-[11px]",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
													children: [
														"Live Preview (",
														bcDisplayMode === "ticker" ? "Scrolling Ticker Bar" : bcDisplayMode === "ribbon" ? "Compact Accent Strip" : bcDisplayMode === "popup" ? "Popup Modal" : "Top Banner",
														")"
													]
												})
											}), (() => {
												const previewItem = {
													id: "admin-preview",
													title: bcTitle.trim() || `Call Analyzer v1.0.10 Update`,
													message: bcMessage.trim() || "Please keep your app updated for faster sync & fingerprint security",
													kind: bcKind,
													displayMode: bcDisplayMode,
													audience: bcAudience,
													actionLabel: bcActionLabel.trim() || null,
													actionUrl: bcActionUrl.trim() || null,
													active: true,
													createdBy: "preview",
													createdAtMs: Date.now(),
													updatedAtMs: Date.now()
												};
												if (bcDisplayMode === "ticker") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BroadcastTickerCard, { item: previewItem });
												if (bcDisplayMode === "ribbon") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BroadcastRibbonCard, { item: previewItem });
												if (bcDisplayMode === "popup") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "rounded-2xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] p-3.5 space-y-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-start justify-between gap-2",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "text-xs font-bold text-[#08246B] dark:text-white leading-snug break-words",
															children: previewItem.title
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-[10px] font-semibold uppercase tracking-wider text-[#FF6A00] shrink-0",
															children: "Modal Popup"
														})]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-relaxed break-words",
														children: previewItem.message
													})]
												});
												return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BroadcastBannerCard, { item: previewItem });
											})()]
										}),
										bcError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-medium text-[#DC2626] dark:text-[#FCA5A5]",
											children: bcError
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center justify-between gap-2",
											children: [bcEditingId ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "inline-flex items-center gap-2 text-xs font-medium text-[#08246B] dark:text-white cursor-pointer select-none",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "checkbox",
													checked: bcEditingActive,
													onChange: (e) => setBcEditingActive(e.target.checked),
													className: "w-4 h-4 rounded accent-[#FF6A00]"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Active (visible to users)" })]
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2 ml-auto",
												children: [bcEditingId && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													disabled: bcSubmitting,
													onClick: handleCancelEditBroadcast,
													className: "min-h-[42px] px-3.5 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white transition-colors",
													children: "Cancel"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "submit",
													disabled: bcSubmitting,
													className: "min-h-[42px] px-4 py-2 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] disabled:opacity-50 text-xs font-semibold text-white inline-flex items-center gap-1.5 transition-colors",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { size: 14 }), bcSubmitting ? bcEditingId ? "Saving..." : "Publishing..." : bcEditingId ? "Save Changes" : "Publish Broadcast"]
												})]
											})]
										})
									]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CollapsibleSection, {
								title: `Published Broadcasts (${broadcasts.length})`,
								summary: `${activeBroadcastCount} active · ${broadcasts.length - activeBroadcastCount} paused`,
								icon: Layers,
								open: bcListOpen,
								onToggle: () => setBcListOpen((v) => !v),
								contentClassName: "p-4 sm:p-5 space-y-3",
								children: broadcasts.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "py-6 text-center text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
									children: "No broadcasts published yet. Create one above to notify all app users."
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "divide-y divide-[#DDE4EA] dark:divide-[var(--dark-border)]",
									children: broadcasts.map((item) => {
										const meta = broadcastKindMeta(item.kind);
										const KindIcon = meta.icon;
										const busy = bcBusyId === item.id;
										const confirmingDelete = bcConfirmDeleteId === item.id;
										const isBeingEdited = bcEditingId === item.id;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: `py-3.5 space-y-2 transition-colors ${isBeingEdited ? "bg-[#FFF8F3] dark:bg-[#FF6A00]/10 -mx-2 px-2 rounded-xl" : ""}`,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-start justify-between gap-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-start gap-3 min-w-0 flex-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: `w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 mt-0.5 ${meta.tileClass}`,
														children: meta.flaticon ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlaticonIcon, {
															name: meta.flaticon,
															className: "text-[17px]"
														}) : KindIcon && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(KindIcon, { size: 17 })
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "min-w-0 flex-1 space-y-1",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "flex flex-wrap items-center gap-1.5 text-[11px] font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
																children: [
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																		className: `font-semibold ${meta.textClass}`,
																		children: meta.label
																	}),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																		"aria-hidden": "true",
																		children: "·"
																	}),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.displayMode === "popup" ? "Popup" : item.displayMode === "ticker" ? "Ticker Bar" : item.displayMode === "ribbon" ? "Accent Strip" : "Banner" }),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																		"aria-hidden": "true",
																		children: "·"
																	}),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.audience === "all" ? "All users" : item.audience === "android" ? "Android" : "Web" }),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																		"aria-hidden": "true",
																		children: "·"
																	}),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																		className: `font-semibold ${item.active ? "text-[#059669] dark:text-[#10B981]" : "text-[#8A93A0]"}`,
																		children: item.active ? "Live" : "Paused"
																	}),
																	isBeingEdited && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																		"aria-hidden": "true",
																		children: "·"
																	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																		className: "font-semibold text-[#FF6A00]",
																		children: "Editing"
																	})] })
																]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: "text-sm font-semibold text-[#08246B] dark:text-white break-words",
																children: item.title
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: "text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] whitespace-pre-line break-words",
																children: item.message
															}),
															item.actionUrl && /^https:\/\/\S+$/i.test(item.actionUrl) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
																href: item.actionUrl,
																target: "_blank",
																rel: "noopener noreferrer",
																className: "inline-flex items-center gap-1 text-[11px] font-semibold text-[#FF6A00] hover:underline",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.actionLabel || item.actionUrl }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { size: 11 })]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																className: "text-[10px] font-mono tabular-nums text-[#8A93A0]",
																children: ["Created ", formatDateTime(item.createdAtMs)]
															})
														]
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex flex-wrap items-center gap-1.5 shrink-0",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
															type: "button",
															disabled: busy,
															onClick: () => handleStartEditBroadcast(item),
															"aria-label": `Edit broadcast ${item.title}`,
															className: `min-h-[34px] px-2.5 rounded-lg border text-[11px] font-semibold inline-flex items-center gap-1 transition-colors disabled:opacity-50 ${isBeingEdited ? "border-[#FF6A00] bg-[#FFF0E6] dark:bg-[#FF6A00]/20 text-[#FF6A00]" : "border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] hover:border-[#FF6A00] text-[#08246B] dark:text-white"}`,
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { size: 12 }), "Edit"]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															disabled: busy,
															onClick: () => void handleToggleBroadcast(item),
															className: "min-h-[34px] px-2.5 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] hover:border-[#FF6A00] disabled:opacity-50 text-[11px] font-semibold text-[#08246B] dark:text-white inline-flex items-center gap-1 transition-colors",
															children: item.active ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CirclePause, {
																size: 13,
																className: "text-[#F59E0B]"
															}), "Pause"] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CirclePlay, {
																size: 13,
																className: "text-[#10B981]"
															}), "Activate"] })
														}),
														confirmingDelete ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "inline-flex items-center gap-1",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																disabled: busy,
																onClick: () => void handleDeleteBroadcast(item.id),
																className: "min-h-[34px] px-2.5 rounded-lg bg-[#EF4444] hover:bg-[#DC2626] disabled:opacity-50 text-[11px] font-semibold text-white transition-colors",
																children: "Confirm"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																disabled: busy,
																onClick: () => setBcConfirmDeleteId(null),
																className: "min-h-[34px] px-2 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
																children: "Cancel"
															})]
														}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															disabled: busy,
															onClick: () => setBcConfirmDeleteId(item.id),
															"aria-label": `Delete broadcast ${item.title}`,
															className: "min-h-[34px] w-8 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#EF4444] hover:bg-[#FEF2F2] dark:hover:bg-[#EF4444]/15 disabled:opacity-50 flex items-center justify-center transition-colors",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { size: 13 })
														})
													]
												})]
											})
										}, item.id);
									})
								})
							})
						]
					}),
					activeCategory === "promo" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
						fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "rounded-2xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] p-6 text-center text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]",
							children: "Loading Promo Studio..."
						}),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PromoVideoStudio, {})
					}),
					activeCategory === "telegram" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TelegramBotAdminCard, { onNotice: (msg, kind) => showNotice(msg, kind === "success" ? "success" : kind === "error" ? "warning" : "tap") }),
					activeCategory === "test" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CollapsibleSection, {
							title: "UI Test Versions (Admin Only)",
							summary: `Active: ${PREVIEW_VARIANTS.find((v) => v.version === designVersion)?.label ?? "Main v1.0.4"} · Hidden from normal users & APK`,
							icon: Layers,
							open: previewLabExpanded,
							onToggle: () => setPreviewLabExpanded((v) => !v),
							rightHint: previewLabExpanded ? "Hide" : "Open",
							contentClassName: "px-4 sm:px-5 pb-4 pt-3 space-y-3",
							children: [designVersion !== "v1.0.3" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#FF6A00]/40 bg-[#FFF0E6]/60 dark:bg-[#FF6A00]/10 px-3 py-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs font-medium text-[#08246B] dark:text-white",
									children: [
										"Currently testing",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-bold",
											children: PREVIEW_VARIANTS.find((v) => v.version === designVersion)?.label ?? designVersion
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										triggerHaptic("tap");
										setDesignVersion("v1.0.3");
										showNotice("Returned to Main v1.0.4 production layout.", "tap");
									},
									className: "min-h-[32px] px-2.5 py-1 rounded-lg bg-[#FF6A00] hover:bg-[#E65F00] text-[11px] font-semibold text-white whitespace-nowrap transition-colors",
									children: "Return to Live v1.0.4"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5",
								children: PREVIEW_VARIANTS.map((variant) => {
									const active = designVersion === variant.version;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											triggerHaptic("tap");
											setDesignVersion(variant.version);
											showNotice(`Switched admin preview to ${variant.label}.`, "tap");
										},
										className: `rounded-xl border p-3 text-left transition-colors ${active ? "border-[#FF6A00] bg-[#FFF0E6]/70 dark:bg-[#FF6A00]/15" : "border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] hover:border-[#FF6A00]/60"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-xs font-bold text-[#08246B] dark:text-white flex items-center gap-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, {
													size: 13,
													className: active ? "text-[#FF6A00]" : "text-[#8A93A0]"
												}), variant.label]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `text-[10px] font-semibold px-1.5 py-0.5 rounded-md ${active ? "bg-[#FF6A00] text-white" : "bg-[#EEF2F6] dark:bg-[var(--dark-surface)] text-[#4B5563] dark:text-[var(--dark-text-secondary)]"}`,
												children: active ? "Active" : variant.tag
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1 text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug",
											children: variant.note
										})]
									}, variant.version);
								})
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CollapsibleSection, {
							title: "Notification Icon & Deep-Link Tester",
							summary: "Test vector category icons, background 10s alarm, and Morning Summary toast (Admin only)",
							icon: Bell,
							open: notifTestLabExpanded,
							onToggle: () => setNotifTestLabExpanded((v) => !v),
							rightHint: notifTestLabExpanded ? "Hide" : "Open",
							contentClassName: "px-4 sm:px-5 pb-4 pt-3 space-y-3.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3.5 space-y-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-xs font-semibold text-[#08246B] dark:text-white",
										children: [
											"System Permission:",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-mono text-[#FF6A00]",
												children: notificationPermission === "granted" ? "Allowed" : notificationPermission === "denied" ? "Blocked in phone settings" : notificationPermission === "unsupported" ? "Unavailable here" : "Not requested"
											})
										]
									}), notificationPermission !== "granted" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => void requestAlertPermissions(),
										className: "min-h-[34px] px-3 py-1 rounded-lg bg-[#FF6A00] hover:bg-[#E65F00] text-xs font-semibold text-white transition-colors",
										children: "Allow Alerts"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-1 sm:grid-cols-3 gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												triggerHaptic("tap");
												sendTestAlertNotification("Admin test alert · Tap to verify notification display.");
											},
											className: "min-h-[38px] px-3 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] hover:border-[#FF6A00] text-xs font-semibold text-[#08246B] dark:text-white flex items-center justify-center gap-1.5 transition-colors",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, {
												size: 14,
												className: "text-[#FF6A00]"
											}), "Test Now"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												triggerHaptic("tap");
												sendTestAlertNotification("Scheduled 10s background alarm test · Tap to verify actions.", 10);
											},
											className: "min-h-[38px] px-3 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] hover:border-[#FF6A00] text-xs font-semibold text-[#08246B] dark:text-white flex items-center justify-center gap-1.5 transition-colors",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {
												size: 14,
												className: "text-[#FF6A00]"
											}), "Test 10s Alarm"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												triggerHaptic("tap");
												const realSummary = buildYesterdayCallSummary(calls, tariffs, calendarPrefs.defaultLang, /* @__PURE__ */ new Date());
												pushPopNotification({
													id: `admin-test-summary-pop-${Date.now()}`,
													kind: "morning-summary",
													title: realSummary?.title ?? "Yesterday's Call Summary",
													body: realSummary?.body ?? "25 calls · 11m talk time · ~2.00 ETB · 5 missed",
													badgeLabel: realSummary?.badgeLabel ?? "Morning Summary (Test)",
													actionLabel: realSummary?.actionLabel ?? "Open Analytics"
												});
												showNotice("Opened Morning Summary toast — tap \"Open Analytics\" to test Yesterday breakdown.", "success");
											},
											className: "min-h-[38px] px-3 py-2 rounded-xl bg-[#08246B] hover:bg-[#0D328E] dark:bg-[#FF6A00] dark:hover:bg-[#E65F00] text-xs font-semibold text-white flex items-center justify-center gap-1.5 transition-colors",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartColumn, { size: 14 }), "Morning Toast"]
										})
									]
								})]
							}), (() => {
								const realYesterday = buildYesterdayCallSummary(calls, tariffs, calendarPrefs.defaultLang, /* @__PURE__ */ new Date());
								const categoryTests = [
									{
										key: "summary",
										label: "Yesterday Summary",
										hint: "Chart icon · Opens Analytics → Yesterday",
										title: realYesterday?.title ?? "Yesterday's Call Summary",
										body: realYesterday?.body ?? "25 calls · 11m talk time · ~2.00 ETB · 5 missed",
										icon: ChartColumn,
										meta: { category: "summary" }
									},
									{
										key: "missed",
										label: "Missed Call",
										hint: "Missed phone icon · Call Back / Snooze / Dismiss",
										title: "Missed Call · Abebe Bekele",
										body: "0911 000 000 · Missed 5 minutes ago",
										icon: PhoneMissed,
										meta: {
											category: "missed",
											number: "0911000000",
											contactKey: "911000000",
											muteKey: "admin-test-missed"
										}
									},
									{
										key: "schedule",
										label: "Scheduled Callback",
										hint: "Calendar clock icon · Call / 15m / 1h",
										title: "Call Reminder · Selam Tesfaye",
										body: "Scheduled follow-up call due now",
										icon: CalendarDays,
										meta: {
											category: "schedule",
											number: "0911000000",
											contactKey: "911000000",
											muteKey: "admin-test-schedule"
										}
									},
									{
										key: "update",
										label: "Update Available",
										hint: "Download/update icon · Opens About & Updates",
										title: `Call Analyzer v1.0.10 Ready`,
										body: "New update is available on Telegram. Tap to review changes.",
										icon: RefreshCw,
										meta: { category: "update" }
									},
									{
										key: "support",
										label: "Support Reply",
										hint: "Chat bubble icon · Opens Support Inbox",
										title: "Reply from Admin Support",
										body: "Hi! Your issue is resolved — tap to open chat.",
										icon: MessageSquare,
										meta: { category: "support" }
									},
									{
										key: "birthday",
										label: "Birthday Wish",
										hint: "Gift icon · Wish / Remind Later",
										title: "Birthday Today · Tigist Tadesse",
										body: "Tap Wish to send a birthday greeting.",
										icon: Gift,
										meta: {
											category: "birthday",
											number: "0911000000",
											contactKey: "911000000",
											occasionType: "birthday"
										}
									},
									{
										key: "holiday",
										label: "Ethiopian Holiday",
										hint: "Sparkles icon · Wish / Remind Later",
										title: "Ethiopian Holiday Greeting",
										body: "Send holiday wishes to your contacts.",
										icon: Sparkles,
										meta: {
											category: "holiday",
											occasionType: "holiday"
										}
									},
									{
										key: "reconnect",
										label: "Reconnect",
										hint: "People icon · Quiet check-in reminder",
										title: "Time to Reconnect · Dawit",
										body: "You have not spoken in 21 days.",
										icon: UserCheck,
										meta: {
											category: "reconnect",
											number: "0911000000",
											contactKey: "911000000",
											occasionType: "reconnect"
										}
									},
									{
										key: "broadcast",
										label: "Broadcast",
										hint: "Megaphone icon · Admin announcement",
										title: "Call Analyzer Announcement",
										body: "Carrier tariff & sync tips are live in the app.",
										icon: Megaphone,
										meta: { category: "broadcast" }
									},
									{
										key: "other",
										label: "General Alert",
										hint: "Bell icon · Default notification style",
										title: "Call Analyzer - ETH",
										body: "Sample general notification alert.",
										icon: Bell,
										meta: { category: "other" }
									}
								];
								const handleTriggerCategoryTest = async (item) => {
									triggerHaptic("tap");
									setNotifSendingKey(item.key);
									try {
										if (notificationPermission !== "granted") {
											if (await requestAlertPermissions() !== "granted") return;
										}
										if (await deliverSystemNotification(`admin-test-${item.key}-${Date.now()}`, item.title, item.body, item.meta)) showNotice(`Sent "${item.label}" test notification.`, "success");
										else showNotice("Could not display system notification here.");
									} finally {
										setNotifSendingKey(null);
									}
								};
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-1 sm:grid-cols-2 gap-2",
									children: categoryTests.map((item) => {
										const Icon = item.icon;
										const busy = notifSendingKey === item.key;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											disabled: busy,
											onClick: () => void handleTriggerCategoryTest(item),
											className: "rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] hover:border-[#FF6A00] p-3 text-left flex items-center justify-between gap-2.5 disabled:opacity-60 transition-colors",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2.5 min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "w-8 h-8 rounded-lg bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { size: 15 })
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "min-w-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-xs font-bold text-[#08246B] dark:text-white truncate",
														children: item.label
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-words",
														children: item.hint
													})]
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "shrink-0 text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#08246B] dark:text-white",
												children: busy ? "Sending..." : "Test"
											})]
										}, item.key);
									})
								});
							})()]
						})]
					})
				]
			})
		]
	});
}
export { AdminTab, setConfiguredApiBaseUrl as a, resolveApiUrl as i, getConfiguredApiBaseUrl as n, testApiServerHealth as o, isStaticOnlyClient as r, clearConfiguredApiBaseUrl as t };
