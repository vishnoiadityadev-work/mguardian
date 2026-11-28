import { useEffect, useRef, useState } from 'react';
import desktop from '../assets/guardian-motion/desktop.mp4';
import mobile from '../assets/guardian-motion/mobile.mp4';
import { filmVariant, FILM_FRAME_RATE, motionPosition } from './filmTimeline.js';

const sources = { desktop, mobile };
export const COMPACT_FILM = '(max-width: 639px), (max-width: 1023px) and (orientation: portrait)';
const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';
const halfFrame = 1 / (FILM_FRAME_RATE * 2);

export function useHeroFilm({ track, masthead, video, seek }) {
  const [variant, setVariant] = useState(null);
  const [active, setActive] = useState(false);
  const [shown, setShown] = useState(false);
  const [chapter, setChapter] = useState('concept');
  const attempted = useRef(false);
  const failed = useRef(false);
  const hasVisitedHome = useRef(false);
  const playFromStart = useRef(null);

  // Start after the static hero has painted. Never load a movie on a deep link,
  // or add a scroll track above a visitor who already left the hero.
  useEffect(() => {
    const reduced = window.matchMedia(REDUCED_MOTION);
    const compact = window.matchMedia(COMPACT_FILM);
    const connection = navigator.connection;
    let timer = 0;
    const desired = () => filmVariant({ compact: compact.matches, reducedMotion: reduced.matches, saveData: connection?.saveData });
    const atStart = () => {
      const header = document.querySelector('.site-header');
      const fits = masthead.current?.offsetHeight <= document.documentElement.clientHeight - (header?.offsetHeight ?? 0) + 12;
      return window.scrollY <= 8 && fits && (hasVisitedHome.current || !location.hash || location.hash === '#home');
    };
    function cancelStart() {
      window.clearTimeout(timer);
      timer = 0;
    }
    function consider() {
      const choice = desired();
      if (!choice) {
        cancelStart();
        setActive(false);
        setShown(false);
        setVariant(null);
        return;
      }
      if (location.hash === '#home' || (!location.hash && window.scrollY <= 8)) hasVisitedHome.current = true;
      if (document.readyState !== 'complete' || !atStart() || failed.current || variant) return;
      if (!timer) timer = window.setTimeout(() => {
        timer = 0;
        if (atStart() && !failed.current) setVariant(desired());
      }, 240);
    }
    const windowEvents = ['scroll', 'resize', 'hashchange', 'load'];
    windowEvents.forEach((event) => window.addEventListener(event, consider, { passive: true }));
    reduced.addEventListener('change', consider);
    connection?.addEventListener?.('change', consider);
    consider();
    return () => {
      cancelStart();
      windowEvents.forEach((event) => window.removeEventListener(event, consider));
      reduced.removeEventListener('change', consider);
      connection?.removeEventListener?.('change', consider);
    };
  }, [masthead, variant]);

  useEffect(() => {
    if (!variant) return;
    const medium = video.current;
    const header = document.querySelector('.site-header');
    const disable = () => {
      failed.current = true;
      setActive(false);
      setShown(false);
      setVariant(null);
    };
    if (!medium.canPlayType('video/mp4; codecs="avc1.640020"')) {
      disable();
      return;
    }
    let ready = false;
    const deadline = window.setTimeout(() => { if (!ready) disable(); }, 6500);
    const activate = () => {
      if (medium.readyState < 2 || medium.error || failed.current) return;
      ready = true;
      window.clearTimeout(deadline);
      if (window.scrollY <= 8 && masthead.current?.offsetHeight <= document.documentElement.clientHeight - (header?.offsetHeight ?? 0) + 12) {
        setActive(true);
      }
    };
    const on = ['loadeddata', 'canplay'];
    on.forEach((event) => medium.addEventListener(event, activate));
    medium.addEventListener('error', disable);
    window.addEventListener('scroll', activate, { passive: true });
    window.addEventListener('resize', activate);
    activate();
    return () => {
      window.clearTimeout(deadline);
      on.forEach((event) => medium.removeEventListener(event, activate));
      medium.removeEventListener('error', disable);
      window.removeEventListener('scroll', activate);
      window.removeEventListener('resize', activate);
    };
  }, [masthead, variant, video]);

  useEffect(() => {
    if (!active || !variant) return;
    const medium = video.current;
    const wrapper = track.current;
    const panel = masthead.current;
    const header = document.querySelector('.site-header');
    let frame = 0;
    let alive = true;
    let shownOnce = medium.dataset.shown === 'true';
    let lastChapter;
    let lastProgress;
    let isScrolling = false;
    let scrollStopTimer = 0;

    const queue = () => { if (alive && !frame) frame = window.requestAnimationFrame(update); };

    function update() {
      frame = 0;
      if (!wrapper || !panel || !medium) return;
      const rect = wrapper.getBoundingClientRect();
      const start = rect.top;
      const headerBottom = header?.getBoundingClientRect().bottom ?? 0;
      const travel = wrapper.offsetHeight - panel.offsetHeight;
      const at = motionPosition(headerBottom - start, travel, medium.duration);

      if (at.chapter !== lastChapter) { lastChapter = at.chapter; setChapter(at.chapter); }
      if (at.progress !== lastProgress) {
        lastProgress = at.progress;
        wrapper.style.setProperty('--film-progress', String(at.progress));
      }

      // If hero has scrolled completely out of view:
      if (rect.bottom < 0 || rect.top > window.innerHeight) {
        if (!medium.paused) medium.pause();
        return;
      }

      // When the user is scrolling down through the track:
      if (isScrolling && at.progress > 0.015 && travel > 0) {
        if (!medium.paused) medium.pause();
        if (!medium.seeking && Math.abs(medium.currentTime - at.time) > halfFrame) {
          seek(at.time);
        }
        if (!shownOnce) {
          shownOnce = true;
          setShown(true);
        }
      } else if (at.progress <= 0.015 || !isScrolling) {
        // Animation animates itself automatically (no need to wait for scroll)
        if (!shownOnce && medium.currentTime > 0) {
          shownOnce = true;
          setShown(true);
        }
        if (medium.ended || (medium.duration > 0 && medium.currentTime >= medium.duration - 0.2)) {
          seek(0);
          medium.play().catch(() => {});
        } else if (medium.paused && !medium.seeking) {
          medium.play().catch(() => {});
        }
        queue();
      }
    }

    const onScroll = () => {
      isScrolling = true;
      window.clearTimeout(scrollStopTimer);
      scrollStopTimer = window.setTimeout(() => {
        isScrolling = false;
        queue();
      }, 500);
      queue();
    };

    function playIntro(goHome) {
      if (goHome) window.scrollTo({ top: 0, behavior: 'instant' });
      seek(0);
      medium.play().catch(() => {
        if (!alive) return;
        queue();
      });
      queue();
    }
    playFromStart.current = playIntro;

    const stopOnHide = () => {
      if (document.visibilityState !== 'hidden') return;
      medium.pause();
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', queue);
    medium.addEventListener('seeked', queue);
    medium.addEventListener('timeupdate', queue);
    medium.addEventListener('ended', queue);
    document.addEventListener('visibilitychange', stopOnHide);

    if (!attempted.current && window.scrollY <= 8) {
      attempted.current = true;
      playIntro(false);
    } else {
      queue();
    }

    return () => {
      alive = false;
      window.cancelAnimationFrame(frame);
      window.clearTimeout(scrollStopTimer);
      medium.pause();
      playFromStart.current = null;
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', queue);
      medium.removeEventListener('seeked', queue);
      medium.removeEventListener('timeupdate', queue);
      medium.removeEventListener('ended', queue);
      document.removeEventListener('visibilitychange', stopOnHide);
    };
  }, [active, masthead, seek, track, variant, video]);

  return {
    variant, src: variant ? sources[variant] : null, active, shown, chapter,
    replay: () => playFromStart.current?.(true),
  };
}
