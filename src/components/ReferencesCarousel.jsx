import { useRef, useState } from 'react';

function ChevronLeftIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M12.5 15.833L6.667 10L12.5 4.167"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChevronRightIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M7.5 4.167L13.333 10L7.5 15.833"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function ReferencesCarousel({ references = [], headingId }) {
  const trackRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);

  if (!references.length) return null;

  const scrollToCard = (nextIdx) => {
    const clamped = Math.max(0, Math.min(references.length - 1, nextIdx));
    setActiveIdx(clamped);
    const track = trackRef.current;
    if (!track) return;
    const child = track.children[clamped];
    if (child) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      child.scrollIntoView({
        behavior: reduced ? 'auto' : 'smooth',
        inline: 'start',
        block: 'nearest',
      });
    }
  };

  const handleTrackScroll = () => {
    const track = trackRef.current;
    if (!track || !track.children.length) return;
    const scrollLeft = track.scrollLeft;
    const width = track.children[0].getBoundingClientRect().width + 24;
    const idx = Math.round(scrollLeft / Math.max(width, 1));
    setActiveIdx(Math.max(0, Math.min(references.length - 1, idx)));
  };

  const handleCardTilt = (event) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(900px) rotateX(${(-py * 4).toFixed(2)}deg) rotateY(${(px * 5).toFixed(2)}deg)`;
  };

  const resetCardTilt = (event) => {
    event.currentTarget.style.transform = '';
  };

  return (
    <div>
      <div className="refs-head">
        <h2 id={headingId} className="subblock-title">
          From Co-Workers
        </h2>

        {references.length > 1 ? (
          <div className="refs-controls">
            <button
              type="button"
              className="icon-square-btn"
              aria-label="Previous reference"
              disabled={activeIdx === 0}
              onClick={() => scrollToCard(activeIdx - 1)}
            >
              <ChevronLeftIcon />
            </button>
            <button
              type="button"
              className="icon-square-btn"
              aria-label="Next reference"
              disabled={activeIdx === references.length - 1}
              onClick={() => scrollToCard(activeIdx + 1)}
            >
              <ChevronRightIcon />
            </button>
          </div>
        ) : null}
      </div>

      <div ref={trackRef} className="refs-track" onScroll={handleTrackScroll}>
        {references.map((ref) => (
          <blockquote
            key={ref.slug || ref.name}
            className="ref-card"
            onPointerMove={handleCardTilt}
            onPointerLeave={resetCardTilt}
          >
            <p className="ref-quote">“{ref.quote}”</p>
            <span className="ref-watermark" aria-hidden="true">
              “
            </span>
            <footer className="ref-author">
              {ref.photo ? (
                <img
                  src={ref.photo}
                  alt={ref.name}
                  width="36"
                  height="36"
                  loading="lazy"
                  className="ref-avatar"
                />
              ) : null}
              <div>
                <p className="ref-name">
                  {ref.linkedin ? (
                    <a
                      href={ref.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="email-address"
                      style={{ minHeight: 'auto', fontSize: 'inherit' }}
                    >
                      {ref.name}
                    </a>
                  ) : (
                    ref.name
                  )}
                </p>
                <p className="ref-meta">
                  {[ref.role, ref.company].filter(Boolean).join(' · ')}
                </p>
              </div>
            </footer>
          </blockquote>
        ))}
      </div>
    </div>
  );
}
