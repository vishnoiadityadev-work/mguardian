import React from 'react';
import { Banknote, Briefcase, SquareCode, UserRound } from 'lucide-react';

const services = [
  {
    icon: UserRound,
    title: 'Business Consultation & Assessment',
    detail: 'We offer full-service business consulting. We specialize in assisting clients in launching their business operations.',
    detailTitle: 'Business Consulting & Assessment',
    capabilities: ['Process Optimization & Analysis', 'Development of Actionable Roadmaps'],
    href: 'https://theguardiancorp.com/business-consultation-assessment',
  },
  {
    icon: Briefcase,
    title: 'Project Management',
    detail: 'We initiate, plan, execute, and manage how new projects or changes are implemented using specified procedures and principles. We do this while working within constraints like budgets and schedules.',
    capabilities: [
      'Initiation & Detailed Planning',
      'Execution, Monitoring & Handover',
      'Rigorous Risk Management',
      'Optimized Resource Allocation',
      'Stakeholder Coordination',
    ],
    href: 'https://theguardiancorp.com/project-managment',
  },
  {
    icon: SquareCode,
    title: 'IT Services',
    detail: 'Our IT services can help your business thrive in today’s digital landscape. Our team of experts can provide a variety of services, including Website Development, Custom Software Development and ERP Consulting.',
    detailTitle: 'Integrated Technology Solutions',
    capabilities: [
      'Mission-Critical Applications',
      'Custom Software Engineering',
      'Digital Transformation Strategy',
      'Web Design & Data Analytics',
      'SEO & Content Marketing',
    ],
  },
  {
    icon: Banknote,
    title: 'Project Finance',
    detail: 'We provide specialized Project Financial Assistance, strategic venture evaluation, and capital advisory. We assist enterprises in structuring investor-ready funding, risk mitigation, and capital allocation to ensure project solvency and sustained growth.',
    detailTitle: 'Capital Advisory & Structuring',
    capabilities: [
      'Strategic Venture Evaluation',
      'Finance-Ready Investor Structuring',
      'Capital Allocation & Feasibility',
      'Risk-Adjusted Return Profiling',
    ],
  },
];

export default function ServicesUI() {
  return (
    <section id="services" className="site-section home-inner" aria-labelledby="services-title" tabIndex={-1}>
      <div className="home-services">
        <div className="home-services-intro">
          <p className="home-eyebrow text-brand-gradient">STRATEGIC &amp; TECHNICAL EXPERTISE</p>
          <h2 id="services-title">Our Core Services</h2>
          <p>We translate strategy into results across three interdependent domains: Project Management, Consulting, and Technology.</p>
        </div>
        <div className="home-service-grid">
          {services.map(({ icon: Icon, title, detail, detailTitle, capabilities, href }) => (
            <article key={title} className="home-service">
              <Icon className="home-line-icon" strokeWidth={1.5} aria-hidden="true" />
              <div>
                <h3>{title}</h3>
                <p>{detail}</p>
                <details className="service-details">
                  <summary aria-label={'Learn more about ' + title}>Learn More</summary>
                  {detailTitle && <h4>{detailTitle}</h4>}
                  <ul>{capabilities.map((capability) => <li key={capability}>{capability}</li>)}</ul>
                  {href && <a href={href} target="_blank" rel="noopener noreferrer">Read More</a>}
                </details>
              </div>
            </article>
          ))}
        </div>
        <div className="home-services-actions">
          <a href="#products" className="site-button">Explore Products</a>
          <a href="#contact" className="site-button site-button--outline">Start Conversation</a>
        </div>
      </div>
    </section>
  );
}
