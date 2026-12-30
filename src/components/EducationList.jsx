import { LogoBadge } from './ExperienceAccordion';

export default function EducationList({ entries = [] }) {
  if (!entries.length) return null;

  return (
    <div>
      <div className="subblock-head">
        <h2 className="subblock-title">Education &amp; Bootcamp</h2>
      </div>

      <ul className="exp-list">
        {entries.map((item) => (
          <li key={item.slug} className="exp-item edu-item">
            <div className="edu-row">
              <LogoBadge
                logo={item.logo}
                logoMono={item.logoMono}
                label={item.institution}
              />

              <div className="exp-main">
                <p className="exp-company">{item.institution}</p>
                <p className="exp-role">
                  {[item.program, item.location].filter(Boolean).join(' · ')}
                </p>
              </div>

              {item.period ? (
                <span className="exp-dates" style={{ display: 'inline' }}>
                  {item.period.replace(/\s*[\u2013\u2014-]\s*/g, ' - ')}
                </span>
              ) : null}
            </div>

            {item.bullets?.length > 0 ? (
              <div className="exp-panel-content">
                <ul className="exp-bullets">
                  {item.bullets.map((bullet, idx) => (
                    <li key={idx}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ) : null}
          </li>
        ))}
      </ul>
    </div>
  );
}
