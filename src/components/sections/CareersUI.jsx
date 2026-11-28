import React from 'react';
import { Briefcase, Code, Compass, CheckCircle2, Users2 } from 'lucide-react';
import ShatterText from '../common/ShatterText';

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
        'PMO Governance & Milestone Planning',
        'Cross-Functional Developer Leadership',
        'Risk Mitigation & Contract P&L Acumen',
        'Customer Escalation & Stakeholder Delivery'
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
        'Modern Web Applications & Component Libraries',
        'Vue.js, React, Node.js & WebGL Systems',
        'Tailwind CSS, SSR & Automated Testing',
        'Scalable Cloud Architecture & ERP Integration'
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
        'Business Consultation & Assessment',
        'Lean Six Sigma Process Optimization',
        'Change Management & Strategic Roadmaps',
        'Venture Evaluation & Compliance Frameworks'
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
      <div className="section-content home-inner">
        {/* Top Header Row: Expansive Left Narrative & Right Perks Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-10 lg:mb-14">
          {/* Main Title & Story */}
          <div className="lg:col-span-7">
            <div className="shatter-element inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100/70 border border-blue-200 backdrop-blur-md mb-3">
              <Users2 className="w-3.5 h-3.5 text-blue-600" />
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-brand-gradient">
                <ShatterText>JOIN OUR GLOBAL TEAM</ShatterText>
              </span>
            </div>

            <h2 id="careers-title" className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.15] mb-3">
              <ShatterText>Shape The</ShatterText>{' '}
              <ShatterText gradient className="inline-block pb-1">
                Future.
              </ShatterText>
            </h2>

            <h3 className="shatter-element text-sm md:text-base font-bold text-brand-gradient uppercase tracking-wider mb-3">
              Build Next-Generation Solutions With Us
            </h3>

            <p className="shatter-element text-base sm:text-lg text-slate-700 font-medium leading-relaxed max-w-2xl mb-6">
              At The Guardian Group LLC, we empower exceptional talent to lead, innovate, and transform businesses 
              across India, the UAE, and international markets.
            </p>

            <div className="shatter-element flex flex-wrap gap-3">
              <a href="mailto:contactus@theguardiancorp.com?subject=Career%20enquiry" className="site-button">
                Apply / Send CV
              </a>
              <a href="#open-roles" className="site-button site-button--outline">
                View All Openings
              </a>
            </div>
          </div>

          {/* Perks & Benefits Panel */}
          <div className="lg:col-span-5 bg-slate-50/90 backdrop-blur-md rounded-2xl p-6 border border-slate-200/80 shadow-xs">
            <h4 className="text-xs font-bold text-brand-gradient uppercase tracking-wider mb-3">
              Culture &amp; Global Benefits
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {perks.map((perk, idx) => (
                <div key={idx} className="flex items-center gap-2 p-2 rounded-xl bg-white border border-slate-200/60 text-xs font-semibold text-slate-800 shadow-2xs">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                  <span>{perk}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 3 Spacious Open Roles Cards Grid (Full Container Width) */}
        <div id="open-roles" tabIndex={-1} className="section-grid grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {openRoles.map((role) => (
            <div
              key={role.id}
              className="glass-card-final rounded-3xl p-7 lg:p-8 flex flex-col justify-between border border-white/90 shadow-xl transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-14 h-14 rounded-2xl bg-white/80 backdrop-blur-xl border border-white/90 flex items-center justify-center shadow-md shadow-blue-500/10">
                    {role.icon}
                  </div>
                  <span className="text-[11px] font-extrabold px-3 py-1 rounded-full bg-blue-100/80 text-blue-700 border border-blue-200/60 uppercase tracking-wider">
                    {role.type}
                  </span>
                </div>

                <h4 className="font-extrabold text-slate-950 text-xl leading-snug mb-1">
                  <ShatterText>{role.title}</ShatterText>
                </h4>
                <div className="flex flex-wrap items-center gap-1.5 mb-4">
                  <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">
                    {role.department}
                  </span>
                  <span className="text-slate-400">•</span>
                  <span className="text-xs font-semibold text-slate-600">
                    {role.location}
                  </span>
                </div>

                <ul className="space-y-2.5 mb-7">
                  {role.bullets.map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-[13px] font-medium text-slate-800">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-2 shrink-0" />
                      <span className="leading-snug">{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={'mailto:contactus@theguardiancorp.com?subject=' + encodeURIComponent('Application: ' + role.title)}
                className="site-button w-full justify-center"
                aria-label={'Apply For Position: ' + role.title + ' by email'}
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
