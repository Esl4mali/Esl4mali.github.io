import { SITE_COPY, type Lang } from '../i18n/content';
import { Icon } from './Icons';

interface NavbarProps {
  lang: Lang;
  theme: 'light' | 'dark';
  isScrolled: boolean;
  activeSection: string | null;
  onToggleLang: () => void;
  onToggleTheme: () => void;
  onJumpSection: (id: string) => void;
}

export function Navbar({
  lang,
  theme,
  isScrolled,
  activeSection,
  onToggleLang,
  onToggleTheme,
  onJumpSection,
}: NavbarProps) {
  const c = SITE_COPY;
  const links = [
    { id: 'work', label: c.nav.work[lang] },
    { id: 'capabilities', label: c.nav.capabilities[lang] },
    { id: 'about', label: c.nav.about[lang] },
    { id: 'contact', label: c.nav.contact[lang] },
  ];

  return (
    <header className={`nav-wrap${isScrolled ? ' is-scrolled' : ''}`}>
      <div className="container nav-inner">
        <a
          className="nav-brand"
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            window.location.hash = '#/';
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <span className="brand-mark" aria-hidden="true">
            E<span>A</span>
          </span>
          <span>{c.brandName[lang]}</span>
        </a>

        <nav className="nav-links" aria-label={lang === 'ar' ? 'الأقسام' : 'Primary navigation'}>
          {links.map((item) => {
            const active = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={active ? 'is-active' : undefined}
                aria-current={active ? 'location' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  onJumpSection(item.id);
                }}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="lang-btn"
            onClick={onToggleLang}
            aria-label={lang === 'en' ? 'Switch to Arabic' : 'Switch to English'}
          >
            {c.nav.toggleLang[lang]}
          </button>

          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={c.nav.toggleThemeLabel[lang]}
            title={c.nav.toggleThemeLabel[lang]}
          >
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={17} />
          </button>

          <a
            className="btn btn-primary btn-sm nav-hire-cta"
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              onJumpSection('contact');
            }}
          >
            {c.nav.hireMe[lang]}
          </a>
        </div>
      </div>

      <nav className="mobile-subnav" aria-label={lang === 'ar' ? 'تنقل سريع' : 'Quick navigation'}>
        {links.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            onClick={(e) => {
              e.preventDefault();
              onJumpSection(item.id);
            }}
          >
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
