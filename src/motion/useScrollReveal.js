import { useEffect } from 'react';

const REVEAL_SELECTOR = [
  '#home .home-story',
  '#home .home-story dl > div',
  '#home .home-story-more',
  '.home-services-intro',
  '.home-service',
  '.eco-network',
  '[aria-label="Cross-border delivery record"] > div',
  '[aria-label="Guardian delivery achievements in numbers"]',
  '.home-services-actions',
  '.home-flagship-copy',
  '.meta-screenshot-stage',
  '.cockpit-shell',
  '.meta-section-header',
  '.meta-page-hero-card',
  'main.meta-page-main .mb-12 > .flex',
  'main.meta-page-main .section-grid > div',
  'main.meta-page-main .mt-10',
  '.home-pillar',
  '.meta-cap-card',
  '.meta-cta-banner',
  '#about .section-content > .grid > div',
  '#careers .section-content > .grid > div',
  '.site-contact-intro > .space-y-3\\.5 > div',
  '.site-contact-intro > .grid > div',
  '.site-contact-details',
  '.site-contact-form',
  '.site-ink-panel',
  '.glass-card-final',
  'main.meta-page-main blockquote',
  '.grid > .bg-paper-2',
  '.site-footer-top',
  '.site-footer-grid > *',
  '.site-footer-bottom',
].join(', ');

/**
 * Progressively reveals below-the-fold sections, cards, and media blocks as the
 * user scrolls through any page. Leaves above-the-fold content, SSR markup, and
 * reduced-motion preferences immediately visible.
 */
export function useScrollReveal(activePage) {
  useEffect(() => {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') return undefined;

    document.documentElement.classList.add('js');

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduced.matches) return undefined;

    const root = document.querySelector('.site-shell') || document.querySelector('main.site-main');
    if (!root) return undefined;

    const raw = [...root.querySelectorAll(REVEAL_SELECTOR)];
    if (!raw.length) return undefined;

    // Never nest a reveal container inside another reveal container.
    const rawSet = new Set(raw);
    const elements = raw.filter((el) => {
      let parent = el.parentElement;
      while (parent && parent !== root) {
        if (rawSet.has(parent)) return false;
        parent = parent.parentElement;
      }
      return true;
    });

    const foldLine = window.innerHeight * 0.96;
    const atBottomInit = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 80;
    const siblingCounts = new WeakMap();
    const pending = new Set();

    for (const el of elements) {
      const rect = el.getBoundingClientRect();
      if (atBottomInit || rect.top <= foldLine) {
        el.dataset.reveal = 'visible';
        el.style.removeProperty('--reveal-delay');
      } else {
        const parent = el.parentElement;
        const idx = siblingCounts.get(parent) ?? 0;
        siblingCounts.set(parent, idx + 1);
        el.style.setProperty('--reveal-delay', `${Math.min(idx * 55, 180)}ms`);
        el.dataset.reveal = 'pending';
        pending.add(el);
      }
    }

    if (!pending.size) return undefined;

    let rafId = 0;

    function revealElement(el, observer) {
      if (!pending.has(el)) return;
      el.dataset.reveal = 'visible';
      pending.delete(el);
      observer.unobserve(el);
      if (!pending.size) {
        window.removeEventListener('scroll', scheduleSweep);
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight * 0.98) {
            revealElement(entry.target, observer);
          }
        }
      },
      { threshold: 0, rootMargin: '0px 0px -2% 0px' },
    );

    for (const el of pending) observer.observe(el);

    function sweepAboveFold() {
      rafId = 0;
      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 80;
      const triggerY = atBottom ? window.innerHeight + 240 : window.innerHeight * 0.98;
      for (const el of [...pending]) {
        if (el.getBoundingClientRect().top <= triggerY) {
          revealElement(el, observer);
        }
      }
    }

    function scheduleSweep() {
      if (!rafId && pending.size) {
        rafId = window.requestAnimationFrame(sweepAboveFold);
      }
    }

    const settleTimer = window.setTimeout(scheduleSweep, 180);

    window.addEventListener('scroll', scheduleSweep, { passive: true });
    window.addEventListener('resize', scheduleSweep, { passive: true });
    window.addEventListener('hashchange', scheduleSweep, { passive: true });

    return () => {
      window.clearTimeout(settleTimer);
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleSweep);
      window.removeEventListener('resize', scheduleSweep);
      window.removeEventListener('hashchange', scheduleSweep);
      observer.disconnect();
      for (const el of elements) {
        el.style.removeProperty('--reveal-delay');
        delete el.dataset.reveal;
      }
    };
  }, [activePage]);
}
