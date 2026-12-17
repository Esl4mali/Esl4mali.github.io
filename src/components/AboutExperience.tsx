import React from 'react';
import { SITE_COPY, type Lang } from '../i18n/content';
import { Icon } from './Icons';

export function AboutExperience({ lang }: { lang: Lang }) {
  const a = SITE_COPY.about;

  return (
    <section className="section" id="about">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="eyebrow">{a.eyebrow[lang]}</p>
            <h2 className="section-title">{a.title[lang]}</h2>
          </div>
        </div>

        <div className="about-grid">
          <div className="panel-card" data-reveal="">
            <p style={{ margin: 0, color: 'var(--ink-2)', lineHeight: 1.7 }}>{a.bio[lang]}</p>

            <ul className="facts-list">
              {a.facts.map((fact) => (
                <li key={fact.label.en}>
                  <span>{fact.label[lang]}</span>
                  <strong>{fact.value[lang]}</strong>
                </li>
              ))}
            </ul>

            <h3 style={{ margin: '24px 0 0', fontSize: '15px', fontWeight: 700 }}>
              {a.toolsTitle[lang]}
            </h3>
            <div className="tools-wrap">
              {a.tools.map((tool) => (
                <span className="tool-chip" key={tool}>
                  {tool}
                </span>
              ))}
            </div>
          </div>

          <div className="panel-card" data-reveal="" style={{ '--reveal-delay': '80ms' } as React.CSSProperties}>
            <h3 style={{ margin: '0 0 18px', fontSize: '18px', fontWeight: 700 }}>
              {a.timelineTitle[lang]}
            </h3>
            <ul className="timeline">
              {a.timeline.map((item) => (
                <li className="timeline-item" key={`${item.period}-${item.org.en}`}>
                  <span className="timeline-period">{item.period}</span>
                  <h4 className="timeline-role">{item.role[lang]}</h4>
                  <p className="timeline-org">{item.org[lang]}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div style={{ marginTop: '28px' }}>
          <h3 style={{ margin: '0 0 14px', fontSize: '16px', fontWeight: 700, color: 'var(--ink-2)' }}>
            {a.behanceTitle[lang]}
          </h3>
          <div className="behance-grid">
            {a.behanceVolumes.map((vol, idx) => (
              <a
                key={vol.url}
                className="behance-card"
                href={vol.url}
                target="_blank"
                rel="noopener noreferrer"
                data-reveal=""
                style={{ '--reveal-delay': `${idx * 70}ms` } as React.CSSProperties}
              >
                <img src={vol.img} width={112} height={86} alt={vol.title} loading="lazy" decoding="async" />
                <div style={{ minWidth: 0, flex: 1 }}>
                  <strong>{vol.title}</strong>
                  <span>{vol.subtitle[lang]}</span>
                </div>
                <Icon name="external" size={16} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
