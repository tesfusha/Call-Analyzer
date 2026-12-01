import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react';

export function AutoScrollText({
  text,
  className = '',
  title,
}: {
  text: string;
  className?: string;
  title?: string;
}) {
  const wrapRef = useRef<HTMLSpanElement>(null);
  const measureRef = useRef<HTMLSpanElement>(null);
  const [isOverflowing, setIsOverflowing] = useState(false);

  useLayoutEffect(() => {
    const wrapEl = wrapRef.current;
    const measureEl = measureRef.current;
    if (!wrapEl || !measureEl) return;

    const checkOverflow = () => {
      const textWidth = measureEl.getBoundingClientRect().width;
      const availableWidth = wrapEl.clientWidth;
      const next = textWidth > availableWidth + 1.5;
      setIsOverflowing((prev) => (prev === next ? prev : next));
    };

    checkOverflow();

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(checkOverflow);
      ro.observe(wrapEl);
      if (wrapEl.parentElement) {
        ro.observe(wrapEl.parentElement);
      }
    } else {
      window.addEventListener('resize', checkOverflow);
    }

    let cancelled = false;
    if (typeof document !== 'undefined' && document.fonts?.ready) {
      void document.fonts.ready.then(() => {
        if (!cancelled) checkOverflow();
      });
    }

    return () => {
      cancelled = true;
      ro?.disconnect();
      window.removeEventListener('resize', checkOverflow);
    };
  }, [text]);

  const durationSeconds = Math.min(18, Math.max(7, Math.round(text.length * 0.28)));

  return (
    <span
      ref={wrapRef}
      title={title ?? text}
      className={`relative block min-w-0 overflow-hidden ${
        isOverflowing ? 'flex-1 ca-name-ticker-mask' : 'max-w-full'
      }`}
    >
      <span
        ref={measureRef}
        aria-hidden="true"
        className={`pointer-events-none invisible absolute left-0 top-0 whitespace-nowrap ${className}`}
      >
        {text}
      </span>

      {isOverflowing ? (
        <span
          className="ca-name-ticker-track"
          style={{ '--ca-ticker-duration': `${durationSeconds}s` } as CSSProperties}
        >
          <span className={`whitespace-nowrap pl-1.5 pr-10 ${className}`}>{text}</span>
          <span
            aria-hidden="true"
            className={`ca-ticker-clone whitespace-nowrap pl-1.5 pr-10 ${className}`}
          >
            {text}
          </span>
        </span>
      ) : (
        <span className={`block whitespace-nowrap ${className}`}>{text}</span>
      )}
    </span>
  );
}
