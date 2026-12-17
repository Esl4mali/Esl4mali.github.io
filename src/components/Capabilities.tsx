import React from 'react';
import { SITE_COPY, type Lang } from '../i18n/content';

export function Capabilities({ lang }: { lang: Lang }) {
  const c = SITE_COPY.capabilities;

  return (
    <section className="section" id="capabilities">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="eyebrow">{c.eyebrow[lang]}</p>
            <h2 className="section-title">{c.title[lang]}</h2>
            <p className="section-desc">{c.desc[lang]}</p>
          </div>
        </div>

        <div className="cap-grid">
          {c.items.map((item, idx) => (
            <article
              className="cap-card"
              key={item.num}
              data-reveal=""
              style={{ '--reveal-delay': `${idx * 70}ms` } as React.CSSProperties}
            >
              <span className="cap-num">{item.num}</span>
              <h3>{item.title[lang]}</h3>
              <p>{item.desc[lang]}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
