import React from 'react';
import { SITE_COPY, type Lang } from '../i18n/content';
import { PROJECTS, type ProjectCategory } from '../data/projects';
import { buildWhatsappUrl } from '../utils/whatsapp';
import { Icon } from './Icons';

export type FilterKey = 'all' | ProjectCategory;

interface WorkGalleryProps {
  lang: Lang;
  activeFilter: FilterKey;
  onChangeFilter: (next: FilterKey) => void;
}

export function WorkGallery({ lang, activeFilter, onChangeFilter }: WorkGalleryProps) {
  const g = SITE_COPY.gallery;

  const filterKeys: FilterKey[] = ['all', 'identity', 'packaging', 'print', 'social'];
  const nonFeatured = PROJECTS.filter((p) => !p.featured);
  const counts: Record<FilterKey, number> = {
    all: nonFeatured.length,
    identity: PROJECTS.filter((p) => p.category === 'identity').length,
    packaging: PROJECTS.filter((p) => p.category === 'packaging').length,
    print: PROJECTS.filter((p) => p.category === 'print').length,
    social: PROJECTS.filter((p) => p.category === 'social').length,
  };

  const visible =
    activeFilter === 'all' ? nonFeatured : PROJECTS.filter((p) => p.category === activeFilter);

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
                onClick={() => onChangeFilter(key)}
              >
                {g.filters[key][lang]}
                <span>({counts[key]})</span>
              </button>
            ))}
          </div>
        </div>

        <div className="work-grid">
          {visible.map((project, idx) => (
            <a
              key={`${activeFilter}-${project.slug}`}
              className="project-card"
              href={`#/project/${project.slug}`}
              data-reveal=""
              style={{ '--reveal-delay': `${(idx % 3) * 60}ms` } as React.CSSProperties}
            >
              <div className="project-thumb">
                <img
                  src={project.cover.thumb}
                  width={project.cover.w}
                  height={project.cover.h}
                  alt={`${project.client} — ${project.title[lang]}`}
                  loading={idx < 3 ? 'eager' : 'lazy'}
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

          {activeFilter === 'all' && (
            <div
              className="project-card cta-grid-card"
              data-reveal=""
              style={{ '--reveal-delay': '120ms' } as React.CSSProperties}
            >
              <div className="cta-grid-copy">
                <span className="eyebrow" style={{ marginBottom: '6px' }}>
                  {g.ctaCard.eyebrow[lang]}
                </span>
                <h3 className="cta-grid-title">{g.ctaCard.title[lang]}</h3>
                <p className="cta-grid-desc">{g.ctaCard.desc[lang]}</p>
              </div>
              <div className="cta-grid-actions">
                <a
                  className="btn btn-accent btn-sm"
                  href={buildWhatsappUrl(lang)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon name="whatsapp" size={15} />
                  <span>{g.ctaCard.ctaWhatsapp[lang]}</span>
                </a>
                <a className="btn btn-ghost btn-sm" href="mailto:esl4mali@gmail.com">
                  <Icon name="email" size={15} />
                  <span>{g.ctaCard.ctaEmail[lang]}</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
