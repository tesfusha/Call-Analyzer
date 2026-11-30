import { useEffect } from 'react';

let activeLocks = 0;
let prevBodyOverflow = '';
let prevBodyOverscroll = '';
let prevHtmlOverflow = '';
let prevHtmlOverscroll = '';

/**
 * Lightweight body scroll lock that avoids toggling `body.style.position = 'fixed'`,
 * which triggers an expensive full-document reflow/repaint on Android WebView when
 * hundreds of call log rows are mounted.
 */
export function useLockBodyScroll(locked: boolean) {
  useEffect(() => {
    if (!locked || typeof window === 'undefined') return;

    if (activeLocks === 0) {
      const body = document.body;
      const html = document.documentElement;
      prevBodyOverflow = body.style.overflow;
      prevBodyOverscroll = body.style.overscrollBehavior;
      prevHtmlOverflow = html.style.overflow;
      prevHtmlOverscroll = html.style.overscrollBehavior;

      html.style.overflow = 'hidden';
      html.style.overscrollBehavior = 'none';
      body.style.overflow = 'hidden';
      body.style.overscrollBehavior = 'none';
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
