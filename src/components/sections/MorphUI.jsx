import React from 'react';
import { Eye, Target, HeartHandshake, CheckCircle2 } from 'lucide-react';
import ShatterText from '../common/ShatterText';
import BlueprintTrace from '../layout/BlueprintTrace';

export default function MorphUI() {
  const statementCards = [
    {
      id: 'vision',
      title: 'Vision',
      icon: <Eye className="w-6 h-6 text-blue-600 stroke-[2.2]" />,
      text: 'To become the leading global provider of Project Management and Technology services, establishing the standard for excellence, reliability, and measurable value. We bridge strategy and precise execution.'
    },
    {
      id: 'mission',
      title: 'Mission',
      icon: <Target className="w-6 h-6 text-blue-600 stroke-[2.2]" />,
      text: 'We transform complex visions into tangible, measurable outcomes through innovative, integrated solutions and PMO-grade discipline that ensures precision and continuous client success.'
    },
    {
      id: 'values',
      title: 'Values',
      icon: <HeartHandshake className="w-6 h-6 text-blue-600 stroke-[2.2]" />,
      text: "Excellence, Collaboration, Innovation, Reliability & Integrity. We operate as a dedicated extension of our clients' organizations, viewing our success as intertwined with theirs."
    }
  ];

  return (
    <section id="about" className="site-section site-detail" aria-labelledby="about-title" tabIndex={-1}>
    <BlueprintTrace variant="plan" sectionEdge />
    <div className="section-content home-inner site-detail-layout">
      {/* Left Column: ABOUT TGG LLC Typography Block */}
      <div className="max-w-xs md:max-w-sm shrink-0 z-10">
        {/* Category Tag */}
        <span className="shatter-element text-xs font-bold text-blue-600 uppercase tracking-widest block mb-2">
          <ShatterText>ABOUT TGG LLC</ShatterText>
        </span>

        <h2 id="about-title" className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.15] mb-4">
          <ShatterText>About The</ShatterText>{' '}
          <ShatterText gradient className="inline-block pb-2">
            Guardian Group LLC
          </ShatterText>
        </h2>

        {/* Paragraph Description from PDF Page 3 */}
        <p className="shatter-element text-xs sm:text-sm text-slate-700 font-medium leading-relaxed mb-6">
          The Guardian Group LLC is a trusted partner for organizations seeking exceptional project delivery
          and operational excellence across India and the UAE.
        </p>

        {/* Highlights */}
        <div className="shatter-element space-y-2.5 mb-7">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
            <span className="text-xs font-bold text-slate-900">Operating Across India & the UAE</span>
          </div>
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
            <span className="text-xs font-bold text-slate-900">Multi-Million-Dollar Global Delivery</span>
          </div>
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
            <span className="text-xs font-bold text-slate-900">Dedicated Extension of Your Team</span>
          </div>
        </div>

        {/* Section CTA Button */}
        <div className="shatter-element">
          <a href="#services" className="site-button site-button--outline">Explore Core Services</a>
        </div>
      </div>

      {/* Right Column: Our Statements 3 High-Legibility Frosted Glass Cards Grid */}
      <div className="section-grid grid grid-cols-1 md:grid-cols-3 gap-5 max-w-4xl w-full ml-auto z-10 perspective-stage">
        {statementCards.map((card) => (
          <div
            key={card.id}
            className="glass-card-final rounded-3xl p-6 flex flex-col justify-between border border-white/90 shadow-2xl transition-transform hover:-translate-y-2"
          >
            <div>
              {/* Embossed Square Icon Badge */}
              <div className="w-14 h-14 rounded-2xl bg-white/70 backdrop-blur-xl border border-white/90 flex items-center justify-center shadow-md shadow-blue-500/10 mb-4">
                {card.icon}
              </div>

              {/* Card Title */}
              <h3 className="font-extrabold text-slate-950 text-xl leading-snug mb-3">
                <ShatterText>{card.title}</ShatterText>
              </h3>

              {/* High-Contrast Statement Description Paragraph */}
              <p className="text-xs font-semibold text-slate-900 leading-relaxed">
                {card.text}
              </p>
            </div>

            {/* Accent Line Indicator using Brand Gradient */}
            <div className="w-10 h-1 rounded-full bg-brand-gradient mt-6" />
          </div>
        ))}
      </div>
    </div>
    </section>
  );
}
