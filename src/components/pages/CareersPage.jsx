import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import PageBreadcrumb from '../common/PageBreadcrumb';
import { careerPerks, openRoles } from '../../data/careers';

export default function CareersPage({ onBackHome, onNavigatePage }) {
  return (
    <main className="site-main meta-page-main" tabIndex={-1}>
      <section className="site-section home-inner meta-page-hero" aria-labelledby="careers-page-title">
        <PageBreadcrumb sectionId="careers" onBackHome={onBackHome} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-10 lg:mb-14">
          <div className="lg:col-span-7">
            <h1 id="careers-page-title" className="meta-page-title mb-3">
              Shape The Future.
            </h1>

            <p className="text-base md:text-lg font-medium text-accent mb-3">
              Build Next-Generation Solutions With Us
            </p>

            <p className="text-base sm:text-lg text-ink-2 font-medium leading-relaxed max-w-2xl mb-6">
              Join cross-border PMO, engineering, and legal teams shipping systems across India and the UAE.
            </p>

            <div className="home-flagship-actions">
              <a
                href="mailto:contactus@theguardiancorp.com?subject=Career%20enquiry"
                className="site-button"
              >
                Apply / Send CV
                <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a href="#open-roles" className="site-button site-button--outline">
                View All Openings
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 bg-surface rounded-card p-6 border border-rule">
            <div className="flex items-center justify-between gap-2 mb-4">
              <h2 className="text-lg font-medium text-ink">
                Culture &amp; Global Benefits
              </h2>
              <span className="num text-xs font-bold px-2.5 py-0.5 rounded-pill bg-accent-wash text-accent shrink-0">
                {careerPerks.length} Perks
              </span>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5 border-t border-rule pt-4">
              {careerPerks.map((perk) => (
                <li
                  key={perk}
                  className="flex items-center gap-2 text-xs font-medium text-ink-2"
                >
                  <CheckCircle2 className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                  <span>{perk}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div id="open-roles" tabIndex={-1} className="section-grid grid grid-cols-1 md:grid-cols-3 gap-8">
          {openRoles.map(({ id, title, department, location, type, icon: Icon, bullets }) => (
            <div
              key={id}
              className="glass-card-final rounded-card p-6 lg:p-7 flex flex-col justify-between border border-rule bg-surface"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <Icon className="w-6 h-6 text-accent shrink-0" aria-hidden="true" />
                  <span className="text-xs font-medium px-3 py-0.5 rounded-pill bg-accent-wash text-accent border border-accent-edge">
                    {type}
                  </span>
                </div>

                <h3 className="text-ink text-xl leading-snug mb-1.5">{title}</h3>
                <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-x-2 gap-y-0.5 mb-4 text-xs">
                  <span className="font-bold text-accent">{department}</span>
                  <span className="text-muted">{location}</span>
                </div>

                <ul className="space-y-2.5 mb-7">
                  {bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5 text-sm text-ink-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                      <span className="leading-snug">{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={'mailto:contactus@theguardiancorp.com?subject=' + encodeURIComponent('Application: ' + title)}
                className="site-button w-full justify-center"
                aria-label={'Apply For Position: ' + title + ' by email'}
              >
                Apply For Position
              </a>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href="/about"
            onClick={(event) => onNavigatePage?.('about', event)}
            className="text-sm font-medium text-accent hover:underline inline-flex items-center gap-1.5"
          >
            <span>Meet the Leadership Team at The Guardian Group</span>
            <ArrowRight size={14} aria-hidden="true" />
          </a>
        </div>
      </section>
    </main>
  );
}
