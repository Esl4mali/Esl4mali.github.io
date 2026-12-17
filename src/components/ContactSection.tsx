import { useState } from 'react';
import { SITE_COPY, type Lang } from '../i18n/content';
import { buildWhatsappUrl } from '../utils/whatsapp';
import { Icon } from './Icons';

export function ContactSection({ lang }: { lang: Lang }) {
  const [copied, setCopied] = useState(false);
  const c = SITE_COPY.contact;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('esl4mali@gmail.com');
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = 'mailto:esl4mali@gmail.com';
    }
  };

  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="contact-card" data-reveal="">
          <div>
            <p className="eyebrow">{c.eyebrow[lang]}</p>
            <h2 className="section-title">{c.title[lang]}</h2>
            <p className="section-desc">{c.desc[lang]}</p>

            <div className="hero-ctas">
              <a
                className="btn btn-accent"
                href={buildWhatsappUrl(lang)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="whatsapp" size={17} />
                <span>{c.ctaWhatsapp[lang]}</span>
              </a>

              <a className="btn btn-primary" href="mailto:esl4mali@gmail.com">
                <Icon name="email" size={17} />
                <span>{c.ctaEmail[lang]}</span>
              </a>

              <button type="button" className="btn btn-ghost" onClick={handleCopyEmail}>
                <Icon name={copied ? 'check' : 'copy'} size={16} />
                <span>{copied ? c.copied[lang] : c.copyEmail[lang]}</span>
              </button>
            </div>
          </div>

          <div className="contact-rows">
            {c.channels.map((ch) => {
              const href = ch.icon === 'whatsapp' ? buildWhatsappUrl(lang) : ch.href;
              const isHttp = href.startsWith('http');
              return (
                <a
                  key={ch.label.en}
                  className="contact-row"
                  href={href}
                  target={isHttp ? '_blank' : undefined}
                  rel={isHttp ? 'noopener noreferrer' : undefined}
                >
                  <div className="contact-row-left">
                    <Icon name={ch.icon} size={18} />
                    <div>
                      <span className="contact-row-label">{ch.label[lang]}</span>
                      <span className="contact-row-val">{ch.value}</span>
                    </div>
                  </div>
                  <Icon
                    name={isHttp ? 'external' : lang === 'ar' ? 'arrowLeft' : 'arrowRight'}
                    size={15}
                  />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
