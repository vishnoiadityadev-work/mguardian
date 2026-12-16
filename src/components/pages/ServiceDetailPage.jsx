import React from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { coreServices, findServiceBySlug } from '../../data/services';

export default function ServiceDetailPage({ serviceSlug, onBackHome, onNavigatePage, onOpenServiceDetail }) {
  const service = findServiceBySlug(serviceSlug);
  const Icon = service.icon;
  const { detailPage } = service;
  const siblingServices = coreServices.filter((s) => s.slug !== service.slug);

  return (
    <main className="site-main meta-page-main" tabIndex={-1}>
      <section className="site-section home-inner meta-page-hero" aria-labelledby="service-detail-title">
        <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-muted mb-6">
          <a
            href="/services"
            onClick={(event) => onNavigatePage?.('services', event)}
            className="inline-flex items-center gap-1.5 text-ink-2 hover:text-accent transition-colors"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            <span>Back to All Services</span>
          </a>
          <span aria-hidden="true">/</span>
          <a
            href="/"
            onClick={(event) => onBackHome?.('home', event)}
            className="hover:text-accent transition-colors"
          >
            Home
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-10">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-accent mb-3">
              <Icon className="w-4 h-4" aria-hidden="true" />
              <span className="num">{service.step}</span>
              <span>· {service.detailTitle}</span>
            </div>

            <h1 id="service-detail-title" className="meta-page-title mb-4">
              {service.title}
            </h1>

            <p className="text-base sm:text-lg text-ink-2 leading-relaxed max-w-3xl mb-6">
              {detailPage?.intro || service.detail}
            </p>

            <div className="home-flagship-actions flex flex-wrap gap-3">
              <a
                href="/contact"
                onClick={(event) => onNavigatePage?.('contact', event)}
                className="site-button site-button--dots"
              >
                Book a Free Consulting Call
                <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a
                href="/services"
                onClick={(event) => onNavigatePage?.('services', event)}
                className="site-button site-button--outline"
              >
                Explore All Practices
              </a>
            </div>
          </div>

          <aside className="lg:col-span-4 rounded-xl border border-rule bg-surface p-6">
            <h2 className="text-sm font-bold text-ink mb-3">Core Capabilities</h2>
            <ul className="space-y-2.5 m-0 p-0 list-none">
              {service.capabilities.map((cap) => (
                <li key={cap} className="flex items-start gap-2 text-sm text-ink-2">
                  <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>

        {detailPage?.modules && (
          <div className="pt-8 border-t border-rule">
            <h2 className="text-2xl sm:text-3xl font-semibold text-ink mb-6">
              {detailPage.sectionHeading}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {detailPage.modules.map((mod, idx) => (
                <article
                  key={mod.title}
                  className="meta-cap-card rounded-xl border border-rule bg-surface p-6 flex flex-col justify-between"
                >
                  <div>
                    <span className="num text-xs font-bold text-accent block mb-2">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <h3 className="text-lg font-semibold text-ink mb-2">{mod.title}</h3>
                    <p className="text-sm text-ink-2 leading-relaxed m-0">{mod.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {detailPage?.methodologyNote && (
          <div className="mt-10 rounded-xl border border-rule bg-surface p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <p className="text-sm sm:text-base text-ink-2 leading-relaxed max-w-3xl m-0">
              {detailPage.methodologyNote}
            </p>
            <a
              href="/contact"
              onClick={(event) => onNavigatePage?.('contact', event)}
              className="site-button shrink-0 whitespace-nowrap"
            >
              Contact Us
              <ArrowRight size={15} aria-hidden="true" />
            </a>
          </div>
        )}

        <div className="mt-12 pt-8 border-t border-rule">
          <h2 className="text-lg font-semibold text-ink mb-4">Explore Other Practices</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {siblingServices.map((other) => {
              const OtherIcon = other.icon;
              return (
                <a
                  key={other.id}
                  href={other.path}
                  onClick={(event) => onOpenServiceDetail?.(other.slug, event)}
                  className="rounded-lg border border-rule bg-surface p-4 hover:border-accent-edge transition-colors block"
                >
                  <div className="flex items-center gap-2 text-xs font-bold text-accent mb-1.5">
                    <OtherIcon className="w-4 h-4" aria-hidden="true" />
                    <span className="num">{other.step}</span>
                  </div>
                  <strong className="text-sm font-semibold text-ink block">{other.title}</strong>
                </a>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
