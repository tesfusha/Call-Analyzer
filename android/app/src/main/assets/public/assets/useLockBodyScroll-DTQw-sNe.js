import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { En as require_react } from "./vendor-icons-B_cDp4zM.js";
// src/lib/useLockBodyScroll.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var activeLocks = 0;
var prevBodyOverflow = "";
var prevBodyOverscroll = "";
var prevHtmlOverflow = "";
var prevHtmlOverscroll = "";
/**
* Lightweight body scroll lock that avoids toggling `body.style.position = 'fixed'`,
* which triggers an expensive full-document reflow/repaint on Android WebView when
* hundreds of call log rows are mounted.
*/
function useLockBodyScroll(locked) {
	(0, import_react.useEffect)(() => {
		if (!locked || typeof window === "undefined") return;
		if (activeLocks === 0) {
			const body = document.body;
			const html = document.documentElement;
			prevBodyOverflow = body.style.overflow;
			prevBodyOverscroll = body.style.overscrollBehavior;
			prevHtmlOverflow = html.style.overflow;
			prevHtmlOverscroll = html.style.overscrollBehavior;
			html.style.overflow = "hidden";
			html.style.overscrollBehavior = "none";
			body.style.overflow = "hidden";
			body.style.overscrollBehavior = "none";
		}
		activeLocks += 1;
		return () => {
			activeLocks = Math.max(0, activeLocks - 1);
			if (activeLocks === 0) {
				const body = document.body;
				const html = document.documentElement;
				html.style.overflow = prevHtmlOverflow;
				html.style.overscrollBehavior = prevHtmlOverscroll;
				body.style.overflow = prevBodyOverflow;
				body.style.overscrollBehavior = prevBodyOverscroll;
			}
		};
	}, [locked]);
}
export { useLockBodyScroll as t };
