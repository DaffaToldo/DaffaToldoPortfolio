import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { formatProjectDisplayTitle } from '../lib/content';
import Reveal from './Reveal';

function SendArrowIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M5.833 14.167L14.167 5.833M14.167 5.833H7.5M14.167 5.833V12.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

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

  const displayTitle = formatProjectDisplayTitle(project);

  return (
    <Reveal as="article" className="work-card-v2" delay={delay}>
      <Link
        to={`/work/${project.slug}`}
        className="work-card-v2-link"
        onPointerMove={handlePointerMove}
      >
        <div className="work-card-main">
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
            <div className="work-title-row">
              <h3 className="work-title">{displayTitle}</h3>
              <span className="icon-square-btn work-arrow-mobile" aria-hidden="true">
                <SendArrowIcon />
              </span>
            </div>

            {project.summary ? <p className="work-summary">{project.summary}</p> : null}
          </div>
        </div>

        <span className="work-arrow-tile" aria-hidden="true">
          <SendArrowIcon />
        </span>
      </Link>
    </Reveal>
  );
}
