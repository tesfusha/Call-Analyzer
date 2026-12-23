// Appearance state for CallsProvider: theme, fonts and layout styles.
//
// Moved verbatim from CallsProvider (Phase 4 of docs/CALLS_CONTEXT_SPLIT_PLAN.md).
// These values are stored per device in localStorage, not in the per-user
// IndexedDB snapshot, so they need no hydration. The theme also syncs with the
// cloud profile; that part (setThemeMode, toggleTheme and the profile listener)
// stays in CallsProvider, which owns the cloud writers, and uses the raw setters
// and refs this hook returns.
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  isNativeCapacitor,
  subscribeNativeAppResume,
  syncNativeStatusBar,
} from '@/src/lib/capacitor';
import { triggerHaptic } from '@/src/lib/haptics';
import {
  applyOneTimeDefaultsMigration,
  readJson,
  removeStorageKey,
  writeJson,
} from '@/src/store/persistence/deviceStorage';
import {
  BOTTOM_NAV_LABELS_KEY,
  BOTTOM_NAV_STYLE_KEY,
  DATE_HEADER_STYLE_KEY,
  FONT_FAMILY_KEY,
  FONT_SCALE_KEY,
  LEGACY_PREFERRED_DARK_THEME_KEY,
  LEGACY_THEME_KEY,
  QUICK_ACTIONS_STYLE_KEY,
  SAVED_CONTACTS_LAYOUT_KEY,
  THEME_KEY,
} from '@/src/store/persistence/storageKeys';
import type {
  BottomNavStyle,
  DateHeaderStyle,
  QuickActionsStyle,
  SavedContactsLayout,
} from '@/src/types/call';

export type ThemePreference = 'system' | 'light' | 'dark-gray';
export type ThemeMode = 'light' | 'dark-gray';
export type FontSizeScale = 'small' | 'default' | 'large' | 'xlarge';
export type FontFamilyOption = 'jakarta' | 'outfit' | 'manrope' | 'space' | 'dm';

type AppearanceStateOptions = {
  /** Called when the OS dark-mode setting changes while the theme preference is 'system'. */
  onSystemThemeResolved: (theme: ThemeMode) => void;
};

export function useAppearanceState({ onSystemThemeResolved }: AppearanceStateOptions) {
  const onSystemThemeResolvedRef = useRef(onSystemThemeResolved);
  onSystemThemeResolvedRef.current = onSystemThemeResolved;

  const [systemIsDark, setSystemIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });
  const [themePreference, setThemePreferenceState] = useState<ThemePreference>(() => {
    removeStorageKey(LEGACY_THEME_KEY);
    removeStorageKey(LEGACY_PREFERRED_DARK_THEME_KEY);
    const saved = readJson<string | null>(THEME_KEY, null);
    if (saved === 'light') return 'light';
    if (saved === 'dark' || saved === 'dark-gray') return 'dark-gray';
    if (saved === 'system') return 'system';
    return 'system';
  });
  const [fontSizeScale, setFontSizeScaleState] = useState<FontSizeScale>(() => {
    applyOneTimeDefaultsMigration();
    try {
      const saved = localStorage.getItem(FONT_SCALE_KEY);
      if (saved === 'small' || saved === 'large' || saved === 'xlarge' || saved === 'default') {
        return saved;
      }
    } catch {
      // ignore
    }
    return 'large';
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mql = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e?: MediaQueryListEvent) => {
      const nextSystemDark = e ? e.matches : mql.matches;
      setSystemIsDark(nextSystemDark);
      if (themePreferenceRef.current === 'system') {
        onSystemThemeResolvedRef.current(nextSystemDark ? 'dark-gray' : 'light');
      }
    };
    const handleVisibilityOrFocus = () => {
      if (typeof document === 'undefined' || document.visibilityState === 'visible') {
        handleChange();
      }
    };
    handleChange();
    window.addEventListener('focus', handleVisibilityOrFocus);
    document.addEventListener('visibilitychange', handleVisibilityOrFocus);
    if (typeof mql.addEventListener === 'function') {
      mql.addEventListener('change', handleChange);
      return () => {
        mql.removeEventListener('change', handleChange);
        window.removeEventListener('focus', handleVisibilityOrFocus);
        document.removeEventListener('visibilitychange', handleVisibilityOrFocus);
      };
    }
    mql.addListener(handleChange);
    return () => {
      mql.removeListener(handleChange);
      window.removeEventListener('focus', handleVisibilityOrFocus);
      document.removeEventListener('visibilitychange', handleVisibilityOrFocus);
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.fontScale = fontSizeScale;
    root.style.fontSize =
      fontSizeScale === 'xlarge'
        ? '19px'
        : fontSizeScale === 'large'
          ? '17.5px'
          : fontSizeScale === 'small'
            ? '14.5px'
            : '16px';
    try {
      localStorage.setItem(FONT_SCALE_KEY, fontSizeScale);
    } catch {
      // ignore
    }
  }, [fontSizeScale]);

  const setFontSizeScale = useCallback((scale: FontSizeScale) => {
    triggerHaptic('tap');
    setFontSizeScaleState(scale);
  }, []);

  const [fontFamily, setFontFamilyState] = useState<FontFamilyOption>(() => {
    applyOneTimeDefaultsMigration();
    try {
      const saved = (localStorage.getItem(FONT_FAMILY_KEY) || '').replace(/^"|"$/g, '');
      if (
        saved === 'jakarta' ||
        saved === 'outfit' ||
        saved === 'manrope' ||
        saved === 'space' ||
        saved === 'dm'
      ) {
        return saved;
      }
    } catch {
      // ignore
    }
    return 'outfit';
  });

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.fontFamily = fontFamily;
    try {
      localStorage.setItem(FONT_FAMILY_KEY, fontFamily);
    } catch {
      // ignore
    }
  }, [fontFamily]);

  const setFontFamily = useCallback((family: FontFamilyOption) => {
    triggerHaptic('tap');
    setFontFamilyState(family);
  }, []);

  const [dateHeaderStyle, setDateHeaderStyleState] = useState<DateHeaderStyle>(() => {
    try {
      const saved = localStorage.getItem(DATE_HEADER_STYLE_KEY);
      if (
        saved === 'calls-strip' ||
        saved === 'sub-bar' ||
        saved === 'header' ||
        saved === 'hidden'
      ) {
        return saved;
      }
    } catch {
      // ignore
    }
    return 'calls-strip';
  });

  const setDateHeaderStyle = useCallback((style: DateHeaderStyle) => {
    triggerHaptic('tap');
    setDateHeaderStyleState(style);
    try {
      localStorage.setItem(DATE_HEADER_STYLE_KEY, style);
    } catch {
      // ignore
    }
  }, []);

  const [quickActionsStyle, setQuickActionsStyleState] = useState<QuickActionsStyle>(() => {
    applyOneTimeDefaultsMigration();
    try {
      const saved = localStorage.getItem(QUICK_ACTIONS_STYLE_KEY);
      if (
        saved === 'sheet' ||
        saved === 'morph' ||
        saved === 'top-strip' ||
        saved === 'speed-dial'
      ) {
        return saved;
      }
    } catch {
      // ignore
    }
    return 'speed-dial';
  });

  const setQuickActionsStyle = useCallback((style: QuickActionsStyle) => {
    triggerHaptic('tap');
    setQuickActionsStyleState(style);
    try {
      localStorage.setItem(QUICK_ACTIONS_STYLE_KEY, style);
    } catch {
      // ignore
    }
  }, []);

  const [savedContactsLayout, setSavedContactsLayoutState] = useState<SavedContactsLayout>(() => {
    try {
      const saved = localStorage.getItem(SAVED_CONTACTS_LAYOUT_KEY);
      if (saved === 'compact' || saved === 'labeled') {
        return saved;
      }
    } catch {
      // ignore
    }
    return 'compact';
  });

  const setSavedContactsLayout = useCallback((layout: SavedContactsLayout) => {
    triggerHaptic('tap');
    setSavedContactsLayoutState(layout);
    try {
      localStorage.setItem(SAVED_CONTACTS_LAYOUT_KEY, layout);
    } catch {
      // ignore
    }
  }, []);

  const [bottomNavStyle, setBottomNavStyleState] = useState<BottomNavStyle>(() => {
    try {
      const saved = localStorage.getItem(BOTTOM_NAV_STYLE_KEY);
      if (
        saved === 'classic' ||
        saved === 'floating' ||
        saved === 'auto-hide' ||
        saved === 'compact-scroll'
      ) {
        return saved;
      }
    } catch {
      // ignore
    }
    return 'auto-hide';
  });

  const setBottomNavStyle = useCallback((style: BottomNavStyle) => {
    triggerHaptic('tap');
    setBottomNavStyleState(style);
    try {
      localStorage.setItem(BOTTOM_NAV_STYLE_KEY, style);
    } catch {
      // ignore
    }
  }, []);

  const [bottomNavShowLabels, setBottomNavShowLabelsState] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(BOTTOM_NAV_LABELS_KEY);
      if (saved === '0') return false;
      if (saved === '1') return true;
    } catch {
      // ignore
    }
    return true;
  });

  const setBottomNavShowLabels = useCallback((show: boolean) => {
    triggerHaptic('tap');
    setBottomNavShowLabelsState(show);
    try {
      localStorage.setItem(BOTTOM_NAV_LABELS_KEY, show ? '1' : '0');
    } catch {
      // ignore
    }
  }, []);

  const theme: ThemeMode = useMemo(() => {
    if (themePreference === 'system') {
      return systemIsDark ? 'dark-gray' : 'light';
    }
    return themePreference;
  }, [themePreference, systemIsDark]);
  const themePreferenceRef = useRef<ThemePreference>(themePreference);
  const lastLocalThemeChangeAtRef = useRef<number>(0);
  useEffect(() => {
    themePreferenceRef.current = themePreference;
  }, [themePreference]);

  useEffect(() => {
    const isDark = theme === 'dark-gray';
    const root = document.documentElement;
    root.classList.toggle('dark', isDark);
    root.classList.toggle('dark-gray', isDark);
    root.style.colorScheme = isDark ? 'dark' : 'light';

    const activeColor = isDark ? '#111214' : '#FFFFFF';
    void syncNativeStatusBar(isDark, activeColor);

    const metas = document.querySelectorAll('meta[name="theme-color"]');
    if (themePreference === 'system') {
      metas.forEach((meta) => {
        const media = meta.getAttribute('media') || '';
        if (media.includes('light')) {
          meta.setAttribute('content', '#FFFFFF');
        } else if (media.includes('dark')) {
          meta.setAttribute('content', '#111214');
        } else {
          meta.setAttribute('content', activeColor);
        }
      });
      writeJson(THEME_KEY, 'system');
    } else {
      metas.forEach((meta) => {
        meta.setAttribute('content', activeColor);
      });
      writeJson(THEME_KEY, themePreference);
    }

    let cancelled = false;
    let cleanupResume: (() => void) | null = null;
    if (isNativeCapacitor()) {
      void subscribeNativeAppResume(() => {
        void syncNativeStatusBar(isDark, activeColor);
      }).then((unsub) => {
        if (cancelled) {
          unsub();
        } else {
          cleanupResume = unsub;
        }
      });
    }
    return () => {
      cancelled = true;
      cleanupResume?.();
    };
  }, [theme, themePreference]);

  return {
    bottomNavShowLabels,
    bottomNavStyle,
    dateHeaderStyle,
    fontFamily,
    fontSizeScale,
    lastLocalThemeChangeAtRef,
    quickActionsStyle,
    savedContactsLayout,
    setBottomNavShowLabels,
    setBottomNavStyle,
    setDateHeaderStyle,
    setFontFamily,
    setFontFamilyState,
    setFontSizeScale,
    setFontSizeScaleState,
    setQuickActionsStyle,
    setSavedContactsLayout,
    setSystemIsDark,
    setThemePreferenceState,
    systemIsDark,
    theme,
    themePreference,
    themePreferenceRef,
  };
}
