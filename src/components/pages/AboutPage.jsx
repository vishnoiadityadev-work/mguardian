import React from 'react';
import { ArrowRight, CheckCircle2, Quote, ShieldCheck } from 'lucide-react';
import PageBreadcrumb from '../common/PageBreadcrumb';
import { VertexBentoShowcase, VertexTestimonialsGrid } from '../common/VertexArchitecture';
import {
  groupCompanies,
  leadershipTeam,
  operationalStandards,
  statementCards,
} from '../../data/company';

export default function AboutPage({ onBackHome, onNavigatePage }) {
  return (
    <main className="site-main meta-page-main" tabIndex={-1}>
      <section className="site-section home-inner meta-page-hero" aria-labelledby="about-page-title">
        <PageBreadcrumb sectionId="about" onBackHome={onBackHome} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-10">
          <div className="lg:col-span-7">
            <h1 id="about-page-title" className="meta-page-title mb-4">
              The Guardian Group LLC
            </h1>

            <p className="text-base sm:text-lg text-ink-2 font-medium leading-relaxed max-w-2xl mb-6">
              Project delivery and technology leadership across India and the UAE.
            </p>

            <div className="home-flagship-actions">
              <a
                href="/services"
                onClick={(event) => onNavigatePage?.('services', event)}
                className="site-button site-button--outline"
              >
                Explore Core Services
              </a>
              <a
                href="/contact"
                onClick={(event) => onNavigatePage?.('contact', event)}
                className="site-button"
              >
                Partner With Us
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 bg-paper-2 rounded-card p-6 border border-rule space-y-3.5">
            <div className="flex items-center justify-between gap-3 border-b border-rule pb-3">
              <h2 className="text-lg font-medium text-ink">
                Operational Standards
              </h2>
              <span className="shrink-0 whitespace-nowrap text-xs font-medium px-2.5 py-0.5 rounded-pill bg-surface border border-rule text-ink-2">
                Est. 2023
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

        {/* CEO Welcome Message */}
        <div className="site-ink-panel mb-12">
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

            <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-ink-band-rule pt-4 lg:pt-0 lg:pl-6">
              <div className="text-lg font-bold text-ink-band-ink">Nelson Komathan</div>
              <div className="text-sm site-ink-panel-meta font-medium mb-1">Chief Executive Officer</div>
              <div className="text-xs text-ink-band-muted">The Guardian Group LLC</div>
            </div>
          </div>
        </div>

        {/* Vision, Mission & Values */}
        <div className="mb-12">
          <div className="meta-section-header">
            <h2>Vision, Mission &amp; Values</h2>
          </div>

          <div className="section-grid grid grid-cols-1 md:grid-cols-3 gap-6">
            {statementCards.map(({ id, step, title, icon: Icon, lead, text }) => (
              <div
                key={id}
                className="glass-card-final rounded-card p-6 flex flex-col justify-between border border-rule bg-surface"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-2">
                      <Icon className="w-5 h-5 text-accent shrink-0" aria-hidden="true" />
                      <span className="num text-xs font-bold text-accent">{step}</span>
                    </div>
                    <span className="text-xs font-medium text-ink-2 bg-paper-2 px-2.5 py-0.5 rounded-pill shrink-0 whitespace-nowrap">
                      {lead}
                    </span>
                  </div>

                  <h3 className="text-ink text-xl lg:text-2xl leading-snug mb-2">{title}</h3>
                  <p className="text-sm text-muted leading-relaxed">{text}</p>
                </div>

                <div className="w-10 h-0.5 bg-accent mt-5" />
              </div>
            ))}
          </div>
        </div>

        {/* Group Companies */}
        <div className="mb-12 border-t border-rule pt-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 gap-4">
            <h2 className="text-2xl sm:text-3xl text-ink">
              Our Group Companies &amp; Divisions
            </h2>
            <p className="text-sm text-muted max-w-md">
              Synchronized regional entities across advisory, engineering, and regulatory governance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {groupCompanies.map(({ id, step, name, location, tag, icon: Icon, desc }) => (
              <div
                key={id}
                className="bg-paper-2 rounded-card p-5 border border-rule flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2">
                      <Icon className="w-5 h-5 text-accent shrink-0" aria-hidden="true" />
                      <span className="num text-xs font-bold text-accent">{step}</span>
                    </div>
                    <span className="text-xs font-medium px-2.5 py-0.5 rounded-pill bg-surface border border-rule text-ink-2 shrink-0 whitespace-nowrap">
                      {tag}
                    </span>
                  </div>
                  <h3 className="text-ink text-lg mb-1">{name}</h3>
                  <div className="text-xs font-medium text-accent mb-2">{location}</div>
                  <p className="text-sm text-muted leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}

            <div className="governance-highlight-card site-ink-panel p-5 flex flex-col justify-between">
              <div>
                <ShieldCheck className="w-7 h-7 site-ink-panel-meta mb-3" aria-hidden="true" />
                <h3 className="text-lg mb-1">Unified Governance</h3>
                <div className="text-xs font-medium site-ink-panel-meta mb-2">Concept to Reality</div>
                <p className="text-sm leading-relaxed">
                  Shared PMO standards, transparent metrics, and direct executive accountability.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-ink-band-rule">
                <a
                  href="/contact"
                  onClick={(event) => onNavigatePage?.('contact', event)}
                  className="text-sm font-medium text-ink-band-ink hover:underline inline-flex items-center gap-1.5"
                >
                  <span>Connect with Leadership</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive How Guardian Operates Bento */}
        <div className="mb-12">
          <div className="meta-section-header">
            <h2>How Guardian Executes End-to-End</h2>
          </div>
          <VertexBentoShowcase />
        </div>

        {/* Leadership Team */}
        <div className="mb-12">
          <div className="meta-section-header">
            <h2>Leadership &amp; Domain Specialists</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {leadershipTeam.map((member) => (
              <article key={member.name} className="meta-cap-card">
                <p className="text-xs font-medium text-accent mb-1">{member.role}</p>
                <h3 className="text-lg text-ink mb-1.5">{member.name}</h3>
                <p className="text-sm text-muted leading-relaxed">{member.bio}</p>
              </article>
            ))}
          </div>
        </div>

        {/* Client Testimonials (Interactive Rotating Marquee) */}
        <VertexTestimonialsGrid heading="Client Testimonials" />
      </section>
    </main>
  );
}
