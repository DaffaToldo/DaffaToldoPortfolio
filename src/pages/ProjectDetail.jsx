import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Lightbox from '../components/Lightbox';
import Reveal from '../components/Reveal';
import {
  formatProjectDisplayTitle,
  getOtherProjects,
  getProjectBySlug,
  normalizeYearLabel,
  parseMarkdownSections,
  site,
} from '../lib/content';

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);
  const otherProjects = getOtherProjects(slug);
  const [galleryIndex, setGalleryIndex] = useState(null);
  const otherTrackRef = useRef(null);
  const [otherIdx, setOtherIdx] = useState(0);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [slug]);

  useEffect(() => {
    if (project) {
      document.title = `${project.title} · ${site.name}`;
    } else {
      document.title = `Project not found · ${site.name}`;
    }
  }, [project]);

  if (!project) {
    return (
      <div className="spine-shell spine-page">
        <div className="hatch-band" aria-hidden="true" />
        <div className="panel">
          <div className="state-box">
            <h1 className="section-title">Project not found</h1>
            <p className="state-desc">
              The case study you opened does not exist or may have been renamed in /admin.
            </p>
            <Link to="/work" className="btn-primary">
              Back to works
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const backHref =
    project.category && project.category !== 'product'
      ? `/work?tab=${project.category}`
      : '/work';

  const sections = parseMarkdownSections(project.body);
  const galleryItems = (project.gallery || []).map((g) => ({
    image: g.image,
    title: g.caption || project.title,
  }));

  const typeLines = String(project.type || project.category || '')
    .split('·')
    .map((part) => part.trim())
    .filter(Boolean);

  const scrollOtherTo = (nextIdx) => {
    const clamped = Math.max(0, Math.min(otherProjects.length - 1, nextIdx));
    setOtherIdx(clamped);
    const track = otherTrackRef.current;
    if (!track) return;
    const child = track.children[clamped];
    if (child) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      child.scrollIntoView({
        behavior: reduced ? 'auto' : 'smooth',
        inline: 'start',
        block: 'nearest',
      });
    }
  };

  const handleOtherScroll = () => {
    const track = otherTrackRef.current;
    if (!track || !track.children.length) return;
    const width = track.children[0].getBoundingClientRect().width + 24;
    const idx = Math.round(track.scrollLeft / Math.max(width, 1));
    setOtherIdx(Math.max(0, Math.min(otherProjects.length - 1, idx)));
  };

  return (
    <article className="spine-shell spine-page">
      <div className="hatch-band" aria-hidden="true" />

      <Reveal as="section" className="panel">
        <div className="detail-panel-stack">
          <div className="detail-header">
            <Link to={backHref} className="back-link">
              <span aria-hidden="true">←</span>
              <span>Back to works</span>
            </Link>

            <h1 className="display-title">{formatProjectDisplayTitle(project)}</h1>

            {project.summary ? <p className="hero-subtitle">{project.summary}</p> : null}

            {project.links?.length > 0 ? (
              <div className="detail-links">
                {project.links.map((link, idx) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={idx === 0 ? 'btn-primary' : 'btn-secondary'}
                  >
                    <span>{link.label}</span>
                    <span className="ext-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                ))}
              </div>
            ) : null}
          </div>

          <div className="work-cover">
            <img
              src={project.cover}
              alt={`${project.title} cover`}
              width="1600"
              height="1200"
              fetchPriority="high"
              className="work-cover-img"
            />
          </div>

          <dl className="detail-meta-box">
            <div>
              <dt className="meta-label">Role</dt>
              <dd className="meta-value">{project.role || 'Product Designer'}</dd>
            </div>
            <div>
              <dt className="meta-label">Timeline</dt>
              <dd className="meta-value">{normalizeYearLabel(project.year) || '2026'}</dd>
            </div>
            <div>
              <dt className="meta-label">Project Type</dt>
              <dd className="meta-value">
                {typeLines.map((line) => (
                  <div key={line}>{line}</div>
                ))}
              </dd>
            </div>
            <div>
              <dt className="meta-label">Tools</dt>
              <dd className="meta-value">
                {project.tools?.length ? project.tools.join(', ') : 'Figma'}
              </dd>
            </div>
          </dl>

          {sections.length > 0 ? (
            <div className="detail-editorial-sections">
              {sections.map((sec, idx) =>
                sec.heading ? (
                  <section key={`${sec.heading}-${idx}`} className="editorial-row">
                    <h2 className="editorial-heading">{sec.heading}</h2>
                    <div
                      className="prose"
                      dangerouslySetInnerHTML={{ __html: sec.html }}
                    />
                  </section>
                ) : (
                  <div
                    key={`intro-${idx}`}
                    className="prose"
                    dangerouslySetInnerHTML={{ __html: sec.html }}
                  />
                ),
              )}
            </div>
          ) : null}

          {galleryItems.length > 0 ? (
            <div className="detail-gallery-v2">
              {galleryItems.map((item, idx) => {
                const isWide =
                  galleryItems.length === 1 ||
                  idx % 3 === 2 ||
                  (idx === galleryItems.length - 1 && idx % 3 === 0);
                return (
                  <figure
                    key={item.image}
                    className={`gallery-figure${isWide ? ' is-wide' : ''}`}
                  >
                    <button
                      type="button"
                      className="gallery-btn"
                      aria-label={`Enlarge ${item.title}`}
                      onClick={() => setGalleryIndex(idx)}
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        width="1600"
                        height="1200"
                        loading="lazy"
                        decoding="async"
                      />
                    </button>
                    {project.gallery[idx]?.caption ? (
                      <figcaption className="gallery-caption">
                        {project.gallery[idx].caption}
                      </figcaption>
                    ) : null}
                  </figure>
                );
              })}
            </div>
          ) : null}
        </div>
      </Reveal>

      {otherProjects.length > 0 ? (
        <>
          <div className="hatch-band" aria-hidden="true" />

          <Reveal as="section" className="panel" aria-labelledby="other-projects-heading">
            <div className="refs-head">
              <h2 id="other-projects-heading" className="section-title">
                Other Projects
              </h2>

              {otherProjects.length > 1 ? (
                <div className="refs-controls">
                  <button
                    type="button"
                    className="icon-square-btn"
                    aria-label="Previous project"
                    disabled={otherIdx === 0}
                    onClick={() => scrollOtherTo(otherIdx - 1)}
                  >
                    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                      <path
                        d="M12.5 15.833L6.667 10L12.5 4.167"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                  <button
                    type="button"
                    className="icon-square-btn"
                    aria-label="Next project"
                    disabled={otherIdx >= otherProjects.length - 1}
                    onClick={() => scrollOtherTo(otherIdx + 1)}
                  >
                    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                      <path
                        d="M7.5 4.167L13.333 10L7.5 15.833"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                </div>
              ) : null}
            </div>

            <div
              ref={otherTrackRef}
              className="other-projects-track"
              onScroll={handleOtherScroll}
            >
              {otherProjects.map((other) => (
                <Link
                  key={other.slug}
                  to={`/work/${other.slug}`}
                  className="other-project-card"
                >
                  <div className="other-project-thumb">
                    <img
                      src={other.cover}
                      alt={`${other.client || other.title} preview`}
                      width="1200"
                      height="750"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <p className="other-project-title">
                    {formatProjectDisplayTitle(other)}
                  </p>
                </Link>
              ))}
            </div>
          </Reveal>
        </>
      ) : null}

      <Lightbox
        items={galleryItems}
        index={galleryIndex}
        onClose={() => setGalleryIndex(null)}
        onChangeIndex={setGalleryIndex}
      />
    </article>
  );
}
