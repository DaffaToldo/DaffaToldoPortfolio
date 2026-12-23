import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import AboutSection from '../components/AboutSection';
import Hero from '../components/Hero';
import WorkSection from '../components/WorkSection';
import {
  experiences,
  explorations,
  projects,
  references,
  site,
  skillGroups,
  tools,
} from '../lib/content';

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
    <div className="container page-stack">
      <Hero site={site} introReady={introReady} />
      <WorkSection
        projects={projects}
        explorations={explorations}
        socials={site.socials}
      />
      <AboutSection
        site={site}
        experiences={experiences}
        skillGroups={skillGroups}
        tools={tools}
        references={references}
      />
    </div>
  );
}
