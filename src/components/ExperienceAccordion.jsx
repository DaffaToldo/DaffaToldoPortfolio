import { useState } from 'react';

function initialsOf(name = '') {
  const parts = String(name).trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

export default function ExperienceAccordion({ experiences = [] }) {
  const [openSlug, setOpenSlug] = useState(() => experiences[0]?.slug || null);

  if (!experiences.length) {
    return (
      <div className="state-box">
        <p className="state-title">No experience entries yet</p>
        <p className="state-desc">Add work history items in /admin under Experience.</p>
      </div>
    );
  }

  return (
    <div>
      <h3 className="subblock-title">Working experience</h3>
      <ul className="exp-list">
        {experiences.map((item) => {
          const isOpen = openSlug === item.slug;
          const panelId = `exp-panel-${item.slug}`;
          const dateRange = [item.start, item.end].filter(Boolean).join(' – ');

          return (
            <li key={item.slug} className={`exp-item${isOpen ? ' is-open' : ''}`}>
              <button
                type="button"
                className="exp-trigger"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenSlug(isOpen ? null : item.slug)}
              >
                <span className="exp-logo" aria-hidden="true">
                  {item.logo ? (
                    <img src={item.logo} alt="" width="38" height="38" loading="lazy" />
                  ) : (
                    initialsOf(item.company)
                  )}
                </span>

                <span className="exp-main">
                  <span className="exp-company">{item.company}</span>
                  <span className="exp-role">
                    {[item.role, item.location].filter(Boolean).join(' · ')}
                  </span>
                </span>

                <span className="exp-right">
                  {dateRange ? <span className="exp-dates">{dateRange}</span> : null}
                  <span className="exp-icon" aria-hidden="true">
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path
                        d="M6 2V10M2 6H10"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </span>
              </button>

              <div
                id={panelId}
                className="exp-panel"
                inert={!isOpen ? '' : undefined}
              >
                <div className="exp-panel-inner">
                  <div className="exp-panel-content">
                    {dateRange ? (
                      <p className="exp-dates-mobile">{dateRange}</p>
                    ) : null}
                    {item.bullets?.length > 0 ? (
                      <ul className="exp-bullets">
                        {item.bullets.map((bullet, idx) => (
                          <li key={idx}>{bullet}</li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
