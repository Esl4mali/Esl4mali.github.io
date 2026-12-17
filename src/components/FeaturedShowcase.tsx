import React from 'react';
import { SITE_COPY, type Lang } from '../i18n/content';
import { PROJECTS } from '../data/projects';
import { Icon } from './Icons';

export function FeaturedShowcase({ lang }: { lang: Lang }) {
  const f = SITE_COPY.featured;
  const featured = PROJECTS.filter((p) => p.featured);

  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="eyebrow">{f.eyebrow[lang]}</p>
            <h2 className="section-title">{f.title[lang]}</h2>
            <p className="section-desc">{f.desc[lang]}</p>
          </div>
        </div>

        <div className="featured-grid">
          {featured.map((project, idx) => (
            <a
              key={project.slug}
              className="featured-card"
              href={`#/project/${project.slug}`}
              data-reveal=""
              style={{ '--reveal-delay': `${idx * 80}ms` } as React.CSSProperties}
            >
              <div className="featured-media">
                <img
                  src={project.cover.thumb}
                  width={project.cover.w}
                  height={project.cover.h}
                  alt={`${project.client} — ${project.title[lang]}`}
                  loading="eager"
                />
              </div>
              <div className="featured-body">
                <div className="card-meta-row">
                  <span>{project.client}</span>
                  <span className="card-cat-pill">
                    {SITE_COPY.gallery.filters[project.category][lang]}
                  </span>
                </div>
                <h3>{project.title[lang]}</h3>
                <p className="featured-outcome">{project.outcome[lang]}</p>
                <span className="card-link-hint">
                  <span>{f.cta[lang]}</span>
                  <Icon name={lang === 'ar' ? 'arrowLeft' : 'arrowRight'} size={15} />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
