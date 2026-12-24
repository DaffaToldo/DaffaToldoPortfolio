import { useEffect } from 'react';
import EducationList from '../components/EducationList';
import ExperienceAccordion from '../components/ExperienceAccordion';
import ReferencesCarousel from '../components/ReferencesCarousel';
import Reveal from '../components/Reveal';
import SkillGroups from '../components/SkillGroups';
import ToolGrid from '../components/ToolGrid';
import {
  educationEntries,
  experiences,
  references,
  renderMarkdown,
  site,
  skillGroups,
  toolGroups,
} from '../lib/content';

export default function About() {
  const storyHtml = renderMarkdown(site.aboutStory);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = `About · ${site.name}`;
  }, []);

  return (
    <div className="container page-stack">
      <article className="panel" aria-labelledby="about-page-heading">
        <Reveal>
          <div className="section-head">
            <h1 id="about-page-heading" className="section-title">
              About
            </h1>
          </div>

          {site.aboutPhoto ? (
            <div className="about-banner-wrap">
              <img
                src={site.aboutPhoto}
                alt={`Portrait of ${site.fullName || site.name}`}
                width="1356"
                height="442"
                fetchPriority="high"
                className="about-banner-img"
              />
            </div>
          ) : null}

          <div
            className="prose"
            dangerouslySetInnerHTML={{ __html: storyHtml }}
          />
        </Reveal>

        <hr className="panel-divider" />

        <Reveal delay={40}>
          <ExperienceAccordion experiences={experiences} />
        </Reveal>

        {educationEntries.length > 0 ? (
          <>
            <hr className="panel-divider" />
            <Reveal delay={60}>
              <EducationList entries={educationEntries} />
            </Reveal>
          </>
        ) : null}

        <hr className="panel-divider" />

        <Reveal delay={80}>
          <SkillGroups groups={skillGroups} />
        </Reveal>

        <div style={{ marginTop: '2rem' }}>
          <Reveal delay={100}>
            <ToolGrid groups={toolGroups} />
          </Reveal>
        </div>

        {references.length > 0 ? (
          <>
            <hr className="panel-divider" />
            <Reveal delay={120}>
              <ReferencesCarousel references={references} />
            </Reveal>
          </>
        ) : null}
      </article>
    </div>
  );
}
