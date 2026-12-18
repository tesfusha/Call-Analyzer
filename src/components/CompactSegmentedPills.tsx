import type { CSSProperties, ReactNode } from 'react';
import { triggerHaptic } from '@/src/lib/haptics';

export type CompactSegmentedPillOption<T extends string> = {
  value: T;
  label: string;
  count?: number | string;
  leading?: ReactNode;
  ariaLabel?: string;
  disabled?: boolean;
  style?: CSSProperties;
};

export type CompactSegmentedPillsProps<T extends string> = {
  options: ReadonlyArray<CompactSegmentedPillOption<T>>;
  value: T;
  onChange: (value: T) => void;
  ariaLabel: string;
  className?: string;
  surface?: 'inset' | 'card';
  fullWidth?: boolean;
  scrollable?: boolean;
  compact?: boolean;
};

export function CompactSegmentedPills<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
  className = '',
  surface = 'inset',
  fullWidth = false,
}: CompactSegmentedPillsProps<T>) {
  const trackClass =
    surface === 'card'
      ? 'bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)]'
      : 'bg-[#EEF2F6]/90 dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)]';

  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      className={`${fullWidth ? 'flex w-full' : 'inline-flex'} items-center p-0.5 rounded-lg ${trackClass} gap-0.5 flex-nowrap overflow-x-auto no-scrollbar max-w-full ${className}`}
    >
      {options.map((opt) => {
        const selected = value === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={selected}
            aria-label={opt.ariaLabel ?? opt.label}
            disabled={opt.disabled}
            style={opt.style}
            onClick={() => {
              if (!selected) triggerHaptic('tap');
              onChange(opt.value);
            }}
            className={`${fullWidth ? 'flex-1' : ''} px-2 py-1 rounded-md text-[11px] font-medium inline-flex items-center justify-center gap-1 whitespace-nowrap shrink-0 transition-[transform,background-color,color] duration-100 active:scale-[0.97] disabled:opacity-45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A00] ${
              selected
                ? 'bg-[#FF6A00] text-white shadow-sm font-semibold'
                : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white'
            }`}
          >
            {opt.leading}
            <span>{opt.label}</span>
            {opt.count !== undefined && (
              <span
                className={`text-[10px] font-mono tabular-nums ${
                  selected ? 'text-white/90' : 'text-[#8A93A0] dark:text-[var(--dark-text-muted)]'
                }`}
              >
                {opt.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
