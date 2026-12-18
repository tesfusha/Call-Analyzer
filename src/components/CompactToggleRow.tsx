import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import { CompactToggleSwitch } from '@/src/components/CompactToggleSwitch';
import { InlineSettingRow } from '@/src/components/InlineSettingRow';

export type CompactToggleRowProps = {
  label: string;
  hint?: string;
  infoTooltip?: string;
  icon?: LucideIcon;
  checked: boolean;
  onChange: (next: boolean) => void;
  ariaLabel?: string;
  disabled?: boolean;
  title?: string;
  extra?: ReactNode;
  noBorder?: boolean;
  className?: string;
};

export function CompactToggleRow({
  label,
  hint,
  infoTooltip,
  icon,
  checked,
  onChange,
  ariaLabel,
  disabled = false,
  title,
  extra,
  noBorder = false,
  className = '',
}: CompactToggleRowProps) {
  return (
    <InlineSettingRow
      label={label}
      hint={hint}
      infoTooltip={infoTooltip}
      icon={icon}
      noBorder={noBorder}
      className={className}
    >
      {extra}
      <CompactToggleSwitch
        checked={checked}
        onChange={onChange}
        ariaLabel={ariaLabel ?? label}
        disabled={disabled}
        title={title}
      />
    </InlineSettingRow>
  );
}
