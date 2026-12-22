// Small localStorage helpers and per-user storage clearing for the calls store.
// Moved unchanged from src/store/CallsContext.tsx (Phase 1 of docs/CALLS_CONTEXT_SPLIT_PLAN.md).

import {
  clearLegacyUserLocalStorage,
  idbClearUser,
} from '@/src/lib/idbStorage';
import {
  DATE_HEADER_STYLE_KEY,
  DEFAULTS_MIGRATION_V109_KEY,
  FONT_FAMILY_KEY,
  FONT_SCALE_KEY,
  LEGACY_UNSCOPED_KEYS,
  QUICK_ACTIONS_STYLE_KEY,
  SCOPED_SUFFIXES,
  userStorageKey,
} from './storageKeys';

export function applyOneTimeDefaultsMigration(): void {
  try {
    if (typeof localStorage === 'undefined') return;
    if (localStorage.getItem(DEFAULTS_MIGRATION_V109_KEY) === '1') return;
    localStorage.setItem(FONT_SCALE_KEY, 'large');
    localStorage.setItem(FONT_FAMILY_KEY, 'outfit');
    localStorage.setItem(DATE_HEADER_STYLE_KEY, 'calls-strip');
    localStorage.setItem('callanalyzer.ui_sounds.v1', '0');
    localStorage.setItem(QUICK_ACTIONS_STYLE_KEY, 'speed-dial');
    localStorage.setItem(DEFAULTS_MIGRATION_V109_KEY, '1');
  } catch {
    // ignore storage errors
  }
}

export function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeJson(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage quota errors
  }
}

export function removeStorageKey(key: string) {
  try {
    localStorage.removeItem(key);
  } catch {
    // ignore storage errors
  }
}

export function clearLegacyUnscopedKeys() {
  LEGACY_UNSCOPED_KEYS.forEach(removeStorageKey);
}

export async function clearUserScopedStorage(uid: string): Promise<void> {
  await idbClearUser(uid);
  clearLegacyUserLocalStorage(uid);
  SCOPED_SUFFIXES.forEach((suffix) => removeStorageKey(userStorageKey(uid, suffix)));
}
