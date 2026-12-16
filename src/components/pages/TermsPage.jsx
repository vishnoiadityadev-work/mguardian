import React from 'react';
import PageBreadcrumb from '../common/PageBreadcrumb';

export default function TermsPage({ onBackHome, onNavigatePage }) {
  return (
    <main className="site-main meta-page-main" tabIndex={-1}>
      <section className="site-section home-inner meta-page-hero" aria-labelledby="terms-page-title">
        <PageBreadcrumb sectionId="home" onBackHome={onBackHome} />

        <h1 id="terms-page-title" className="meta-page-title mb-4">
          Terms &amp; Conditions
        </h1>
        <p className="text-sm text-muted mb-8">
          Effective Date: December 2026 · The Guardian Group LLC (UAE) &amp; The Guardian Corp (India)
        </p>

        <div className="space-y-6 max-w-3xl text-sm sm:text-base text-ink-2 leading-relaxed">
          <section aria-labelledby="tc-use">
            <h2 id="tc-use" className="text-lg font-bold text-ink mb-2">1. Acceptance &amp; Website Use</h2>
            <p>
              By accessing or using this website, you agree to comply with these Terms &amp; Conditions and all
              applicable laws. You may not attempt to disrupt website operations, submit automated spam, or bypass
              security controls.
            </p>
          </section>

          <section aria-labelledby="tc-services">
            <h2 id="tc-services" className="text-lg font-bold text-ink mb-2">2. Services &amp; Product Information</h2>
            <p>
              Descriptions of Project Management, IT Services, Project Finance, and Meta-Morphosys on this website are
              for informational purposes. Formal engagements, deliverables, and service-level commitments are governed
              by separate written agreements executed with The Guardian Group LLC or The Guardian Corp.
            </p>
          </section>

          <section aria-labelledby="tc-ip">
            <h2 id="tc-ip" className="text-lg font-bold text-ink mb-2">3. Intellectual Property</h2>
            <p>
              All trademarks, brand assets, copy, visuals, and software presented on this site remain the intellectual
              property of The Guardian Group LLC and its respective licensors.
            </p>
          </section>

          <section aria-labelledby="tc-liability">
            <h2 id="tc-liability" className="text-lg font-bold text-ink mb-2">4. Limitation of Liability</h2>
            <p>
              This website is provided on an &ldquo;as available&rdquo; basis. To the maximum extent permitted by law,
              The Guardian Group LLC is not liable for indirect or consequential damages arising from website use.
            </p>
          </section>

          <section aria-labelledby="tc-contact">
            <h2 id="tc-contact" className="text-lg font-bold text-ink mb-2">5. Contact</h2>
            <p>
              Questions regarding these terms may be sent to{' '}
              <a href="mailto:contactus@theguardiancorp.com" className="text-accent underline">
                contactus@theguardiancorp.com
              </a>{' '}
              or via our{' '}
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
