import React, { useEffect, useState } from 'react';
import { initAnalytics, trackPageView } from '../../services/analytics';

const CONSENT_KEY = 'mg_cookie_consent_v1';

function readStoredConsent() {
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage.getItem(CONSENT_KEY);
  } catch {
    return null;
  }
}

export default function CookieConsent({ activePage = 'home', onNavigatePage }) {
  const [choice, setChoice] = useState(() => readStoredConsent());
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (choice === 'accepted') {
      initAnalytics();
      trackPageView(activePage);
    }
  }, [choice, activePage]);

  if (!mounted || choice !== null) return null;

  const saveChoice = (value) => {
    try {
      window.localStorage.setItem(CONSENT_KEY, value);
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }
    setChoice(value);
  };

  return (
    <aside
      role="dialog"
      aria-label="Cookie consent"
      className="fixed bottom-4 right-4 left-4 sm:left-auto sm:max-w-md z-50 rounded-xl border border-rule bg-surface p-4 shadow-lg"
    >
      <p className="text-xs sm:text-sm text-ink-2 leading-relaxed">
        We use optional analytics cookies to understand site traffic. Read our{' '}
        <a
          href="/privacy"
          onClick={(event) => onNavigatePage?.('privacy', event)}
          className="text-accent underline font-medium"
        >
          Privacy Policy
        </a>
        .
      </p>
      <div className="mt-3 flex flex-wrap items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => saveChoice('declined')}
          className="rounded-lg border border-rule px-3 py-1.5 text-xs font-medium text-ink-2 hover:text-ink transition-colors"
        >
          Decline
        </button>
        <button
          type="button"
          onClick={() => saveChoice('accepted')}
          className="rounded-lg bg-accent px-3.5 py-1.5 text-xs font-semibold text-white hover:opacity-95 transition-opacity"
        >
          Accept Cookies
        </button>
      </div>
    </aside>
  );
}
