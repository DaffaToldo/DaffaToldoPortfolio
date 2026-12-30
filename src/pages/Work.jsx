import { useEffect } from 'react';
import WorkSection from '../components/WorkSection';
import { explorations, projects, site } from '../lib/content';

export default function Work() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = `Work · ${site.name}`;
  }, []);

  return (
    <div className="spine-shell spine-page">
      <div className="hatch-band" aria-hidden="true" />

      <WorkSection
        projects={projects}
        explorations={explorations}
        socials={site.socials}
        showSeeAll={false}
        isPageHeading
      />
    </div>
  );
}
