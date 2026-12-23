import { useEffect, useRef } from 'react';

const COLORS = ['#1677FF', '#E6A800', '#248252', '#E54D2E'];
const KINDS = ['circle', 'square', 'triangle', 'cross'];
const MAX_ACTIVE = 28;

function createParticleSvg(kind, color, size) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 12 12');
  svg.setAttribute('width', String(size));
  svg.setAttribute('height', String(size));
  svg.classList.add('click-particle');

  if (kind === 'circle') {
    const c = document.createElementNS(ns, 'circle');
    c.setAttribute('cx', '6');
    c.setAttribute('cy', '6');
    c.setAttribute('r', '5');
    c.setAttribute('fill', color);
    svg.appendChild(c);
  } else if (kind === 'square') {
    const r = document.createElementNS(ns, 'rect');
    r.setAttribute('x', '1.5');
    r.setAttribute('y', '1.5');
    r.setAttribute('width', '9');
    r.setAttribute('height', '9');
    r.setAttribute('rx', '2');
    r.setAttribute('fill', color);
    svg.appendChild(r);
  } else if (kind === 'triangle') {
    const p = document.createElementNS(ns, 'polygon');
    p.setAttribute('points', '6,1 11,10.5 1,10.5');
    p.setAttribute('fill', color);
    svg.appendChild(p);
  } else {
    const path = document.createElementNS(ns, 'path');
    path.setAttribute('d', 'M2.5 2.5L9.5 9.5M9.5 2.5L2.5 9.5');
    path.setAttribute('stroke', color);
    path.setAttribute('stroke-width', '2.3');
    path.setAttribute('stroke-linecap', 'round');
    svg.appendChild(path);
  }
  return svg;
}

export default function ClickParticles() {
  const layerRef = useRef(null);

  useEffect(() => {
    const layer = layerRef.current;
    if (!layer) return undefined;

    const onPointerDown = (event) => {
      if (event.pointerType && event.pointerType !== 'mouse') return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const count = 7;
      for (let i = 0; i < count; i += 1) {
        if (layer.childElementCount >= MAX_ACTIVE) break;

        const size = 6 + Math.round(Math.random() * 4);
        const kind = KINDS[(i + Math.floor(Math.random() * 2)) % KINDS.length];
        const color = COLORS[i % COLORS.length];
        const node = createParticleSvg(kind, color, size);
        layer.appendChild(node);

        const angle = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.45;
        const dist = 20 + Math.random() * 22;
        const x0 = event.clientX - size / 2;
        const y0 = event.clientY - size / 2;
        const x1 = x0 + Math.cos(angle) * dist;
        const y1 = y0 + Math.sin(angle) * dist;
        const rot = (Math.random() - 0.5) * 110;

        if (typeof node.animate === 'function') {
          const anim = node.animate(
            [
              {
                opacity: 1,
                transform: `translate(${x0.toFixed(1)}px, ${y0.toFixed(1)}px) scale(0.4) rotate(0deg)`,
              },
              {
                opacity: 0.95,
                transform: `translate(${((x0 + x1) / 2).toFixed(1)}px, ${((y0 + y1) / 2).toFixed(1)}px) scale(1) rotate(${(rot * 0.5).toFixed(0)}deg)`,
                offset: 0.45,
              },
              {
                opacity: 0,
                transform: `translate(${x1.toFixed(1)}px, ${y1.toFixed(1)}px) scale(0.35) rotate(${rot.toFixed(0)}deg)`,
              },
            ],
            {
              duration: 460,
              easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
            },
          );
          anim.onfinish = () => node.remove();
        } else {
          node.remove();
        }
      }
    };

    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    return () => window.removeEventListener('pointerdown', onPointerDown);
  }, []);

  return <div ref={layerRef} className="particle-layer" aria-hidden="true" />;
}
