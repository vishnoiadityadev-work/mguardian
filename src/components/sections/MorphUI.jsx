import React from 'react';
import { Eye, Target, HeartHandshake, CheckCircle2 } from 'lucide-react';
import ShatterText from '../common/ShatterText';

export default function MorphUI() {
  const statementCards = [
    {
      id: 'vision',
      title: 'Vision',
      icon: <Eye className="w-6 h-6 text-blue-600 stroke-[2.2]" />,
      text: 'Our Vision is to become the leading provider of outstanding Project Management and Technology services, establishing the bar for excellence in the sector.'
    },
    {
      id: 'mission',
      title: 'Mission',
      icon: <Target className="w-6 h-6 text-blue-600 stroke-[2.2]" />,
      text: 'Our Mission is to empower Businesses with leading Project Management and Technology solutions that drive success and enable innovation.'
    },
    {
      id: 'values',
      title: 'Values',
      icon: <HeartHandshake className="w-6 h-6 text-blue-600 stroke-[2.2]" />,
      text: "At The Guardian Corp, we believe in being an extension of our customers’ company and view our success as intertwined with theirs. Our core values of integrity, collaboration, innovation, and customer satisfaction guide our actions."
    }
  ];

  return (
    <section id="about" className="site-section site-detail" aria-labelledby="about-title" tabIndex={-1}>
      <div className="section-content home-inner">
        {/* Top Header Row: Expansive Left Narrative & Right Highlights */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-10 lg:mb-14">
          {/* Main Title & Story */}
          <div className="lg:col-span-7">
            <span className="shatter-element text-xs font-bold text-brand-gradient uppercase tracking-widest block mb-2.5">
              <ShatterText>ABOUT TGG LLC</ShatterText>
            </span>

            <h2 id="about-title" className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.15] mb-4">
              <ShatterText>About The</ShatterText>{' '}
              <ShatterText gradient className="inline-block pb-1">
                Guardian Group LLC
              </ShatterText>
            </h2>

            <p className="shatter-element text-base sm:text-lg text-slate-700 font-medium leading-relaxed max-w-2xl mb-6">
              The Guardian Group LLC is a trusted partner for organizations seeking exceptional project delivery
              and operational excellence across India and the UAE.
            </p>

            <div className="shatter-element">
              <a href="#services" className="site-button site-button--outline inline-flex">Explore Core Services</a>
            </div>
          </div>

          {/* Highlights Card */}
          <div className="lg:col-span-5 bg-slate-50/90 backdrop-blur-md rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-3.5">
            <h4 className="text-xs font-bold text-brand-gradient uppercase tracking-wider mb-2">
              Operational Standards
            </h4>
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
              <span className="text-sm font-bold text-slate-900">Operating Across India &amp; the UAE</span>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
              <span className="text-sm font-bold text-slate-900">Multi-Million-Dollar Global Delivery</span>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
              <span className="text-sm font-bold text-slate-900">Dedicated Extension of Your Team</span>
            </div>
          </div>
        </div>

        {/* 3 Spacious Statement Cards Grid (Full Container Width) */}
        <div className="section-grid grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {statementCards.map((card) => (
            <div
              key={card.id}
              className="glass-card-final rounded-3xl p-7 lg:p-8 flex flex-col justify-between border border-white/90 shadow-xl transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl"
            >
              <div>
                <div className="w-14 h-14 rounded-2xl bg-white/80 backdrop-blur-xl border border-white/90 flex items-center justify-center shadow-md shadow-blue-500/10 mb-5">
                  {card.icon}
                </div>

                <h3 className="font-extrabold text-slate-950 text-xl lg:text-2xl leading-snug mb-3">
                  <ShatterText>{card.title}</ShatterText>
                </h3>

                <p className="text-sm font-medium text-slate-700 leading-relaxed">
                  {card.text}
                </p>
              </div>

              <div className="w-12 h-1 rounded-full bg-brand-gradient mt-8" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
