import { Link } from 'react-router-dom';
import { experiences } from '../lib/content';
import GreetingText from './GreetingText';
import Reveal from './Reveal';

const STACK_ORDER = ['git-solution', 'cmlabs', 'danaprospera', 'muatmuat', 'sogee'];

function getHeroCompanyBadges() {
  const bySlug = new Map(experiences.map((item) => [item.slug, item]));
  const ordered = STACK_ORDER.map((slug) => bySlug.get(slug)).filter(Boolean);
  if (ordered.length > 0) return ordered;

  const seen = new Set();
  return experiences.filter((item) => {
    if (!item.logo || seen.has(item.company)) return false;
    seen.add(item.company);
    return true;
  });
}

export default function Hero({ site, introReady }) {
  const companyBadges = getHeroCompanyBadges();
  const companyNames = companyBadges.map((c) => c.company).join(', ');
  const bioCopy = site.subtitle || site.headline;

  return (
    <Reveal as="section" className="panel" aria-labelledby="hero-heading">
      <div className="hero-inner">
        <div className="hero-top">
          {site.avatar ? (
            <div className="hero-avatar">
              <img
                src={site.avatar}
                alt={`Portrait of ${site.fullName || site.name}`}
                width="96"
                height="96"
                fetchPriority="high"
              />
            </div>
          ) : null}

          <div className="hero-copy">
            <h1 id="hero-heading" className="hero-h1">
              <GreetingText
                text={site.greeting}
                autoPlayDelay={introReady ? 180 : null}
                interactive
              />
            </h1>

            {bioCopy ? <p className="hero-subtitle">{bioCopy}</p> : null}
          </div>
        </div>

        <div className="hero-meta-row">
          {companyBadges.length > 0 ? (
            <Link
              to="/about#experience"
              className="company-stack-link"
              aria-label={`Previously worked with ${companyNames}. View work experience`}
              title={`Worked with ${companyNames}`}
            >
              <span className="company-stack" aria-hidden="true">
                {companyBadges.map((item) => (
                  <span key={item.slug} className="company-stack-item">
                    <img
                      src={item.logo || item.logoMono}
                      alt=""
                      width="32"
                      height="32"
                    />
                  </span>
                ))}
              </span>
            </Link>
          ) : null}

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
