import React from 'react';
import { ArrowRight, Mail, Phone, ShieldCheck } from 'lucide-react';
import ShatterText from '../common/ShatterText';
import ClientCaptureForm from '../contact/ClientCaptureForm';
import { EXPERIENCE_POINTS, OFFICE_LOCATIONS } from '../../data/contact';

export default function ContactUI({ onOpenContact }) {
  return (
    <section id="contact" className="site-section site-detail" aria-labelledby="contact-title" tabIndex={-1}>
      <div className="section-content home-inner site-contact">
        {/* Left Column: Contact & Demo Introduction Overview */}
        <div className="site-contact-intro">
          <h2 id="contact-title" className="text-3xl sm:text-4xl lg:text-5xl text-ink leading-[1.12] mb-3">
            <ShatterText>See What Your</ShatterText>{' '}
            <ShatterText accent className="inline-block">
              Business
            </ShatterText>{' '}
            <ShatterText>Could Become.</ShatterText>
          </h2>

          <h3 className="text-base font-medium text-accent mb-3" style={{ fontFamily: 'var(--font-body)' }}>
            Transform Concept to Digital Reality
          </h3>

          <p className="text-base sm:text-lg text-ink-2 font-medium leading-relaxed mb-6">
            Request a tailored demonstration of Metamorphosys and discover a sharper, more connected way
            to manage and scale your organization. Direct leadership review, scoped around your priorities with zero automated follow-up spam.
          </p>

          {/* 3-Step Engagement Plan */}
          <div className="space-y-3.5 mb-6">
            {EXPERIENCE_POINTS.map((point) => (
              <div
                key={point.number}
                className="p-4 rounded-card bg-paper-2 border border-rule flex items-start gap-3.5 transition-colors hover:border-accent-edge"
              >
                <span className="num text-xs font-bold px-2.5 py-1 rounded-sm bg-accent-wash text-accent shrink-0 mt-0.5">
                  {point.number}
                </span>
                <div>
                  <h4 className="text-base text-ink">{point.title}</h4>
                  <p className="text-sm text-muted leading-relaxed mt-0.5">{point.copy}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Direct Regional Executive Lines (Reduces Effort Objection) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6 pt-4 border-t border-rule">
            {OFFICE_LOCATIONS.map((office) => (
              <div key={office.region} className="space-y-1">
                <p className="text-xs font-bold text-ink">{office.region}</p>
                <a
                  href={office.phoneHref}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-accent hover:underline"
                >
                  <Phone size={13} aria-hidden="true" />
                  <span className="num">{office.phone}</span>
                </a>
              </div>
            ))}
          </div>

          <div className="mb-6">
            <a href="/contact" onClick={onOpenContact} className="site-button site-button--outline whitespace-nowrap">
              Open Contact Page &amp; Offices
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>

          {/* Direct Email Support & Security Info */}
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
