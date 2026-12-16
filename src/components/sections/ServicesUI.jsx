import React, { useEffect, useId, useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { homepageCoreServices } from '../../data/services';

export default function ServicesUI({ onOpenServices, onOpenServiceDetail }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const baseId = useId();

  useEffect(() => {
    if (paused) return undefined;
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % homepageCoreServices.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [paused]);

  const current = homepageCoreServices[activeIndex];
  const Icon = current.icon;

  return (
    <section id="services" className="site-section home-inner" aria-labelledby="services-title" tabIndex={-1}>
      <div
        className="home-services"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false);
        }}
      >
        <div className="home-services-intro">
          <div>
            <h2 id="services-title">Our Core Services</h2>
            <p>
              End-to-end execution across{' '}
              <strong className="text-ink">
                Business Consultation &amp; Assessment, Project Management, IT Services, and Project Finance.
              </strong>
            </p>
          </div>
        </div>

        {/* 4 Service Switcher Tabs */}
        <div
          role="tablist"
          aria-label="Core services carousel"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 mt-6"
        >
          {homepageCoreServices.map((service, index) => {
            const TabIcon = service.icon;
            const selected = index === activeIndex;
            return (
              <button
                key={service.id}
                id={`${baseId}-tab-${service.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveIndex(index)}
                className={`flex items-center gap-2.5 px-4 py-3 text-left text-xs sm:text-sm font-semibold rounded-lg border transition-colors cursor-pointer ${
                  selected
                    ? 'bg-brand-accent border-accent text-accent-ink'
                    : 'bg-surface border-rule text-ink-2 hover:border-accent-edge'
                }`}
              >
                <span className="num text-xs opacity-80">{service.step}</span>
                <TabIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="truncate">{service.title}</span>
              </button>
            );
          })}
        </div>

        {/* Single-Card Active Carousel View */}
        <div
          key={current.id}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${current.id}`}
          className="mt-6 rounded-xl border border-rule bg-surface p-6 sm:p-8 lg:p-10 transition-opacity duration-300"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
            <div className="lg:col-span-6 space-y-4">
              <div className="flex items-center gap-3">
                <span className="inline-flex size-10 items-center justify-center rounded-lg bg-accent-wash text-accent border border-accent-edge">
                  <Icon className="w-5 h-5" strokeWidth={1.6} aria-hidden="true" />
                </span>
                <div>
                  <span className="num text-xs font-bold text-accent block">{current.step} · {current.detailTitle}</span>
                  <h3 className="text-xl sm:text-2xl font-semibold text-ink">{current.title}</h3>
                </div>
              </div>

              <p className="text-sm sm:text-base text-ink-2 leading-relaxed m-0">
                {current.detail}
              </p>

              <div className="pt-2">
                <a
                  href={current.path}
                  onClick={(event) => onOpenServiceDetail?.(current.slug, event)}
                  className="site-button site-button--outline whitespace-nowrap"
                >
                  Learn More
                  <ArrowRight size={15} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 lg:border-l lg:border-rule lg:pl-8">
              <h4 className="text-xs font-semibold text-muted mb-3">Key Deliverables</h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 m-0 p-0 list-none">
                {current.capabilities.map((capability) => (
                  <li key={capability} className="flex items-start gap-2 text-sm text-ink-2">
                    <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{capability}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Single Clean Bottom CTA */}
        <div className="home-services-actions mt-6">
          <a href="/services" onClick={onOpenServices} className="site-button">
            Explore Services
            <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
