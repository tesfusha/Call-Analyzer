// Node module-resolution hook used by tests/callsProviderHydration.test.ts.
// It points the Firebase SDK packages at small offline stand-ins, so the real
// CallsProvider can be mounted in Node without a network or a Firebase project.
// Registered from that one test file, so other test files are not affected
// (node:test runs each test file in its own process).
const STUBS = {
  'firebase/app': './app.ts',
  'firebase/auth': './auth.ts',
  'firebase/firestore': './firestore.ts',
};

export async function resolve(specifier, context, nextResolve) {
  const stub = STUBS[specifier];
  if (stub) {
    return { url: new URL(stub, import.meta.url).href, shortCircuit: true };
  }
  return nextResolve(specifier, context);
}
