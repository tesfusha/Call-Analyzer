import { memo, useRef, useState } from 'react';
import { Ellipsis, Upload, X } from 'lucide-react';
import { useBackHandler } from '@/src/lib/backNavigation';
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
  amharic?: boolean;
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

export const MobileBottomNav = memo(function MobileBottomNav(props: MobileBottomNavProps) {
  const { visibleTabs, activeTab, onSelectTab, amharic } = props;
  const dialog = useRef<HTMLDialogElement>(null);
  const [opened, setOpened] = useState(false);
  const secondary = visibleTabs.filter((t) => ['settings', 'admin', 'career'].includes(t.key));
  const primary = visibleTabs.filter((t) => !secondary.includes(t));
  const more = amharic ? 'ተጨማሪ' : 'More';
  const close = () => dialog.current?.close();
  useBackHandler({ id: 'mobile-more', active: opened, priority: 80, onBack: close });
  return (
    <>
      <NavigationBar
        {...props}
        visibleTabs={[...primary, { key: 'settings', label: more, icon: Ellipsis }]}
        activeTab={secondary.some((t) => t.key === activeTab) ? 'settings' : activeTab}
        onSelectTab={(key) => {
          if (key !== 'settings') return onSelectTab(key);
          dialog.current?.showModal();
          setOpened(true);
        }}
      />
      <dialog
        ref={dialog}
        aria-label={more}
        onClose={() => setOpened(false)}
        onClick={(e) => {
          if (e.target === dialog.current) close();
        }}
        className="m-auto mb-4 w-[92%] max-w-sm rounded-3xl bg-white dark:bg-[var(--dark-surface)] text-[#08246B] dark:text-white backdrop:bg-black/50"
      >
        <div className="p-4 ca-safe-pb">
          <div className="flex items-center justify-between px-2">
            <strong>{more}</strong>
            <button
              type="button"
              aria-label={amharic ? 'ዝጋ' : 'Close'}
              className="p-3"
              onClick={close}
            >
              <X />
            </button>
          </div>
          {secondary.map(({ key, icon: Icon, label }) => {
            const unread =
              key === 'career'
                ? props.unreadCareerCount
                : key === 'admin'
                  ? props.unreadAdminSupportCount
                  : 0;
            return (
              <button
                key={key}
                type="button"
                aria-current={activeTab === key ? 'page' : undefined}
                className="flex items-center gap-3 min-h-14 w-full px-3 rounded-xl aria-[current]:bg-orange-500/15"
                onClick={() => {
                  close();
                  onSelectTab(key);
                }}
              >
                <Icon size={20} />
                {label}
                {unread > 0 && <b>{unread}</b>}
              </button>
            );
          })}
          <button
            type="button"
            className="flex items-center min-h-14 gap-3 px-3 w-full"
            onClick={() => {
              close();
              onSelectTab('calls');
              window.dispatchEvent(new Event('ca-import-calls'));
            }}
          >
            <Upload size={20} />
            {amharic ? 'ጥሪዎችን አስገባ' : 'Import calls'}
          </button>
        </div>
      </dialog>
    </>
  );
});

function NavigationBar({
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
      (tabKey === 'admin' || tabKey === 'settings') && adminUnreadTotal > 0 && activeTab !== tabKey;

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
                  active
                    ? 'text-[#FF6A00]'
                    : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)]'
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
                  className={`${'text-[11px]'} font-semibold leading-none whitespace-nowrap truncate max-w-full`}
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
                    className={`pointer-events-none absolute inset-x-0.5 text-center ${'text-[11px]'} font-semibold leading-none whitespace-nowrap truncate transition-[transform,opacity] ${durationClass} ease-[cubic-bezier(0.22,1,0.36,1)]`}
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
}
