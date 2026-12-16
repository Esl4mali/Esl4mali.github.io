import { useCallback, useEffect, useState } from 'react';
import { SITE_COPY, type Lang } from './i18n/content';
import { PROJECTS } from './data/projects';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FeaturedShowcase } from './components/FeaturedShowcase';
import { WorkGallery } from './components/WorkGallery';
import { PortfolioDeck } from './components/PortfolioDeck';
import { Capabilities } from './components/Capabilities';
import { AboutExperience } from './components/AboutExperience';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProjectDetail } from './components/ProjectDetail';

function getInitialLang(): Lang {
  const params = new URLSearchParams(window.location.search);
  const p = params.get('lang');
  if (p === 'ar' || p === 'en') return p;
  try {
    const saved = localStorage.getItem('ea-lang');
    if (saved === 'ar' || saved === 'en') return saved;
  } catch {}
  return 'en';
}

function getInitialTheme(): 'light' | 'dark' {
  const params = new URLSearchParams(window.location.search);
  const p = params.get('theme');
  if (p === 'dark' || p === 'light') return p;
  const attr = document.documentElement.getAttribute('data-theme');
  return attr === 'dark' ? 'dark' : 'light';
}

function parseProjectSlug(): string | null {
  const h = window.location.hash.replace(/^#\/?/, '');
  if (h.startsWith('project/')) {
    return decodeURIComponent(h.slice('project/'.length));
  }
  return null;
}

export function App() {
  const [lang, setLang] = useState<Lang>(getInitialLang);
  const [theme, setTheme] = useState<'light' | 'dark'>(getInitialTheme);
  const [slug, setSlug] = useState<string | null>(parseProjectSlug);

  useEffect(() => {
    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    try {
      localStorage.setItem('ea-lang', lang);
    } catch {}
  }, [lang]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('ea-theme', theme);
    } catch {}
  }, [theme]);

  useEffect(() => {
    const onHash = () => {
      const nextSlug = parseProjectSlug();
      setSlug(nextSlug);
      if (nextSlug) {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const activeProject = slug ? PROJECTS.find((p) => p.slug === slug) ?? null : null;

  useEffect(() => {
    if (activeProject) {
      document.title = `${activeProject.client} — ${activeProject.title[lang]} | ${SITE_COPY.brandName[lang]}`;
    } else {
      document.title = SITE_COPY.pageTitle[lang];
    }
  }, [activeProject, lang]);

  const toggleLang = useCallback(() => {
    setLang((prev) => {
      const next: Lang = prev === 'en' ? 'ar' : 'en';
      const url = new URL(window.location.href);
      url.searchParams.set('lang', next);
      window.history.replaceState({}, '', url.toString());
      return next;
    });
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const jumpSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  if (activeProject) {
    return (
      <>
        <ProjectDetail
          project={activeProject}
          lang={lang}
          theme={theme}
          onToggleLang={toggleLang}
          onToggleTheme={toggleTheme}
        />
        <Footer lang={lang} />
      </>
    );
  }

  return (
    <>
      <Navbar
        lang={lang}
        theme={theme}
        onToggleLang={toggleLang}
        onToggleTheme={toggleTheme}
        onJumpSection={jumpSection}
      />
      <main>
        <Hero lang={lang} onJumpWork={() => jumpSection('work')} />
        <FeaturedShowcase lang={lang} />
        <WorkGallery lang={lang} />
        <PortfolioDeck lang={lang} />
        <Capabilities lang={lang} />
        <AboutExperience lang={lang} />
        <ContactSection lang={lang} />
      </main>
      <Footer lang={lang} />
    </>
  );
}
export default App;
