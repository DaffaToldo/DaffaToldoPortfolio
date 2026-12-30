import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Hero from '../components/Hero';
import ReferencesCarousel from '../components/ReferencesCarousel';
import Reveal from '../components/Reveal';
import WorkSection from '../components/WorkSection';
import { explorations, projects, references, site } from '../lib/content';

export default function Home({ introReady }) {
  const location = useLocation();

  useEffect(() => {
    document.title = site.seoTitle || 'Daffa Toldo';
  }, []);

  useEffect(() => {
    if (!location.hash) return undefined;
    const id = location.hash.replace('#', '');
    const timer = window.setTimeout(() => {
      const target = document.getElementById(id);
      if (target) {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
      }
    }, 60);
    return () => window.clearTimeout(timer);
  }, [location.hash]);

  return (
    <div className="spine-shell spine-page">
      <div className="hatch-band" aria-hidden="true" />

      <Hero site={site} introReady={introReady} />

      <div className="hatch-band" aria-hidden="true" />

      <WorkSection
        projects={projects}
        explorations={explorations}
        socials={site.socials}
        showSeeAll
        limitExplorations={6}
      />

      {references.length > 0 ? (
        <>
          <div className="hatch-band" aria-hidden="true" />
          <Reveal as="section" className="panel" aria-labelledby="home-refs-heading">
            <ReferencesCarousel
              references={references}
              headingId="home-refs-heading"
            />
          </Reveal>
        </>
      ) : null}
    </div>
  );
}
