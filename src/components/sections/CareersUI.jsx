import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import ShatterText from '../common/ShatterText';
import { careerPerks, openRoles } from '../../data/careers';

export default function CareersUI({ onOpenCareers }) {
  return (
    <section id="careers" className="site-section site-detail" aria-labelledby="careers-title" tabIndex={-1}>
      <div className="section-content home-inner">
        {/* Top Header Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-10 lg:mb-14">
          <div className="lg:col-span-7">
            <h2 id="careers-title" className="text-4xl md:text-5xl lg:text-6xl text-ink leading-[1.12] mb-3">
              <ShatterText>Shape The</ShatterText>{' '}
              <ShatterText accent className="inline-block">
                Future.
              </ShatterText>
            </h2>

            <h3 className="text-base md:text-lg font-medium text-accent mb-3" style={{ fontFamily: 'var(--font-body)' }}>
              Build Next-Generation Solutions With Us
            </h3>

            <p className="text-base sm:text-lg text-ink-2 font-medium leading-relaxed max-w-2xl mb-6">
              At The Guardian Group LLC, we empower exceptional talent to lead, innovate, and transform businesses
              across India, the UAE, and international markets.
            </p>

            <div className="careers-cta-group flex flex-wrap gap-3">
              <a href="/careers" onClick={onOpenCareers} className="site-button careers-cta-primary">
                Explore Careers Page
                <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a href="mailto:contactus@theguardiancorp.com?subject=Career%20enquiry" className="site-button site-button--outline">
                Apply / Send CV
              </a>
              <a href="#open-roles" className="site-button site-button--outline">
                View All Openings
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 bg-surface rounded-card p-6 border border-rule">
            <h4 className="text-lg font-medium text-ink mb-4">
              Culture &amp; Global Benefits
            </h4>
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

        {/* Full Open Roles Grid */}
        <div id="open-roles" tabIndex={-1} className="section-grid grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {openRoles.map(({ id, title, department, location, type, icon: Icon, bullets }) => (
            <div
              key={id}
              className="glass-card-final rounded-card p-6 lg:p-7 flex flex-col justify-between border border-rule bg-surface transition-colors"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <Icon className="w-6 h-6 text-accent shrink-0" aria-hidden="true" />
                  <span className="text-xs font-medium px-3 py-0.5 rounded-pill bg-accent-wash text-accent border border-accent-edge">
                    {type}
                  </span>
                </div>

                <h4 className="text-ink text-xl leading-snug mb-1.5">
                  <ShatterText>{title}</ShatterText>
                </h4>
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
      </div>
    </section>
  );
}
