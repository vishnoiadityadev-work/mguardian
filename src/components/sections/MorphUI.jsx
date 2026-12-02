import React from 'react';
import { ArrowRight, CheckCircle2, Quote, ShieldCheck } from 'lucide-react';
import ShatterText from '../common/ShatterText';
import { groupCompanies, operationalStandards, statementCards } from '../../data/company';

export default function MorphUI({ onOpenAbout }) {
  return (
    <section id="about" className="site-section site-detail" aria-labelledby="about-title" tabIndex={-1}>
      <div className="section-content home-inner">
        {/* Top Header: Company Profile Narrative & Operational Highlights */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-10 sm:mb-12">
          <div className="lg:col-span-7">
            <h2 id="about-title" className="text-3xl sm:text-4xl lg:text-5xl text-ink leading-[1.12] mb-4">
              <ShatterText>Company Profile &amp;</ShatterText>{' '}
              <ShatterText accent className="inline-block">
                Strategic Goals
              </ShatterText>
            </h2>

            <p className="text-base sm:text-lg text-ink-2 font-medium leading-relaxed max-w-2xl mb-6">
              The Guardian Group LLC is a trusted partner for organizations seeking exceptional project delivery
              and operational excellence across India and the UAE.
            </p>

            <div className="about-cta-group flex flex-wrap items-center gap-3">
              <a href="/about" onClick={onOpenAbout} className="site-button about-cta-primary inline-flex text-sm whitespace-nowrap">
                Explore Company Profile Page
                <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a href="#services" className="site-button site-button--outline inline-flex text-sm">
                Explore Core Services
              </a>
              <a href="#contact" className="site-button site-button--outline inline-flex text-sm">
                Partner With Us
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 bg-paper-2 rounded-card p-5 sm:p-6 border border-rule space-y-3.5">
            <div className="flex items-center justify-between border-b border-rule pb-3">
              <h3 className="text-lg font-medium text-ink">
                Operational Standards
              </h3>
              <span className="text-xs font-medium px-2.5 py-0.5 rounded-pill bg-surface border border-rule text-ink-2">
                Global Delivery
              </span>
            </div>

            {operationalStandards.map((item) => (
              <div key={item.title} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <span className="text-sm font-bold text-ink block">{item.title}</span>
                  <span className="text-xs text-muted">{item.subtitle}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CEO Welcome & Strategic Alignment Message */}
        <div className="site-ink-panel mb-10 sm:mb-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            <div className="lg:col-span-8 space-y-2.5">
              <div className="inline-flex items-center gap-2 text-sm font-medium site-ink-panel-meta">
                <Quote className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Leadership Philosophy</span>
              </div>
              <blockquote className="text-base sm:text-lg font-normal leading-relaxed italic">
                &ldquo;Organizations need dedicated partners who operate as extensions of their teams. By combining project
                management, advisory, and engineering, we turn strategy into measurable reality.&rdquo;
              </blockquote>
            </div>

            <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-ink-band-rule pt-4 lg:pt-0 lg:pl-6 flex flex-col justify-center">
              <div className="text-lg font-bold text-ink-band-ink">Nelson Komathan</div>
              <div className="text-sm site-ink-panel-meta font-medium mb-1">Founder &amp; Chief Executive Officer</div>
              <div className="text-xs text-ink-band-muted">The Guardian Group LLC</div>
            </div>
          </div>
        </div>

        {/* Vision, Mission & Core Values Grid */}
        <div className="mb-10 sm:mb-14">
          <div className="max-w-xl mb-6">
            <h3 className="text-2xl sm:text-3xl text-ink">
              Our Vision, Mission &amp; Values
            </h3>
          </div>

          <div className="section-grid grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {statementCards.map(({ id, title, icon: Icon, lead, text }) => (
              <div
                key={id}
                className="glass-card-final rounded-card p-6 flex flex-col justify-between border border-rule bg-surface transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <Icon className="w-5 h-5 text-accent shrink-0" aria-hidden="true" />
                    <span className="text-xs font-medium text-ink-2 bg-paper-2 px-2.5 py-0.5 rounded-pill">
                      {lead}
                    </span>
                  </div>

                  <h3 className="text-ink text-xl lg:text-2xl leading-snug mb-2">
                    <ShatterText>{title}</ShatterText>
                  </h3>

                  <p className="text-sm text-muted leading-relaxed">
                    {text}
                  </p>
                </div>

                <div className="w-10 h-0.5 bg-accent mt-5" />
              </div>
            ))}
          </div>
        </div>

        {/* Group Companies & Specialized Divisions */}
        <div className="border-t border-rule pt-8 sm:pt-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 gap-4">
            <h3 className="text-2xl sm:text-3xl text-ink">
              Our Group Companies &amp; Divisions
            </h3>
            <p className="text-sm text-muted max-w-md">
              Synchronized regional entities across advisory, engineering, and cross-border regulatory governance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            {groupCompanies.map(({ id, name, location, tag, icon: Icon, desc }) => (
              <div
                key={id}
                className="bg-paper-2 rounded-card p-5 border border-rule hover:border-accent-edge transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <Icon className="w-5 h-5 text-accent shrink-0" aria-hidden="true" />
                    <span className="text-xs font-medium px-2.5 py-0.5 rounded-pill bg-surface border border-rule text-ink-2">
                      {tag}
                    </span>
                  </div>
                  <h4 className="text-ink text-lg mb-1">{name}</h4>
                  <div className="text-xs font-medium text-accent mb-2">{location}</div>
                  <p className="text-sm text-muted leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}

            <div className="governance-highlight-card site-ink-panel p-5 flex flex-col justify-between">
              <div>
                <ShieldCheck className="w-7 h-7 site-ink-panel-meta mb-3" aria-hidden="true" />
                <h4 className="text-lg mb-1">Unified Governance</h4>
                <div className="text-xs font-medium site-ink-panel-meta mb-2">Concept to Reality</div>
                <p className="text-sm leading-relaxed">
                  Shared PMO standards, transparent metrics, and direct executive accountability.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-ink-band-rule">
                <a href="/about" onClick={onOpenAbout} className="text-sm font-medium text-ink-band-ink hover:underline inline-flex items-center gap-1.5">
                  <span>Meet Leadership &amp; Testimonials</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
