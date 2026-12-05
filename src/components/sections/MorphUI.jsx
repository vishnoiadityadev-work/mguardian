import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import ShatterText from '../common/ShatterText';
import { VertexGrowthCanvas, VertexTestimonialsGrid } from '../common/VertexArchitecture';
import { groupCompanies, operationalStandards } from '../../data/company';

export default function MorphUI({ onOpenAbout }) {
  return (
    <section id="about" className="site-section site-detail" aria-labelledby="about-title" tabIndex={-1}>
      <div className="section-content home-inner">
        {/* Clean Executive Header + Compact Inline Standards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-8">
          <div className="lg:col-span-7">
            <h2 id="about-title" className="text-3xl sm:text-4xl lg:text-5xl text-ink leading-[1.12] mb-3">
              <ShatterText>Company Profile &amp;</ShatterText>{' '}
              <ShatterText accent className="inline-block">
                Strategic Goals
              </ShatterText>
            </h2>

            <p className="text-base text-ink-2 font-medium leading-relaxed max-w-xl mb-5">
              A trusted delivery partner across <strong className="text-ink">India &amp; the UAE,</strong> turning
              complex strategy into measurable operational execution.
            </p>

            <div className="about-cta-group flex flex-wrap items-center gap-3">
              <a href="#contact" className="site-button about-cta-primary inline-flex text-sm">
                Partner With Us
                <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a href="/about" onClick={onOpenAbout} className="site-button site-button--outline inline-flex text-sm">
                Explore Company Profile Page
              </a>
              <a href="#services" className="site-link-quiet text-sm">
                Explore Core Services
              </a>
            </div>
          </div>

          <ul className="lg:col-span-5 grid grid-cols-1 gap-3 border-t lg:border-t-0 lg:border-l border-rule pt-5 lg:pt-0 lg:pl-6">
            {operationalStandards.map((item) => (
              <li key={item.title} className="flex items-center gap-2.5 text-sm">
                <CheckCircle2 className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                <span className="font-medium text-ink">{item.title}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Full-Width Vertex KPI Growth Canvas + Bottom 4-Column Principles */}
        <VertexGrowthCanvas />

        {/* Streamlined Group Companies Architectural Row (zero card clutter) */}
        <div className="mt-10 pt-8 border-t border-rule">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
            <h3 className="text-xl sm:text-2xl text-ink">
              Our Group Companies &amp; Divisions
            </h3>
            <a href="/about" onClick={onOpenAbout} className="site-link-quiet text-xs inline-flex items-center gap-1">
              <span>Full leadership directory</span>
              <ArrowRight size={13} aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-rule">
            {groupCompanies.map(({ id, step, name, location, tag }) => (
              <div
                key={id}
                className="py-4 pr-4 lg:px-4 border-b lg:border-b-0 lg:border-r last:border-r-0 border-rule"
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="num text-xs font-bold text-accent">{step}</span>
                  <span className="text-[11px] font-medium text-muted">{location}</span>
                </div>
                <h4 className="text-sm font-semibold text-ink leading-snug mb-1">{name}</h4>
                <p className="text-xs text-muted m-0">{tag}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Staggered Client Endorsements Grid with Horizontal Edge Fade */}
        <VertexTestimonialsGrid />
      </div>
    </section>
  );
}
