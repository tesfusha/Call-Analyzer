// Offline stand-in for firebase/auth (see loader.mjs).
// onAuthStateChanged never reports a user on its own: Firebase Auth stays
// "pending", as on an offline or lie-fi boot. Tests can report a state through
// globalThis.__firebaseAuthStub.emit(user).
type Listener = (user: unknown) => void;

const listeners = new Set<Listener>();
const stubAuth = { currentUser: null as unknown, app: { name: '[DEFAULT]' } };

(globalThis as Record<string, unknown>).__firebaseAuthStub = {
  auth: stubAuth,
  listenerCount: () => listeners.size,
  emit(user: unknown) {
    stubAuth.currentUser = user;
    for (const listener of [...listeners]) listener(user);
  },
};

const offline = () => Promise.reject(Object.assign(new Error('auth/network-request-failed'), { code: 'auth/network-request-failed' }));

export function getAuth() {
  return stubAuth;
}
export function onAuthStateChanged(_auth: unknown, listener: Listener) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
export function getRedirectResult() {
  return Promise.resolve(null);
}
export function signOut() {
  stubAuth.currentUser = null;
  return Promise.resolve();
}
export class GoogleAuthProvider {
  static credential(idToken?: string | null, accessToken?: string | null) {
    return { providerId: 'google.com', idToken, accessToken };
  }
  setCustomParameters() {
    return this;
  }
  addScope() {
    return this;
  }
}
export class EmailAuthProvider {
  static credential(email: string, password: string) {
    return { providerId: 'password', email, password };
  }
}
export const createUserWithEmailAndPassword = offline;
export const deleteUser = offline;
export const reauthenticateWithCredential = offline;
export const reauthenticateWithPopup = offline;
export const sendEmailVerification = offline;
export const sendPasswordResetEmail = offline;
export const signInWithCredential = offline;
export const signInWithEmailAndPassword = offline;
export const signInWithPopup = offline;
export const updatePassword = offline;
export const updateProfile = offline;
