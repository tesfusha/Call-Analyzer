import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import type { DateRangeFilter, TimeRange } from '@/src/types/call';

function useRangeState() {
  const [range, setRange] = useState<TimeRange>('all');
  const [customRange, setCustomRange] = useState<DateRangeFilter>(null);
  return useMemo(() => ({ range, setRange, customRange, setCustomRange }), [range, customRange]);
}
const ReportRange = createContext<ReturnType<typeof useRangeState> | null>(null);

export function ReportRangeProvider({ children }: { children: ReactNode }) {
  const value = useRangeState();
  return <ReportRange.Provider value={value}>{children}</ReportRange.Provider>;
}

export function useReportRange() {
  const local = useRangeState();
  return useContext(ReportRange) ?? local;
}
