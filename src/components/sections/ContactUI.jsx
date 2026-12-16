import React from 'react';
import { ArrowRight, Mail, Phone, ShieldCheck } from 'lucide-react';
import ShatterText from '../common/ShatterText';
import ClientCaptureForm from '../contact/ClientCaptureForm';
import { EXPERIENCE_POINTS, OFFICE_LOCATIONS } from '../../data/contact';

export default function ContactUI({ onOpenContact }) {
  return (
    <section id="contact" className="site-section site-detail" aria-labelledby="contact-title" tabIndex={-1}>
      <div className="section-content home-inner site-contact">
        {/* Left Column: Clean Scannable Engagement Summary */}
        <div className="site-contact-intro">
          <h2 id="contact-title" className="text-3xl sm:text-4xl lg:text-5xl text-ink leading-[1.12] mb-3">
            <ShatterText>See What Your</ShatterText>{' '}
            <ShatterText accent className="inline-block">
              Business
            </ShatterText>{' '}
            <ShatterText>Could Become.</ShatterText>
          </h2>

          <p className="text-base text-ink-2 font-medium leading-relaxed mb-6">
            Schedule a <strong className="text-ink">consultation with The Guardian Corp</strong> scoped around your
            business priorities across Project Management, Business Consultation, IT Services, and Project Finance.
          </p>

          {/* Compact Hairline Engagement List (no card-inside-card boxes) */}
          <dl className="space-y-3 mb-6">
            {EXPERIENCE_POINTS.map((point) => (
              <div key={point.number} className="border-l border-rule-2 pl-3.5 py-0.5">
                <dt className="text-sm font-semibold text-ink flex items-center gap-2">
                  <span className="num text-xs font-bold text-accent">{point.number}</span>
                  <span>{point.title}</span>
                </dt>
                <dd className="text-xs text-muted mt-0.5 m-0">{point.copy}</dd>
              </div>
            ))}
          </dl>

          {/* Regional Desks Compact Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6 pt-4 border-t border-rule">
            {OFFICE_LOCATIONS.map((office) => (
              <div key={office.region} className="space-y-0.5">
                <p className="text-xs font-bold text-ink">{office.region}</p>
                <a
                  href={office.phoneHref}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-accent hover:underline"
                >
                  <Phone size={13} aria-hidden="true" />
                  <span className="num">{office.phone}</span>
                </a>
                <p className="text-[11px] text-muted">{office.hours}</p>
              </div>
            ))}
          </div>

          <div className="mb-6">
            <a href="/contact" onClick={onOpenContact} className="site-button site-button--outline whitespace-nowrap">
              Open Contact Page &amp; Offices
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>

          {/* Direct Email & Security */}
          <div className="site-contact-details flex items-center justify-between pt-4 border-t border-rule text-sm">
            <a
              href="mailto:contactus@theguardiancorp.com"
              className="flex items-center gap-2 font-medium text-accent hover:underline transition-colors"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>contactus@theguardiancorp.com</span>
            </a>

            <div className="flex items-center gap-1.5 text-xs text-muted font-medium">
              <ShieldCheck className="w-4 h-4 text-success" aria-hidden="true" />
              <span>Private &amp; Secure</span>
            </div>
          </div>
        </div>

        {/* Right Column: Full Multi-Step Client Capture Form */}
        <div className="site-contact-form">
          <ClientCaptureForm />
        </div>
      </div>
    </section>
  );
}
