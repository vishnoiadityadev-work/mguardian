export const sectionLinks = [
  ['home', 'Home'],
  ['services', 'Services'],
  ['products', 'Products'],
  ['about', 'About Us'],
  ['careers', 'Careers'],
  ['contact', 'Contact Us'],
];

export function sectionIdFromHash(hash) {
  const id = hash.slice(1);
  try {
    return decodeURIComponent(id);
  } catch {
    return id;
  }
}

export function startHomepageAtHero() {
  const { history, location } = window;
  const entrySection = sectionIdFromHash(location.hash);
  // A full page load starts at Home; specific bookmarks like #open-roles still work.
  if (entrySection && !sectionLinks.some(([id]) => id === entrySection)) return;

  // Clear the section before it exists in the DOM, without adding a history entry.
  if (location.hash) {
    const url = new URL(location.href);
    url.hash = '';
    history.replaceState(history.state, '', url);
  }

  // Don't let restoration override the landing position on this load.
  if (history.scrollRestoration === 'auto') {
    history.scrollRestoration = 'manual';
    const resumeRestoration = () => window.requestAnimationFrame(() => {
      history.scrollRestoration = 'auto';
    });
    if (document.readyState === 'complete') resumeRestoration();
    else window.addEventListener('pageshow', resumeRestoration, { once: true });
  }
  window.scrollTo(0, 0);
}
