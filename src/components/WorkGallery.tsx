import { useState } from 'react';
import { SITE_COPY, type Lang } from '../i18n/content';
import { PROJECTS, type ProjectCategory } from '../data/projects';
import { Icon } from './Icons';

type FilterKey = 'all' | ProjectCategory;

export function WorkGallery({ lang }: { lang: Lang }) {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');
  const g = SITE_COPY.gallery;

  const filterKeys: FilterKey[] = ['all', 'identity', 'packaging', 'print', 'social'];
  const counts: Record<FilterKey, number> = {
    all: PROJECTS.length,
    identity: PROJECTS.filter((p) => p.category === 'identity').length,
    packaging: PROJECTS.filter((p) => p.category === 'packaging').length,
    print: PROJECTS.filter((p) => p.category === 'print').length,
    social: PROJECTS.filter((p) => p.category === 'social').length,
  };

  const visible =
    activeFilter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <section className="section" id="work">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="eyebrow">{g.eyebrow[lang]}</p>
            <h2 className="section-title">{g.title[lang]}</h2>
            <p className="section-desc">{g.desc[lang]}</p>
          </div>
          <span className="section-count">
            {visible.length} / {PROJECTS.length}
          </span>
        </div>

        <div className="filter-bar">
          <div className="filter-tabs" role="tablist" aria-label={g.title[lang]}>
            {filterKeys.map((key) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={activeFilter === key}
                className={`filter-tab${activeFilter === key ? ' is-active' : ''}`}
                onClick={() => setActiveFilter(key)}
              >
                {g.filters[key][lang]}
                <span>({counts[key]})</span>
              </button>
            ))}
          </div>
        </div>

        <div className="work-grid">
          {visible.map((project) => (
            <a key={project.slug} className="project-card" href={`#/project/${project.slug}`}>
              <div className={`project-thumb${project.coverContain ? ' is-contain' : ''}`}>
                <img
                  src={project.cover.thumb}
                  width={project.cover.w}
                  height={project.cover.h}
                  alt={`${project.client} — ${project.title[lang]}`}
                  loading="eager"
                  decoding="async"
                />
              </div>
              <div className="project-body">
                <div className="card-meta-row">
                  <span>{project.agency ? `${project.client} · ${project.agency}` : project.client}</span>
                  <span>{project.year}</span>
                </div>
                <h3 className="project-title">{project.title[lang]}</h3>
                <p className="project-deliverables">{project.deliverables[lang]}</p>
                <div className="project-footer">
                  <span className="card-cat-pill">{g.filters[project.category][lang]}</span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontWeight: 600 }}>
                    {project.pieces.length} {g.piecesUnit[lang]}
                    <Icon name={lang === 'ar' ? 'arrowLeft' : 'arrowRight'} size={14} />
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
