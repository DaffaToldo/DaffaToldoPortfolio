import { useState } from 'react';
import ExplorationModal from './ExplorationModal';
import Reveal from './Reveal';

export default function ExplorationGrid({ explorations = [], dribbbleUrl }) {
  const [selected, setSelected] = useState(null);

  if (!explorations.length) return null;

  return (
    <div className="explorations-block">
      <div className="explorations-head">
        <div>
          <h3 className="subblock-title">UI explorations</h3>
          <p className="explorations-sub">
            Interface studies produced with Sogee (50+ concepts, 1.5M+ views on Dribbble).
          </p>
        </div>

        {dribbbleUrl ? (
          <a
            href={dribbbleUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            <span>View on Dribbble</span>
            <span className="ext-arrow" aria-hidden="true">
              ↗
            </span>
          </a>
        ) : null}
      </div>

      <div className="explorations-grid">
        {explorations.map((shot, idx) => {
          const slideCount = shot.slides?.length || 1;
          return (
            <Reveal key={shot.slug || shot.title} delay={Math.min(idx * 35, 210)}>
              <button
                type="button"
                className="shot-btn"
                onClick={() => setSelected(shot)}
                aria-label={`Open preview of ${shot.title}${slideCount > 1 ? ` (${slideCount} slides)` : ''}`}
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
                  {slideCount > 1 ? (
                    <span className="shot-badge" aria-hidden="true">
                      1/{slideCount}
                    </span>
                  ) : null}
                </span>
                <span className="shot-title">{shot.title}</span>
              </button>
            </Reveal>
          );
        })}
      </div>

      <ExplorationModal
        key={selected?.slug || 'closed'}
        exploration={selected}
        onClose={() => setSelected(null)}
      />
    </div>
  );
}
