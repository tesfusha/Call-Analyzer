import { Timestamp, doc, getDoc, getDocFromServer } from 'firebase/firestore';
import {
  APP_VERSION_CODE,
  UPDATE_CHECK_INTERVAL_MS,
  UPDATE_VERSION_URL,
} from '@/src/lib/appInfo';
import { auth, db } from '@/src/lib/firebase';
import type { AppReleaseConfig, AppUpdateNotice } from '@/src/types/call';

const LAST_CHECK_AT_KEY = 'callanalyzer.updateCheck.lastAt.v1';
const DISMISSED_VERSION_KEY = 'callanalyzer.updateCheck.dismissedCode.v1';
const SESSION_PAUSED_VERSION_KEY = 'callanalyzer.updateCheck.pausedCode.v1';

function resolveUpdateManifestUrl(): string {
  const configured =
    typeof import.meta !== 'undefined' &&
    typeof import.meta.env?.VITE_UPDATE_VERSION_URL === 'string'
      ? import.meta.env.VITE_UPDATE_VERSION_URL.trim()
      : '';
  if (configured && isSafeHttpsUrl(configured)) {
    return configured;
  }
  return UPDATE_VERSION_URL;
}

export function isSafeHttpsUrl(raw: string): boolean {
  try {
    const parsed = new URL(raw);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function parseUpdateManifest(payload: unknown): AppUpdateNotice | null {
  if (!payload || typeof payload !== 'object') return null;
  const obj = payload as Record<string, unknown>;
  const versionCode = Number(obj.versionCode);
  const versionName = typeof obj.versionName === 'string' ? obj.versionName.trim() : '';
  const apkUrl = typeof obj.apkUrl === 'string' ? obj.apkUrl.trim() : '';
  const notes = typeof obj.notes === 'string' ? obj.notes.trim() : '';
  const mandatory = Boolean(obj.mandatory);
  const paused = Boolean(obj.paused);

  if (!Number.isInteger(versionCode) || versionCode <= 0) return null;
  if (!versionName || versionName.length > 40) return null;
  if (!apkUrl || !isSafeHttpsUrl(apkUrl)) return null;

  return {
    versionCode,
    versionName,
    apkUrl,
    notes: notes || 'Includes reliability, performance, and privacy improvements.',
    mandatory,
    paused,
  };
}

export async function fetchFirestoreReleaseConfig(options?: {
  preferServer?: boolean;
}): Promise<AppReleaseConfig | null> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) return null;
  try {
    const ref = doc(db, 'appConfig', 'release');
    const snap = options?.preferServer
      ? await getDocFromServer(ref).catch(() => getDoc(ref))
      : await getDoc(ref);
    if (!snap.exists()) return null;
    const raw = snap.data() as Record<string, unknown>;
    const parsed = parseUpdateManifest(raw);
    if (!parsed) return null;
    const updatedAt =
      raw.updatedAt instanceof Timestamp
        ? raw.updatedAt.toMillis()
        : raw.updatedAt && typeof (raw.updatedAt as { toMillis?: () => number }).toMillis === 'function'
          ? (raw.updatedAt as { toMillis: () => number }).toMillis()
          : Date.now();
    return {
      ...parsed,
      updatedBy: typeof raw.updatedBy === 'string' ? raw.updatedBy : '',
      updatedAtMs: updatedAt,
    };
  } catch {
    return null;
  }
}

export function getLastUpdateCheckAt(): number {
  try {
    const raw = localStorage.getItem(LAST_CHECK_AT_KEY);
    const parsed = raw ? Number(raw) : 0;
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
  } catch {
    return 0;
  }
}

function setLastUpdateCheckAt(ts: number): void {
  try {
    localStorage.setItem(LAST_CHECK_AT_KEY, String(ts));
  } catch {
    // ignore storage failures
  }
}

export function getDismissedUpdateCode(): number {
  try {
    const raw = localStorage.getItem(DISMISSED_VERSION_KEY);
    const parsed = raw ? Number(raw) : 0;
    return Number.isInteger(parsed) && parsed > 0 ? parsed : 0;
  } catch {
    return 0;
  }
}

export function dismissUpdateVersionCode(versionCode: number): void {
  try {
    localStorage.setItem(DISMISSED_VERSION_KEY, String(versionCode));
  } catch {
    // ignore storage failures
  }
}

export function getSessionPausedUpdateCode(): number {
  try {
    const raw = sessionStorage.getItem(SESSION_PAUSED_VERSION_KEY);
    const parsed = raw ? Number(raw) : 0;
    return Number.isInteger(parsed) && parsed > 0 ? parsed : 0;
  } catch {
    return 0;
  }
}

export function pauseUpdateForSession(versionCode: number): void {
  try {
    sessionStorage.setItem(SESSION_PAUSED_VERSION_KEY, String(versionCode));
  } catch {
    // ignore storage failures
  }
}

export function clearSessionPausedUpdate(): void {
  try {
    sessionStorage.removeItem(SESSION_PAUSED_VERSION_KEY);
  } catch {
    // ignore storage failures
  }
}

export function isUpdateCheckDue(now = Date.now()): boolean {
  const last = getLastUpdateCheckAt();
  return last === 0 || now - last >= UPDATE_CHECK_INTERVAL_MS;
}

export type UpdateCheckResult =
  | { status: 'update-available'; notice: AppUpdateNotice }
  | { status: 'up-to-date' }
  | { status: 'offline' }
  | { status: 'unreachable' };

function evaluateNoticeAgainstCurrentBuild(
  notice: AppUpdateNotice,
  options?: { force?: boolean; ignoreDismissed?: boolean; ignorePaused?: boolean },
): UpdateCheckResult {
  if (notice.versionCode <= APP_VERSION_CODE) {
    return { status: 'up-to-date' };
  }
  if (!options?.ignorePaused) {
    if (notice.paused) {
      return { status: 'up-to-date' };
    }
    if (getSessionPausedUpdateCode() >= notice.versionCode) {
      return { status: 'up-to-date' };
    }
  }
  if (!notice.mandatory && !options?.ignoreDismissed && !options?.force) {
    if (getDismissedUpdateCode() >= notice.versionCode) {
      return { status: 'up-to-date' };
    }
  }
  return { status: 'update-available', notice };
}

export async function checkForAppUpdateDetailed(options?: {
  force?: boolean;
  ignoreDismissed?: boolean;
  ignorePaused?: boolean;
}): Promise<UpdateCheckResult> {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return { status: 'offline' };
  }

  // 1. Check Admin-managed Firestore release doc (/appConfig/release) first
  const firestoreRelease = await fetchFirestoreReleaseConfig({
    preferServer: Boolean(options?.force),
  });
  if (firestoreRelease) {
    setLastUpdateCheckAt(Date.now());
    return evaluateNoticeAgainstCurrentBuild(
      {
        versionCode: firestoreRelease.versionCode,
        versionName: firestoreRelease.versionName,
        apkUrl: firestoreRelease.apkUrl,
        notes: firestoreRelease.notes,
        mandatory: firestoreRelease.mandatory,
        paused: firestoreRelease.paused,
      },
      options,
    );
  }

  // 2. Fallback to hosted version.json when not signed in or release doc not yet configured
  const url = resolveUpdateManifestUrl();
  if (!isSafeHttpsUrl(url)) return { status: 'unreachable' };

  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 8000);

  try {
    const separator = url.includes('?') ? '&' : '?';
    const requestUrl = `${url}${separator}t=${Date.now()}`;
    const response = await fetch(requestUrl, {
      method: 'GET',
      cache: 'no-store',
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    });
    if (!response.ok) return { status: 'unreachable' };

    const json: unknown = await response.json();
    setLastUpdateCheckAt(Date.now());

    const notice = parseUpdateManifest(json);
    if (!notice) return { status: 'unreachable' };
    return evaluateNoticeAgainstCurrentBuild(notice, options);
  } catch {
    return { status: 'unreachable' };
  } finally {
    window.clearTimeout(timeout);
  }
}

export async function checkForAppUpdate(options?: {
  force?: boolean;
  ignoreDismissed?: boolean;
}): Promise<AppUpdateNotice | null> {
  const result = await checkForAppUpdateDetailed(options);
  return result.status === 'update-available' ? result.notice : null;
}
