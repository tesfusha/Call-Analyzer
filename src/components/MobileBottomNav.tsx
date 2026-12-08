import { memo } from 'react';
import type { LucideIcon } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { useScrollHideOnScroll } from '@/src/lib/useScrollDirection';
import type { BottomNavStyle, TabKey } from '@/src/types/call';

export interface MobileNavTabItem {
  key: TabKey;
  label: string;
  icon: LucideIcon;
}

interface MobileBottomNavProps {
  visibleTabs: MobileNavTabItem[];
  activeTab: TabKey;
  onSelectTab: (tab: TabKey) => void;
  onPrefetchTab?: (tab: TabKey) => void;
  style: BottomNavStyle;
  showLabels: boolean;
  isScrolledDown?: boolean;
  isDark: boolean;
  unseenNewCallsCount: number;
  unreadCareerCount: number;
  unreadAdminSupportCount: number;
}

export const MobileBottomNav = memo(function MobileBottomNav({
  visibleTabs,
  activeTab,
  onSelectTab,
  onPrefetchTab,
  style,
  showLabels,
  isScrolledDown: isScrolledDownOverride,
  isDark,
  unseenNewCallsCount,
  unreadCareerCount,
  unreadAdminSupportCount,
}: MobileBottomNavProps) {
  const prefersReducedMotion = useReducedMotion();
  const internalScrolledDown = useScrollHideOnScroll(
    isScrolledDownOverride === undefined && (style === 'auto-hide' || style === 'compact-scroll'),
    activeTab,
  );
  const isScrolledDown = isScrolledDownOverride ?? internalScrolledDown;
  const colsClass = visibleTabs.length === 6 ? 'grid-cols-6' : 'grid-cols-5';
  const adminUnreadTotal = unreadAdminSupportCount + unreadCareerCount;

  const renderBadge = (tabKey: TabKey, compactMode: boolean) => {
    const showNewBadge = tabKey === 'calls' && unseenNewCallsCount > 0 && activeTab !== 'calls';
    const showCareerUnreadBadge =
      tabKey === 'career' && unreadCareerCount > 0 && activeTab !== 'career';
    const showAdminUnreadBadge =
      tabKey === 'admin' && adminUnreadTotal > 0 && activeTab !== 'admin';

    if (showNewBadge) {
      return (
        <span
          className={`pointer-events-none absolute ${
            compactMode ? '-top-0.5 -right-1' : 'top-0 -right-1'
          } px-1 py-[1px] rounded bg-[#FF6A00] text-white text-[8px] font-bold uppercase tracking-wider leading-none`}
        >
          NEW
        </span>
      );
    }
    if (showCareerUnreadBadge) {
      return (
        <span
          className={`pointer-events-none absolute ${
            compactMode ? '-top-0.5 right-0' : 'top-0 right-0'
          } min-w-[16px] px-1 py-[1px] rounded bg-[#FF6A00] text-white text-[9px] font-mono font-bold tabular-nums leading-none text-center`}
        >
          {unreadCareerCount}
        </span>
      );
    }
    if (showAdminUnreadBadge) {
      return (
        <span
          className={`pointer-events-none absolute ${
            compactMode ? '-top-0.5 right-0' : 'top-0 right-0'
          } min-w-[16px] px-1 py-[1px] rounded bg-[#FF6A00] text-white text-[9px] font-mono font-bold tabular-nums leading-none text-center`}
        >
          {adminUnreadTotal}
        </span>
      );
    }
    return null;
  };

  if (style === 'classic') {
    return (
      <nav
        data-unslop-bottom-nav="true"
        data-nav-style="classic"
        aria-label="Mobile navigation"
        className={`md:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] ca-safe-pb ${
          isDark ? 'bg-[#111214]' : 'bg-white dark:bg-[var(--dark-surface)]'
        }`}
      >
        <div className={`h-16 grid items-center px-0.5 ${colsClass}`}>
          {visibleTabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                aria-label={tab.label}
                aria-current={active ? 'page' : undefined}
                onPointerDown={() => onPrefetchTab?.(tab.key)}
                onFocus={() => onPrefetchTab?.(tab.key)}
                onClick={() => onSelectTab(tab.key)}
                className={`relative h-14 min-w-0 px-0.5 flex flex-col items-center justify-center gap-1 rounded-xl select-none touch-manipulation transition-colors active:scale-[0.96] ${
                  active ? 'text-[#FF6A00]' : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)]'
                }`}
              >
                {active && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 left-2.5 right-2.5 h-[3px] max-h-[3px] rounded-full bg-[#FF6A00]"
                  />
                )}
                {renderBadge(tab.key, false)}
                <Icon size={18} className="shrink-0" />
                <span
                  className={`${
                    visibleTabs.length === 6 ? 'text-[9px] tracking-tight' : 'text-[10px]'
                  } font-semibold leading-none whitespace-nowrap truncate max-w-full`}
                >
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    );
  }

  // Floating Pill modes: 'floating' (Option A), 'auto-hide' (Option B), 'compact-scroll' (Option C)
  const isAutoHidden = style === 'auto-hide' && isScrolledDown;
  const isCompactScrolled = style === 'compact-scroll' && isScrolledDown;
  const hasVisibleLabels = showLabels && !isCompactScrolled;
  const pillHeightClass = showLabels ? 'h-[58px]' : 'h-[52px]';
  const durationClass = prefersReducedMotion ? 'duration-100' : 'duration-150';

  const outerStyle: React.CSSProperties = isAutoHidden
    ? {
        transform: prefersReducedMotion
          ? 'translate3d(0, 0, 0)'
          : 'translate3d(0, calc(100% + 2rem + var(--ca-inset-bottom)), 0)',
        opacity: 0,
        pointerEvents: 'none',
      }
    : {
        transform: 'translate3d(0, 0, 0)',
        opacity: 1,
      };

  const backdropStyle: React.CSSProperties = isCompactScrolled
    ? {
        transform: prefersReducedMotion
          ? 'translate3d(0, 0, 0) scale3d(1, 1, 1)'
          : showLabels
            ? 'translate3d(0, 4px, 0) scale3d(0.94, 0.76, 1)'
            : 'translate3d(0, 3px, 0) scale3d(0.94, 0.82, 1)',
        opacity: 0.94,
      }
    : {
        transform: 'translate3d(0, 0, 0) scale3d(1, 1, 1)',
        opacity: 1,
      };

  const iconShiftPx = isCompactScrolled ? (showLabels ? 10 : 5) : hasVisibleLabels ? -7 : 0;

  return (
    <nav
      data-unslop-bottom-nav="true"
      data-nav-style={style}
      data-nav-scrolled={isScrolledDown ? 'true' : 'false'}
      aria-label="Mobile navigation"
      aria-hidden={isAutoHidden || undefined}
      style={outerStyle}
      className={`md:hidden fixed left-3 right-3 mx-auto max-w-[430px] bottom-[calc(0.625rem+var(--ca-inset-bottom))] z-40 transition-[transform,opacity] ${durationClass} ease-[cubic-bezier(0.22,1,0.36,1)]`}
    >
      <div className={`relative ${pillHeightClass}`}>
        {/* Floating Glass Capsule Layer (GPU scale-only compacting) */}
        <div
          aria-hidden="true"
          style={backdropStyle}
          className={`pointer-events-none absolute inset-0 rounded-full origin-bottom transition-[transform,opacity] ${durationClass} ease-[cubic-bezier(0.22,1,0.36,1)] backdrop-blur-md ${
            isDark
              ? 'bg-[#1A1C22]/92 border border-white/[0.13] shadow-[0_14px_34px_rgba(0,0,0,0.58),0_2px_10px_rgba(0,0,0,0.34)]'
              : 'bg-white/92 border border-[#DDE4EA]/95 shadow-[0_10px_28px_rgba(8,36,107,0.13),0_2px_8px_rgba(8,36,107,0.06)]'
          }`}
        />

        {/* Tab Buttons */}
        <div className={`relative h-full grid items-center px-2 ${colsClass}`}>
          {visibleTabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                tabIndex={isAutoHidden ? -1 : 0}
                aria-label={tab.label}
                aria-current={active ? 'page' : undefined}
                onPointerDown={() => onPrefetchTab?.(tab.key)}
                onFocus={() => onPrefetchTab?.(tab.key)}
                onClick={() => onSelectTab(tab.key)}
                className={`relative h-full min-w-0 flex items-center justify-center rounded-full select-none touch-manipulation transition-colors active:scale-[0.94] ${
                  active ? 'text-[#FF6A00]' : 'text-[#4B5563] dark:text-[#A3AAB5]'
                }`}
              >
                {/* Active Pill Highlight */}
                {active && (
                  <span
                    aria-hidden="true"
                    style={{
                      transform: isCompactScrolled
                        ? `translate3d(0, ${iconShiftPx}px, 0) scale3d(0.92, 0.78, 1)`
                        : 'translate3d(0, 0, 0) scale3d(1, 1, 1)',
                    }}
                    className={`pointer-events-none absolute inset-y-1.5 inset-x-0.5 rounded-full transition-transform ${durationClass} ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isDark ? 'bg-white/[0.11]' : 'bg-[#FFF0E6]'
                    }`}
                  />
                )}

                {/* Centered Icon + Badge Wrapper (translates smoothly without aspect distortion) */}
                <span
                  style={{
                    transform: `translate3d(0, ${iconShiftPx}px, 0) scale(${
                      isCompactScrolled && !prefersReducedMotion ? 0.96 : 1
                    })`,
                  }}
                  className={`relative flex items-center justify-center w-9 h-8 transition-transform ${durationClass} ease-[cubic-bezier(0.22,1,0.36,1)]`}
                >
                  {renderBadge(tab.key, !hasVisibleLabels)}
                  <Icon
                    size={showLabels ? (isCompactScrolled ? 19 : 18) : 20}
                    strokeWidth={active ? 2.3 : 1.9}
                    className="shrink-0"
                  />
                </span>

                {/* Compact Label (fades smoothly during compact-scroll, hidden cleanly in Icons Only) */}
                {showLabels && (
                  <span
                    style={{
                      transform: hasVisibleLabels
                        ? 'translate3d(0, 12px, 0) scale(1)'
                        : 'translate3d(0, 16px, 0) scale(0.8)',
                      opacity: hasVisibleLabels ? 1 : 0,
                    }}
                    className={`pointer-events-none absolute inset-x-0.5 text-center ${
                      visibleTabs.length === 6 ? 'text-[8.5px] tracking-tight' : 'text-[9.5px]'
                    } font-semibold leading-none whitespace-nowrap truncate transition-[transform,opacity] ${durationClass} ease-[cubic-bezier(0.22,1,0.36,1)]`}
                  >
                    {tab.label}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
});
