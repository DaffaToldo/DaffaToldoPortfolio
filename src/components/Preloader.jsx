import { useCallback, useEffect, useRef, useState } from 'react';
import GreetingText from './GreetingText';

const SESSION_KEY = 'dt_intro_seen_v1';

const BURST_SHAPES = [
  { kind: 'circle', color: '#1677FF', dx: -52, dy: -36 },
  { kind: 'square', color: '#E6A800', dx: 54, dy: -30 },
  { kind: 'triangle', color: '#22804F', dx: -46, dy: 40 },
  { kind: 'cross', color: '#E54D2E', dx: 50, dy: 38 },
];

function buildBlobPath(cx, cy, baseR, progress, layerIdx) {
  const points = 32;
  const coords = [];
  for (let i = 0; i < points; i += 1) {
    const a = (i / points) * Math.PI * 2;
    const wave =
      Math.sin(3 * a + 3.2 * progress + 0.4 * layerIdx) * 0.16 * (1 - progress * 0.55) +
      Math.cos(5 * a - 2.4 * progress) * 0.08 * (1 - progress * 0.55);
    const r = Math.max(0, baseR * (1 + wave));
    const x = cx + Math.cos(a) * r;
    const y = cy + Math.sin(a) * r;
    coords.push([x, y]);
  }
  if (!coords.length) return '';
  let d = `M ${coords[0][0].toFixed(1)} ${coords[0][1].toFixed(1)}`;
  for (let i = 1; i < coords.length; i += 1) {
    d += ` L ${coords[i][0].toFixed(1)} ${coords[i][1].toFixed(1)}`;
  }
  return `${d} Z`;
}

function shouldSkipInitially() {
  if (typeof window === 'undefined') return true;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true;
  try {
    return window.sessionStorage.getItem(SESSION_KEY) === '1';
  } catch {
    return false;
  }
}

export default function Preloader({
  greeting = "Hi, I'm Daffa.",
  logo = '/uploads/brand/logo.svg',
  onDone,
}) {
  const [active, setActive] = useState(() => !shouldSkipInitially());
  const [exiting, setExiting] = useState(false);
  const markRef = useRef(null);
  const shapeRefs = useRef([]);
  const pathRefs = useRef([]);
  const rafRef = useRef(0);

  const finish = useCallback(() => {
    if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    try {
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Ignore storage failures in private browsing modes.
    }
    setExiting(true);
    window.setTimeout(() => {
      setActive(false);
      onDone?.();
    }, 150);
  }, [onDone]);

  useEffect(() => {
    if (!active) {
      onDone?.();
      return undefined;
    }

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        finish();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    const mark = markRef.current;
    if (mark && typeof mark.animate === 'function') {
      mark.animate(
        [
          { opacity: 0, transform: 'translateY(38px) scaleX(0.5) scaleY(0.5)', offset: 0 },
          { opacity: 1, transform: 'translateY(-24px) scaleX(0.86) scaleY(1.16)', offset: 0.34 },
          { opacity: 1, transform: 'translateY(-18px) scaleX(0.98) scaleY(1.02)', offset: 0.48 },
          { opacity: 1, transform: 'translateY(0px) scaleX(1.13) scaleY(0.88)', offset: 0.64 },
          { opacity: 1, transform: 'translateY(-7px) scaleX(0.96) scaleY(1.04)', offset: 0.78 },
          { opacity: 1, transform: 'translateY(0px) scaleX(1.03) scaleY(0.97)', offset: 0.9 },
          { opacity: 1, transform: 'translateY(0px) scaleX(1) scaleY(1)', offset: 1 },
        ],
        {
          duration: 1020,
          delay: 70,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          fill: 'forwards',
        },
      );
    }

    shapeRefs.current.forEach((el, idx) => {
      if (!el || typeof el.animate !== 'function') return;
      const cfg = BURST_SHAPES[idx];
      el.animate(
        [
          { opacity: 0, transform: 'translate(0px, 0px) scale(0.2) rotate(-25deg)' },
          {
            opacity: 1,
            transform: `translate(${cfg.dx}px, ${cfg.dy}px) scale(1.1) rotate(8deg)`,
            offset: 0.52,
          },
          {
            opacity: 0,
            transform: `translate(${(cfg.dx * 1.35).toFixed(0)}px, ${(cfg.dy * 1.35).toFixed(0)}px) scale(0.4) rotate(28deg)`,
          },
        ],
        {
          duration: 560,
          delay: 640 + idx * 35,
          easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
          fill: 'forwards',
        },
      );
    });

    const start = performance.now();
    const spillStart = 960;
    const spillDuration = 820;

    const tick = (now) => {
      const elapsed = now - start;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const maxR = Math.hypot(vw, vh) * 0.68;

      [0, 1, 2].forEach((layer) => {
        const pathEl = pathRefs.current[layer];
        if (!pathEl) return;
        const local = (elapsed - (spillStart + layer * 75)) / spillDuration;
        if (local <= 0) {
          pathEl.setAttribute('d', '');
          return;
        }
        const t = Math.min(1, local);
        const eased = t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
        pathEl.setAttribute('d', buildBlobPath(vw / 2, vh / 2, maxR * eased, eased, layer));
      });

      if (elapsed < spillStart + spillDuration + 190) {
        rafRef.current = window.requestAnimationFrame(tick);
      } else {
        finish();
      }
    };

    rafRef.current = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, [active, finish, onDone]);

  if (!active) return null;

  return (
    <div
      className={`preloader${exiting ? ' is-exiting' : ''}`}
      role="region"
      aria-label="Loading introduction"
    >
      <svg className="preloader-spill" aria-hidden="true">
        <path ref={(el) => { pathRefs.current[0] = el; }} fill="#E6E9EF" />
        <path ref={(el) => { pathRefs.current[1] = el; }} fill="#F1F3F7" />
        <path ref={(el) => { pathRefs.current[2] = el; }} fill="#FFFFFF" />
      </svg>

      <div className="preloader-center">
        <div className="preloader-mark-wrap" aria-hidden="true">
          {BURST_SHAPES.map((item, idx) => (
            <svg
              key={item.kind}
              ref={(el) => {
                shapeRefs.current[idx] = el;
              }}
              viewBox="0 0 14 14"
              className="preloader-burst-shape"
            >
              {item.kind === 'circle' ? <circle cx="7" cy="7" r="5.5" fill={item.color} /> : null}
              {item.kind === 'square' ? (
                <rect x="2" y="2" width="10" height="10" rx="2.5" fill={item.color} />
              ) : null}
              {item.kind === 'triangle' ? (
                <polygon points="7,1.5 12.5,12 1.5,12" fill={item.color} />
              ) : null}
              {item.kind === 'cross' ? (
                <path
                  d="M3 3L11 11M11 3L3 11"
                  stroke={item.color}
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              ) : null}
            </svg>
          ))}
          <div ref={markRef} className="preloader-mark">
            <img src={logo} alt="" width="72" height="72" />
          </div>
        </div>

        <GreetingText
          text={greeting}
          autoPlayDelay={660}
          interactive={false}
          settleColor="#030712"
          className="preloader-title"
        />
      </div>

      <button type="button" className="preloader-skip" onClick={finish}>
        Skip intro
      </button>
    </div>
  );
}
