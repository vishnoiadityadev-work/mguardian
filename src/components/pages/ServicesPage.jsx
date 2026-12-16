import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import EngagementScopeConfigurator from '../common/EngagementScopeConfigurator';
import PageBreadcrumb from '../common/PageBreadcrumb';
import { coreServices, deliveryImpact } from '../../data/services';

export default function ServicesPage({ onBackHome, onNavigatePage, onOpenServiceDetail }) {
  return (
    <main className="site-main meta-page-main" tabIndex={-1}>
      <section className="site-section home-inner meta-page-hero" aria-labelledby="services-page-title">
        <PageBreadcrumb sectionId="services" onBackHome={onBackHome} />

        <div className="meta-section-header">
          <h1 id="services-page-title" className="meta-page-title">
            Our Core Services
          </h1>
          <p>
            Strategy to execution across PMO consulting, IT engineering, finance, and compliance.
          </p>
          <div className="home-flagship-actions mt-5">
            <a
              href="/contact"
              onClick={(event) => onNavigatePage?.('contact', event)}
              className="site-button"
            >
              Start Conversation
              <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a
              href="/metamorphosys"
              onClick={(event) => onNavigatePage?.('metamorphosys', event)}
              className="site-button site-button--outline"
            >
              Explore Metamorphosys
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {coreServices.map(({ id, slug, icon: Icon, title, detail, detailTitle, capabilities, path }) => (
            <article key={id} className="meta-cap-card flex flex-col justify-between p-7">
              <div>
                <div className="flex items-start gap-3.5 mb-4">
                  <Icon className="w-6 h-6 text-accent shrink-0 mt-1" strokeWidth={1.75} aria-hidden="true" />
                  <div>
                    <h2 className="text-xl text-ink">{title}</h2>
                    {detailTitle && <p className="text-xs font-medium text-accent mt-0.5">{detailTitle}</p>}
                  </div>
                </div>

                <p className="text-sm sm:text-base text-ink-2 leading-relaxed mb-5">{detail}</p>

                <ul className="space-y-2 mb-6">
                  {capabilities.map((capability) => (
                    <li key={capability} className="flex items-start gap-2.5 text-sm font-medium text-ink-2">
                      <CheckCircle2 size={16} className="text-accent shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{capability}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {path && (
                <div className="pt-4 border-t border-rule">
                  <a
                    href={path}
                    onClick={(event) => onOpenServiceDetail?.(slug, event)}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-accent hover:underline whitespace-nowrap"
                  >
                    Read Full Practice Details
                    <ArrowRight size={15} aria-hidden="true" />
                  </a>
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      <EngagementScopeConfigurator onNavigatePage={onNavigatePage} />

      <section className="site-section home-inner meta-page-capabilities" aria-labelledby="services-impact-title">
        <div className="meta-section-header">
          <h2 id="services-impact-title">Proven Cross-Border Delivery</h2>
          <p>
            From setting up regulated entities in the UAE to leading enterprise software initiatives across Europe and
            India.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {deliveryImpact.map((item) => (
            <article key={item.step} className="meta-cap-card">
              <div className="flex items-center justify-between mb-3">
                <span className="num text-xs font-bold px-2.5 py-1 rounded-sm bg-accent-wash text-accent">
                  {item.step}
                </span>
                <span className="text-xs font-medium text-muted">{item.timeframe}</span>
              </div>
              <h3 className="text-lg text-ink mb-2">{item.title}</h3>
              <p>{item.summary}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
