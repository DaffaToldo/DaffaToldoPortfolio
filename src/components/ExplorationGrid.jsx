import { useState } from 'react';
import ExplorationModal from './ExplorationModal';
import Reveal from './Reveal';

export default function ExplorationGrid({
  explorations = [],
  dribbbleUrl,
  limit = null,
}) {
  const [selected, setSelected] = useState(null);

  if (!explorations.length) {
    return (
      <div className="state-box">
        <p className="state-title">No UI explorations added yet</p>
        <p className="state-desc">
          Upload exploration shots in /admin under UI Explorations to display them here.
        </p>
      </div>
    );
  }

  const visibleShots =
    typeof limit === 'number' && limit > 0 ? explorations.slice(0, limit) : explorations;

  return (
    <div className="explorations-v2">
      <div className="explorations-grid-2col">
        {visibleShots.map((shot, idx) => {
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

      {dribbbleUrl ? (
        <div className="dribbble-footer-row">
          <a
            href={dribbbleUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="dribbble-footer-link"
          >
            <span>All explorations on Dribbble</span>
            <span className="icon-square-btn" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
                <path
                  d="M5.833 14.167L14.167 5.833M14.167 5.833H7.5M14.167 5.833V12.5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </a>
        </div>
      ) : null}

      <ExplorationModal
        key={selected?.slug || 'closed'}
        exploration={selected}
        onClose={() => setSelected(null)}
      />
    </div>
  );
}
