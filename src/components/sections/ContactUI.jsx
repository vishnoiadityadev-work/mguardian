import React from 'react';
import { Sparkles, Mail, ShieldCheck } from 'lucide-react';
import ShatterText from '../common/ShatterText';
import ClientCaptureForm from '../contact/ClientCaptureForm';

const EXPERIENCE_POINTS = [
  {
    number: '01',
    title: 'Built around your business',
    copy: 'A walkthrough shaped by your operation, challenges, and growth priorities.',
  },
  {
    number: '02',
    title: 'Practical from day one',
    copy: 'See the workflows, intelligence, and outcomes that matter to your team.',
  },
  {
    number: '03',
    title: 'A clear path forward',
    copy: 'Leave with focused recommendations and a practical next-step plan.',
  },
];

export default function ContactUI() {
  return (
    <section id="contact" className="site-section site-detail" aria-labelledby="contact-title" tabIndex={-1}>
      <div className="section-content home-inner site-contact">
        {/* Left Column: Contact & Demo Introduction Overview */}
        <div className="site-contact-intro">
          {/* Category Badge */}
          <div className="shatter-element inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100/70 border border-blue-200 backdrop-blur-md mb-3">
            <Sparkles className="w-3.5 h-3.5 text-blue-600" />
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-brand-gradient">
              <ShatterText>DEMO &amp; EXECUTIVE ADVISORY</ShatterText>
            </span>
          </div>

          <h2 id="contact-title" className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.15] mb-3">
            <ShatterText>See What Your</ShatterText>{' '}
            <ShatterText gradient className="inline-block pb-1">
              Business
            </ShatterText>{' '}
            <ShatterText>Could Become.</ShatterText>
          </h2>

          <h3 className="shatter-element text-sm md:text-base font-bold text-brand-gradient uppercase tracking-wider mb-3">
            Transform Concept to Digital Reality
          </h3>

          <p className="shatter-element text-base sm:text-lg text-slate-700 font-medium leading-relaxed mb-6">
            Request a tailored demonstration of Metamorphosys and discover a sharper, more connected way
            to manage and scale your organization.
          </p>

          {/* Experience Points List */}
          <div className="shatter-element space-y-3.5 mb-7">
            {EXPERIENCE_POINTS.map((point) => (
              <div
                key={point.number}
                className="p-4 rounded-2xl bg-white/80 border border-slate-200/80 backdrop-blur-md shadow-xs flex items-start gap-3.5 transition-all hover:bg-white hover:shadow-md"
              >
                <span className="text-xs font-extrabold px-2.5 py-1 rounded-lg bg-blue-600/10 text-blue-700 shrink-0 mt-0.5">
                  {point.number}
                </span>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">{point.title}</h4>
                  <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed mt-0.5">{point.copy}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Direct Email Support & Security Info */}
          <div className="site-contact-details shatter-element flex items-center justify-between pt-4 border-t border-slate-200/80 text-xs sm:text-sm">
            <a
              href="mailto:contactus@theguardiancorp.com"
              className="flex items-center gap-2 font-bold text-blue-600 hover:text-blue-800 transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>contactus@theguardiancorp.com</span>
            </a>

            <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Private &amp; Secure</span>
            </div>
          </div>
        </div>

        {/* Right Column: Multi-Step Client Capture Form */}
        <div className="site-contact-form">
          <ClientCaptureForm />
        </div>
      </div>
    </section>
  );
}
