// Language state for CallsProvider: the UI language, the translator and the
// <html lang> attribute.
//
// Moved verbatim from CallsProvider (Phase 4 of docs/CALLS_CONTEXT_SPLIT_PLAN.md).
// The language is stored per device (loadUiLang / saveUiLang), not in the
// per-user snapshot. setUiLang stays in CallsProvider because it also updates
// calendarPrefs, saves them to the cloud and shows a notice; it uses the raw
// setUiLangState this hook returns.
import { useCallback, useEffect, useState } from 'react';
import { loadUiLang, translateUi, type UiLang, type UiStringKey } from '@/src/lib/i18n';

export function useI18nState() {
  const [uiLang, setUiLangState] = useState<UiLang>(() => loadUiLang());

  const t = useCallback(
    (key: UiStringKey, vars?: Record<string, string | number>) =>
      translateUi(uiLang, key, vars),
    [uiLang],
  );

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.lang = uiLang === 'am' ? 'am' : 'en';
  }, [uiLang]);

  return { uiLang, setUiLangState, t };
}
