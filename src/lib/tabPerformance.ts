/**
 * Shared React.memo comparator for kept-alive main tab views.
 * - While a tab remains hidden (`!prev.isActive && !next.isActive`), skip re-renders
 *   completely so background context updates do not recalculate stats or diff hidden DOM trees.
 * - Transitions (`true -> false` or `false -> true`) and active updates shallow-compare props.
 */
export function areActiveTabPropsEqual<P extends { isActive: boolean }>(
  prev: Readonly<P>,
  next: Readonly<P>,
): boolean {
  if (!prev.isActive && !next.isActive) {
    return true;
  }
  if (prev.isActive !== next.isActive) {
    return false;
  }
  const prevKeys = Object.keys(prev) as Array<keyof P>;
  const nextKeys = Object.keys(next) as Array<keyof P>;
  if (prevKeys.length !== nextKeys.length) {
    return false;
  }
  for (let i = 0; i < prevKeys.length; i += 1) {
    const key = prevKeys[i];
    if (!Object.is(prev[key], next[key])) {
      return false;
    }
  }
  return true;
}
