import React from 'react';
import { Database, LayoutDashboard, ListChecks, Radio, Sparkles, TrendingUp, Workflow } from 'lucide-react';
import BlueprintTrace from '../layout/BlueprintTrace';

const cockpitViews = [
  [LayoutDashboard, 'Overview'],
  [Workflow, 'Workflows'],
  [Radio, 'Signals'],
  [ListChecks, 'Next actions'],
];

const cockpitPillars = [
  {
    icon: Database,
    title: 'Knows',
    subtitle: 'Living Inventory',
    summary: 'Living inventory of everything your organization is composed of.',
    body: 'A living inventory of everything your organization is composed of, bringing fragmented tools into a single source of operational clarity.',
  },
  {
    icon: Sparkles,
    title: 'Learns',
    subtitle: 'Signal Discovery',
    summary: 'Discovers operational signals & market intelligence continuously.',
    body: 'Continuously discovers new operational signals, market intelligence, and enterprise data from the public web and internal systems.',
  },
  {
    icon: TrendingUp,
    title: 'Recommends',
    subtitle: 'Impact Prioritization',
    summary: 'Tells leadership what to execute next, ordered by business impact.',
    body: 'Tells leadership and teams precisely what to execute next, ordered strictly by highest business impact and operational return.',
  },
];

const platformCapabilities = [
  'Dashboard',
  'Centralized Workflow Control',
  'AI-Native Signal Intelligence',
  'Secure Enterprise Access',
  'Scalable Cloud Architecture',
  'Enterprise Ready',
];

function CockpitPreview() {
  return (
    <figure className="home-cockpit" aria-label="Metamorphosys AI Cockpit">
      <div className="home-cockpit-sidebar" aria-hidden="true">
        <strong>Metamorphosys</strong>
        <ul>
          {cockpitViews.map(([Icon, label], index) => (
            <li key={label} data-selected={index === 0}><Icon size={16} />{label}</li>
          ))}
        </ul>
      </div>
      <div className="home-cockpit-main">
        <strong className="home-cockpit-heading">AI Cockpit</strong>
        <dl className="home-cockpit-capabilities">
          {cockpitPillars.map(({ title, summary }) => (
            <div key={title}><dt>{title}</dt><dd>{summary}</dd></div>
          ))}
        </dl>
        <div className="home-cockpit-panels" aria-hidden="true">
          <div className="home-cockpit-chart">
            <strong>Workflow activity</strong>
            <svg viewBox="0 0 320 92" preserveAspectRatio="none" data-blueprint-track>
              <path className="home-chart-grid" d="M0 16h320M0 40h320M0 64h320M0 88h320" />
              <path className="home-chart-fill" d="M0 78C25 74 28 48 59 54S97 77 123 48 150 36 174 45 204 26 226 32 251 55 267 25 293 20 320 12V92H0Z" />
              <path className="home-chart-line" d="M0 78C25 74 28 48 59 54S97 77 123 48 150 36 174 45 204 26 226 32 251 55 267 25 293 20 320 12"
                pathLength="100" data-blueprint-draw />
            </svg>
          </div>
          <div className="home-cockpit-status">
            <strong>Workflow overview</strong>
            <div className="home-cockpit-ring"><Workflow size={19} /></div>
          </div>
        </div>
      </div>
      <figcaption>Illustrative view</figcaption>
    </figure>
  );
}

export default function ProductsUI() {
  return (
    <section id="products" className="site-section home-inner site-product" aria-labelledby="products-title" tabIndex={-1}>
      <BlueprintTrace variant="workflow" />
      <div className="home-flagship">
        <div className="home-flagship-copy">
          <p className="home-product-label">FLAGSHIP ENTERPRISE PLATFORM</p>
          <h2 id="products-title">Metamorphosys</h2>
          <p className="home-product-subtitle">The AI-Native Business Operating Platform</p>
          <p>Metamorphosys by The Guardian Corp is a unified workspace bringing organizational visibility and META Cockpit operational control into one intelligent dashboard.</p>
          <ul className="home-product-capabilities">
            {platformCapabilities.map((capability) => <li key={capability}>{capability}</li>)}
          </ul>
          <div className="home-flagship-actions">
            <a href="https://meta.theguardiancorp.com/cockpit" target="_blank" rel="noopener noreferrer" className="site-button">
              Open MetaMorphosys
            </a>
            <a href="#contact" className="site-button site-button--outline">Request Demo</a>
          </div>
        </div>
        <CockpitPreview />
      </div>
      <div className="home-pillar-grid">
        {cockpitPillars.map(({ icon: Icon, title, subtitle, body }) => (
          <article key={title} className="home-pillar">
            <Icon className="home-line-icon" strokeWidth={1.5} aria-hidden="true" />
            <div>
              <h3>{title}</h3>
              <p className="home-pillar-label">{subtitle}</p>
              <p>{body}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
