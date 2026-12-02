import React from 'react';
import { Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import PageBreadcrumb from '../common/PageBreadcrumb';
import ClientCaptureForm from '../contact/ClientCaptureForm';
import { EXPERIENCE_POINTS, OFFICE_LOCATIONS } from '../../data/contact';

export default function ContactPage({ onBackHome }) {
  return (
    <main className="site-main meta-page-main" tabIndex={-1}>
      <section className="site-section home-inner meta-page-hero" aria-labelledby="contact-page-title">
        <PageBreadcrumb sectionId="contact" onBackHome={onBackHome} />

        <div className="site-contact">
          <div className="site-contact-intro">
            <h1 id="contact-page-title" className="meta-page-title mb-3">
              See What Your Business Could Become.
            </h1>

            <p className="text-base md:text-lg font-medium text-accent mb-3">
              Transform Concept to Digital Reality
            </p>

            <p className="text-base sm:text-lg text-ink-2 font-medium leading-relaxed mb-6">
              Request a tailored demonstration of Metamorphosys and discover a sharper, more connected way
              to manage and scale your organization.
            </p>

            <div className="space-y-3.5 mb-7">
              {EXPERIENCE_POINTS.map((point) => (
                <div
                  key={point.number}
                  className="p-4 rounded-card bg-paper-2 border border-rule flex items-start gap-3.5"
                >
                  <span className="num text-xs font-bold px-2.5 py-1 rounded-sm bg-accent-wash text-accent shrink-0 mt-0.5">
                    {point.number}
                  </span>
                  <div>
                    <h2 className="text-base text-ink">{point.title}</h2>
                    <p className="text-sm text-muted leading-relaxed mt-0.5">{point.copy}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
              {OFFICE_LOCATIONS.map((office) => (
                <div key={office.region} className="p-4 rounded-card bg-paper-2 border border-rule space-y-1.5">
                  <p className="text-xs font-bold text-accent">{office.region}</p>
                  <p className="text-sm font-bold text-ink">{office.entity}</p>
                  <p className="flex items-start gap-1.5 text-xs text-muted">
                    <MapPin size={13} className="shrink-0 mt-0.5 text-muted" aria-hidden="true" />
                    <span>{office.address}</span>
                  </p>
                  <p className="flex items-center gap-1.5 text-xs font-medium text-ink-2">
                    <Phone size={13} className="shrink-0 text-accent" aria-hidden="true" />
                    <a href={office.phoneHref} className="hover:underline">
                      {office.phone}
                    </a>
                  </p>
                  <p className="flex items-center gap-1.5 text-xs font-medium text-accent">
                    <Mail size={13} className="shrink-0" aria-hidden="true" />
                    <a href={`mailto:${office.email}`} className="hover:underline break-all">
                      {office.email}
                    </a>
                  </p>
                </div>
              ))}
            </div>

            <div className="site-contact-details flex items-center justify-between pt-4 border-t border-rule text-sm">
              <a
                href="mailto:contactus@theguardiancorp.com"
                className="flex items-center gap-2 font-medium text-accent hover:underline"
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

          <div className="site-contact-form">
            <ClientCaptureForm />
          </div>
        </div>
      </section>
    </main>
  );
}
