import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Nav({
  logo = '/uploads/brand/logo.svg',
  onOpenResume,
  resumeOpen,
  resumeTriggerRef,
}) {
  const location = useLocation();
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y < 120) {
        setHidden(false);
      } else if (y > lastY + 10) {
        setHidden(true);
      } else if (y < lastY - 8) {
        setHidden(false);
      }
      lastY = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isWorkActive =
    location.pathname === '/' || location.pathname.startsWith('/work/');
  const isAboutActive = location.pathname === '/about';
  const isContactActive = location.pathname === '/contact';

  const handleHomeClick = (event) => {
    if (location.pathname === '/') {
      event.preventDefault();
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
      window.history.replaceState(null, '', '/');
    }
  };

  const handleWorkClick = (event) => {
    if (location.pathname === '/') {
      const target = document.getElementById('work');
      if (target) {
        event.preventDefault();
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
        window.history.replaceState(null, '', '/#work');
      }
    }
  };

  return (
    <header className={`site-header${hidden ? ' is-hidden' : ''}`}>
      <div className="container">
        <nav className="nav-bar" aria-label="Primary">
          <Link
            to="/"
            className="brand-mark"
            aria-label="Daffa Toldo, home"
            onClick={handleHomeClick}
          >
            <img src={logo} alt="" width="46" height="46" />
          </Link>

          <ul className="nav-links">
            <li>
              <Link
                to="/#work"
                className={`nav-link${isWorkActive ? ' is-active' : ''}`}
                aria-current={isWorkActive ? 'page' : undefined}
                onClick={handleWorkClick}
              >
                Work
              </Link>
            </li>
            <li>
              <Link
                to="/about"
                className={`nav-link${isAboutActive ? ' is-active' : ''}`}
                aria-current={isAboutActive ? 'page' : undefined}
              >
                About
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                className={`nav-link${isContactActive ? ' is-active' : ''}`}
                aria-current={isContactActive ? 'page' : undefined}
              >
                Contact
              </Link>
            </li>
          </ul>

          <div className="nav-cta-wrap">
            <button
              ref={resumeTriggerRef}
              type="button"
              className="btn-resume"
              aria-haspopup="dialog"
              aria-expanded={resumeOpen}
              onClick={onOpenResume}
            >
              Resume
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
