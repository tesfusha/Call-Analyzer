import React, { useState, useEffect } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Globe,
  Loader2,
  RefreshCw,
  Send,
  Wifi,
  WifiOff,
} from 'lucide-react';
import { triggerHaptic } from '@/src/lib/haptics';

export function VercelBackendCard({
  onNotice,
}: {
  onNotice?: (message: string, kind?: 'info' | 'success' | 'error') => void;
}) {
  const [vercelUrl, setVercelUrl] = useState(() => {
    return localStorage.getItem('callanalyzer.vercelUrl.v1') || 'https://express-ten-lyart.vercel.app';
  });
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<{
    success: boolean;
    status?: number;
    body?: string;
    error?: string;
  } | null>(null);

  useEffect(() => {
    localStorage.setItem('callanalyzer.vercelUrl.v1', vercelUrl);
  }, [vercelUrl]);

  const handleTestConnection = async () => {
    triggerHaptic('tap');
    const cleanUrl = vercelUrl.trim().replace(/\/+$/, '');
    if (!cleanUrl || !/^https?:\/\//i.test(cleanUrl)) {
      onNotice?.('Please enter a valid Vercel HTTPS URL.', 'error');
      return;
    }
    setTesting(true);
    setTestResult(null);
    try {
      const res = await fetch(cleanUrl, {
        method: 'GET',
        headers: { Accept: 'application/json, text/plain, */*' },
      });
      const text = await res.text();
      setTestResult({
        success: res.ok,
        status: res.status,
        body: text.slice(0, 300),
      });
      if (res.ok) {
        onNotice?.('Successfully connected to Vercel backend!', 'success');
      } else {
        onNotice?.(`Vercel backend returned status ${res.status}`, 'error');
      }
    } catch (err) {
      const errMessage = err instanceof Error ? err.message : 'Network connection failed.';
      setTestResult({
        success: false,
        error: errMessage,
      });
      onNotice?.(`Connection failed: ${errMessage}`, 'error');
    } finally {
      setTesting(false);
    }
  };

  return (
    <div className="rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-4 space-y-3.5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-[#000000]/10 dark:bg-white/10 text-[#000000] dark:text-white flex items-center justify-center shrink-0">
            <Globe size={17} />
          </div>
          <div className="min-w-0">
            <h3 className="text-sm font-bold text-[#08246B] dark:text-white leading-tight">
              Vercel Backend Integration
            </h3>
            <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
              Connected Express backend deployed on Vercel
            </p>
          </div>
        </div>
        <a
          href={vercelUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[34px] px-3 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center gap-1.5 shrink-0 transition-colors"
        >
          <span>Open Vercel</span>
          <ExternalLink size={12} />
        </a>
      </div>

      <div className="space-y-2">
        <label className="text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
          Vercel Deployment URL
        </label>
        <div className="flex items-center gap-2">
          <input
            type="url"
            value={vercelUrl}
            onChange={(e) => setVercelUrl(e.target.value)}
            placeholder="https://express-ten-lyart.vercel.app"
            className="flex-1 min-h-[38px] px-3 rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
          />
          <button
            type="button"
            disabled={testing}
            onClick={() => void handleTestConnection()}
            className="min-h-[38px] px-4 rounded-xl bg-[#08246B] hover:bg-[#061847] text-white text-xs font-semibold inline-flex items-center gap-1.5 shadow-sm transition-colors shrink-0 disabled:opacity-50"
          >
            {testing ? <Loader2 size={13} className="animate-spin" /> : <Wifi size={13} />}
            <span>Test Ping</span>
          </button>
        </div>
      </div>

      {testResult && (
        <div
          className={`rounded-xl p-3 border text-xs space-y-1 ${
            testResult.success
              ? 'bg-[#ECFDF5] dark:bg-[#10B981]/15 border-[#A7F3D0] dark:border-[#10B981]/30 text-[#065F46] dark:text-[#34D399]'
              : 'bg-[#FEF2F2] dark:bg-red-500/15 border-[#FECACA] dark:border-red-500/30 text-[#991B1B] dark:text-[#F87171]'
          }`}
        >
          <div className="flex items-center gap-1.5 font-bold">
            {testResult.success ? <CheckCircle2 size={14} /> : <WifiOff size={14} />}
            <span>{testResult.success ? `Connected Successfully (HTTP ${testResult.status})` : 'Connection Failed'}</span>
          </div>
          {testResult.body && (
            <p className="font-mono text-[11px] bg-white/60 dark:bg-black/30 p-2 rounded-lg overflow-x-auto">
              {testResult.body}
            </p>
          )}
          {testResult.error && (
            <p className="text-[11px]">{testResult.error}</p>
          )}
        </div>
      )}
    </div>
  );
}
