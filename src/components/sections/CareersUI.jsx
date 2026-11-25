import React from 'react';
import { Briefcase, Code, Compass, CheckCircle2, Users2 } from 'lucide-react';
import ShatterText from '../common/ShatterText';
import BlueprintTrace from '../layout/BlueprintTrace';

export default function CareersUI() {
  const openRoles = [
    {
      id: 'project-manager',
      title: 'Senior Project Manager',
      department: 'PMO & Consulting',
      location: 'Dubai, UAE / Remote',
      type: 'Full-Time',
      icon: <Briefcase className="w-6 h-6 text-blue-600 stroke-[2.2]" />,
      bullets: [
        'PMO Governance & Program Delivery',
        'Cross-Functional Team Leadership',
        'Multi-Million Dollar Venture Management',
        'Client Executive Advisory'
      ]
    },
    {
      id: 'software-engineer',
      title: 'Lead Full-Stack & AI Engineer',
      department: 'Technology Solutions',
      location: 'Pune, India / Remote',
      type: 'Full-Time',
      icon: <Code className="w-6 h-6 text-blue-600 stroke-[2.2]" />,
      bullets: [
        'React, Node.js & WebGL Systems',
        'Metamorphosys AI Platform Dev',
        'Scalable Cloud Architecture & Security',
        'Enterprise API & ERP Integration'
      ]
    },
    {
      id: 'business-consultant',
      title: 'Business & Legal Consultant',
      department: 'Strategy & Compliance',
      location: 'Dubai, UAE',
      type: 'Full-Time',
      icon: <Compass className="w-6 h-6 text-blue-600 stroke-[2.2]" />,
      bullets: [
        'Corporate Structuring & Advisory',
        'Cross-Border Market Expansion',
        'Regulatory Compliance Frameworks',
        'Operational Transformation'
      ]
    }
  ];

  const perks = [
    'Global Mobility (UAE & India)',
    'Flexible & Remote Work',
    'Competitive Compensation',
    'Continuous Learning',
    'Collaborative Culture',
    'High-Impact Projects'
  ];

  return (
    <section id="careers" className="site-section site-detail" aria-labelledby="careers-title" tabIndex={-1}>
    <BlueprintTrace variant="layers" sectionEdge />
    <div className="section-content home-inner site-detail-layout">
      {/* Left Column: CAREERS AT THE GUARDIAN GROUP LLC Overview */}
      <div className="max-w-xs md:max-w-sm shrink-0 z-10">
        {/* Category Badge */}
        <div className="shatter-element inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100/70 border border-blue-200 backdrop-blur-md mb-3">
          <Users2 className="w-3.5 h-3.5 text-blue-600" />
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-blue-700">
            <ShatterText>JOIN OUR GLOBAL TEAM</ShatterText>
          </span>
        </div>

        <h2 id="careers-title" className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.15] mb-3">
          <ShatterText>Shape The</ShatterText>{' '}
          <ShatterText gradient className="inline-block pb-2">
            Future.
          </ShatterText>
        </h2>

        {/* Subtitle */}
        <h3 className="shatter-element text-xs md:text-sm font-bold text-blue-700 uppercase tracking-wider mb-4">
          Build Next-Generation Solutions With Us
        </h3>

        {/* Narrative Description */}
        <p className="shatter-element text-xs sm:text-sm text-slate-700 font-medium leading-relaxed mb-6">
          At The Guardian Group LLC, we empower exceptional talent to lead, innovate, and transform businesses 
          across India, the UAE, and international markets.
        </p>

        {/* Perks & Benefits Grid */}
        <div className="shatter-element flex flex-wrap gap-2 mb-7">
          {perks.map((perk, idx) => (
            <div key={idx} className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/70 border border-blue-100 backdrop-blur-sm text-[10px] font-semibold text-slate-800 shadow-2xs">
              <CheckCircle2 className="w-3 h-3 text-blue-600 shrink-0" />
              <span>{perk}</span>
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="shatter-element flex flex-wrap gap-2.5">
          <a href="mailto:contactus@theguardiancorp.com?subject=Career%20enquiry" className="site-button">Apply / Send CV</a>
          <a href="#open-roles" className="site-button site-button--outline">View All Openings</a>
        </div>
      </div>

      {/* Right Column: Three High-Legibility Open Roles Frosted Glass Cards */}
      <div id="open-roles" tabIndex={-1} className="section-grid grid grid-cols-1 md:grid-cols-3 gap-5">
        {openRoles.map((role) => (
          <div
            key={role.id}
            className="glass-card-final rounded-3xl p-6 flex flex-col justify-between border border-white/90 shadow-2xl transition-transform hover:-translate-y-2"
          >
            <div>
              {/* Badge & Location Row */}
              <div className="flex items-center justify-between mb-4">
                <div className="w-14 h-14 rounded-2xl bg-white/70 backdrop-blur-xl border border-white/90 flex items-center justify-center shadow-md shadow-blue-500/10">
                  {role.icon}
                </div>
                <span className="text-[10px] font-extrabold px-2.5 py-1 rounded-full bg-blue-100/80 text-blue-700 border border-blue-200/60 uppercase tracking-wider">
                  {role.type}
                </span>
              </div>

              {/* Title & Department */}
              <h4 className="font-extrabold text-slate-950 text-lg leading-snug mb-1">
                <ShatterText>{role.title}</ShatterText>
              </h4>
              <div className="flex flex-wrap items-center gap-1.5 mb-3">
                <span className="text-[11px] font-bold text-blue-600 uppercase tracking-wider">
                  {role.department}
                </span>
                <span className="text-slate-400">•</span>
                <span className="text-[11px] font-semibold text-slate-600">
                  {role.location}
                </span>
              </div>

              {/* Bullet Responsibilities */}
              <ul className="space-y-2 mb-6">
                {role.bullets.map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs font-semibold text-slate-900">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                    <span className="leading-snug">{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Bottom CTA Pill Button */}
            <a href={'mailto:contactus@theguardiancorp.com?subject=' + encodeURIComponent('Application: ' + role.title)}
              className="site-button" aria-label={'Apply For Position: ' + role.title + ' by email'}>Apply For Position</a>
          </div>
        ))}
      </div>
    </div>
    </section>
  );
}
