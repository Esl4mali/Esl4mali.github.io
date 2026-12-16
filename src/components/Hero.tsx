import { SITE_COPY, type Lang } from '../i18n/content';
import { Icon } from './Icons';

interface HeroProps {
  lang: Lang;
  onJumpWork: () => void;
}

export function Hero({ lang, onJumpWork }: HeroProps) {
  const h = SITE_COPY.hero;

  return (
    <section className="section hero-section" id="top">
      <div className="container">
        <div className="hero-card">
          <div className="hero-grid">
            <div>
              <div className="avail-pill">
                <span className="avail-dot" aria-hidden="true" />
                <span>{h.availability[lang]}</span>
              </div>

              <h1 className="hero-title">
                {h.headlineBefore[lang]}
                <em>{h.headlineAccent[lang]}</em>
              </h1>

              <p className="hero-subtitle">{h.subtitle[lang]}</p>
              <p className="hero-meta-line">{h.residency[lang]}</p>

              <div className="hero-ctas">
                <a
                  className="btn btn-primary"
                  href="#work"
                  onClick={(e) => {
                    e.preventDefault();
                    onJumpWork();
                  }}
                >
                  <span>{h.ctaWork[lang]}</span>
                  <Icon name={lang === 'ar' ? 'arrowLeft' : 'arrowRight'} size={16} />
                </a>

                <a
                  className="btn btn-ghost"
                  href="./downloads/Eslam-Ali-CV-2026.pdf"
                  download="Eslam-Ali-CV-2026.pdf"
                >
                  <Icon name="download" size={16} />
                  <span>{h.ctaCv[lang]}</span>
                </a>

                <a
                  className="btn btn-accent"
                  href="https://wa.me/96876677909"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon name="whatsapp" size={16} />
                  <span>{h.ctaWhatsapp[lang]}</span>
                </a>
              </div>
            </div>

            <div className="hero-portrait-wrap">
              <div className="hero-portrait-frame">
                <img
                  src="./media/profile/portrait.webp"
                  width={320}
                  height={320}
                  alt={SITE_COPY.brandName[lang]}
                  loading="eager"
                />
              </div>
              <div className="hero-portrait-caption">
                <strong>{SITE_COPY.brandName[lang]}</strong>
                <span>{h.portraitCaptionRole[lang]}</span>
              </div>
            </div>
          </div>

          <div className="hero-metrics">
            {h.metrics.map((m) => (
              <div className="metric-box" key={m.value}>
                <span className="metric-val">{m.value}</span>
                <span className="metric-label">{m.label[lang]}</span>
              </div>
            ))}
          </div>

          <div className="client-strip">
            <span>{h.clientsLabel[lang]}</span>
            {h.clients.map((client) => (
              <span className="client-pill" key={client}>
                {client}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
