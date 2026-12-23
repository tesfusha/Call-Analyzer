import { useState } from 'react';
import {
  Calendar,
  LayoutGrid,
  Monitor,
  Moon,
  Palette,
  Smartphone,
  Sun,
  Type,
  Users,
  Volume2,
  Zap,
} from 'lucide-react';
import { CompactToggleSwitch } from '@/src/components/CompactToggleSwitch';
import { InlineSettingRow } from '@/src/components/InlineSettingRow';
import { SegmentedPillGroup } from '@/src/components/SegmentedPillGroup';
import { isHapticsEnabled, setHapticsEnabledStorage, triggerHaptic } from '@/src/lib/haptics';
import { isUiSoundsEnabled, playUiSound, setUiSoundsEnabledStorage } from '@/src/lib/uiSounds';


import { useNotice, useAppearance } from '@/src/store/callsSlices';
export type AppearanceSubTab = 'look' | 'layout';

const FONT_STYLE_OPTIONS = [
  {
    key: 'jakarta',
    shortLabel: 'Jakarta',
    fullLabel: 'Plus Jakarta',
    familyCss: "'Plus Jakarta Sans', 'Noto Sans Ethiopic', sans-serif",
  },
  {
    key: 'outfit',
    shortLabel: 'Outfit',
    fullLabel: 'Outfit',
    familyCss: "'Outfit', 'Noto Sans Ethiopic', sans-serif",
  },
  {
    key: 'manrope',
    shortLabel: 'Manrope',
    fullLabel: 'Manrope',
    familyCss: "'Manrope', 'Noto Sans Ethiopic', sans-serif",
  },
  {
    key: 'space',
    shortLabel: 'Space',
    fullLabel: 'Space Grotesk',
    familyCss: "'Space Grotesk', 'Noto Sans Ethiopic', sans-serif",
  },
  {
    key: 'dm',
    shortLabel: 'DM Sans',
    fullLabel: 'DM Sans',
    familyCss: "'DM Sans', 'Noto Sans Ethiopic', sans-serif",
  },
] as const;

const DATE_HEADER_OPTIONS = [
  {
    key: 'calls-strip',
    label: 'Calls',
    desc: 'Tappable Ethiopian date strip at the top of Calls.',
  },
  {
    key: 'sub-bar',
    label: 'Sub-Bar',
    desc: 'Slim date bar tucked right below the top bar.',
  },
  {
    key: 'header',
    label: 'Header',
    desc: 'Stack Ethiopian & Gregorian dates under the app name.',
  },
  {
    key: 'hidden',
    label: 'Hidden',
    desc: 'Clean top bar only; view dates inside Calendar.',
  },
] as const;

const QUICK_ACTION_OPTIONS = [
  {
    key: 'sheet',
    label: 'Sheet',
    desc: 'Swipe-to-dismiss bottom sheet with 2×2 tiles & 991 bar.',
  },
  {
    key: 'morph',
    label: 'Card',
    desc: 'Floating button expands into a compact 2-column card.',
  },
  {
    key: 'top-strip',
    label: 'Top Bar',
    desc: 'No floating button; 1-tap shortcut bar above Calls.',
  },
  {
    key: 'speed-dial',
    label: 'Dial',
    desc: 'Fans out labeled floating shortcuts upward from FAB.',
  },
] as const;

const SAVED_CONTACTS_LAYOUT_OPTIONS = [
  {
    key: 'compact',
    label: 'Compact',
    desc: 'Front icon buttons (Wish, Schedule, Details) on one row.',
  },
  {
    key: 'labeled',
    label: 'Labeled',
    desc: 'Text buttons (Wish, Schedule, Details) below each contact.',
  },
] as const;

const BOTTOM_NAV_OPTIONS = [
  {
    key: 'classic',
    label: 'Classic',
    desc: 'Traditional fixed full-width bottom bar.',
  },
  {
    key: 'floating',
    label: 'Floating',
    desc: 'Floating glass pill dock hovering above the bottom bar.',
  },
  {
    key: 'auto-hide',
    label: 'Auto-Hide',
    desc: 'Floating pill glides away on scroll down and returns on scroll up.',
  },
  {
    key: 'compact-scroll',
    label: 'Compact',
    desc: 'Floating pill shrinks to a slim icon bar on scroll down.',
  },
] as const;

export function AppearanceCompactPanel() {
  const { showNotice } = useNotice();
  const {
    theme,
    themePreference,
    systemIsDark,
    setThemeMode,
    fontSizeScale,
    setFontSizeScale,
    fontFamily,
    setFontFamily,
    dateHeaderStyle,
    setDateHeaderStyle,
    quickActionsStyle,
    setQuickActionsStyle,
    savedContactsLayout,
    setSavedContactsLayout,
    bottomNavStyle,
    setBottomNavStyle,
    bottomNavShowLabels,
    setBottomNavShowLabels,
  } = useAppearance();

  const [activeSubTab, setActiveSubTab] = useState<AppearanceSubTab>('look');
  const [hapticsEnabled, setHapticsEnabled] = useState<boolean>(() => isHapticsEnabled());
  const [uiSoundsEnabled, setUiSoundsEnabled] = useState<boolean>(() => isUiSoundsEnabled());

  const isDark = theme === 'dark-gray';
  const activeCompactFont =
    fontSizeScale === 'small' || fontSizeScale === 'default' || fontSizeScale === 'large'
      ? fontSizeScale
      : 'large';

  const activeDateHint =
    DATE_HEADER_OPTIONS.find((o) => o.key === dateHeaderStyle)?.desc ?? '';
  const activeQuickHint =
    QUICK_ACTION_OPTIONS.find((o) => o.key === quickActionsStyle)?.desc ?? '';
  const activeSavedContactsHint =
    SAVED_CONTACTS_LAYOUT_OPTIONS.find((o) => o.key === savedContactsLayout)?.desc ?? '';
  const activeBottomNavHint =
    BOTTOM_NAV_OPTIONS.find((o) => o.key === bottomNavStyle)?.desc ?? '';

  return (
    <div>
      {/* 2 Compact Sub-Tabs */}
      <div
        role="tablist"
        aria-label="Appearance categories"
        className="grid grid-cols-2 p-0.5 rounded-lg bg-[#EEF2F6]/90 dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] gap-0.5 mb-1.5"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeSubTab === 'look'}
          onClick={() => {
            if (activeSubTab !== 'look') triggerHaptic('tap');
            setActiveSubTab('look');
          }}
          className={`py-1.5 px-2.5 rounded-md text-xs font-semibold whitespace-nowrap transition-all ${
            activeSubTab === 'look'
              ? 'bg-[#FF6A00] text-white shadow-sm'
              : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white'
          }`}
        >
          Look &amp; Text
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeSubTab === 'layout'}
          onClick={() => {
            if (activeSubTab !== 'layout') triggerHaptic('tap');
            setActiveSubTab('layout');
          }}
          className={`py-1.5 px-2.5 rounded-md text-xs font-semibold whitespace-nowrap transition-all ${
            activeSubTab === 'layout'
              ? 'bg-[#FF6A00] text-white shadow-sm'
              : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white'
          }`}
        >
          Layout &amp; Feedback
        </button>
      </div>

      {activeSubTab === 'look' ? (
        <div>
          <InlineSettingRow
            layout="inline"
            label="Theme"
            icon={Palette}
            infoTooltip={
              themePreference === 'system'
                ? `Matches device setting (${systemIsDark ? 'Dark' : 'Light'})`
                : isDark
                  ? 'Low-glare dark workspace'
                  : 'Bright daylight workspace'
            }
          >
            <SegmentedPillGroup
              ariaLabel="Theme"
              value={themePreference}
              onChange={(mode) => setThemeMode(mode)}
              options={[
                { value: 'light', label: 'Light', leading: <Sun size={11} /> },
                { value: 'dark-gray', label: 'Dark', leading: <Moon size={11} /> },
                { value: 'system', label: 'System', leading: <Monitor size={11} /> },
              ]}
            />
          </InlineSettingRow>

          <InlineSettingRow
            layout="inline"
            label="Font Size"
            icon={Type}
            infoTooltip="Preview: Abebe · አበበ · 12m"
          >
            <SegmentedPillGroup
              ariaLabel="Font Size"
              value={activeCompactFont}
              onChange={(scale) => setFontSizeScale(scale)}
              options={[
                {
                  value: 'small',
                  label: 'Small',
                  leading: <span className="text-[10px] font-bold leading-none">Aa</span>,
                },
                {
                  value: 'default',
                  label: 'Std',
                  leading: <span className="text-[11px] font-bold leading-none">Aa</span>,
                },
                {
                  value: 'large',
                  label: 'Large',
                  leading: <span className="text-[13px] font-bold leading-none">Aa</span>,
                },
              ]}
            />
          </InlineSettingRow>

          <InlineSettingRow
            layout="inline"
            label="Font Family"
            icon={Type}
            infoTooltip={`Active: ${FONT_STYLE_OPTIONS.find((f) => f.key === fontFamily)?.fullLabel ?? 'Outfit'}`}
          >
            <SegmentedPillGroup
              ariaLabel="Font Family"
              scrollable
              compact
              value={fontFamily}
              onChange={(family) => {
                setFontFamily(family);
                const found = FONT_STYLE_OPTIONS.find((f) => f.key === family);
                showNotice(`Font switched to ${found?.fullLabel ?? family}.`, false);
              }}
              options={FONT_STYLE_OPTIONS.map((opt) => ({
                value: opt.key,
                label: opt.shortLabel,
                style: { fontFamily: opt.familyCss },
              }))}
            />
          </InlineSettingRow>
        </div>
      ) : (
        <div>
          <InlineSettingRow
            layout="inline"
            label="Header Date"
            icon={Calendar}
            infoTooltip={activeDateHint}
          >
            <SegmentedPillGroup
              ariaLabel="Header Date"
              scrollable
              value={dateHeaderStyle}
              onChange={(val) => setDateHeaderStyle(val)}
              options={DATE_HEADER_OPTIONS.map((o) => ({ value: o.key, label: o.label }))}
            />
          </InlineSettingRow>

          <InlineSettingRow
            layout="inline"
            label="Quick Actions"
            icon={Zap}
            infoTooltip={activeQuickHint}
          >
            <SegmentedPillGroup
              ariaLabel="Quick Actions"
              scrollable
              value={quickActionsStyle}
              onChange={(val) => setQuickActionsStyle(val)}
              options={QUICK_ACTION_OPTIONS.map((o) => ({ value: o.key, label: o.label }))}
            />
          </InlineSettingRow>

          <InlineSettingRow
            layout="inline"
            label="Bottom Nav Bar"
            icon={LayoutGrid}
            infoTooltip={activeBottomNavHint}
          >
            <SegmentedPillGroup
              ariaLabel="Bottom Nav Bar"
              scrollable
              value={bottomNavStyle}
              onChange={(val) => setBottomNavStyle(val)}
              options={BOTTOM_NAV_OPTIONS.map((o) => ({ value: o.key, label: o.label }))}
            />
          </InlineSettingRow>

          <InlineSettingRow
            layout="inline"
            label="Saved Contacts"
            icon={Users}
            infoTooltip={activeSavedContactsHint}
          >
            <SegmentedPillGroup
              ariaLabel="Saved Contacts Layout"
              compact
              value={savedContactsLayout}
              onChange={(val) => setSavedContactsLayout(val)}
              options={SAVED_CONTACTS_LAYOUT_OPTIONS.map((o) => ({
                value: o.key,
                label: o.label,
              }))}
            />
          </InlineSettingRow>

          {bottomNavStyle !== 'classic' && (
            <InlineSettingRow
              layout="inline"
              label="Pill Labels"
              icon={LayoutGrid}
              infoTooltip="Switch between With Labels and Icons Only inside floating bottom navigation"
            >
              <CompactToggleSwitch
                ariaLabel="Pill Labels"
                title="With Labels / Icons Only"
                checked={bottomNavShowLabels}
                onChange={(next) => setBottomNavShowLabels(next)}
              />
            </InlineSettingRow>
          )}

          <InlineSettingRow
            layout="inline"
            label="Vibration Feedback"
            icon={Smartphone}
            infoTooltip="Subtle haptic pulse on taps and saves"
          >
            <CompactToggleSwitch
              ariaLabel="Vibration Feedback"
              checked={hapticsEnabled}
              onChange={(next) => {
                setHapticsEnabled(next);
                setHapticsEnabledStorage(next);
                if (next) {
                  triggerHaptic('success');
                  showNotice('Vibration feedback enabled.', false);
                } else {
                  showNotice('Vibration feedback muted.', false);
                }
              }}
            />
          </InlineSettingRow>

          <InlineSettingRow
            layout="inline"
            label="UI Sound Effects"
            icon={Volume2}
            infoTooltip="Crisp tactile clicks, notifications, and chimes"
          >
            <CompactToggleSwitch
              ariaLabel="UI Sound Effects"
              checked={uiSoundsEnabled}
              onChange={(next) => {
                setUiSoundsEnabled(next);
                setUiSoundsEnabledStorage(next);
                if (next) {
                  playUiSound('switchOn');
                  showNotice('UI sound effects enabled.', false);
                } else {
                  showNotice('UI sound effects muted.', false);
                }
              }}
            />
          </InlineSettingRow>
        </div>
      )}
    </div>
  );
}
