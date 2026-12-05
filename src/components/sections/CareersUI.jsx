import React from 'react';
import { ArrowRight } from 'lucide-react';
import ShatterText from '../common/ShatterText';
import { careerPerks, openRoles } from '../../data/careers';

export default function CareersUI({ onOpenCareers }) {
  return (
    <section id="careers" className="site-section site-detail" aria-labelledby="careers-title" tabIndex={-1}>
      <div className="section-content home-inner">
        {/* Streamlined Careers Header + Inline Perks */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <h2 id="careers-title" className="text-4xl md:text-5xl text-ink leading-[1.12] mb-2">
              <ShatterText>Shape The</ShatterText>{' '}
              <ShatterText accent className="inline-block">
                Future.
              </ShatterText>
            </h2>

            <h3 className="text-base font-medium text-accent mb-2" style={{ fontFamily: 'var(--font-body)' }}>
              Build Next-Generation Solutions With Us
            </h3>

            <p className="text-sm text-muted max-w-xl m-0">
              Cross-border PMO, engineering, and legal teams across India and the UAE.
            </p>
          </div>

          <div className="careers-cta-group flex flex-wrap items-center gap-3 shrink-0">
            <a href="mailto:contactus@theguardiancorp.com?subject=Career%20enquiry" className="site-button careers-cta-primary">
              Apply / Send CV
              <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a href="/careers" onClick={onOpenCareers} className="site-button site-button--outline">
              Explore Careers Page
            </a>
            <a href="#open-roles" className="site-link-quiet text-sm">
              View All Openings
            </a>
          </div>
        </div>

        {/* Compact Perks Row (no heavy card container) */}
        <ul className="flex flex-wrap gap-2 mb-8 pb-6 border-b border-rule">
          {careerPerks.map((perk) => (
            <li
              key={perk}
              className="text-xs font-medium text-ink-2 px-3 py-1 rounded-pill border border-rule bg-surface"
            >
              {perk}
            </li>
          ))}
        </ul>

        {/* Scannable Open Roles Grid (concise: title, location, 1 summary highlight, action) */}
        <div id="open-roles" tabIndex={-1} className="section-grid grid grid-cols-1 md:grid-cols-3 gap-6">
          {openRoles.map(({ id, title, department, location, type, icon: Icon, bullets }) => (
            <div
              key={id}
              className="glass-card-final rounded-card p-6 flex flex-col justify-between border border-rule bg-surface transition-colors"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <Icon className="w-5 h-5 text-accent shrink-0" aria-hidden="true" />
                  <span className="text-xs font-medium px-2.5 py-0.5 rounded-pill bg-accent-wash text-accent">
                    {type}
                  </span>
                </div>

                <h4 className="text-ink text-lg leading-snug mb-1">
                  <ShatterText>{title}</ShatterText>
                </h4>
                <div className="text-xs text-muted mb-3">
                  <span className="font-semibold text-accent mr-2">{department}</span>
                  <span>{location}</span>
                </div>

                <p className="text-xs text-muted leading-relaxed mb-6 m-0">
                  Focus: {bullets[0]} &amp; {bullets[1]}
                </p>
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
      </div>
    </section>
  );
}
