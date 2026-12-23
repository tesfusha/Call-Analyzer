// Firebase auth helpers for the calls store.
// Moved unchanged from src/store/CallsContext.tsx (Phase 1 of docs/CALLS_CONTEXT_SPLIT_PLAN.md).

import {
  isNativeCapacitor,
} from '@/src/lib/capacitor';
import type {
  AuthProviderType,
} from '@/src/types/call';
import type {
  User,
} from 'firebase/auth';

export function detectAuthProvider(user: User): AuthProviderType {
  return user.providerData.some((p) => p.providerId === 'google.com') ? 'google' : 'password';
}

export function mapFirebaseAuthError(error: unknown, fallback: string): string {
  const code = (error as { code?: string })?.code ?? '';
  switch (code) {
    case 'auth/email-already-in-use':
      return 'An account with this email already exists. Try signing in instead.';
    case 'auth/invalid-email':
      return 'Please enter a valid email address.';
    case 'auth/weak-password':
      return 'Password must be at least 6 characters long.';
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Incorrect email or password. Check your details or use Forgot password.';
    case 'auth/operation-not-allowed':
      return 'Email/Password sign-in is not enabled yet in Firebase Console Authentication.';
    case 'auth/too-many-requests':
      return 'Too many attempts. Please wait a moment and try again.';
    case 'auth/user-disabled':
      return 'This account has been disabled.';
    case 'auth/network-request-failed':
      return isNativeCapacitor()
        ? 'Network error connecting to Firebase. Check your Wi-Fi/mobile data and confirm INTERNET permission is enabled in the APK.'
        : 'Network error. Check your connection and try again.';
    default:
      return fallback;
  }
}
