// Toast and pop-notification state for CallsProvider.
//
// Moved verbatim from CallsProvider (Phase 4 of docs/CALLS_CONTEXT_SPLIT_PLAN.md).
// Nothing here is persisted. CallsProvider keeps pushPopNotificationRef in step
// with the returned pushPopNotification, as before.
import { useCallback, useEffect, useState } from 'react';
import { triggerHaptic, type HapticKind } from '@/src/lib/haptics';
import type { InAppNotificationPop } from '@/src/types/call';

export function useNoticeState() {
  const [popNotifications, setPopNotifications] = useState<InAppNotificationPop[]>([]);
  const [noticeState, setNoticeState] = useState<{ text: string; id: number } | null>(null);
  const notice = noticeState?.text ?? null;

  useEffect(() => {
    if (!noticeState) return;
    const timer = setTimeout(() => setNoticeState(null), 3000);
    return () => clearTimeout(timer);
  }, [noticeState]);

  const showNotice = useCallback((msg: string, haptic: HapticKind | false = 'tap') => {
    if (haptic !== false) triggerHaptic(haptic);
    setNoticeState({ text: msg, id: Date.now() + Math.random() });
  }, []);

  const pushPopNotification = useCallback(
    (item: Omit<InAppNotificationPop, 'createdAtMs'>) => {
      const entry: InAppNotificationPop = {
        ...item,
        createdAtMs: Date.now(),
      };
      setPopNotifications((prev) => {
        if (entry.id.startsWith('admin-toast-lab-')) {
          const withoutPriorLab = prev.filter((p) => !p.id.startsWith('admin-toast-lab-'));
          return [entry, ...withoutPriorLab.slice(-4)];
        }
        const filtered = prev.filter((p) => p.id !== entry.id);
        return [...filtered.slice(-4), entry];
      });
    },
    [],
  );

  const dismissPopNotification = useCallback((id: string) => {
    setPopNotifications((prev) => prev.filter((p) => p.id !== id));
  }, []);

  return {
    popNotifications,
    notice,
    showNotice,
    pushPopNotification,
    dismissPopNotification,
  };
}
