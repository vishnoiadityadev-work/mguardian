import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export default function NotFoundPage({ onBackHome, onNavigatePage }) {
  return (
    <main className="site-main meta-page-main" tabIndex={-1}>
      <section className="site-section home-inner meta-page-hero py-16" aria-labelledby="not-found-title">
        <p className="text-sm font-semibold text-accent mb-3">Error 404</p>
        <h1 id="not-found-title" className="meta-page-title mb-4">
          Page Not Found
        </h1>
        <p className="text-base text-ink-2 max-w-xl leading-relaxed mb-8">
          The page you are looking for does not exist or may have moved. Return to our homepage or explore our
          services and Meta-Morphosys platform below.
        </p>

        <div className="home-flagship-actions flex flex-wrap gap-3">
          <a
            href="/"
            onClick={(event) => onBackHome?.('home', event)}
            className="site-button site-button--dots"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Back to Home
          </a>
          <a
            href="/metamorphosys"
            onClick={(event) => onNavigatePage?.('metamorphosys', event)}
            className="site-button site-button--outline"
          >
            Explore Meta-Morphosys
            <ArrowRight size={16} aria-hidden="true" />
          </a>
          <a
            href="/contact"
            onClick={(event) => onNavigatePage?.('contact', event)}
            className="site-button site-button--outline"
          >
            Contact Us
          </a>
        </div>
      </section>
    </main>
  );
}
