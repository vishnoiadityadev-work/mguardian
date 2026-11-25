import React from 'react';
import { Sparkles, Mail, ShieldCheck } from 'lucide-react';
import ShatterText from '../common/ShatterText';
import BlueprintTrace from '../layout/BlueprintTrace';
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
    <BlueprintTrace variant="workflow" sectionEdge />
    <div className="section-content home-inner site-detail-layout site-contact">
      {/* Left Column: Contact & Demo Introduction Overview */}
      <div className="site-contact-intro">
        {/* Category Badge */}
        <div className="shatter-element inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100/70 border border-blue-200 backdrop-blur-md mb-3">
          <Sparkles className="w-3.5 h-3.5 text-blue-600" />
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-blue-700">
            <ShatterText>DEMO &amp; EXECUTIVE ADVISORY</ShatterText>
          </span>
        </div>

        <h2 id="contact-title" className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.15] mb-3">
          <ShatterText>See What Your</ShatterText>{' '}
          <ShatterText gradient className="inline-block pb-2">
            Business
          </ShatterText>{' '}
          <ShatterText>Could Become.</ShatterText>
        </h2>

        {/* Subtitle */}
        <h3 className="shatter-element text-xs md:text-sm font-bold text-blue-700 uppercase tracking-wider mb-2.5">
          Transform Concept to Digital Reality
        </h3>

        {/* Narrative Description */}
        <p className="shatter-element text-xs sm:text-sm text-slate-700 font-medium leading-relaxed mb-4">
          Request a tailored demonstration of Metamorphosys and discover a sharper, more connected way
          to manage and scale your organization.
        </p>

        {/* Experience Points List */}
        <div className="shatter-element space-y-2 mb-5">
          {EXPERIENCE_POINTS.map((point) => (
            <div
              key={point.number}
              className="p-2.5 rounded-2xl bg-white/75 border border-white/90 backdrop-blur-md shadow-2xs flex items-start gap-3"
            >
              <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-lg bg-blue-600/10 text-blue-700 shrink-0 mt-0.5">
                {point.number}
              </span>
              <div>
                <h4 className="text-xs font-bold text-slate-900">{point.title}</h4>
                <p className="text-[11px] text-slate-600 leading-snug mt-0.5">{point.copy}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Direct Email Support & Security Info */}
        <div className="site-contact-details shatter-element flex items-center justify-between pt-2 border-t border-slate-200/60 text-xs">
          <a
            href="mailto:contactus@theguardiancorp.com"
            className="flex items-center gap-1.5 font-bold text-blue-600 hover:text-blue-800 transition-colors"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>contactus@theguardiancorp.com</span>
          </a>

          <div className="flex items-center gap-1 text-[11px] text-slate-500 font-medium">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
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
