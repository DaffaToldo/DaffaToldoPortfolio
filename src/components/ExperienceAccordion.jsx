import { useState } from 'react';

function initialsOf(name = '') {
  const parts = String(name).trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

export function LogoBadge({ logo, logoMono, label }) {
  if (!logo && !logoMono) {
    return (
      <span className="logo-2state" aria-hidden="true">
        {initialsOf(label)}
      </span>
    );
  }
  const restSrc = logoMono || logo;
  const activeSrc = logo || logoMono;

  return (
    <span className="logo-2state" aria-hidden="true">
      <img src={restSrc} alt="" width="44" height="44" loading="lazy" />
      {activeSrc !== restSrc ? (
        <img
          src={activeSrc}
          alt=""
          width="44"
          height="44"
          loading="lazy"
          className="logo-img-on"
        />
      ) : null}
    </span>
  );
}

export default function ExperienceAccordion({ experiences = [] }) {
  const [openSlug, setOpenSlug] = useState(
    () => experiences.find((e) => e.slug === 'muatmuat')?.slug || experiences[0]?.slug || null,
  );

  if (!experiences.length) {
    return (
      <div className="state-box">
        <p className="state-title">No experience entries yet</p>
        <p className="state-desc">Add work history items in /admin under Work Experience.</p>
      </div>
    );
  }

  return (
    <div>
      <div className="subblock-head">
        <h2 className="subblock-title">Work experience</h2>
        <p className="subblock-desc">
          Product design, visual identity, and quality control across logistics and client teams.
        </p>
      </div>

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
                <LogoBadge
                  logo={item.logo}
                  logoMono={item.logoMono}
                  label={item.company}
                />

                <span className="exp-main">
                  <span className="exp-company">{item.company}</span>
                  <span className="exp-role">
                    {[item.role, item.location].filter(Boolean).join(' · ')}
                  </span>
                </span>

                <span className="exp-right">
                  {dateRange ? <span className="exp-dates">{dateRange}</span> : null}
                  <span className="exp-icon" aria-hidden="true">
                    <svg width="13" height="13" viewBox="0 0 12 12" fill="none">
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
