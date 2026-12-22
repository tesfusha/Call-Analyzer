// Gives Node the browser storage APIs the store code expects.
// Import this FIRST in a test file, before any app module, because
// src/lib/idbStorage.ts checks for `indexedDB` when it opens the database.
import 'fake-indexeddb/auto';

class MemoryStorage implements Storage {
  private map = new Map<string, string>();
  get length(): number {
    return this.map.size;
  }
  clear(): void {
    this.map.clear();
  }
  getItem(key: string): string | null {
    return this.map.has(key) ? (this.map.get(key) as string) : null;
  }
  key(index: number): string | null {
    return Array.from(this.map.keys())[index] ?? null;
  }
  removeItem(key: string): void {
    this.map.delete(key);
  }
  setItem(key: string, value: string): void {
    this.map.set(key, String(value));
  }
}

if (typeof (globalThis as { localStorage?: Storage }).localStorage === 'undefined') {
  Object.defineProperty(globalThis, 'localStorage', {
    value: new MemoryStorage(),
    configurable: true,
    writable: true,
  });
}

let uidCounter = 0;
/** A uid no other test has used, so IndexedDB records never leak between tests. */
export function freshUid(prefix = 'user'): string {
  uidCounter += 1;
  return `${prefix}-${process.pid}-${uidCounter}`;
}
