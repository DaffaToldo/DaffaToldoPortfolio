import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Lightbox from '../components/Lightbox';
import Reveal from '../components/Reveal';
import {
  getNextProject,
  getProjectBySlug,
  renderMarkdown,
  site,
} from '../lib/content';

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);
  const nextProject = getNextProject(slug);
  const [galleryIndex, setGalleryIndex] = useState(null);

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
      <div className="container detail-page">
        <div className="panel state-box">
          <h1 className="detail-title">Project not found</h1>
          <p className="state-desc">
            The case study you opened does not exist or may have been renamed in /admin.
          </p>
          <Link to="/#work" className="btn-primary">
            Back to selected work
          </Link>
        </div>
      </div>
    );
  }

  const backHref =
    project.category && project.category !== 'product'
      ? `/?tab=${project.category}#work`
      : '/#work';

  const bodyHtml = renderMarkdown(project.body);
  const galleryItems = (project.gallery || []).map((g) => ({
    image: g.image,
    title: g.caption || project.title,
  }));

  return (
    <article className="container detail-page">
      <div className="detail-back-row">
        <Link to={backHref} className="back-link">
          <span aria-hidden="true">←</span>
          <span>Back to work</span>
        </Link>
      </div>

      <Reveal as="section" className="panel">
        <div className="detail-header">
          <p className="work-eyebrow">
            <span className="work-client">
              {[project.client, project.status].filter(Boolean).join(' · ')}
            </span>
            {project.year ? <span className="work-year">{project.year}</span> : null}
          </p>

          <h1 className="detail-title">{project.title}</h1>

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

        <div className="work-cover" style={{ marginTop: '1.5rem' }}>
          <img
            src={project.cover}
            alt={`${project.title} cover`}
            width="1600"
            height="1200"
            fetchPriority="high"
            className="work-cover-img"
          />
        </div>

        <dl className="detail-meta-grid" style={{ marginTop: '1.5rem' }}>
          <div>
            <dt className="meta-label">Role</dt>
            <dd className="meta-value">{project.role || 'Designer'}</dd>
          </div>
          <div>
            <dt className="meta-label">Timeline</dt>
            <dd className="meta-value">{project.year || '2026'}</dd>
          </div>
          <div>
            <dt className="meta-label">Discipline</dt>
            <dd className="meta-value">{project.type || project.category}</dd>
          </div>
          <div>
            <dt className="meta-label">Tools</dt>
            <dd className="meta-value">
              {project.tools?.length ? project.tools.join(', ') : 'Figma'}
            </dd>
          </div>
        </dl>

        {project.highlights?.length > 0 ? (
          <ul className="highlights-list" style={{ marginTop: '1.25rem' }}>
            {project.highlights.map((item) => (
              <li key={item} className="highlight-chip">
                {item}
              </li>
            ))}
          </ul>
        ) : null}

        {bodyHtml ? (
          <div
            className="prose"
            style={{ marginTop: '1.5rem' }}
            dangerouslySetInnerHTML={{ __html: bodyHtml }}
          />
        ) : null}

        {galleryItems.length > 0 ? (
          <div className="detail-gallery" style={{ marginTop: '1.75rem' }}>
            {galleryItems.map((item, idx) => (
              <figure key={item.image} className="gallery-figure">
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
            ))}
          </div>
        ) : null}
      </Reveal>

      {nextProject && nextProject.slug !== project.slug ? (
        <Link to={`/work/${nextProject.slug}`} className="next-project-card">
          <div>
            <p className="meta-label">Next project</p>
            <p className="work-title" style={{ marginTop: '0.2rem' }}>
              {nextProject.title}
            </p>
          </div>
          <span className="meta-value">{nextProject.client}</span>
        </Link>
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
