import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const NAV_ITEMS = [
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export default function Nav({ onOpenResume, resumeOpen, resumeTriggerRef }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [hidden, setHidden] = useState(false);
  const [activeId, setActiveId] = useState('');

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

  useEffect(() => {
    if (location.pathname !== '/') return undefined;
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (!sections.length || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] },
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [location.pathname]);

  const currentSection = location.pathname.startsWith('/work/') ? 'work' : activeId;

  const handleSectionClick = (event, id) => {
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

  const handleHomeClick = (event) => {
    if (location.pathname === '/') {
      event.preventDefault();
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
      window.history.replaceState(null, '', '/');
    }
  };

  return (
    <header className={`site-header${hidden ? ' is-hidden' : ''}`}>
      <div className="container">
        <nav className="nav-bar" aria-label="Primary">
          <a
            href="/"
            className="brand-mark"
            aria-label="Daffa Toldo, home"
            onClick={handleHomeClick}
          >
            <span className="brand-mark-tile" aria-hidden="true">
              dt
            </span>
          </a>

          <ul className="nav-links">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`/#${item.id}`}
                  className={`nav-link${currentSection === item.id ? ' is-active' : ''}`}
                  aria-current={currentSection === item.id ? 'true' : undefined}
                  onClick={(e) => handleSectionClick(e, item.id)}
                >
                  {item.label}
                </a>
              </li>
            ))}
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
