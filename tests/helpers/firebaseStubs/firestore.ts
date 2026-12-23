// Offline stand-in for firebase/firestore (see loader.mjs). Every read and
// write fails the way the real SDK does when the client is offline, and
// listeners never fire.
const offlineError = () =>
  Object.assign(new Error('Failed to get document because the client is offline.'), {
    code: 'unavailable',
    name: 'FirebaseError',
  });
const offline = () => Promise.reject(offlineError());

export class Timestamp {
  constructor(
    public seconds: number,
    public nanoseconds: number,
  ) {}
  static now() {
    return Timestamp.fromMillis(Date.now());
  }
  static fromMillis(ms: number) {
    return new Timestamp(Math.floor(ms / 1000), (ms % 1000) * 1e6);
  }
  static fromDate(date: Date) {
    return Timestamp.fromMillis(date.getTime());
  }
  toMillis() {
    return this.seconds * 1000 + Math.floor(this.nanoseconds / 1e6);
  }
  toDate() {
    return new Date(this.toMillis());
  }
}

export function getFirestore() {
  return { type: 'firestore-stub' };
}
export const initializeFirestore = getFirestore;
export function persistentLocalCache(settings: unknown = {}) {
  return { kind: 'persistent', settings };
}
export function persistentMultipleTabManager() {
  return { kind: 'multiTab' };
}
export function doc(_parent: unknown, ...segments: string[]) {
  return { type: 'document', path: segments.join('/'), id: segments[segments.length - 1] ?? '' };
}
export function collection(_parent: unknown, ...segments: string[]) {
  return { type: 'collection', path: segments.join('/') };
}
export function query(ref: unknown, ...constraints: unknown[]) {
  return { type: 'query', ref, constraints };
}
export function where(field: string, op: string, value: unknown) {
  return { type: 'where', field, op, value };
}
export function limit(count: number) {
  return { type: 'limit', count };
}
export function serverTimestamp() {
  return { type: 'serverTimestamp' };
}
export function onSnapshot(..._args: unknown[]) {
  return () => {};
}
export function writeBatch() {
  return {
    set() {
      return this;
    },
    update() {
      return this;
    },
    delete() {
      return this;
    },
    commit: offline,
  };
}
export const getDoc = offline;
export const getDocFromServer = offline;
export const getDocs = offline;
export const getDocsFromServer = offline;
export const setDoc = offline;
export const updateDoc = offline;
export const deleteDoc = offline;
