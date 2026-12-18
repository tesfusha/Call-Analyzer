import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { ChevronDown, type LucideIcon } from 'lucide-react';
import { FlaticonIcon } from '@/src/components/FlaticonIcon';
import { triggerHaptic } from '@/src/lib/haptics';
import { useOutsideCollapse } from '@/src/lib/useOutsideCollapse';

export function CollapsibleSection({
  title,
  summary,
  icon: Icon,
  flaticon,
  open,
  onToggle,
  onCollapseOutside,
  rightHint,
  children,
  className = '',
  contentClassName = '',
}: {
  title: string;
  summary?: string;
  icon?: LucideIcon;
  flaticon?: string;
  open: boolean;
  onToggle: () => void;
  onCollapseOutside?: () => void;
  rightHint?: string;
  children: ReactNode | (() => ReactNode);
  className?: string;
  contentClassName?: string;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const [keepMounted, setKeepMounted] = useState(open);
  const baseId = useId();
  const headerId = `${baseId}-header`;
  const panelId = `${baseId}-panel`;

  useOutsideCollapse(
    sectionRef,
    open && Boolean(onCollapseOutside),
    () => onCollapseOutside?.(),
  );

  useEffect(() => {
    if (open) {
      setKeepMounted(true);
      return;
    }
    const timer = window.setTimeout(() => setKeepMounted(false), 230);
    return () => window.clearTimeout(timer);
  }, [open]);

  const shouldRenderBody = open || keepMounted;

  return (
    <section
      ref={sectionRef}
      className={`rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] overflow-hidden ${className}`}
    >
      <button
        id={headerId}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => {
          triggerHaptic('tap');
          onToggle();
        }}
        className="w-full min-h-[60px] px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-[#F8FAFC] dark:hover:bg-[var(--dark-elevated)]/60 active:scale-[0.985] transition-[background-color,transform] duration-100"
      >
        <div className="flex items-center gap-3 min-w-0 flex-1">
          {(flaticon || Icon) && (
            <div className="w-9 h-9 rounded-xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0">
              {flaticon ? (
                <FlaticonIcon name={flaticon} className="text-[17px]" />
              ) : (
                Icon && <Icon size={17} />
              )}
            </div>
          )}
          <div className="min-w-0 flex-1">
            <h2 className="text-sm font-semibold text-[#08246B] dark:text-white leading-snug break-words">
              {title}
            </h2>
            {summary && (
              <p className="text-[11px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-words">
                {summary}
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-1.5 text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] shrink-0">
          {rightHint && <span className="hidden sm:inline">{rightHint}</span>}
          <ChevronDown
            size={16}
            className={`transition-transform duration-200 ${
              open ? 'rotate-180 text-[#FF6A00]' : ''
            }`}
          />
        </div>
      </button>

      <div
        id={panelId}
        role="region"
        aria-labelledby={headerId}
        aria-hidden={!open}
        data-open={open ? 'true' : 'false'}
        className="ca-accordion-grid"
      >
        <div className="ca-accordion-inner">
          {shouldRenderBody && (
            <div
              className={`border-t border-[#DDE4EA] dark:border-[var(--dark-border)] ${contentClassName}`}
            >
              {typeof children === 'function' ? children() : children}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
