import { useState, type ReactNode } from 'react';
import { HelpCircle, type LucideIcon } from 'lucide-react';

export type InlineSettingRowProps = {
  label: string;
  hint?: string;
  infoTooltip?: string;
  icon?: LucideIcon;
  children: ReactNode;
  layout?: 'inline' | 'stacked';
  noBorder?: boolean;
  className?: string;
};

export function InlineSettingRow({
  label,
  hint,
  infoTooltip,
  icon: Icon,
  children,
  noBorder = false,
  className = '',
}: InlineSettingRowProps) {
  const [tooltipOpen, setTooltipOpen] = useState(false);

  return (
    <div
      className={`py-2.5 ${noBorder ? '' : 'border-b border-[#DDE4EA]/70 dark:border-[var(--dark-border)] last:border-b-0'} ${className}`}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0 flex-1">
          <div className="inline-flex items-center gap-1 max-w-full">
            <span className="text-xs sm:text-sm font-medium text-[#08246B] dark:text-white inline-flex items-center gap-1.5 leading-tight truncate">
              {Icon && <Icon size={14} className="text-[#FF6A00] shrink-0" />}
              <span className="truncate">{label}</span>
            </span>
            {infoTooltip && (
              <button
                type="button"
                aria-label={`${label} info`}
                aria-expanded={tooltipOpen}
                title={infoTooltip}
                onClick={() => setTooltipOpen((v) => !v)}
                className={`p-0.5 rounded-full transition-colors shrink-0 ${
                  tooltipOpen
                    ? 'text-[#FF6A00]'
                    : 'text-[#8A93A0] hover:text-[#08246B] dark:hover:text-white'
                }`}
              >
                <HelpCircle size={13} />
              </button>
            )}
          </div>
          {hint && (
            <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug mt-0.5 truncate">
              {hint}
            </p>
          )}
        </div>

        <div className="shrink-0 max-w-[60%] sm:max-w-[70%] flex flex-nowrap items-center gap-1.5 overflow-x-auto no-scrollbar">
          {children}
        </div>
      </div>
      {tooltipOpen && infoTooltip && (
        <p className="mt-1 text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug">
          {infoTooltip}
        </p>
      )}
    </div>
  );
}
