import { type CSSProperties, useEffect, useId, useMemo, useState } from 'react';
import {
  buildMilestoneCardDisplayModel,
  formatAnimatedMilestoneCounter,
  parseAnimatedMilestoneLabel,
  type MilestoneCardRenderOptions,
} from '@/src/lib/milestoneShare';

const CARD_SIZE = 1080;
const RING_RADIUS = 178;
const RING_CIRCUMFERENCE = Number((2 * Math.PI * RING_RADIUS).toFixed(2)); // 1118.41
const RING_DELAY_MS = 150;
const RING_DURATION_MS = 700;
const TOTAL_SETTLE_MS = 950;

const RADAR_RINGS = [
  { radius: 250, delayMs: 0 },
  { radius: 340, delayMs: 120 },
  { radius: 440, delayMs: 240 },
] as const;

const SANS_FONT = 'system-ui, -apple-system, "Segoe UI", sans-serif';
const MONO_FONT = 'ui-monospace, SFMono-Regular, Menlo, monospace';

function fitSvgFontSize(text: string, baseSize: number, maxWidth: number, avgCharRatio = 0.56): number {
  const cleanLen = Math.max(1, text.length);
  const estimatedWidth = cleanLen * baseSize * avgCharRatio;
  if (estimatedWidth <= maxWidth) return baseSize;
  return Math.max(16, Math.floor((maxWidth / estimatedWidth) * baseSize));
}

export function MilestoneShareCardPreview({
  options,
  animationKey,
  forceStatic = false,
  reducedMotion = false,
  ariaLabel,
}: {
  options: MilestoneCardRenderOptions;
  animationKey: string;
  forceStatic?: boolean;
  reducedMotion?: boolean;
  ariaLabel: string;
}) {
  const uid = useId().replace(/:/g, '');
  const model = useMemo(() => buildMilestoneCardDisplayModel(options), [options]);
  const parsedCounter = useMemo(
    () => parseAnimatedMilestoneLabel(model.medallionMain),
    [model.medallionMain],
  );

  const immediateStatic = forceStatic || reducedMotion;
  const [settled, setSettled] = useState(immediateStatic);
  const [displayCounter, setDisplayCounter] = useState(() =>
    immediateStatic || !parsedCounter.isNumeric
      ? model.medallionMain
      : formatAnimatedMilestoneCounter(parsedCounter, 0),
  );

  useEffect(() => {
    if (immediateStatic) {
      setSettled(true);
      setDisplayCounter(model.medallionMain);
      return;
    }

    setSettled(false);
    setDisplayCounter(
      parsedCounter.isNumeric
        ? formatAnimatedMilestoneCounter(parsedCounter, 0)
        : model.medallionMain,
    );

    const settleTimer = window.setTimeout(() => {
      setSettled(true);
      setDisplayCounter(model.medallionMain);
    }, TOTAL_SETTLE_MS);

    let rafId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime - RING_DELAY_MS;
      if (elapsed <= 0) {
        if (parsedCounter.isNumeric) {
          setDisplayCounter(formatAnimatedMilestoneCounter(parsedCounter, 0));
        }
        rafId = window.requestAnimationFrame(tick);
        return;
      }

      const progress = Math.min(1, elapsed / RING_DURATION_MS);
      setDisplayCounter(formatAnimatedMilestoneCounter(parsedCounter, progress));
      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    if (parsedCounter.isNumeric) {
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      window.clearTimeout(settleTimer);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [animationKey, immediateStatic, parsedCounter, model.medallionMain]);

  const isLockedStatic = immediateStatic || settled;
  const titleFontSize = fitSvgFontSize(model.milestoneTitle, 50, CARD_SIZE - 140, 0.56);
  const primaryFontSize = fitSvgFontSize(model.primaryLabel, 34, CARD_SIZE - 180, 0.54);
  const tagFontSize = fitSvgFontSize(model.tagLabel, 24, CARD_SIZE - 180, 0.52);
  const colWidth = (CARD_SIZE - 176) / 3;

  const bgGradId = `${uid}-bg`;
  const glowGradId = `${uid}-glow`;
  const ringGradId = `${uid}-ring`;

  return (
    <div
      key={animationKey}
      data-milestone-card-preview="true"
      data-static={isLockedStatic ? 'true' : 'false'}
      className={`w-full max-w-[260px] sm:max-w-[300px] aspect-square select-none ${
        isLockedStatic ? 'ca-ms-static' : ''
      }`}
    >
      <div className="ca-ms-card-enter w-full h-full">
        <svg
          viewBox={`0 0 ${CARD_SIZE} ${CARD_SIZE}`}
          role="img"
          aria-label={ariaLabel}
          className="w-full h-full block"
          style={
            {
              '--ca-ms-ring-circ': String(RING_CIRCUMFERENCE),
            } as CSSProperties
          }
        >
          <defs>
            <linearGradient id={bgGradId} x1="0" y1="0" x2={CARD_SIZE} y2={CARD_SIZE} gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#08246B" />
              <stop offset="55%" stopColor="#0D1B3E" />
              <stop offset="100%" stopColor="#111214" />
            </linearGradient>

            <radialGradient id={glowGradId} cx="540" cy="435" r="390" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="rgba(255, 106, 0, 0.36)" />
              <stop offset="60%" stopColor="rgba(255, 106, 0, 0.10)" />
              <stop offset="100%" stopColor="rgba(255, 106, 0, 0)" />
            </radialGradient>

            <linearGradient id={ringGradId} x1="360" y1="235" x2="720" y2="595" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor={model.ringGradientStart} />
              <stop offset="100%" stopColor={model.ringGradientEnd} />
            </linearGradient>
          </defs>

          {/* Deep Navy to Carbon Background */}
          <rect x="0" y="0" width={CARD_SIZE} height={CARD_SIZE} fill={`url(#${bgGradId})`} />

          {/* Warm Orange Medallion Glow (pulses subtly on ring completion, settles to 0.78 -> 0.28 alpha) */}
          <circle
            cx="540"
            cy="435"
            r="390"
            fill={`url(#${glowGradId})`}
            className="ca-ms-ring-glow"
          />

          {/* Concentric Radar Rings (staggered 0ms / 120ms / 240ms outward wave) */}
          <g fill="none" stroke="rgba(255, 255, 255, 0.16)" strokeWidth="2">
            {RADAR_RINGS.map((ring) => (
              <circle
                key={ring.radius}
                cx="540"
                cy="435"
                r={ring.radius}
                className="ca-ms-radar-ring"
                style={{ '--ca-ms-delay': `${ring.delayMs}ms` } as CSSProperties}
              />
            ))}
          </g>

          {/* Outer Hairline Frame */}
          <rect
            x="44"
            y="44"
            width={CARD_SIZE - 88}
            height={CARD_SIZE - 88}
            rx="42"
            fill="none"
            stroke="rgba(255, 255, 255, 0.14)"
            strokeWidth="2"
          />

          {/* Top Header: App Name + EAT/EC Date */}
          <g>
            <rect x="88" y="92" width="14" height="42" rx="7" fill="#FF6A00" />
            <text
              x="120"
              y="113"
              fill="#FFFFFF"
              fontFamily={SANS_FONT}
              fontWeight="700"
              fontSize="32"
              dominantBaseline="central"
              textAnchor="start"
            >
              {model.appName}
            </text>
            <text
              x={CARD_SIZE - 88}
              y="113"
              fill="rgba(255, 255, 255, 0.72)"
              fontFamily={MONO_FONT}
              fontWeight="600"
              fontSize="24"
              dominantBaseline="central"
              textAnchor="end"
            >
              {model.headerDateLabel}
            </text>
          </g>

          {/* Central Milestone Medallion */}
          <g>
            {/* Subtle base ring track */}
            <circle
              cx="540"
              cy="415"
              r={RING_RADIUS}
              fill="none"
              stroke="rgba(255, 255, 255, 0.08)"
              strokeWidth={model.isSpecial ? 16 : 14}
            />

            {/* Animated Orange Streak Progress Ring (draws clockwise from 12 o'clock over 700ms after 150ms delay) */}
            <g transform="rotate(-90 540 415)">
              <circle
                cx="540"
                cy="415"
                r={RING_RADIUS}
                fill="none"
                stroke={`url(#${ringGradId})`}
                strokeWidth={model.isSpecial ? 16 : 14}
                strokeLinecap="round"
                className="ca-ms-ring-progress"
              />
            </g>

            {/* Dark inner medallion disc */}
            <circle cx="540" cy="415" r="162" fill="rgba(17, 18, 20, 0.78)" />

            {/* Animated Count-Up Milestone Value */}
            <text
              x="540"
              y="403"
              fill="#FFFFFF"
              fontFamily={MONO_FONT}
              fontWeight="800"
              fontSize={model.medallionFontSize}
              dominantBaseline="central"
              textAnchor="middle"
            >
              {isLockedStatic ? model.medallionMain : displayCounter}
            </text>

            {/* Medallion Sub-Label */}
            <text
              x="540"
              y="493"
              fill={model.accentPrimary}
              fontFamily={SANS_FONT}
              fontWeight="700"
              fontSize="24"
              dominantBaseline="central"
              textAnchor="middle"
            >
              {model.medallionSubLabel}
            </text>
          </g>

          {/* Staggered Text Sequence (80ms steps: 260ms, 340ms, 420ms) */}
          <g className="ca-ms-stagger" style={{ '--ca-ms-delay': '260ms' } as CSSProperties}>
            <text
              x="540"
              y="668"
              fill={model.isSpecial ? '#FDE68A' : '#FFFFFF'}
              fontFamily={SANS_FONT}
              fontWeight="800"
              fontSize={titleFontSize}
              dominantBaseline="central"
              textAnchor="middle"
            >
              {model.milestoneTitle}
            </text>
          </g>

          <g className="ca-ms-stagger" style={{ '--ca-ms-delay': '340ms' } as CSSProperties}>
            <text
              x="540"
              y="734"
              fill="rgba(255, 255, 255, 0.92)"
              fontFamily={SANS_FONT}
              fontWeight="600"
              fontSize={primaryFontSize}
              dominantBaseline="central"
              textAnchor="middle"
            >
              {model.primaryLabel}
            </text>
          </g>

          <g className="ca-ms-stagger" style={{ '--ca-ms-delay': '420ms' } as CSSProperties}>
            <text
              x="540"
              y="782"
              fill="rgba(255, 255, 255, 0.6)"
              fontFamily={SANS_FONT}
              fontWeight="500"
              fontSize={tagFontSize}
              dominantBaseline="central"
              textAnchor="middle"
            >
              {model.tagLabel}
            </text>
          </g>

          {/* Staggered Bottom 3-Column Stats Bar (500ms delay = +80ms) */}
          <g className="ca-ms-stagger" style={{ '--ca-ms-delay': '500ms' } as CSSProperties}>
            <rect
              x="88"
              y="856"
              width={CARD_SIZE - 176}
              height="128"
              rx="28"
              fill="rgba(255, 255, 255, 0.06)"
              stroke={model.isSpecial ? 'rgba(245, 158, 11, 0.35)' : 'rgba(255, 255, 255, 0.14)'}
              strokeWidth="1.5"
            />
            {model.stats.map((stat, idx) => {
              const sx = 88 + colWidth * idx + colWidth / 2;
              const valSize = fitSvgFontSize(stat.value, 30, colWidth - 24, 0.6);
              const labelSize = fitSvgFontSize(stat.label, 21, colWidth - 24, 0.54);
              return (
                <g key={idx}>
                  {idx > 0 && (
                    <line
                      x1={88 + colWidth * idx}
                      y1="882"
                      x2={88 + colWidth * idx}
                      y2="958"
                      stroke="rgba(255, 255, 255, 0.12)"
                      strokeWidth="1.5"
                    />
                  )}
                  <text
                    x={sx}
                    y="902"
                    fill={stat.accent ? model.accentPrimary : '#FFFFFF'}
                    fontFamily={MONO_FONT}
                    fontWeight="700"
                    fontSize={valSize}
                    dominantBaseline="central"
                    textAnchor="middle"
                  >
                    {stat.value}
                  </text>
                  <text
                    x={sx}
                    y="942"
                    fill="rgba(255, 255, 255, 0.65)"
                    fontFamily={SANS_FONT}
                    fontWeight="500"
                    fontSize={labelSize}
                    dominantBaseline="central"
                    textAnchor="middle"
                  >
                    {stat.label}
                  </text>
                </g>
              );
            })}
          </g>
        </svg>
      </div>
    </div>
  );
}
