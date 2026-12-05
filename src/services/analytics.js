const ATTRIBUTION_STORAGE_KEY = 'mg_attribution_v1';

const UTM_PARAMS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];

let gaInitialized = false;

/**
 * Captures UTM campaign parameters, landing path, and referrer once per session.
 */
export function captureAttribution() {
  if (typeof window === 'undefined') return {};
  try {
    const existingRaw = window.sessionStorage.getItem(ATTRIBUTION_STORAGE_KEY);
    const existing = existingRaw ? JSON.parse(existingRaw) : {};
    const params = new URLSearchParams(window.location.search);
    const updates = {};

    for (const key of UTM_PARAMS) {
      const value = params.get(key)?.trim();
      if (value) updates[key] = value;
    }

    const next = {
      landing_path: existing.landing_path || window.location.pathname || '/',
      referrer: existing.referrer || (typeof document !== 'undefined' ? document.referrer : '') || '',
      ...existing,
      ...updates,
    };

    window.sessionStorage.setItem(ATTRIBUTION_STORAGE_KEY, JSON.stringify(next));
    return next;
  } catch {
    return {};
  }
}

export function getAttribution() {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.sessionStorage.getItem(ATTRIBUTION_STORAGE_KEY);
    return raw ? JSON.parse(raw) : captureAttribution();
  } catch {
    return {};
  }
}

/**
 * Loads GA4 dynamically only when VITE_GA_MEASUREMENT_ID is explicitly configured.
 */
export function initAnalytics() {
  if (typeof window === 'undefined' || gaInitialized) return;
  captureAttribution();

  const measurementId = import.meta.env?.VITE_GA_MEASUREMENT_ID?.trim();
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== 'function') {
    window.gtag = function gtag() {
      window.dataLayer.push(arguments);
    };
  }

  if (!measurementId) {
    gaInitialized = true;
    return;
  }

  window.gtag('js', new Date());
  window.gtag('config', measurementId, { send_page_view: false });

  if (!document.querySelector('script[data-ga-loader]')) {
    const script = document.createElement('script');
    script.async = true;
    script.dataset.gaLoader = measurementId;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
    document.head.appendChild(script);
  }

  gaInitialized = true;
}

/**
 * Emits a structured traction/funnel event to GA4 / dataLayer with session attribution.
 */
export function trackEvent(eventName, params = {}) {
  if (typeof window === 'undefined') return;
  const measurementId = import.meta.env?.VITE_GA_MEASUREMENT_ID?.trim();
  const payload = {
    ...getAttribution(),
    ...params,
  };

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: eventName, ...payload });

  if (measurementId && typeof window.gtag === 'function') {
    window.gtag('event', eventName, payload);
  }
}

export function trackPageView(pageKey) {
  if (typeof window === 'undefined') return;
  trackEvent('page_view', {
    page_key: pageKey || 'home',
    page_path: window.location.pathname || '/',
    page_title: typeof document !== 'undefined' ? document.title : '',
  });
}

/**
 * Attaches lightweight delegated click tracking for CTAs, phone/email desks, and WhatsApp links.
 */
export function attachGlobalCtaTracking() {
  if (typeof document === 'undefined') return () => { };

  function handleDocumentClick(event) {
    const target = event.target?.closest?.('a, button');
    if (!target) return;

    const href = target.getAttribute('href') || '';
    const isTrackedButton =
      target.classList.contains('site-button') ||
      target.classList.contains('site-link-quiet') ||
      target.classList.contains('site-nav-cta') ||
      target.classList.contains('site-footer-cta') ||
      target.classList.contains('meta-back-link');
    const isDirectChannel =
      href.startsWith('tel:') ||
      href.startsWith('mailto:') ||
      href.includes('wa.me/');

    if (!isTrackedButton && !isDirectChannel) return;

    const label = (target.getAttribute('aria-label') || target.textContent || '').replace(/\s+/g, ' ').trim();
    trackEvent('cta_click', {
      cta_label: label.slice(0, 80),
      cta_href: href || target.type || 'button',
      channel_type: href.includes('wa.me/')
        ? 'whatsapp'
        : href.startsWith('tel:')
          ? 'phone'
          : href.startsWith('mailto:')
            ? 'email'
            : 'navigation',
    });
  }

  document.addEventListener('click', handleDocumentClick);
  return () => document.removeEventListener('click', handleDocumentClick);
}

