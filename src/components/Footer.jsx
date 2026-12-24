import { Link, useLocation } from 'react-router-dom';
import CopyEmail from './CopyEmail';
import Reveal from './Reveal';

export default function Footer({ site }) {
  const location = useLocation();
  const isContactPage = location.pathname === '/contact';

  const handleBackToTop = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  };

  const colophonParts = [
    `© 2026 ${site.name || 'Daffa Toldo'}`,
    site.footerNote,
    site.location,
  ].filter(Boolean);

  return (
    <footer className="container site-footer-wrap" aria-label="Footer">
      {!isContactPage ? (
        <Reveal as="section" className="panel contact-cta-panel" aria-labelledby="footer-cta-heading">
          {site.footerEyebrow ? (
            <p className="mono-eyebrow">{site.footerEyebrow}</p>
          ) : null}

          <h2 id="footer-cta-heading">
            <Link to="/contact" className="contact-cta-heading">
              {site.footerHeading}
            </Link>
          </h2>

          <div className="contact-cta-meta">
            <CopyEmail email={site.email} />

            {site.socials?.length > 0 ? (
              <ul className="social-inline-list" aria-label="Social links">
                {site.socials.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-link"
                    >
                      <span>{item.label}</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </Reveal>
      ) : null}

      <div className="colophon-bar">
        <p className="footer-copy">{colophonParts.join(' · ')}</p>
        <button
          type="button"
          className="back-top-btn"
          aria-label="Back to top"
          title="Back to top"
          onClick={handleBackToTop}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M8 13V3M8 3L3.5 7.5M8 3L12.5 7.5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </footer>
  );
}
