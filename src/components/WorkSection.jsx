import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { WORK_CATEGORIES } from '../lib/content';
import ExplorationGrid from './ExplorationGrid';
import ProjectCard from './ProjectCard';
import Reveal from './Reveal';

const VALID_TABS = new Set(WORK_CATEGORIES.map((c) => c.id));

export default function WorkSection({ projects = [], explorations = [], socials = [] }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const listRef = useRef(null);
  const tabRefs = useRef([]);
  const [pillStyle, setPillStyle] = useState(null);

  const rawTab = searchParams.get('tab');
  const activeTab = VALID_TABS.has(rawTab) ? rawTab : 'product';

  const measurePill = useCallback(() => {
    const idx = WORK_CATEGORIES.findIndex((c) => c.id === activeTab);
    const btn = tabRefs.current[idx];
    if (!btn) return;
    setPillStyle({
      width: `${btn.offsetWidth}px`,
      height: `${btn.offsetHeight}px`,
      transform: `translate(${btn.offsetLeft}px, ${btn.offsetTop}px)`,
    });
  }, [activeTab]);

  useLayoutEffect(() => {
    measurePill();
  }, [measurePill]);

  useEffect(() => {
    const node = listRef.current;
    if (!node || typeof ResizeObserver === 'undefined') return undefined;
    const ro = new ResizeObserver(() => measurePill());
    ro.observe(node);
    return () => ro.disconnect();
  }, [measurePill]);

  const selectTab = (tabId) => {
    const next = new URLSearchParams(searchParams);
    if (tabId === 'product') {
      next.delete('tab');
    } else {
      next.set('tab', tabId);
    }
    setSearchParams(next, { replace: true, preventScrollReset: true });
  };

  const handleTabKeyDown = (event, index) => {
    const count = WORK_CATEGORIES.length;
    let nextIdx = null;
    if (event.key === 'ArrowRight') nextIdx = (index + 1) % count;
    if (event.key === 'ArrowLeft') nextIdx = (index - 1 + count) % count;
    if (event.key === 'Home') nextIdx = 0;
    if (event.key === 'End') nextIdx = count - 1;

    if (nextIdx !== null) {
      event.preventDefault();
      const targetCat = WORK_CATEGORIES[nextIdx];
      selectTab(targetCat.id);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  const filtered = projects.filter((p) => p.category === activeTab);
  const dribbble = socials.find((s) => /dribbble/i.test(s.label))?.url;

  return (
    <Reveal as="section" id="work" className="panel" aria-labelledby="work-heading">
      <div className="section-head">
        <h2 id="work-heading" className="section-title">
          Selected work
        </h2>

        <div
          ref={listRef}
          className="tablist"
          role="tablist"
          aria-label="Work categories"
        >
          {pillStyle ? (
            <span className="tab-pill-indicator" style={pillStyle} aria-hidden="true" />
          ) : null}
          {WORK_CATEGORIES.map((cat, idx) => {
            const selected = activeTab === cat.id;
            const count = projects.filter((p) => p.category === cat.id).length;
            return (
              <button
                key={cat.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                id={`tab-${cat.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`panel-${cat.id}`}
                tabIndex={selected ? 0 : -1}
                className="tab-btn"
                onClick={() => selectTab(cat.id)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
              >
                <span>{cat.label}</span>
                <span className="tab-count">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div
        id={`panel-${activeTab}`}
        role="tabpanel"
        aria-labelledby={`tab-${activeTab}`}
      >
        {filtered.length === 0 ? (
          <div className="state-box">
            <p className="state-title">No projects in this tab yet</p>
            <p className="state-desc">
              Add a project under this category in /admin, or switch back to Product work.
            </p>
            {activeTab !== 'product' ? (
              <button
                type="button"
                className="btn-secondary"
                onClick={() => selectTab('product')}
              >
                Show Product work
              </button>
            ) : null}
          </div>
        ) : (
          <div className="work-list">
            {filtered.map((project, idx) => (
              <ProjectCard
                key={project.slug}
                project={project}
                priority={activeTab === 'product' && idx === 0}
                delay={idx * 55}
              />
            ))}
          </div>
        )}

        {activeTab === 'product' ? (
          <ExplorationGrid explorations={explorations} dribbbleUrl={dribbble} />
        ) : null}
      </div>
    </Reveal>
  );
}
