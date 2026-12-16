export const sectionLinks = [
  ['home', 'Home'],
  ['services', 'Services'],
  ['products', 'Products'],
  ['about', 'About Us'],
  ['careers', 'Careers'],
  ['contact', 'Contact Us'],
];

export const METAMORPHOSYS_PATH = '/products/meta-morphosys';

export const PAGE_PATHS = {
  home: '/',
  services: '/services',
  products: '/products/meta-morphosys',
  metamorphosys: '/products/meta-morphosys',
  about: '/about',
  careers: '/careers',
  contact: '/contact',
  privacy: '/privacy',
  terms: '/terms',
};

export const SERVICE_SLUGS = {
  consultation: 'business-consultation-assessment',
  'business-consultation-assessment': 'business-consultation-assessment',
  'project-management': 'project-management',
  'project-managment': 'project-management',
  'it-services': 'it-services',
  'project-finance': 'project-finance',
  'legal-compliance': 'legal-compliance',
};

export function getServicePath(idOrSlug) {
  const slug = SERVICE_SLUGS[idOrSlug] || idOrSlug;
  return `/services/${slug}`;
}

export function getServiceSlugFromPath(pathname) {
  if (!pathname) return null;
  const clean = pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  if (!clean.startsWith('services/')) return null;
  const rawSlug = clean.slice('services/'.length);
  return SERVICE_SLUGS[rawSlug] || null;
}

export function sectionIdFromHash(hash) {
  const id = hash.slice(1);
  try {
    return decodeURIComponent(id);
  } catch {
    return id;
  }
}

export function getPageFromPath(pathname) {
  if (!pathname) return 'home';
  const segment = pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  if (!segment) return 'home';
  if (segment === 'services') return 'services';
  if (getServiceSlugFromPath(pathname)) return 'service-detail';
  if (segment === 'products' || segment === 'metamorphosys' || segment === 'products/meta-morphosys') {
    return 'metamorphosys';
  }
  if (segment === 'about' || segment === 'about-us') return 'about';
  if (segment === 'careers') return 'careers';
  if (segment === 'contact' || segment === 'contact-us') return 'contact';
  if (segment === 'privacy' || segment === 'privacy-policy') return 'privacy';
  if (segment === 'terms' || segment === 'terms-and-conditions') return 'terms';
  return 'not-found';
}

export function isMetamorphosysPath(pathname) {
  return getPageFromPath(pathname) === 'metamorphosys';
}

export function sectionIdFromPath(pathname) {
  const page = getPageFromPath(pathname);
  return page === 'home' ? null : page;
}

export function startHomepageAtHero() {
  if (typeof window === 'undefined') return;
  const { history, location } = window;

  // Dedicated section pages start cleanly at the top of their own view.
  if (getPageFromPath(location.pathname) !== 'home') {
    window.scrollTo(0, 0);
    return;
  }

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
