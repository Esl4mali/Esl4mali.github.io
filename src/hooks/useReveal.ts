import { useEffect } from 'react';

/**
 * Progressively reveals `[data-reveal]` elements as they enter the viewport
 * while respecting reduced-motion preferences and ensuring no element remains hidden.
 */
export function useReveal(deps: unknown[] = []) {
  useEffect(() => {
    const root = document.documentElement;
    const elements = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (elements.length === 0) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    root.classList.add('reveal-ready');
    const cutoff = window.innerHeight * 1.05;
    const pending: HTMLElement[] = [];

    for (const el of elements) {
      if (el.getBoundingClientRect().top < cutoff) {
        el.classList.add('is-visible');
      } else {
        el.classList.remove('is-visible');
        pending.push(el);
      }
    }

    if (pending.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.06, rootMargin: '0px 0px -36px 0px' },
    );

    pending.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
