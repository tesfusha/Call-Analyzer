import { useEffect, useRef, type RefObject } from 'react';

const DEFAULT_IGNORE_SELECTOR =
  '[data-ca-portal-menu="true"], [role="listbox"], [role="dialog"]';

/**
 * Collapses an expanded accordion, filter panel, or drawer whenever the user
 * taps or clicks anywhere outside `containerRef`.
 * Ignores interactions inside portaled menus (`CustomSelect`, pickers) and
 * dialogs so controls inside an expanded card stay open while in use.
 */
export function useOutsideCollapse(
  containerRef: RefObject<HTMLElement | null>,
  isOpen: boolean,
  onCollapse: () => void,
  ignoreSelector: string = DEFAULT_IGNORE_SELECTOR,
) {
  const onCollapseRef = useRef(onCollapse);
  onCollapseRef.current = onCollapse;

  useEffect(() => {
    if (!isOpen || typeof document === 'undefined') return;

    const handlePointerDown = (event: PointerEvent) => {
      if (event.button > 0) return;
      const container = containerRef.current;
      if (!container) return;

      const target = event.target;
      if (!(target instanceof Node)) return;
      if (container.contains(target)) return;

      if (
        ignoreSelector &&
        target instanceof Element &&
        target.closest(ignoreSelector)
      ) {
        return;
      }

      onCollapseRef.current();
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onCollapseRef.current();
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [containerRef, isOpen, ignoreSelector]);
}
