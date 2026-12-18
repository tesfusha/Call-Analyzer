import { useState } from 'react';
import { Monitor, Smartphone } from 'lucide-react';
import { AppearanceCompactPanel } from '@/src/components/AppearanceCompactPanel';
import { CompactSegmentedPills } from '@/src/components/CompactSegmentedPills';
import { InlineSettingRow } from '@/src/components/InlineSettingRow';

type PreviewWidthMode = 'mobile' | 'full';

export function AdminCompactSettingsLab() {
  const [widthMode, setWidthMode] = useState<PreviewWidthMode>('mobile');

  return (
    <div className="space-y-3">
      <InlineSettingRow
        label="Preview Width"
        infoTooltip="Live Appearance sub-tabs and single-line binary switches."
        noBorder
      >
        <CompactSegmentedPills<PreviewWidthMode>
          ariaLabel="Preview viewport width"
          value={widthMode}
          onChange={setWidthMode}
          options={[
            { value: 'mobile', label: '375px Mobile', leading: <Smartphone size={12} /> },
            { value: 'full', label: 'Full Width', leading: <Monitor size={12} /> },
          ]}
        />
      </InlineSettingRow>

      <div
        className={`rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] p-3 transition-all ${
          widthMode === 'mobile' ? 'max-w-[375px] mx-auto shadow-sm' : 'w-full'
        }`}
      >
        <AppearanceCompactPanel />
      </div>
    </div>
  );
}
