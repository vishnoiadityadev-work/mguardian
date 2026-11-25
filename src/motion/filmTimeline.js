export const FILM_FRAME_RATE = 24;
export const FILM_SECONDS = 10;
export const INTRO_SECONDS = 1.5;

export function filmVariant({ compact, reducedMotion, saveData }) {
  return reducedMotion || saveData ? null : compact ? 'mobile' : 'desktop';
}

export function motionPosition(offset, travel, duration = FILM_SECONDS) {
  const progress = Number.isFinite(offset) && Number.isFinite(travel) && travel > 0
    ? Math.max(0, Math.min(1, offset / travel))
    : 0;
  const end = Number.isFinite(duration) ? Math.max(INTRO_SECONDS, duration - 1 / FILM_FRAME_RATE) : INTRO_SECONDS;
  return {
    progress,
    time: INTRO_SECONDS + (end - INTRO_SECONDS) * progress,
    chapter: progress < .28 ? 'concept' : progress < .68 ? 'delivery' : 'outcome',
  };
}
