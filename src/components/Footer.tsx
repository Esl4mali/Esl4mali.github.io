import { SITE_COPY, type Lang } from '../i18n/content';

export function Footer({ lang }: { lang: Lang }) {
  const f = SITE_COPY.footer;
  const links = [
    { label: 'Behance', href: 'https://behance.net/esl4mali' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/eslamaliibrahim' },
    { label: 'Instagram', href: 'https://www.instagram.com/esl4mali' },
    { label: 'X', href: 'https://x.com/EslamAliIB' },
    { label: 'GitHub', href: 'https://github.com/Esl4mali' },
  ];

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <span>{f.copy[lang]}</span>
        <div className="footer-links">
          {links.map((l) => (
            <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer">
              {l.label}
            </a>
          ))}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            {f.backTop[lang]}
          </a>
        </div>
      </div>
    </footer>
  );
}
