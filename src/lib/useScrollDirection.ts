import { useEffect, useRef, useState } from 'react';

export interface ScrollDirectionState {
  hidden: boolean;
  lastY: number;
  downAccum: number;
  upAccum: number;
}

export const INITIAL_SCROLL_DIRECTION_STATE: ScrollDirectionState = {
  hidden: false,
  lastY: 0,
  downAccum: 0,
  upAccum: 0,
};

/**
 * Pure scroll-direction hysteresis state machine used by auto-hide & compact-scroll
 * mobile bottom navigation bars. Keeps micro-jitter from causing flicker.
 */
export function computeNextScrollHideState(
  prev: ScrollDirectionState,
  rawScrollY: number,
  options?: {
    hideThresholdPx?: number;
    showThresholdPx?: number;
    topRevealY?: number;
    minHideScrollY?: number;
  },
): ScrollDirectionState {
  const hideThresholdPx = options?.hideThresholdPx ?? 24;
  const showThresholdPx = options?.showThresholdPx ?? 12;
  const topRevealY = options?.topRevealY ?? 36;
  const minHideScrollY = options?.minHideScrollY ?? 52;

  const y = Math.max(0, Number.isFinite(rawScrollY) ? rawScrollY : 0);
  const delta = y - prev.lastY;

  if (y <= topRevealY) {
    if (!prev.hidden && prev.lastY === y && prev.downAccum === 0 && prev.upAccum === 0) {
      return prev;
    }
    return {
      hidden: false,
      lastY: y,
      downAccum: 0,
      upAccum: 0,
    };
  }

  if (delta > 0) {
    const downAccum = prev.downAccum + delta;
    const shouldHide = prev.hidden || (y >= minHideScrollY && downAccum >= hideThresholdPx);
    return {
      hidden: shouldHide,
      lastY: y,
      downAccum: shouldHide ? 0 : downAccum,
      upAccum: 0,
    };
  }

  if (delta < 0) {
    const upAccum = prev.upAccum + Math.abs(delta);
    const shouldShow = upAccum >= showThresholdPx;
    return {
      hidden: shouldShow ? false : prev.hidden,
      lastY: y,
      downAccum: 0,
      upAccum: shouldShow ? 0 : upAccum,
    };
  }

  return prev;
}

/**
 * Tracks window vertical scroll direction without triggering per-frame React re-renders.
 * Only notifies state when boolean hidden/compacted value actually changes.
 */
export function useScrollHideOnScroll(enabled: boolean, resetKey?: string): boolean {
  const [isScrolledDown, setIsScrolledDown] = useState(false);
  const stateRef = useRef<ScrollDirectionState>({ ...INITIAL_SCROLL_DIRECTION_STATE });
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const initialY = typeof window !== 'undefined' ? Math.max(0, window.scrollY || 0) : 0;
    stateRef.current = {
      hidden: false,
      lastY: initialY,
      downAccum: 0,
      upAccum: 0,
    };
    setIsScrolledDown(false);
  }, [enabled, resetKey]);

  useEffect(() => {
    if (!enabled || typeof window === 'undefined') return;

    const processScroll = () => {
      rafRef.current = null;
      const next = computeNextScrollHideState(stateRef.current, window.scrollY || 0);
      const changed = next.hidden !== stateRef.current.hidden;
      stateRef.current = next;
      if (changed) {
        setIsScrolledDown(next.hidden);
      }
    };

    const onScroll = () => {
      if (rafRef.current !== null) return;
      rafRef.current = window.requestAnimationFrame(processScroll);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [enabled]);

  return enabled && isScrolledDown;
}
