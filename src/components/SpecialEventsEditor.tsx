import { useMemo } from 'react';
import { CalendarPlus, Heart, Plus, Trash2 } from 'lucide-react';
import { CompactSegmentedPills } from '@/src/components/CompactSegmentedPills';
import { CustomSelect } from '@/src/components/CustomSelect';
import { InlineSettingRow } from '@/src/components/InlineSettingRow';
import { daysUntilAnnualDate } from '@/src/lib/contacts';
import { getEthiopianMonthName } from '@/src/lib/ethiopianCalendar';
import type { CalendarKind, ContactEvent } from '@/src/types/call';

const GREGORIAN_MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const EVENT_PRESETS = [
  'Anniversary',
  'Wedding Anniversary',
  'Work Anniversary',
  'Graduation',
  'Name Day',
] as const;

export function formatSpecialEventDate(
  month: number,
  day: number,
  calendar: CalendarKind,
  year?: number,
): string {
  const monthLabel =
    calendar === 'ethiopian'
      ? getEthiopianMonthName(month, 'english')
      : (GREGORIAN_MONTHS[month - 1] ?? `Month ${month}`);
  const suffix = calendar === 'ethiopian' ? ' EC' : '';
  return `${monthLabel} ${day}${year ? `, ${year}` : ''}${suffix}`;
}

export function SpecialEventsEditor({
  events,
  onRemoveEvent,
  newTitle,
  onNewTitleChange,
  newCalendar,
  onNewCalendarChange,
  newMonth,
  onNewMonthChange,
  newDay,
  onNewDayChange,
  onAddEvent,
  variant = 'surface',
  hideHeader = false,
}: {
  events: ContactEvent[];
  onRemoveEvent: (id: string) => void;
  newTitle: string;
  onNewTitleChange: (title: string) => void;
  newCalendar: CalendarKind;
  onNewCalendarChange: (cal: CalendarKind) => void;
  newMonth: number;
  onNewMonthChange: (month: number) => void;
  newDay: number;
  onNewDayChange: (day: number) => void;
  onAddEvent: () => void;
  variant?: 'surface' | 'inset';
  hideHeader?: boolean;
}) {
  const maxMonth = newCalendar === 'ethiopian' ? 13 : 12;
  const maxDay =
    newCalendar === 'ethiopian' ? (newMonth === 13 ? 6 : 30) : 31;

  const clampedDay = Math.max(1, Math.min(maxDay, newDay));

  const monthOptions = useMemo(
    () =>
      Array.from({ length: maxMonth }, (_, idx) => idx + 1).map((m) => ({
        value: String(m),
        label:
          newCalendar === 'ethiopian'
            ? getEthiopianMonthName(m, 'english')
            : GREGORIAN_MONTHS[m - 1],
      })),
    [maxMonth, newCalendar],
  );

  const dayOptions = useMemo(
    () =>
      Array.from({ length: maxDay }, (_, idx) => idx + 1).map((d) => ({
        value: String(d),
        label: `Day ${d}`,
      })),
    [maxDay],
  );

  const cardSurface =
    variant === 'inset'
      ? 'bg-[#EEF2F6] dark:bg-[var(--dark-canvas)]'
      : 'bg-white dark:bg-[var(--dark-surface)]';

  const inputSurface =
    variant === 'inset'
      ? 'bg-white dark:bg-[var(--dark-surface)]'
      : 'bg-[#EEF2F6] dark:bg-[var(--dark-canvas)]';

  return (
    <div className={hideHeader ? 'space-y-3' : 'space-y-3 pt-2 border-t border-[#DDE4EA] dark:border-[var(--dark-border)]'}>
      {!hideHeader && (
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0">
              <CalendarPlus size={14} />
            </div>
            <span className="text-xs font-bold text-[#08246B] dark:text-white">
              Special Events &amp; Anniversaries
            </span>
          </div>
          <span className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded-md bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] tabular-nums shrink-0">
            {events.length}
          </span>
        </div>
      )}

      {/* Saved Events Cards */}
      {events.length > 0 && (
        <div className="space-y-2">
          {events.map((evt) => {
            const days = daysUntilAnnualDate(evt.month, evt.day, evt.calendar);
            return (
              <div
                key={evt.id}
                className={`rounded-xl ${cardSurface} border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3.5 py-2.5 flex items-center justify-between gap-2.5`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <Heart size={14} className="text-[#FF6A00] shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#08246B] dark:text-white leading-snug break-words">
                      {evt.title}
                    </p>
                    <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums">
                      {formatSpecialEventDate(evt.month, evt.day, evt.calendar, evt.year)}
                      {' · '}
                      <span className="font-semibold text-[#FF6A00]">
                        {days === 0 ? 'Today!' : `in ${days}d`}
                      </span>
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onRemoveEvent(evt.id)}
                  aria-label={`Remove ${evt.title}`}
                  className="min-h-[34px] min-w-[34px] rounded-lg flex items-center justify-center text-[#DC2626] dark:text-[#F28B82] hover:bg-[#DC2626]/10 shrink-0 transition-colors"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* Compact Composer Card */}
      <div
        className={`rounded-2xl ${cardSurface} border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3.5 py-2 space-y-2.5`}
      >
        <div>
          <InlineSettingRow label="Preset">
            <CompactSegmentedPills
              ariaLabel="Special event presets"
              surface={variant === 'inset' ? 'card' : 'inset'}
              value={
                EVENT_PRESETS.find((p) => p.toLowerCase() === newTitle.trim().toLowerCase()) ?? ''
              }
              onChange={(preset) => onNewTitleChange(preset)}
              options={EVENT_PRESETS.map((preset) => ({ value: preset, label: preset }))}
            />
          </InlineSettingRow>

          <InlineSettingRow label="Calendar">
            <CompactSegmentedPills
              ariaLabel="Event calendar system"
              surface={variant === 'inset' ? 'card' : 'inset'}
              value={newCalendar}
              onChange={(cal) => {
                onNewCalendarChange(cal);
                if (cal === 'gregorian' && newMonth > 12) onNewMonthChange(12);
              }}
              options={[
                { value: 'ethiopian', label: 'Ethiopian' },
                { value: 'gregorian', label: 'Gregorian' },
              ]}
            />
          </InlineSettingRow>
        </div>

        <input
          type="text"
          value={newTitle}
          onChange={(e) => onNewTitleChange(e.target.value)}
          placeholder="Event or anniversary title..."
          className={`w-full min-h-[40px] rounded-xl ${inputSurface} border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-2 text-xs text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]`}
        />

        {/* Month + Day Selectors + Add Button */}
        <div className="grid grid-cols-2 sm:grid-cols-[1fr_110px_auto] gap-2">
          <CustomSelect
            ariaLabel="Event month"
            value={String(Math.min(maxMonth, newMonth))}
            variant={variant === 'inset' ? 'surface' : 'inset'}
            fullWidth
            compact
            options={monthOptions}
            onChange={(val) => onNewMonthChange(Number(val))}
          />
          <CustomSelect
            ariaLabel="Event day"
            value={String(clampedDay)}
            variant={variant === 'inset' ? 'surface' : 'inset'}
            fullWidth
            compact
            options={dayOptions}
            onChange={(val) => onNewDayChange(Number(val))}
          />
          <button
            type="button"
            disabled={!newTitle.trim()}
            onClick={onAddEvent}
            className="col-span-2 sm:col-span-1 min-h-[40px] px-4 py-2 rounded-xl bg-[#08246B] hover:bg-[#0D328E] dark:bg-[#FF6A00] dark:hover:bg-[#E65F00] disabled:opacity-45 text-xs font-semibold text-white flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors"
          >
            <Plus size={14} />
            Add Event
          </button>
        </div>
      </div>
    </div>
  );
}
