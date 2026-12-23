import { useLocation, useNavigate } from 'react-router-dom';
import CopyEmail from './CopyEmail';
import Reveal from './Reveal';

export default function Footer({ site, onOpenResume }) {
  const location = useLocation();
  const navigate = useNavigate();

  const handleSectionLink = (event, id) => {
    if (location.pathname === '/') {
      const target = document.getElementById(id);
      if (target) {
        event.preventDefault();
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
        window.history.replaceState(null, '', `/#${id}`);
      }
      return;
    }
    event.preventDefault();
    navigate(`/#${id}`);
  };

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
    <footer id="contact" className="site-footer" aria-labelledby="contact-heading">
      <div className="container">
        <Reveal className="footer-top">
          <div className="footer-cta-block">
            {site.footerEyebrow ? (
              <p className="footer-eyebrow">{site.footerEyebrow}</p>
            ) : null}

            <h2 id="contact-heading">
              <a
                href={`mailto:${site.email}`}
                className="footer-heading-link"
              >
                <span>{site.footerHeading}</span>
              </a>
            </h2>

            <CopyEmail email={site.email} />
          </div>

          <div className="footer-cols">
            {site.socials?.length > 0 ? (
              <div>
                <p className="footer-col-title">Elsewhere</p>
                <ul className="footer-list">
                  {site.socials.map((item) => (
                    <li key={item.label}>
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="footer-link"
                      >
                        <span>{item.label}</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <div>
              <p className="footer-col-title">Site</p>
              <ul className="footer-list">
                <li>
                  <a
                    href="/#work"
                    className="footer-link"
                    onClick={(e) => handleSectionLink(e, 'work')}
                  >
                    Work
                  </a>
                </li>
                <li>
                  <a
                    href="/#about"
                    className="footer-link"
                    onClick={(e) => handleSectionLink(e, 'about')}
                  >
                    About
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    className="footer-link"
                    onClick={onOpenResume}
                  >
                    Resume
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </Reveal>

        <div className="footer-bottom">
          <p className="footer-copy">{colophonParts.join(' · ')}</p>
          <button
            type="button"
            className="back-top-btn"
            onClick={handleBackToTop}
          >
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
