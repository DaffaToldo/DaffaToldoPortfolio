import { useState } from 'react';
import Lightbox from './Lightbox';
import Reveal from './Reveal';

export default function ExplorationGrid({ explorations = [], dribbbleUrl }) {
  const [activeIndex, setActiveIndex] = useState(null);

  if (!explorations.length) return null;

  return (
    <div className="explorations-block">
      <div className="explorations-head">
        <div>
          <h3 className="section-title">UI explorations</h3>
          <p className="explorations-sub">
            Interface studies produced with Sogee (50+ concepts, 1.5M+ views on Dribbble).
          </p>
        </div>

        {dribbbleUrl ? (
          <a
            href={dribbbleUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
          >
            <span>More on Dribbble</span>
            <span aria-hidden="true">↗</span>
          </a>
        ) : null}
      </div>

      <div className="explorations-grid">
        {explorations.map((shot, idx) => (
          <Reveal key={shot.slug || shot.title} delay={Math.min(idx * 35, 210)}>
            <button
              type="button"
              className="shot-btn"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Open preview of ${shot.title}`}
            >
              <span className="shot-frame">
                <img
                  src={shot.image}
                  alt={shot.title}
                  width="1400"
                  height="1050"
                  loading="lazy"
                  decoding="async"
                  className="shot-img"
                />
              </span>
              <span className="shot-title">{shot.title}</span>
            </button>
          </Reveal>
        ))}
      </div>

      <Lightbox
        items={explorations}
        index={activeIndex}
        onClose={() => setActiveIndex(null)}
        onChangeIndex={setActiveIndex}
      />
    </div>
  );
}
