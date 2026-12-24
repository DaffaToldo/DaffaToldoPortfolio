import { useRef } from 'react';
import GreetingText from './GreetingText';
import Reveal from './Reveal';

export default function Hero({ site, introReady }) {
  const ctaRef = useRef(null);

  const handleMagneticMove = (event) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const el = ctaRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = (event.clientX - (rect.left + rect.width / 2)) * 0.14;
    const dy = (event.clientY - (rect.top + rect.height / 2)) * 0.18;
    el.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
  };

  const handleMagneticLeave = () => {
    if (ctaRef.current) {
      ctaRef.current.style.transform = '';
    }
  };

  const handleViewWork = (event) => {
    const target = document.getElementById('work');
    if (!target) return;
    event.preventDefault();
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    window.history.replaceState(null, '', '/#work');
  };

  return (
    <Reveal as="section" className="panel" aria-labelledby="hero-heading">
      <div className="hero-inner">
        <GreetingText
          text={site.greeting}
          autoPlayDelay={introReady ? 180 : null}
          settleColor="#030712"
          interactive
        />

        <h1 id="hero-heading" className="hero-headline">
          {site.headline}
        </h1>

        {site.subtitle ? <p className="hero-subtitle">{site.subtitle}</p> : null}

        <div className="hero-actions">
          <a
            ref={ctaRef}
            href="#work"
            className="btn-primary"
            onClick={handleViewWork}
            onPointerMove={handleMagneticMove}
            onPointerLeave={handleMagneticLeave}
          >
            <span>View My Work</span>
            <span className="btn-arrow" aria-hidden="true">
              ↓
            </span>
          </a>

          {site.showAvailability && site.availability ? (
            <p className="availability-status">
              <span className="availability-dot" aria-hidden="true" />
              <span>{site.availability}</span>
            </p>
          ) : null}
        </div>
      </div>
    </Reveal>
  );
}
