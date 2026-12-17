import { useCallback, useEffect, useRef, useState } from 'react';
import { SITE_COPY, type Lang } from './i18n/content';
import { PROJECTS } from './data/projects';
import { useReveal } from './hooks/useReveal';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FeaturedShowcase } from './components/FeaturedShowcase';
import { WorkGallery, type FilterKey } from './components/WorkGallery';
import { PortfolioDeck } from './components/PortfolioDeck';
import { Capabilities } from './components/Capabilities';
import { AboutExperience } from './components/AboutExperience';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProjectDetail } from './components/ProjectDetail';
import { Icon } from './components/Icons';

const LEGACY_SLUGS: Record<string, string> = {
  'sard-brand-identities': 'dida-brand',
  'sard-packaging': 'hala-olive',
  'ioud-packaging': 'ioud-brand',
  'ioud-print': 'ioud-brand',
};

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
    const raw = decodeURIComponent(h.slice('project/'.length));
    return LEGACY_SLUGS[raw] ?? raw;
  }
  return null;
}

const SECTION_IDS = ['work', 'capabilities', 'about', 'contact'] as const;

export function App() {
  const [lang, setLang] = useState<Lang>(getInitialLang);
  const [theme, setTheme] = useState<'light' | 'dark'>(getInitialTheme);
  const [slug, setSlug] = useState<string | null>(parseProjectSlug);
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showBackTop, setShowBackTop] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);

  const lastHomeScrollY = useRef(0);
  const prevSlugRef = useRef<string | null>(slug);

  // Sync URL hash if loaded via a legacy project slug
  useEffect(() => {
    const rawHash = window.location.hash.replace(/^#\/?/, '');
    if (rawHash.startsWith('project/')) {
      const raw = decodeURIComponent(rawHash.slice('project/'.length));
      const mapped = LEGACY_SLUGS[raw];
      if (mapped) {
        window.history.replaceState({}, '', `#/project/${mapped}`);
      }
    }
  }, [slug]);

  useEffect(() => {
    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) {
      descMeta.setAttribute('content', SITE_COPY.pageDesc[lang]);
    }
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
      setSlug(parseProjectSlug());
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  // Scroll to top when entering project detail; restore home scroll position on return
  useEffect(() => {
    const prev = prevSlugRef.current;
    prevSlugRef.current = slug;
    if (slug && slug !== prev) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    } else if (prev && !slug) {
      requestAnimationFrame(() => {
        window.scrollTo({ top: lastHomeScrollY.current, behavior: 'auto' });
      });
    }
  }, [slug]);

  // Unified rAF-throttled scroll tracker (progress bar, navbar shadow, active section, back-to-top, saved home scroll)
  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const y = window.scrollY || window.pageYOffset || 0;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrollProgress(Math.min(1, Math.max(0, y / maxScroll)));
      setIsScrolled(y > 24);
      setShowBackTop(y > 700);

      if (!slug) {
        lastHomeScrollY.current = y;
        const probe = y + 140;
        let current: string | null = null;
        for (const id of SECTION_IDS) {
          const el = document.getElementById(id);
          if (el && el.offsetTop <= probe) {
            current = id;
          }
        }
        setActiveSection(current);
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [slug]);

  const activeProject = slug ? PROJECTS.find((p) => p.slug === slug) ?? null : null;

  useEffect(() => {
    if (activeProject) {
      document.title = `${activeProject.client} — ${activeProject.title[lang]} | ${SITE_COPY.brandName[lang]}`;
    } else {
      document.title = SITE_COPY.pageTitle[lang];
    }
  }, [activeProject, lang]);

  useReveal([slug, activeFilter, lang]);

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

  return (
    <>
      <div
        className="scroll-progress-bar"
        style={{ transform: `scaleX(${scrollProgress})` }}
        aria-hidden="true"
      />

      {activeProject ? (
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
      ) : (
        <>
          <Navbar
            lang={lang}
            theme={theme}
            isScrolled={isScrolled}
            activeSection={activeSection}
            onToggleLang={toggleLang}
            onToggleTheme={toggleTheme}
            onJumpSection={jumpSection}
          />
          <main>
            <Hero lang={lang} onJumpWork={() => jumpSection('work')} />
            <FeaturedShowcase lang={lang} />
            <WorkGallery
              lang={lang}
              activeFilter={activeFilter}
              onChangeFilter={setActiveFilter}
            />
            <PortfolioDeck lang={lang} />
            <Capabilities lang={lang} />
            <AboutExperience lang={lang} />
            <ContactSection lang={lang} />
          </main>
          <Footer lang={lang} />
        </>
      )}

      <button
        type="button"
        className={`fab-top${showBackTop ? ' is-shown' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label={SITE_COPY.footer.backTop[lang]}
        title={SITE_COPY.footer.backTop[lang]}
      >
        <Icon name="arrowUp" size={18} />
      </button>
    </>
  );
}
export default App;
