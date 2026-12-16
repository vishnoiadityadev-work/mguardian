import React from 'react';
import { ArrowRight } from 'lucide-react';
import ShatterText from '../common/ShatterText';

export default function CareersUI({ onOpenCareers, onNavigatePage }) {
  return (
    <section id="careers" className="site-section site-detail py-10 sm:py-12" aria-labelledby="careers-title" tabIndex={-1}>
      <div className="section-content home-inner">
        <div className="rounded-xl border border-rule bg-surface p-6 sm:p-8 lg:px-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <h2 id="careers-title" className="text-3xl sm:text-4xl text-ink leading-[1.12] mb-2">
              <ShatterText>Shape The</ShatterText>{' '}
              <ShatterText accent className="inline-block">
                Future.
              </ShatterText>
            </h2>
            <p className="text-base font-medium text-accent m-0">
              Build Next-Generation Solutions With Us
            </p>
          </div>

          <div className="careers-cta-group flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="/contact"
              onClick={(event) => onNavigatePage?.('contact', event)}
              className="site-button careers-cta-primary"
            >
              Apply / Send CV
              <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a href="/careers" onClick={onOpenCareers} className="site-button site-button--outline">
              Explore Careers Page
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
