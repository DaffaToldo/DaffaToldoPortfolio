import { useRef } from 'react';
import { Link } from 'react-router-dom';
import Reveal from './Reveal';

export default function ProjectCard({ project, priority = false, delay = 0 }) {
  const coverRef = useRef(null);

  const handlePointerMove = (event) => {
    const el = coverRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty('--spot-x', `${x.toFixed(1)}%`);
    el.style.setProperty('--spot-y', `${y.toFixed(1)}%`);
  };

  const metaItems = [project.type, project.role].filter(Boolean);

  return (
    <Reveal as="article" className="work-card" delay={delay}>
      <Link
        to={`/work/${project.slug}`}
        className="work-card-link"
        onPointerMove={handlePointerMove}
      >
        <div ref={coverRef} className="work-cover">
          <img
            src={project.cover}
            alt={`${project.client || project.title} preview`}
            width="1600"
            height="1200"
            className="work-cover-img"
            fetchPriority={priority ? 'high' : undefined}
            loading={priority ? undefined : 'lazy'}
            decoding={priority ? 'sync' : 'async'}
          />
        </div>

        <div className="work-body">
          <div className="work-eyebrow">
            <span className="work-client">
              {[project.client, project.status].filter(Boolean).join(' · ')}
            </span>
            {project.year ? <span className="work-year">{project.year}</span> : null}
          </div>

          <h3 className="work-title">{project.title}</h3>

          {project.summary ? <p className="work-summary">{project.summary}</p> : null}

          {metaItems.length > 0 ? (
            <p className="work-meta">{metaItems.join(' · ')}</p>
          ) : null}
        </div>
      </Link>
    </Reveal>
  );
}
