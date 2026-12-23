import { renderMarkdown } from '../lib/content';
import ExperienceAccordion from './ExperienceAccordion';
import ReferencesCarousel from './ReferencesCarousel';
import Reveal from './Reveal';
import SkillGroups from './SkillGroups';
import ToolGrid from './ToolGrid';

export default function AboutSection({
  site,
  experiences = [],
  skillGroups = [],
  tools = [],
  references = [],
}) {
  const storyHtml = renderMarkdown(site.aboutStory);
  const isPlaceholderPhoto =
    !site.aboutPhoto || site.aboutPhoto.includes('avatar-default.svg');

  return (
    <Reveal as="section" id="about" className="panel" aria-labelledby="about-heading">
      <div className="section-head">
        <h2 id="about-heading" className="section-title">
          About
        </h2>
      </div>

      <div className="about-stack">
        <div className="about-lead">
          <figure className="about-photo-wrap">
            <img
              src={site.aboutPhoto}
              alt={
                isPlaceholderPhoto
                  ? 'Placeholder portrait silhouette'
                  : `Portrait of ${site.fullName || site.name}`
              }
              width="136"
              height="136"
              loading="lazy"
              decoding="async"
              className="about-photo"
            />
            {isPlaceholderPhoto ? (
              <figcaption className="about-photo-note">
                Placeholder portrait (swap in /admin)
              </figcaption>
            ) : null}
          </figure>

          <div
            className="prose"
            dangerouslySetInnerHTML={{ __html: storyHtml }}
          />
        </div>

        <Reveal delay={60}>
          <ExperienceAccordion experiences={experiences} />
        </Reveal>

        <Reveal delay={90}>
          <SkillGroups groups={skillGroups} />
        </Reveal>

        <Reveal delay={120}>
          <ToolGrid tools={tools} />
        </Reveal>

        {references.length > 0 ? (
          <Reveal delay={140}>
            <ReferencesCarousel references={references} />
          </Reveal>
        ) : null}
      </div>
    </Reveal>
  );
}
