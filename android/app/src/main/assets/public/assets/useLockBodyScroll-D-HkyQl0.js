import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { En as require_react } from "./vendor-icons-B_cDp4zM.js";
// src/lib/useLockBodyScroll.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var activeLocks = 0;
var savedScrollY = 0;
var prevBodyStyle = null;
var prevHtmlOverscroll = "";
function useLockBodyScroll(locked) {
	(0, import_react.useEffect)(() => {
		if (!locked || typeof window === "undefined") return;
		if (activeLocks === 0) {
			savedScrollY = window.scrollY || document.documentElement.scrollTop || 0;
			const body = document.body;
			const html = document.documentElement;
			prevBodyStyle = {
				position: body.style.position,
				top: body.style.top,
				left: body.style.left,
				right: body.style.right,
				width: body.style.width,
				overflow: body.style.overflow,
				overscrollBehavior: body.style.overscrollBehavior
			};
			prevHtmlOverscroll = html.style.overscrollBehavior;
			html.style.overscrollBehavior = "none";
			body.style.position = "fixed";
			body.style.top = `-${savedScrollY}px`;
			body.style.left = "0";
			body.style.right = "0";
			body.style.width = "100%";
			body.style.overflow = "hidden";
			body.style.overscrollBehavior = "none";
		}
		activeLocks += 1;
		return () => {
			activeLocks = Math.max(0, activeLocks - 1);
			if (activeLocks === 0 && prevBodyStyle) {
				const body = document.body;
				const html = document.documentElement;
				html.style.overscrollBehavior = prevHtmlOverscroll;
				body.style.position = prevBodyStyle.position;
				body.style.top = prevBodyStyle.top;
				body.style.left = prevBodyStyle.left;
				body.style.right = prevBodyStyle.right;
				body.style.width = prevBodyStyle.width;
				body.style.overflow = prevBodyStyle.overflow;
				body.style.overscrollBehavior = prevBodyStyle.overscrollBehavior;
				prevBodyStyle = null;
				window.scrollTo(0, savedScrollY);
			}
		};
	}, [locked]);
}
export { useLockBodyScroll as t };
