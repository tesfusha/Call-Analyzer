// Cached sign-in session and Firebase project uid migration, kept in localStorage.
// Moved unchanged from src/store/CallsContext.tsx (Phase 1 of docs/CALLS_CONTEXT_SPLIT_PLAN.md).

import firebaseConfig from '@/firebase-applet-config.json';
import type {
  AuthProviderType,
} from '@/src/types/call';
import {
  CACHED_SESSION_KEY,
  PROJECT_UID_MIGRATION_KEY,
  SESSION_HINT_KEY,
} from './storageKeys';

export type CachedSessionProvider = AuthProviderType | 'telegram';

export type LinkedTelegramMeta = {
  telegramId: number;
  username: string | null;
  displayName: string;
  linkedAt: number;
};

export type CachedSessionMeta = {
  uid: string;
  displayName: string | null;
  email: string | null;
  photoURL: string | null;
  emailVerified: boolean;
  providerId: CachedSessionProvider | null;
  projectId?: string | null;
  telegramId?: number | null;
  telegramUsername?: string | null;
  telegramSessionToken?: string | null;
};

export type ProjectUidMigrationRecord = {
  oldUid: string;
  fromProjectId: string;
  capturedAt: number;
};

export function readProjectUidMigrationMap(): Record<string, ProjectUidMigrationRecord> {
  try {
    if (typeof localStorage === 'undefined') return {};
    const raw = localStorage.getItem(PROJECT_UID_MIGRATION_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, Partial<ProjectUidMigrationRecord>>;
    if (!parsed || typeof parsed !== 'object') return {};
    const out: Record<string, ProjectUidMigrationRecord> = {};
    for (const [emailKey, rec] of Object.entries(parsed)) {
      if (
        emailKey &&
        rec &&
        typeof rec.oldUid === 'string' &&
        rec.oldUid.trim() &&
        !rec.oldUid.startsWith('tg:')
      ) {
        out[emailKey.toLowerCase()] = {
          oldUid: rec.oldUid.trim(),
          fromProjectId: typeof rec.fromProjectId === 'string' ? rec.fromProjectId : 'legacy',
          capturedAt: typeof rec.capturedAt === 'number' ? rec.capturedAt : Date.now(),
        };
      }
    }
    return out;
  } catch {
    return {};
  }
}

export function writeProjectUidMigrationMap(map: Record<string, ProjectUidMigrationRecord>): void {
  try {
    if (typeof localStorage === 'undefined') return;
    const entries = Object.entries(map)
      .sort((a, b) => b[1].capturedAt - a[1].capturedAt)
      .slice(0, 10);
    if (entries.length === 0) {
      localStorage.removeItem(PROJECT_UID_MIGRATION_KEY);
      return;
    }
    localStorage.setItem(PROJECT_UID_MIGRATION_KEY, JSON.stringify(Object.fromEntries(entries)));
  } catch {
    // Ignore storage errors
  }
}

export function captureLegacyUidForEmail(
  email: string | null | undefined,
  oldUid: string,
  fromProjectId: string | null | undefined,
): void {
  const cleanEmail = (email ?? '').trim().toLowerCase();
  const cleanUid = oldUid.trim();
  if (!cleanEmail || !cleanUid || cleanUid.startsWith('tg:')) return;
  const map = readProjectUidMigrationMap();
  map[cleanEmail] = {
    oldUid: cleanUid,
    fromProjectId: (fromProjectId ?? '').trim() || 'legacy',
    capturedAt: Date.now(),
  };
  writeProjectUidMigrationMap(map);
}

export function peekLegacyUidForEmail(
  email: string | null | undefined,
  newUid: string,
): ProjectUidMigrationRecord | null {
  const cleanEmail = (email ?? '').trim().toLowerCase();
  if (!cleanEmail) return null;
  const map = readProjectUidMigrationMap();
  const rec = map[cleanEmail];
  if (!rec || !rec.oldUid || rec.oldUid === newUid) return null;
  return rec;
}

export function clearLegacyUidForEmail(email: string | null | undefined): void {
  const cleanEmail = (email ?? '').trim().toLowerCase();
  if (!cleanEmail) return;
  const map = readProjectUidMigrationMap();
  if (!map[cleanEmail]) return;
  delete map[cleanEmail];
  writeProjectUidMigrationMap(map);
}

export function readCachedSessionMeta(): CachedSessionMeta | null {
  try {
    if (typeof localStorage === 'undefined') return null;
    const raw = localStorage.getItem(CACHED_SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CachedSessionMeta>;
    if (
      !parsed ||
      typeof parsed.uid !== 'string' ||
      !parsed.uid.trim() ||
      parsed.emailVerified !== true
    ) {
      return null;
    }
    const providerId: CachedSessionProvider | null =
      parsed.providerId === 'google' ||
      parsed.providerId === 'password' ||
      parsed.providerId === 'telegram'
        ? parsed.providerId
        : null;
    const storedProjectId =
      typeof parsed.projectId === 'string' && parsed.projectId.trim()
        ? parsed.projectId.trim()
        : null;
    const currentProjectId = (firebaseConfig.projectId ?? '').trim();

    // If this cached Firebase session came from a previous Firebase project,
    // preserve its { email -> oldUid } pointer so local IndexedDB data auto-migrates
    // the moment the user signs into the new Firebase project with the same email.
    if (providerId !== 'telegram' && currentProjectId && storedProjectId !== currentProjectId) {
      captureLegacyUidForEmail(parsed.email, parsed.uid.trim(), storedProjectId);
      localStorage.removeItem(CACHED_SESSION_KEY);
      return null;
    }

    return {
      uid: parsed.uid.trim(),
      displayName: typeof parsed.displayName === 'string' ? parsed.displayName : null,
      email: typeof parsed.email === 'string' ? parsed.email : null,
      photoURL: typeof parsed.photoURL === 'string' ? parsed.photoURL : null,
      emailVerified: true,
      providerId,
      projectId: storedProjectId,
      telegramId:
        typeof parsed.telegramId === 'number' && Number.isFinite(parsed.telegramId)
          ? parsed.telegramId
          : null,
      telegramUsername:
        typeof parsed.telegramUsername === 'string' ? parsed.telegramUsername : null,
      telegramSessionToken:
        typeof parsed.telegramSessionToken === 'string' ? parsed.telegramSessionToken : null,
    };
  } catch {
    return null;
  }
}

export function writeCachedSessionMeta(meta: CachedSessionMeta | null): void {
  try {
    if (typeof localStorage === 'undefined') return;
    if (!meta || !meta.emailVerified || !meta.uid) {
      localStorage.removeItem(CACHED_SESSION_KEY);
      return;
    }
    localStorage.setItem(CACHED_SESSION_KEY, JSON.stringify(meta));
  } catch {
    // Ignore storage errors
  }
}

export function writeSessionHintStorage(signedIn: boolean): void {
  try {
    if (typeof localStorage === 'undefined') return;
    if (signedIn) {
      localStorage.setItem(SESSION_HINT_KEY, '1');
    } else {
      localStorage.removeItem(SESSION_HINT_KEY);
    }
  } catch {
    // Ignore storage errors
  }
}
