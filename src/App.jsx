import { Component, useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import ClickParticles from './components/ClickParticles';
import Footer from './components/Footer';
import Nav from './components/Nav';
import Preloader from './components/Preloader';
import ResumeModal from './components/ResumeModal';
import { site } from './lib/content';
import About from './pages/About';
import Contact from './pages/Contact';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import ProjectDetail from './pages/ProjectDetail';
import Work from './pages/Work';

const THEME_KEY = 'dt_theme_v2';

function readInitialTheme() {
  if (typeof window === 'undefined') return 'light';
  try {
    const saved = window.localStorage.getItem(THEME_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // Ignore storage read restrictions.
  }
  return document.documentElement.getAttribute('data-theme') === 'dark'
    ? 'dark'
    : 'light';
}

class RouteErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="spine-shell spine-page">
          <div className="hatch-band" aria-hidden="true" />
          <div className="panel">
            <div className="state-box" role="alert">
              <h1 className="section-title">Could not load this view</h1>
              <p className="state-desc">
                Something failed while rendering this page. Reload the browser or return to the homepage.
              </p>
              <Link
                to="/"
                className="btn-primary"
                onClick={() => this.setState({ hasError: false })}
              >
                Return home
              </Link>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  const [theme, setTheme] = useState(readInitialTheme);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [introReady, setIntroReady] = useState(false);
  const resumeTriggerRef = useRef(null);
  const themeTimerRef = useRef(0);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      window.localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Ignore storage write restrictions.
    }
  }, [theme]);

  useEffect(() => {
    return () => {
      if (themeTimerRef.current) window.clearTimeout(themeTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }
    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });

    let rafId = 0;
    const raf = (time) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  const handleToggleTheme = useCallback(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduced) {
      root.classList.add('is-theme-transitioning');
      if (themeTimerRef.current) window.clearTimeout(themeTimerRef.current);
      themeTimerRef.current = window.setTimeout(() => {
        root.classList.remove('is-theme-transitioning');
      }, 480);
    }
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const handleOpenResume = useCallback(() => setResumeOpen(true), []);
  const handleCloseResume = useCallback(() => setResumeOpen(false), []);
  const handleIntroDone = useCallback(() => setIntroReady(true), []);

  return (
    <BrowserRouter>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Preloader
        greeting={site.preloaderGreeting || "Hi, I'm Daffa Toldo"}
        logo={site.logo}
        onDone={handleIntroDone}
      />

      <ClickParticles />

      <Nav
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onOpenResume={handleOpenResume}
        resumeOpen={resumeOpen}
        resumeTriggerRef={resumeTriggerRef}
      />

      <main id="main-content" tabIndex={-1}>
        <RouteErrorBoundary>
          <Routes>
            <Route path="/" element={<Home introReady={introReady} />} />
            <Route path="/work" element={<Work />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/work/:slug" element={<ProjectDetail />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </RouteErrorBoundary>
      </main>

      <Footer site={site} />

      <ResumeModal
        open={resumeOpen}
        onClose={handleCloseResume}
        resumes={site.resumes}
        triggerRef={resumeTriggerRef}
      />
    </BrowserRouter>
  );
}
