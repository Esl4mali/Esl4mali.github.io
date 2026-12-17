import React, { useState } from 'react';
import { PROJECTS, type Project } from '../data/projects';
import { SITE_COPY, type Lang } from '../i18n/content';
import { buildWhatsappUrl } from '../utils/whatsapp';
import { Icon } from './Icons';
import { Lightbox } from './Lightbox';

interface ProjectDetailProps {
  project: Project;
  lang: Lang;
  theme: 'light' | 'dark';
  onToggleLang: () => void;
  onToggleTheme: () => void;
}

export function ProjectDetail({
  project,
  lang,
  theme,
  onToggleLang,
  onToggleTheme,
}: ProjectDetailProps) {
  const [lbIndex, setLbIndex] = useState<number | null>(null);
  const d = SITE_COPY.detail;
  const g = SITE_COPY.gallery;

  const idx = PROJECTS.findIndex((p) => p.slug === project.slug);
  const prev = idx > 0 ? PROJECTS[idx - 1] : null;
  const next = idx >= 0 && idx < PROJECTS.length - 1 ? PROJECTS[idx + 1] : null;
  const portraitCount = project.pieces.filter((p) => p.w / p.h < 1.15).length;
  const useThreeCol =
    project.pieces.length >= 6 && portraitCount >= project.pieces.length * 0.65;

  return (
    <>
      <header className="detail-bar">
        <div className="container detail-bar-inner">
          <a className="btn btn-ghost btn-sm" href="#/">
            <Icon name={lang === 'ar' ? 'arrowRight' : 'arrowLeft'} size={15} />
            <span>{d.backAll[lang]}</span>
          </a>

          <div className="nav-actions">
            <button type="button" className="lang-btn" onClick={onToggleLang}>
              {SITE_COPY.nav.toggleLang[lang]}
            </button>
            <button
              type="button"
              className="icon-btn"
              onClick={onToggleTheme}
              aria-label={SITE_COPY.nav.toggleThemeLabel[lang]}
            >
              <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={17} />
            </button>
          </div>
        </div>
      </header>

      <main className="container" style={{ paddingBottom: '56px' }}>
        <div className="detail-header">
          <p className="eyebrow">
            {g.filters[project.category][lang]} · {project.year}
          </p>
          <h1>{project.title[lang]}</h1>
          <p className="detail-summary">{project.summary[lang]}</p>

          <dl className="detail-facts">
            <div className="detail-fact">
              <dt>{d.client[lang]}</dt>
              <dd>{project.client}</dd>
            </div>
            {project.agency && (
              <div className="detail-fact">
                <dt>{d.agency[lang]}</dt>
                <dd>{project.agency}</dd>
              </div>
            )}
            <div className="detail-fact">
              <dt>{d.role[lang]}</dt>
              <dd>{project.role[lang]}</dd>
            </div>
            <div className="detail-fact">
              <dt>{d.markets[lang]}</dt>
              <dd>{project.markets[lang]}</dd>
            </div>
            <div className="detail-fact">
              <dt>{d.deliverables[lang]}</dt>
              <dd>{project.deliverables[lang]}</dd>
            </div>
            <div className="detail-fact">
              <dt>{d.outcome[lang]}</dt>
              <dd>{project.outcome[lang]}</dd>
            </div>
          </dl>
        </div>

        {project.video && (
          <div className="detail-video-box" data-reveal="">
            <div className="detail-video-frame">
              <video
                controls
                playsInline
                muted
                preload="metadata"
                poster={project.video.poster}
                width={project.video.w}
                height={project.video.h}
              >
                <source src={project.video.src} type="video/mp4" />
              </video>
            </div>
            <div className="detail-video-info">
              <p className="eyebrow">{d.videoEyebrow[lang]}</p>
              <h2>{d.videoTitle[lang]}</h2>
              <p className="detail-video-cap">{d.videoCaption[lang]}</p>
              <div className="detail-video-tags">
                {d.videoTags[lang].map((tag) => (
                  <span className="client-pill" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className={`detail-gallery${useThreeCol ? ' is-three-col' : ''}`}>
          {project.pieces.map((piece, i) => {
            const isWide = piece.w / piece.h >= 1.28;
            const sizes = isWide
              ? '(max-width: 720px) 94vw, 1140px'
              : useThreeCol
                ? '(max-width: 600px) 94vw, (max-width: 960px) 46vw, 370px'
                : '(max-width: 600px) 94vw, 560px';
            return (
              <figure
                key={piece.src}
                className={`detail-piece${isWide ? ' is-wide' : ''}`}
                data-reveal=""
                style={{ '--reveal-delay': `${(i % 3) * 55}ms` } as React.CSSProperties}
              >
                <button
                  type="button"
                  className="detail-piece-btn"
                  onClick={() => setLbIndex(i)}
                  aria-label={`${piece.caption[lang]} — ${SITE_COPY.lightbox.zoomIn[lang]}`}
                >
                  <img
                    src={piece.src}
                    srcSet={`${piece.thumb} 760w, ${piece.src} 1600w`}
                    sizes={sizes}
                    width={piece.w}
                    height={piece.h}
                    alt={piece.caption[lang]}
                    loading={i < 2 ? 'eager' : 'lazy'}
                    decoding="async"
                  />
                </button>
                <figcaption className="detail-piece-cap">{piece.caption[lang]}</figcaption>
              </figure>
            );
          })}
        </div>

        <div className="panel-card" data-reveal="" style={{ marginTop: '36px', textAlign: 'center' }}>
          <h3 style={{ margin: '0 0 8px', fontSize: '20px' }}>{d.ctaTitle[lang]}</h3>
          <p style={{ margin: '0 0 18px', color: 'var(--ink-2)', fontSize: '15px' }}>
            {d.ctaSub[lang]}
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '10px' }}>
            <a
              className="btn btn-accent"
              href={buildWhatsappUrl(lang, `${project.client} — ${project.title[lang]}`)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="whatsapp" size={16} />
              <span>{SITE_COPY.contact.ctaWhatsapp[lang]}</span>
            </a>
            <a className="btn btn-primary" href="mailto:esl4mali@gmail.com">
              <Icon name="email" size={16} />
              <span>{SITE_COPY.contact.ctaEmail[lang]}</span>
            </a>
          </div>
        </div>

        {(prev || next) && (
          <nav className="detail-nav" aria-label={lang === 'ar' ? 'المشاريع التالية' : 'More projects'}>
            {prev ? (
              <a className="detail-nav-card" href={`#/project/${prev.slug}`}>
                <span>{d.prevProject[lang]}</span>
                <strong>{prev.title[lang]}</strong>
              </a>
            ) : (
              <span />
            )}

            {next ? (
              <a className="detail-nav-card is-next" href={`#/project/${next.slug}`}>
                <span>{d.nextProject[lang]}</span>
                <strong>{next.title[lang]}</strong>
              </a>
            ) : (
              <span />
            )}
          </nav>
        )}
      </main>

      {lbIndex !== null && (
        <Lightbox
          pieces={project.pieces}
          index={lbIndex}
          projectTitle={`${project.client} — ${project.title[lang]}`}
          lang={lang}
          onClose={() => setLbIndex(null)}
          onChange={(idxNext) => setLbIndex(idxNext)}
        />
      )}
    </>
  );
}
