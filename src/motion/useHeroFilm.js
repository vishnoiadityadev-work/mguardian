import { useEffect, useState } from 'react';
import desktop from '../assets/guardian-motion/desktop.mp4';
import mobile from '../assets/guardian-motion/mobile.mp4';
import { filmVariant } from './filmTimeline.js';

const sources = { desktop, mobile };
export const COMPACT_FILM = '(max-width: 639px), (max-width: 1023px) and (orientation: portrait)';
const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

export function useHeroFilm({ video }) {
  const [variant, setVariant] = useState(null);
  const [active, setActive] = useState(false);
  const [shown, setShown] = useState(false);
  const [failed, setFailed] = useState(false);

  // Defer video mount slightly until first paint and load complete, without coupling to scroll.
  useEffect(() => {
    const reduced = window.matchMedia(REDUCED_MOTION);
    const compact = window.matchMedia(COMPACT_FILM);
    const connection = navigator.connection;
    let timer = 0;

    const desired = () =>
      filmVariant({
        compact: compact.matches,
        reducedMotion: reduced.matches,
        saveData: connection?.saveData,
      });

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
      if (document.readyState !== 'complete' || failed) return;
      if (variant && choice !== variant) {
        setVariant(choice);
        return;
      }
      if (!variant && !timer) {
        timer = window.setTimeout(() => {
          timer = 0;
          const next = desired();
          if (next && !failed) setVariant(next);
        }, 240);
      }
    }

    window.addEventListener('load', consider, { passive: true });
    window.addEventListener('resize', consider, { passive: true });
    reduced.addEventListener('change', consider);
    compact.addEventListener('change', consider);
    connection?.addEventListener?.('change', consider);
    consider();

    return () => {
      cancelStart();
      window.removeEventListener('load', consider);
      window.removeEventListener('resize', consider);
      reduced.removeEventListener('change', consider);
      compact.removeEventListener('change', consider);
      connection?.removeEventListener?.('change', consider);
    };
  }, [failed, variant]);

  useEffect(() => {
    if (!variant) return undefined;
    const medium = video.current;
    if (!medium) return undefined;

    let cancelled = false;
    const disable = () => {
      if (cancelled) return;
      setFailed(true);
      setActive(false);
      setShown(false);
      setVariant(null);
    };

    if (!medium.canPlayType('video/mp4; codecs="avc1.640020"')) {
      disable();
      return undefined;
    }

    let ready = false;
    const deadline = window.setTimeout(() => {
      if (!ready) disable();
    }, 6500);

    const activate = () => {
      if (cancelled || medium.readyState < 2 || medium.error) return;
      ready = true;
      window.clearTimeout(deadline);
      setActive(true);
    };

    const events = ['loadeddata', 'canplay'];
    events.forEach((event) => medium.addEventListener(event, activate));
    medium.addEventListener('error', disable);
    activate();

    return () => {
      cancelled = true;
      window.clearTimeout(deadline);
      events.forEach((event) => medium.removeEventListener(event, activate));
      medium.removeEventListener('error', disable);
    };
  }, [variant, video]);

  useEffect(() => {
    if (!active || !variant) return undefined;
    const medium = video.current;
    if (!medium) return undefined;

    let alive = true;

    const reveal = () => {
      if (!alive) return;
      setShown(true);
    };

    const startPlayback = () => {
      if (!alive || document.visibilityState === 'hidden') return;
      if (medium.paused) {
        medium.play().then(reveal).catch(() => {});
      } else {
        reveal();
      }
    };

    const handleVisibility = () => {
      if (document.visibilityState === 'hidden') {
        medium.pause();
      } else {
        startPlayback();
      }
    };

    medium.addEventListener('playing', reveal);
    document.addEventListener('visibilitychange', handleVisibility);
    startPlayback();

    return () => {
      alive = false;
      medium.pause();
      medium.removeEventListener('playing', reveal);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [active, variant, video]);

  return {
    variant,
    src: variant ? sources[variant] : null,
    active,
    shown,
  };
}
