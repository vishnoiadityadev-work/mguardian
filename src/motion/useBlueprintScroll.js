import { useEffect } from 'react';

export function useBlueprintScroll(main, activePage = 'home') {
  useEffect(() => {
    if (!main.current) return undefined;
    const tracks = [...main.current.querySelectorAll('[data-blueprint-track]')];
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const lastDrawn = tracks.map(() => -1);
    let frame = 0;

    function draw() {
      frame = 0;
      const viewport = window.innerHeight;
      const start = viewport * .94;
      const distance = Math.max(1, viewport * .66);
      // Read every position before changing SVG styles. This never moves the content.
      const progress = tracks.map(track => reduced.matches ? 100 : Math.round(100 *
        Math.min(1, Math.max(0, (start - track.getBoundingClientRect().top) / distance))));
      tracks.forEach((track, index) => {
        if (progress[index] === lastDrawn[index]) return;
        lastDrawn[index] = progress[index];
        track.style.setProperty('--blueprint-progress', progress[index]);
      });
    }

    function queue() {
      if (!frame) frame = window.requestAnimationFrame(draw);
    }

    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue, { passive: true });
    reduced.addEventListener('change', queue);
    const observer = new ResizeObserver(queue);
    observer.observe(main.current);
    queue();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
      reduced.removeEventListener('change', queue);
    };
  }, [main, activePage]);
}
