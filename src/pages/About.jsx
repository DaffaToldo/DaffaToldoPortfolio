import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import EducationList from '../components/EducationList';
import ExperienceAccordion from '../components/ExperienceAccordion';
import ReferencesCarousel from '../components/ReferencesCarousel';
import Reveal from '../components/Reveal';
import SkillGroups from '../components/SkillGroups';
import ToolGrid from '../components/ToolGrid';
import {
  aboutMediaItems,
  educationEntries,
  experiences,
  isVideoAsset,
  references,
  renderMarkdown,
  site,
  skillGroups,
  toolGroups,
} from '../lib/content';

function AboutMediaTile({ item, index, ownerName }) {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const isVideo = isVideoAsset(item.file);
  const label = item.caption || `${ownerName} moment ${index + 1}`;

  useEffect(() => {
    if (!isVideo) return undefined;
    const videoEl = videoRef.current;
    if (!videoEl) return undefined;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduced) {
      const p = videoEl.play();
      if (p && typeof p.then === 'function') {
        p.then(() => setPlaying(true)).catch(() => setPlaying(false));
      }
    }
    return undefined;
  }, [isVideo]);

  const toggleVideo = () => {
    const videoEl = videoRef.current;
    if (!videoEl) return;
    if (videoEl.paused) {
      videoEl.play();
      setPlaying(true);
    } else {
      videoEl.pause();
      setPlaying(false);
    }
  };

  return (
    <div className="about-media-tile">
      {isVideo ? (
        <>
          <video
            ref={videoRef}
            src={item.file}
            poster={item.poster || undefined}
            width="640"
            height="442"
            muted
            loop
            playsInline
            preload="metadata"
            aria-label={label}
          />
          <button
            type="button"
            className="video-pause-btn"
            aria-label={playing ? `Pause video: ${label}` : `Play video: ${label}`}
            title={playing ? 'Pause video' : 'Play video'}
            onClick={toggleVideo}
          >
            {playing ? (
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <rect x="3" y="2.5" width="2.6" height="9" rx="0.8" fill="currentColor" />
                <rect x="8.4" y="2.5" width="2.6" height="9" rx="0.8" fill="currentColor" />
              </svg>
            ) : (
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M3.5 2.4L11.5 7L3.5 11.6V2.4Z" fill="currentColor" />
              </svg>
            )}
          </button>
        </>
      ) : (
        <img
          src={item.file}
          alt={label}
          width="640"
          height="442"
          fetchPriority={index === 0 ? 'high' : undefined}
          loading={index === 0 ? undefined : 'lazy'}
          decoding={index === 0 ? 'sync' : 'async'}
        />
      )}
    </div>
  );
}

export default function About() {
  const location = useLocation();
  const storyHtml = renderMarkdown(site.aboutStory);

  useEffect(() => {
    document.title = `About · ${site.name}`;
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const timer = window.setTimeout(() => {
        const target = document.getElementById(id);
        if (target) {
          const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
        }
      }, 60);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
    return undefined;
  }, [location.hash]);

  const topMedia = aboutMediaItems.slice(0, 3);
  const botMedia = aboutMediaItems.slice(3, 5);

  return (
    <div className="spine-shell spine-page">
      <div className="hatch-band" aria-hidden="true" />

      <section className="panel" aria-labelledby="about-page-heading">
        <Reveal>
          <div className="about-panel-stack">
            <h1 id="about-page-heading" className="section-title">
              About
            </h1>

            {aboutMediaItems.length > 0 ? (
              <div className="about-media-bento">
                <div className={`about-bento-row-top count-${topMedia.length}`}>
                  {topMedia.map((item, idx) => (
                    <AboutMediaTile
                      key={`${item.file}-${idx}`}
                      item={item}
                      index={idx}
                      ownerName={site.name}
                    />
                  ))}
                </div>
                {botMedia.length > 0 ? (
                  <div className={`about-bento-row-bot count-${botMedia.length}`}>
                    {botMedia.map((item, idx) => (
                      <AboutMediaTile
                        key={`${item.file}-${idx + 3}`}
                        item={item}
                        index={idx + 3}
                        ownerName={site.name}
                      />
                    ))}
                  </div>
                ) : null}
              </div>
            ) : site.aboutPhoto ? (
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
          </div>
        </Reveal>
      </section>

      <div className="hatch-band" aria-hidden="true" />

      <section className="panel" aria-label="Career and education">
        <div className="career-panel-stack">
          <Reveal delay={40}>
            <ExperienceAccordion experiences={experiences} />
          </Reveal>

          {educationEntries.length > 0 ? (
            <Reveal delay={70}>
              <EducationList entries={educationEntries} />
            </Reveal>
          ) : null}
        </div>
      </section>

      <div className="hatch-band" aria-hidden="true" />

      <section className="panel" aria-label="Skills and tools">
        <div className="skills-tools-stack">
          <Reveal delay={80}>
            <SkillGroups groups={skillGroups} />
          </Reveal>

          <Reveal delay={100}>
            <ToolGrid groups={toolGroups} />
          </Reveal>
        </div>
      </section>

      {references.length > 0 ? (
        <>
          <div className="hatch-band" aria-hidden="true" />
          <Reveal as="section" className="panel" aria-labelledby="about-refs-heading">
            <ReferencesCarousel
              references={references}
              headingId="about-refs-heading"
            />
          </Reveal>
        </>
      ) : null}
    </div>
  );
}
