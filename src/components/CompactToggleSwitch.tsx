import { triggerHaptic } from '@/src/lib/haptics';

export type CompactToggleSwitchProps = {
  checked: boolean;
  onChange: (checked: boolean) => void;
  ariaLabel: string;
  disabled?: boolean;
  title?: string;
};

export function CompactToggleSwitch({
  checked,
  onChange,
  ariaLabel,
  disabled = false,
  title,
}: CompactToggleSwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      title={title}
      disabled={disabled}
      onClick={() => {
        if (disabled) return;
        triggerHaptic('tap');
        onChange(!checked);
      }}
      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A00] focus-visible:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-45 ${
        checked
          ? 'bg-[#FF6A00] border-[#FF6A00]'
          : 'bg-[#CBD5E1] dark:bg-[rgba(255,255,255,0.16)] border-[#B8C4D4] dark:border-[var(--dark-border)]'
      }`}
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none inline-block h-4.5 w-4.5 rounded-full bg-white shadow-sm transition-transform duration-200 ${
          checked ? 'translate-x-[22px]' : 'translate-x-[2px]'
        }`}
      />
    </button>
  );
}
