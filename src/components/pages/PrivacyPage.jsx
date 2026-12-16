import React from 'react';
import PageBreadcrumb from '../common/PageBreadcrumb';

export default function PrivacyPage({ onBackHome, onNavigatePage }) {
  return (
    <main className="site-main meta-page-main" tabIndex={-1}>
      <section className="site-section home-inner meta-page-hero" aria-labelledby="privacy-page-title">
        <PageBreadcrumb sectionId="home" onBackHome={onBackHome} />

        <h1 id="privacy-page-title" className="meta-page-title mb-4">
          Privacy Policy
        </h1>
        <p className="text-sm text-muted mb-8">
          Effective Date: December 2026 · The Guardian Group LLC (UAE) &amp; The Guardian Corp (India)
        </p>

        <div className="space-y-6 max-w-3xl text-sm sm:text-base text-ink-2 leading-relaxed">
          <section aria-labelledby="pp-collect">
            <h2 id="pp-collect" className="text-lg font-bold text-ink mb-2">1. Information We Collect</h2>
            <p>
              When you submit a consultation, demo, or career inquiry through our website, we collect the contact,
              organization, billing address, and verification details you voluntarily provide, including any supporting
              documents you upload. We also collect basic session attribution parameters (such as UTM tags and referrer)
              and, where you consent, anonymized usage analytics via Google Analytics 4.
            </p>
          </section>

          <section aria-labelledby="pp-use">
            <h2 id="pp-use" className="text-lg font-bold text-ink mb-2">2. How We Use Your Information</h2>
            <p>
              We use submitted information strictly to evaluate project inquiries, schedule product demos for
              Meta-Morphosys, process candidate applications, maintain security against spam or abuse, and improve
              our website experience. We do not sell or rent personal data to third parties.
            </p>
          </section>

          <section aria-labelledby="pp-cookies">
            <h2 id="pp-cookies" className="text-lg font-bold text-ink mb-2">3. Cookies &amp; Analytics</h2>
            <p>
              Analytics cookies (Google Analytics 4) are only loaded if you explicitly accept them via our cookie
              consent banner. Essential local storage may be used to remember your theme preference and cookie choice.
              You can clear site storage or decline analytics at any time.
            </p>
          </section>

          <section aria-labelledby="pp-retention">
            <h2 id="pp-retention" className="text-lg font-bold text-ink mb-2">4. Security &amp; Retention</h2>
            <p>
              Form submissions are transmitted over encrypted HTTPS connections and retained only as long as necessary
              to fulfill your request or comply with applicable legal obligations in the UAE and India.
            </p>
          </section>

          <section aria-labelledby="pp-contact">
            <h2 id="pp-contact" className="text-lg font-bold text-ink mb-2">5. Your Rights &amp; Contact</h2>
            <p>
              You may request access to, correction of, or deletion of your personal data by emailing{' '}
              <a href="mailto:contactus@theguardiancorp.com" className="text-accent underline">
                contactus@theguardiancorp.com
              </a>{' '}
              or visiting our{' '}
              <a
                href="/contact"
                onClick={(event) => onNavigatePage?.('contact', event)}
                className="text-accent underline"
              >
                Contact page
              </a>
              .
            </p>
          </section>
        </div>
      </section>
    </main>
  );
}
