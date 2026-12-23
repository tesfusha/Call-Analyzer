// Offline stand-in for firebase/app (see loader.mjs).
export function initializeApp(options: Record<string, unknown> = {}) {
  return { name: '[DEFAULT]', options };
}
