import { initializeApp } from 'firebase/app';
import {
  GoogleAuthProvider,
  getAuth,
  signInWithPopup,
  type UserCredential,
} from 'firebase/auth';
import {
  doc,
  getDocFromServer,
  getFirestore,
  initializeFirestore,
  persistentLocalCache,
  persistentMultipleTabManager,
  type Firestore,
} from 'firebase/firestore';
import firebaseConfig from '@/firebase-applet-config.json';

const app = initializeApp(firebaseConfig);

function createResilientFirestore(): Firestore {
  if (typeof window === 'undefined') {
    return getFirestore(app, firebaseConfig.firestoreDatabaseId);
  }
  try {
    return initializeFirestore(
      app,
      {
        experimentalAutoDetectLongPolling: true,
        localCache: persistentLocalCache({
          tabManager: persistentMultipleTabManager(),
        }),
      },
      firebaseConfig.firestoreDatabaseId,
    );
  } catch {
    try {
      return initializeFirestore(
        app,
        { experimentalAutoDetectLongPolling: true },
        firebaseConfig.firestoreDatabaseId,
      );
    } catch {
      return getFirestore(app, firebaseConfig.firestoreDatabaseId);
    }
  }
}

export const db = createResilientFirestore();
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

/**
 * Opens the OAuth popup synchronously inside the user's click event before
 * Firebase Auth runs async _initialize() / _getRedirectUrl() network calls.
 * Prevents Safari, Firefox, mobile browsers, and slow-network Chrome sessions
 * from losing transient user activation and failing with auth/popup-blocked.
 */
export async function signInWithGooglePopupSync(): Promise<UserCredential> {
  const isIOSStandalone =
    typeof navigator !== 'undefined' &&
    Boolean((navigator as { standalone?: boolean }).standalone);

  if (typeof window === 'undefined' || isIOSStandalone) {
    return signInWithPopup(auth, googleProvider);
  }

  const width = 500;
  const height = 620;
  const left = Math.max(Math.round((window.screen.availWidth - width) / 2), 0);
  const top = Math.max(Math.round((window.screen.availHeight - height) / 2), 0);
  const features = `location=yes,resizable=yes,statusbar=yes,toolbar=no,scrollbars=yes,width=${width},height=${height},top=${top},left=${left}`;

  let preOpened: Window | null = null;
  try {
    preOpened = window.open('', 'call_analyzer_google_auth', features);
  } catch {
    preOpened = null;
  }

  if (!preOpened) {
    return signInWithPopup(auth, googleProvider);
  }

  try {
    const popupDoc = preOpened.document;
    popupDoc.title = 'Connecting to Google…';
    if (popupDoc.body) {
      popupDoc.body.style.margin = '0';
      popupDoc.body.style.minHeight = '100vh';
      popupDoc.body.style.display = 'flex';
      popupDoc.body.style.alignItems = 'center';
      popupDoc.body.style.justifyContent = 'center';
      popupDoc.body.style.background = '#111214';
      popupDoc.body.style.color = '#ffffff';
      popupDoc.body.style.fontFamily = 'system-ui, -apple-system, sans-serif';
      const label = popupDoc.createElement('div');
      label.textContent = 'Connecting to Google Sign-In…';
      label.style.fontSize = '15px';
      label.style.fontWeight = '600';
      popupDoc.body.replaceChildren(label);
    }
  } catch {
    // Ignore restricted popup document access
  }

  const originalOpen = window.open;
  let handedOff = false;
  let restored = false;

  const restoreOpen = () => {
    if (restored) return;
    restored = true;
    if (window.open === wrappedOpen) {
      window.open = originalOpen;
    }
  };

  const wrappedOpen: typeof window.open = (url, target, windowFeatures) => {
    const urlStr = url ? String(url) : '';
    if (
      !handedOff &&
      (urlStr.includes('/__/auth/handler') || urlStr.includes('/emulator/auth/handler'))
    ) {
      handedOff = true;
      restoreOpen();
      if (!preOpened.closed) {
        try {
          preOpened.location.replace(urlStr);
          preOpened.focus();
        } catch {
          try {
            preOpened.location.href = urlStr;
          } catch {
            // Ignore navigation errors
          }
        }
      }
      return preOpened;
    }
    return originalOpen.call(window, url, target, windowFeatures);
  };

  window.open = wrappedOpen;
  const safetyTimer = window.setTimeout(restoreOpen, 15000);

  try {
    return await signInWithPopup(auth, googleProvider);
  } finally {
    window.clearTimeout(safetyTimer);
    restoreOpen();
    if (!handedOff && !preOpened.closed) {
      try {
        preOpened.close();
      } catch {
        // Ignore close errors
      }
    }
  }
}

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function isFirestoreOfflineError(error: unknown): boolean {
  const code =
    typeof (error as { code?: unknown })?.code === 'string'
      ? (error as { code: string }).code.toLowerCase()
      : '';
  const message = (error instanceof Error ? error.message : String(error ?? '')).toLowerCase();

  if (code === 'permission-denied' || message.includes('missing or insufficient permissions')) {
    return false;
  }

  if (
    code === 'unavailable' ||
    code === 'firestore/unavailable' ||
    message.includes('client is offline') ||
    message.includes('could not reach cloud firestore backend') ||
    message.includes('network-request-failed') ||
    message.includes('err_internet_disconnected')
  ) {
    return true;
  }

  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return true;
  }

  return false;
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null,
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) ?? [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export function hasValidFirebaseConfig(
  cfg: {
    projectId?: string;
    apiKey?: string;
    firestoreDatabaseId?: string;
  } = firebaseConfig,
): boolean {
  const projectId = (cfg.projectId ?? '').trim();
  const apiKey = (cfg.apiKey ?? '').trim();
  const databaseId = (cfg.firestoreDatabaseId ?? '').trim();
  return (
    projectId.length > 0 &&
    projectId !== 'remixed-project-id' &&
    apiKey.length > 0 &&
    databaseId.length > 0
  );
}

async function isFirestoreDatabaseMisconfigured(): Promise<boolean> {
  if (!hasValidFirebaseConfig()) return true;
  if (typeof fetch !== 'function') return false;
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return false;

  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 5000);
  try {
    const url =
      `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(firebaseConfig.projectId)}` +
      `/databases/${encodeURIComponent(firebaseConfig.firestoreDatabaseId)}/documents/test/connection`;
    const res = await fetch(url, {
      method: 'GET',
      mode: 'cors',
      cache: 'no-store',
      signal: controller.signal,
    });
    // HTTP 403 (PERMISSION_DENIED) or 200 proves the project & database ID are valid and reachable.
    // Only 400 / 404 indicates an invalid project or Firestore database configuration.
    return res.status === 400 || res.status === 404;
  } catch {
    // Network/timeout/lie-fi error means the client is offline or blocked, not misconfigured.
    return false;
  } finally {
    window.clearTimeout(timeout);
  }
}

async function testConnection() {
  if (typeof window === 'undefined') return;
  if (!hasValidFirebaseConfig()) {
    console.error('Please check your Firebase configuration.');
    return;
  }
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return;
  }

  const probeServerOnce = async (): Promise<'ok' | 'offline'> => {
    try {
      await getDocFromServer(doc(db, 'test', 'connection'));
      return 'ok';
    } catch (error) {
      if (error instanceof Error && error.message.includes('the client is offline')) {
        return 'offline';
      }
      // Permission-denied (default deny on /test/connection) confirms Firestore is reachable.
      return 'ok';
    }
  };

  const firstAttempt = await probeServerOnce();
  if (firstAttempt === 'ok') return;

  // Give experimentalAutoDetectLongPolling & persistentMultipleTabManager lease handoff time to settle.
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
  await new Promise((resolve) => window.setTimeout(resolve, 4000));
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return;

  const retryAttempt = await probeServerOnce();
  if (retryAttempt === 'ok') return;

  if (await isFirestoreDatabaseMisconfigured()) {
    console.error('Please check your Firebase configuration.');
  }
}

if (typeof window !== 'undefined') {
  window.setTimeout(() => {
    void testConnection();
  }, 2500);
}

/** Deterministic safe Firestore document ID matching ^[a-zA-Z0-9_-]+$ and <= 128 chars. */
export function toFirestoreDocId(raw: string): string {
  const cleaned = raw
    .trim()
    .replace(/\+/g, 'p_')
    .replace(/[^a-zA-Z0-9_-]/g, '_')
    .replace(/_+/g, '_');
  const base = cleaned || 'item';
  return base.slice(0, 128);
}

const utf8Encoder = new TextEncoder();

export function clampStr(val: string | null | undefined, maxBytes: number): string {
  if (!val || maxBytes <= 0) return '';
  if (utf8Encoder.encode(val).length <= maxBytes) return val;

  let out = '';
  let byteCount = 0;
  for (const ch of val) {
    const chBytes = utf8Encoder.encode(ch).length;
    if (byteCount + chBytes > maxBytes) break;
    out += ch;
    byteCount += chBytes;
  }
  return out;
}
