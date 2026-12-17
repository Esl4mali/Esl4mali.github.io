import { SITE_COPY, type Lang } from '../i18n/content';
import { Icon } from './Icons';

export function PortfolioDeck({ lang }: { lang: Lang }) {
  const d = SITE_COPY.deck;

  return (
    <section className="section" id="portfolio-deck">
      <div className="container">
        <div className="deck-card" data-reveal="">
          <div className="deck-preview">
            <img
              src="./media/profile/portfolio-cover.webp"
              width={1000}
              height={514}
              alt={d.title[lang]}
              loading="lazy"
              decoding="async"
            />
          </div>

          <div>
            <p className="eyebrow">{d.eyebrow[lang]}</p>
            <h2 className="section-title">{d.title[lang]}</h2>
            <p className="section-desc">{d.desc[lang]}</p>

            <div className="deck-actions">
              <a
                className="btn btn-primary"
                href="./downloads/Eslam-Ali-Portfolio-2026.pdf"
                download="Eslam-Ali-Portfolio-2026.pdf"
              >
                <Icon name="download" size={16} />
                <span>{d.download[lang]}</span>
              </a>

              <a
                className="btn btn-ghost"
                href="./downloads/Eslam-Ali-Portfolio-2026.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="external" size={16} />
                <span>{d.openTab[lang]}</span>
              </a>
            </div>

            <p className="deck-meta">{d.meta[lang]}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
