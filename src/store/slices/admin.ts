// Admin-only Firestore actions for CallsProvider: the user registry, daily
// active records, broadcast management and the latest-release config.
//
// Moved verbatim from CallsProvider (Phase 4 of docs/CALLS_CONTEXT_SPLIT_PLAN.md).
// No state lives here; each action checks the signed-in user and isAdminRef
// itself. The user-facing broadcast feed (activeBroadcasts, parseBroadcastDoc,
// refreshActiveBroadcasts) stays in CallsProvider and is passed in.
import { useCallback } from 'react';
import { auth, clampStr, db, handleFirestoreError, isFirestoreOfflineError, OperationType } from '@/src/lib/firebase';
import { fetchFirestoreReleaseConfig, isSafeHttpsUrl } from '@/src/lib/updateChecker';
import type { AppReleaseConfig, AppReleaseInput, AuthProviderType, BroadcastInput, BroadcastMessage, DailyActiveRecord, RegisteredUserRecord } from '@/src/types/call';
import { collection, deleteDoc, doc, getDocs, getDocsFromServer, onSnapshot, serverTimestamp, setDoc, Timestamp, updateDoc } from 'firebase/firestore';

type MutableFlagRef = { current: boolean };

export function useAdminRegistryActions({ isAdminRef }: { isAdminRef: MutableFlagRef }) {
  const mapRegisteredUserDoc = useCallback((id: string, raw: Record<string, unknown>): RegisteredUserRecord => {
    const toMs = (val: unknown): number => {
      if (val instanceof Timestamp) return val.toMillis();
      if (val && typeof (val as { toMillis?: () => number }).toMillis === 'function') {
        return (val as { toMillis: () => number }).toMillis();
      }
      return typeof val === 'number' ? val : Date.now();
    };
    return {
      uid: String(raw.uid || id),
      displayName: typeof raw.displayName === 'string' ? raw.displayName : '',
      email: typeof raw.email === 'string' ? raw.email : '',
      phone: typeof raw.phone === 'string' ? raw.phone : null,
      authProvider:
        raw.authProvider === 'google' || raw.authProvider === 'password'
          ? (raw.authProvider as AuthProviderType)
          : null,
      photoURL: typeof raw.photoURL === 'string' ? raw.photoURL : null,
      registeredAtMs: toMs(raw.registeredAt),
      lastActiveAtMs: toMs(raw.lastActiveAt),
      todayActiveSeconds:
        typeof raw.todayActiveSeconds === 'number' && Number.isFinite(raw.todayActiveSeconds)
          ? Math.max(0, Math.round(raw.todayActiveSeconds))
          : 0,
      totalActiveSeconds:
        typeof raw.totalActiveSeconds === 'number' && Number.isFinite(raw.totalActiveSeconds)
          ? Math.max(0, Math.round(raw.totalActiveSeconds))
          : 0,
      activeDateEat: typeof raw.activeDateEat === 'string' ? raw.activeDateEat : null,
      appVersion: typeof raw.appVersion === 'string' ? raw.appVersion : null,
      platform: raw.platform === 'android' || raw.platform === 'web' ? raw.platform : null,
    };
  }, []);

  const fetchRegisteredUsers = useCallback(async (): Promise<RegisteredUserRecord[]> => {
    const user = auth.currentUser;
    if (!user || !user.emailVerified || !isAdminRef.current) {
      return [];
    }
    const path = 'userRegistry';
    try {
      const snap = await getDocsFromServer(collection(db, 'userRegistry')).catch(() =>
        getDocs(collection(db, 'userRegistry')),
      );
      return snap.docs
        .map((d) => mapRegisteredUserDoc(d.id, d.data() as Record<string, unknown>))
        .sort((a, b) => b.lastActiveAtMs - a.lastActiveAtMs || b.registeredAtMs - a.registeredAtMs);
    } catch (error) {
      if (isFirestoreOfflineError(error)) {
        throw new Error('Offline — connect to the internet to load registered users.');
      }
      handleFirestoreError(error, OperationType.LIST, path);
    }
  }, [mapRegisteredUserDoc]);

  const subscribeRegisteredUsers = useCallback(
    (onUsers: (users: RegisteredUserRecord[]) => void, onError?: (err: unknown) => void) => {
      const user = auth.currentUser;
      if (!user || !user.emailVerified || !isAdminRef.current) {
        return () => {};
      }
      return onSnapshot(
        collection(db, 'userRegistry'),
        (snap) => {
          const mapped = snap.docs
            .map((d) => mapRegisteredUserDoc(d.id, d.data() as Record<string, unknown>))
            .sort((a, b) => b.lastActiveAtMs - a.lastActiveAtMs || b.registeredAtMs - a.registeredAtMs);
          onUsers(mapped);
        },
        (error) => {
          if (isFirestoreOfflineError(error)) return;
          onError?.(error);
        },
      );
    },
    [mapRegisteredUserDoc],
  );

  const mapDailyActiveDoc = useCallback((id: string, raw: Record<string, unknown>): DailyActiveRecord => {
    const toMs = (val: unknown): number => {
      if (val instanceof Timestamp) return val.toMillis();
      if (val && typeof (val as { toMillis?: () => number }).toMillis === 'function') {
        return (val as { toMillis: () => number }).toMillis();
      }
      return typeof val === 'number' ? val : 0;
    };
    return {
      id,
      uid: typeof raw.uid === 'string' ? raw.uid : '',
      date: typeof raw.date === 'string' ? raw.date : '',
      openedAtMs: toMs(raw.openedAt),
    };
  }, []);

  const fetchDailyActiveRecords = useCallback(async (): Promise<DailyActiveRecord[]> => {
    const user = auth.currentUser;
    if (!user || !user.emailVerified || !isAdminRef.current) {
      return [];
    }
    const path = 'dailyActive';
    try {
      const snap = await getDocsFromServer(collection(db, 'dailyActive')).catch(() =>
        getDocs(collection(db, 'dailyActive')),
      );
      return snap.docs
        .map((d) => mapDailyActiveDoc(d.id, d.data() as Record<string, unknown>))
        .filter((item) => Boolean(item.uid) && /^\d{4}-\d{2}-\d{2}$/.test(item.date))
        .sort((a, b) => b.date.localeCompare(a.date) || b.openedAtMs - a.openedAtMs);
    } catch (error) {
      if (isFirestoreOfflineError(error)) {
        throw new Error('Offline — connect to the internet to load daily active stats.');
      }
      handleFirestoreError(error, OperationType.LIST, path);
    }
  }, [mapDailyActiveDoc]);

  const subscribeDailyActiveRecords = useCallback(
    (onRecords: (records: DailyActiveRecord[]) => void, onError?: (err: unknown) => void) => {
      const user = auth.currentUser;
      if (!user || !user.emailVerified || !isAdminRef.current) {
        return () => {};
      }
      return onSnapshot(
        collection(db, 'dailyActive'),
        (snap) => {
          const mapped = snap.docs
            .map((d) => mapDailyActiveDoc(d.id, d.data() as Record<string, unknown>))
            .filter((item) => Boolean(item.uid) && /^\d{4}-\d{2}-\d{2}$/.test(item.date))
            .sort((a, b) => b.date.localeCompare(a.date) || b.openedAtMs - a.openedAtMs);
          onRecords(mapped);
        },
        (error) => {
          if (isFirestoreOfflineError(error)) return;
          onError?.(error);
        },
      );
    },
    [mapDailyActiveDoc],
  );

  return {
    fetchRegisteredUsers,
    subscribeRegisteredUsers,
    fetchDailyActiveRecords,
    subscribeDailyActiveRecords,
  };
}

type AdminBroadcastOptions = {
  isAdminRef: MutableFlagRef;
  parseBroadcastDoc: (docId: string, raw: Record<string, unknown>) => BroadcastMessage;
  refreshActiveBroadcasts: () => Promise<BroadcastMessage[]>;
};

export function useAdminBroadcastActions({
  isAdminRef,
  parseBroadcastDoc,
  refreshActiveBroadcasts,
}: AdminBroadcastOptions) {
  const fetchAllBroadcasts = useCallback(async (): Promise<BroadcastMessage[]> => {
    const user = auth.currentUser;
    if (!user || !user.emailVerified || !isAdminRef.current) {
      return [];
    }
    const path = 'broadcasts';
    try {
      const snap = await getDocs(collection(db, 'broadcasts'));
      return snap.docs
        .map((d) => parseBroadcastDoc(d.id, d.data() as Record<string, unknown>))
        .sort((a, b) => b.createdAtMs - a.createdAtMs);
    } catch (error) {
      if (isFirestoreOfflineError(error)) {
        throw new Error('Offline — connect to the internet to load broadcasts.');
      }
      handleFirestoreError(error, OperationType.LIST, path);
    }
  }, [parseBroadcastDoc]);

  const createBroadcast = useCallback(
    async (input: BroadcastInput): Promise<BroadcastMessage> => {
      const user = auth.currentUser;
      if (!user || !user.emailVerified || !isAdminRef.current) {
        throw new Error('Admin access required.');
      }
      const title = clampStr(input.title, 100);
      const message = clampStr(input.message, 500);
      if (title.length < 2) throw new Error('Title must be at least 2 characters.');
      if (message.length < 4) throw new Error('Message must be at least 4 characters.');

      const rawLabel = input.actionLabel ? clampStr(input.actionLabel, 40) : '';
      const rawUrl = input.actionUrl ? input.actionUrl.trim().slice(0, 300) : '';
      if (rawUrl && !/^https:\/\/\S+$/i.test(rawUrl)) {
        throw new Error('Action link must start with https://');
      }

      const randomSuffix = Math.random().toString(36).slice(2, 8);
      const id = `bcast_${Date.now()}_${randomSuffix}`;
      const path = `broadcasts/${id}`;
      const actionLabel = rawLabel || null;
      const actionUrl = rawUrl || null;
      const active = input.active !== false;

      try {
        await setDoc(doc(db, 'broadcasts', id), {
          id,
          title,
          message,
          kind: input.kind,
          displayMode: input.displayMode,
          audience: input.audience,
          actionLabel,
          actionUrl,
          active,
          createdBy: user.uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } catch (error) {
        if (isFirestoreOfflineError(error)) {
          throw new Error('You are offline. Reconnect to publish broadcasts.');
        }
        handleFirestoreError(error, OperationType.CREATE, path);
      }

      const nowMs = Date.now();
      const created: BroadcastMessage = {
        id,
        title,
        message,
        kind: input.kind,
        displayMode: input.displayMode,
        audience: input.audience,
        actionLabel,
        actionUrl,
        active,
        createdBy: user.uid,
        createdAtMs: nowMs,
        updatedAtMs: nowMs,
      };
      void refreshActiveBroadcasts();
      return created;
    },
    [refreshActiveBroadcasts],
  );

  const updateBroadcast = useCallback(
    async (id: string, input: BroadcastInput): Promise<void> => {
      const user = auth.currentUser;
      if (!user || !user.emailVerified || !isAdminRef.current) {
        throw new Error('Admin access required.');
      }
      const cleanId = id.trim();
      if (!cleanId) throw new Error('Broadcast ID is required.');
      const title = clampStr(input.title, 100);
      const message = clampStr(input.message, 500);
      if (title.length < 2) throw new Error('Title must be at least 2 characters.');
      if (message.length < 4) throw new Error('Message must be at least 4 characters.');

      const rawLabel = input.actionLabel ? clampStr(input.actionLabel, 40) : '';
      const rawUrl = input.actionUrl ? input.actionUrl.trim().slice(0, 300) : '';
      if (rawUrl && !/^https:\/\/\S+$/i.test(rawUrl)) {
        throw new Error('Action link must start with https://');
      }

      const path = `broadcasts/${cleanId}`;
      try {
        await updateDoc(doc(db, 'broadcasts', cleanId), {
          title,
          message,
          kind: input.kind,
          displayMode: input.displayMode,
          audience: input.audience,
          actionLabel: rawLabel || null,
          actionUrl: rawUrl || null,
          active: input.active !== false,
          updatedAt: serverTimestamp(),
        });
      } catch (error) {
        if (isFirestoreOfflineError(error)) {
          throw new Error('You are offline. Reconnect to update broadcasts.');
        }
        handleFirestoreError(error, OperationType.UPDATE, path);
      }
      void refreshActiveBroadcasts();
    },
    [refreshActiveBroadcasts],
  );

  const toggleBroadcastActive = useCallback(
    async (id: string, active: boolean): Promise<void> => {
      const user = auth.currentUser;
      if (!user || !user.emailVerified || !isAdminRef.current) {
        throw new Error('Admin access required.');
      }
      const path = `broadcasts/${id}`;
      try {
        await updateDoc(doc(db, 'broadcasts', id), {
          active,
          updatedAt: serverTimestamp(),
        });
      } catch (error) {
        if (isFirestoreOfflineError(error)) {
          throw new Error('You are offline. Reconnect to update broadcasts.');
        }
        handleFirestoreError(error, OperationType.UPDATE, path);
      }
      void refreshActiveBroadcasts();
    },
    [refreshActiveBroadcasts],
  );

  const deleteBroadcast = useCallback(
    async (id: string): Promise<void> => {
      const user = auth.currentUser;
      if (!user || !user.emailVerified || !isAdminRef.current) {
        throw new Error('Admin access required.');
      }
      const path = `broadcasts/${id}`;
      try {
        await deleteDoc(doc(db, 'broadcasts', id));
      } catch (error) {
        if (isFirestoreOfflineError(error)) {
          throw new Error('You are offline. Reconnect to delete broadcasts.');
        }
        handleFirestoreError(error, OperationType.DELETE, path);
      }
      void refreshActiveBroadcasts();
    },
    [refreshActiveBroadcasts],
  );

  const fetchLatestReleaseConfig = useCallback(async (): Promise<AppReleaseConfig | null> => {
    return fetchFirestoreReleaseConfig({ preferServer: true });
  }, []);

  const saveLatestReleaseConfig = useCallback(
    async (input: AppReleaseInput): Promise<AppReleaseConfig> => {
      const user = auth.currentUser;
      if (!user || !user.emailVerified || !isAdminRef.current) {
        throw new Error('Admin access required.');
      }
      const versionCode = Math.round(Number(input.versionCode));
      const versionName = clampStr(input.versionName.trim(), 40);
      const apkUrl = clampStr(input.apkUrl.trim(), 300);
      const notes = clampStr(input.notes.trim(), 1000);
      const mandatory = Boolean(input.mandatory);
      const paused = Boolean(input.paused);

      if (!Number.isInteger(versionCode) || versionCode < 1 || versionCode > 100000) {
        throw new Error('Build code must be a whole number between 1 and 100000.');
      }
      if (!versionName) {
        throw new Error('Version name is required (e.g. 1.0.10).');
      }
      if (!isSafeHttpsUrl(apkUrl)) {
        throw new Error('Download / Telegram link must start with https://');
      }

      const path = 'appConfig/release';
      try {
        await setDoc(doc(db, 'appConfig', 'release'), {
          versionCode,
          versionName,
          apkUrl,
          notes,
          mandatory,
          paused,
          updatedBy: user.uid,
          updatedAt: serverTimestamp(),
        });
      } catch (error) {
        if (isFirestoreOfflineError(error)) {
          throw new Error('You are offline. Connect to save the latest release.');
        }
        handleFirestoreError(error, OperationType.WRITE, path);
      }

      return {
        versionCode,
        versionName,
        apkUrl,
        notes,
        mandatory,
        paused,
        updatedBy: user.uid,
        updatedAtMs: Date.now(),
      };
    },
    [],
  );

  return {
    fetchAllBroadcasts,
    createBroadcast,
    updateBroadcast,
    toggleBroadcastActive,
    deleteBroadcast,
    fetchLatestReleaseConfig,
    saveLatestReleaseConfig,
  };
}
