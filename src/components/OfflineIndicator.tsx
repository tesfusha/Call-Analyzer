import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '@/src/hooks/usePWAInstall';

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-[calc(4.6rem+env(safe-area-inset-bottom))] md:bottom-4 left-4 z-40 inline-flex items-center gap-2 rounded-xl bg-[#08246B] dark:bg-[var(--dark-elevated)] border border-white/15 px-3 py-1.5 text-[11px] font-semibold text-white shadow-md pointer-events-none"
    >
      <WifiOff size={13} className="text-[#FF6A00] shrink-0" />
      <span>Offline Mode · Saved data active</span>
    </div>
  );
}
