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

  return (
    <footer className="spine-shell spine-page" aria-label="Footer">
      {!isContactPage ? (
        <>
          <div className="hatch-band" aria-hidden="true" />
          <Reveal
            as="section"
            className="panel contact-cta-panel"
            aria-labelledby="footer-cta-heading"
          >
            {site.footerEyebrow ? (
              <p className="contact-cta-eyebrow">{site.footerEyebrow}</p>
            ) : null}

            <h2 id="footer-cta-heading">
              <Link to="/contact" className="contact-cta-heading">
                {site.footerHeading}
              </Link>
            </h2>

            <CopyEmail email={site.email} showComposeLink />
          </Reveal>
        </>
      ) : null}

      <div className="hatch-band" aria-hidden="true" />

      <div className="panel colophon-bar">
        <div className="footer-copy">
          <p>© 2026 {site.name || 'Daffa Toldo'} ·</p>
          {site.footerNote ? <p>{site.footerNote} ·</p> : null}
          {site.location ? <p>{site.location}</p> : null}
        </div>

        <button
          type="button"
          className="icon-square-btn"
          aria-label="Back to top"
          title="Back to top"
          onClick={handleBackToTop}
        >
          <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path
              d="M4.167 12.5L10 6.667L15.833 12.5"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </footer>
  );
}
