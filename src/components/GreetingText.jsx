import { useCallback, useEffect, useRef } from 'react';

const MOTIF = [
  { color: '#1677FF', kind: 'circle' },
  { color: '#E6A800', kind: 'square' },
  { color: '#248252', kind: 'triangle' },
  { color: '#E54D2E', kind: 'cross' },
];

function ShapeGlyph({ kind, color }) {
  if (kind === 'circle') {
    return (
      <svg viewBox="0 0 12 12" aria-hidden="true">
        <circle cx="6" cy="6" r="5" fill={color} />
      </svg>
    );
  }
  if (kind === 'square') {
    return (
      <svg viewBox="0 0 12 12" aria-hidden="true">
        <rect x="1.5" y="1.5" width="9" height="9" rx="2.2" fill={color} />
      </svg>
    );
  }
  if (kind === 'triangle') {
    return (
      <svg viewBox="0 0 12 12" aria-hidden="true">
        <polygon points="6,1 11,10.5 1,10.5" fill={color} />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 12 12" aria-hidden="true">
      <path
        d="M2.5 2.5L9.5 9.5M9.5 2.5L2.5 9.5"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function playGreetingDance(rootEl, { stagger = 34 } = {}) {
  if (!rootEl || typeof window === 'undefined') return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const computedSettle = window.getComputedStyle(rootEl).color || 'currentColor';
  const cells = rootEl.querySelectorAll('[data-gcell]');
  let nonSpaceIdx = 0;

  cells.forEach((cell) => {
    const ch = cell.getAttribute('data-char') || '';
    if (!ch.trim()) return;

    const idx = nonSpaceIdx++;
    const motif = MOTIF[idx % MOTIF.length];
    const nextMotif = MOTIF[(idx + 1) % MOTIF.length];
    const delay = idx * stagger;

    const shape = cell.querySelector('.greeting-shape');
    const glyph = cell.querySelector('.greeting-glyph');

    if (shape && typeof shape.animate === 'function') {
      shape.animate(
        [
          { opacity: 0, transform: 'translateY(10px) scale(0.1) rotate(-20deg)' },
          { opacity: 1, transform: 'translateY(-4px) scale(1.1) rotate(0deg)', offset: 0.5 },
          { opacity: 0, transform: 'translateY(-10px) scale(1.65) rotate(14deg)' },
        ],
        {
          duration: 360,
          delay,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          fill: 'none',
        },
      );
    }

    if (glyph && typeof glyph.animate === 'function') {
      glyph.animate(
        [
          { transform: 'translateY(0) scale(1)', color: computedSettle, offset: 0 },
          { transform: 'translateY(10px) scale(0.75)', color: motif.color, offset: 0.22 },
          { transform: 'translateY(-6px) scale(1.06)', color: motif.color, offset: 0.52 },
          { transform: 'translateY(1px) scale(0.98)', color: nextMotif.color, offset: 0.78 },
          { transform: 'translateY(0) scale(1)', color: computedSettle, offset: 1 },
        ],
        {
          duration: 620,
          delay: delay + 110,
          easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
          fill: 'none',
        },
      );
    }
  });
}

export default function GreetingText({
  text,
  autoPlayDelay = 250,
  interactive = true,
  className = '',
}) {
  const rootRef = useRef(null);
  const chars = Array.from(text || '');

  const trigger = useCallback(() => {
    playGreetingDance(rootRef.current, { stagger: 32 });
  }, []);

  useEffect(() => {
    if (autoPlayDelay === null) return undefined;
    const timer = window.setTimeout(trigger, autoPlayDelay);
    return () => window.clearTimeout(timer);
  }, [autoPlayDelay, trigger]);

  const inner = (
    <span ref={rootRef} className="greeting-chars" aria-hidden="true">
      {chars.map((ch, i) => {
        const motif = MOTIF[i % MOTIF.length];
        return (
          <span key={`${i}-${ch}`} className="greeting-cell" data-gcell="1" data-char={ch}>
            {ch.trim() ? (
              <span className="greeting-shape">
                <ShapeGlyph kind={motif.kind} color={motif.color} />
              </span>
            ) : null}
            <span className="greeting-glyph">{ch}</span>
          </span>
        );
      })}
    </span>
  );

  if (!interactive) {
    return (
      <p className={className}>
        <span className="sr-only">{text}</span>
        {inner}
      </p>
    );
  }

  return (
    <button
      type="button"
      className={`greeting-replay${className ? ` ${className}` : ''}`}
      aria-label={`${text} Replay greeting animation`}
      title="Replay greeting"
      onClick={trigger}
    >
      {inner}
    </button>
  );
}
