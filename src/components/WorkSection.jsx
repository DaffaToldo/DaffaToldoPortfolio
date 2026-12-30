import { useRef } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { groupProjectsByYear, WORK_CATEGORIES } from '../lib/content';
import ExplorationGrid from './ExplorationGrid';
import ProjectCard from './ProjectCard';
import Reveal from './Reveal';

const VALID_TABS = new Set(WORK_CATEGORIES.map((c) => c.id));

export default function WorkSection({
  projects = [],
  explorations = [],
  socials = [],
  showSeeAll = true,
  limitExplorations = null,
  isPageHeading = false,
}) {
  const [searchParams, setSearchParams] = useSearchParams();
  const tabRefs = useRef([]);

  const rawTab = searchParams.get('tab');
  const activeTab = VALID_TABS.has(rawTab) ? rawTab : 'product';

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
  const yearGroups = groupProjectsByYear(filtered);
  const dribbble = socials.find((s) => /dribbble/i.test(s.label))?.url;
  const HeadingTag = isPageHeading ? 'h1' : 'h2';
  const seeAllHref = activeTab === 'product' ? '/work' : `/work?tab=${activeTab}`;

  return (
    <Reveal as="section" id="work" className="panel" aria-labelledby="work-heading">
      <div className="works-header-stack">
        <div className="section-head">
          <HeadingTag id="work-heading" className="section-title">
            My Works
          </HeadingTag>

          {showSeeAll ? (
            <Link to={seeAllHref} className="btn-secondary">
              See all
            </Link>
          ) : null}
        </div>

        <div className="pill-tablist" role="tablist" aria-label="Work categories">
          {WORK_CATEGORIES.map((cat, idx) => {
            const selected = activeTab === cat.id;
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
                className="pill-tab"
                onClick={() => selectTab(cat.id)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
              >
                <span>{cat.label}</span>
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
        {activeTab === 'exploration' ? (
          <ExplorationGrid
            explorations={explorations}
            dribbbleUrl={dribbble}
            limit={limitExplorations}
          />
        ) : yearGroups.length === 0 ? (
          <div className="state-box">
            <p className="state-title">No projects in this tab yet</p>
            <p className="state-desc">
              Add a project under this category in /admin, or switch back to Product Design.
            </p>
            {activeTab !== 'product' ? (
              <button
                type="button"
                className="btn-secondary"
                onClick={() => selectTab('product')}
              >
                Show Product Design
              </button>
            ) : null}
          </div>
        ) : (
          <div className="timeline-groups">
            {yearGroups.map((group, groupIdx) => (
              <div key={group.year} className="timeline-row">
                <p className="timeline-year">{group.year}</p>
                <div className="timeline-projects">
                  {group.items.map((project, itemIdx) => (
                    <ProjectCard
                      key={project.slug}
                      project={project}
                      priority={
                        isPageHeading && groupIdx === 0 && itemIdx === 0
                      }
                      delay={Math.min((groupIdx + itemIdx) * 45, 180)}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Reveal>
  );
}
