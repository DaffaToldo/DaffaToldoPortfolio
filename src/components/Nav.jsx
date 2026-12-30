import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Work', to: '/work' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

function SunIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="5" fill="currentColor" />
      <path
        d="M12 2.75V4.75M12 19.25V21.25M4.75 12H2.75M21.25 12H19.25M5.46 5.46L6.88 6.88M17.12 17.12L18.54 18.54M18.54 5.46L17.12 6.88M6.88 17.12L5.46 18.54"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M20.5 14.35A8.5 8.5 0 0 1 9.65 3.5a8.5 8.5 0 1 0 10.85 10.85Z"
        stroke="currentColor"
        strokeWidth="1.85"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Nav({
  theme = 'light',
  onToggleTheme,
  onOpenResume,
  resumeOpen,
  resumeTriggerRef,
}) {
  const location = useLocation();
  const [hidden, setHidden] = useState(false);
  const [mobileMenuPath, setMobileMenuPath] = useState(null);
  const headerRef = useRef(null);
  const menuBtnRef = useRef(null);

  const mobileOpen = mobileMenuPath === location.pathname;

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y < 120) {
        setHidden(false);
      } else if (y > lastY + 12) {
        setHidden(true);
      } else if (y < lastY - 8) {
        setHidden(false);
      }
      lastY = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setMobileMenuPath(null);
        menuBtnRef.current?.focus();
      }
    };
    const onPointerDown = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setMobileMenuPath(null);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onPointerDown);
    };
  }, [mobileOpen]);

  const isItemActive = (to) => {
    if (to === '/') return location.pathname === '/';
    if (to === '/work') {
      return location.pathname === '/work' || location.pathname.startsWith('/work/');
    }
    return location.pathname === to;
  };

  const handleHomeClick = (event) => {
    if (location.pathname === '/') {
      event.preventDefault();
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
      window.history.replaceState(null, '', '/');
    }
    setMobileMenuPath(null);
  };

  return (
    <header
      ref={headerRef}
      className={`site-header${hidden && !mobileOpen ? ' is-hidden' : ''}`}
    >
      <div className="spine-shell">
        <nav className="nav-bar" aria-label="Primary">
          <ul className="nav-links-desktop">
            {NAV_ITEMS.map((item) => {
              const active = isItemActive(item.to);
              return (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className={`nav-link${active ? ' is-active' : ''}`}
                    aria-current={active ? 'page' : undefined}
                    onClick={item.to === '/' ? handleHomeClick : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <button
            ref={menuBtnRef}
            type="button"
            className="nav-mobile-trigger"
            aria-expanded={mobileOpen}
            aria-controls="mobile-primary-nav"
            onClick={() =>
              setMobileMenuPath(mobileOpen ? null : location.pathname)
            }
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              {mobileOpen ? (
                <path
                  d="M4 4L14 14M14 4L4 14"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M2.75 5.25H15.25M2.75 9H15.25M2.75 12.75H15.25"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              )}
            </svg>
            <span>Menu</span>
          </button>

          <div className="nav-actions">
            <button
              type="button"
              className="icon-square-btn"
              aria-label={
                theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
              }
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              onClick={onToggleTheme}
            >
              {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
            </button>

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

        {mobileOpen ? (
          <div id="mobile-primary-nav" className="nav-mobile-sheet">
            {NAV_ITEMS.map((item) => {
              const active = isItemActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`nav-mobile-link${active ? ' is-active' : ''}`}
                  aria-current={active ? 'page' : undefined}
                  onClick={
                    item.to === '/'
                      ? handleHomeClick
                      : () => setMobileMenuPath(null)
                  }
                >
                  <span>{item.label}</span>
                  {active ? <span aria-hidden="true">•</span> : null}
                </Link>
              );
            })}
          </div>
        ) : null}
      </div>
    </header>
  );
}
