import React from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import CockpitPreview from '../common/CockpitPreview';
import PageBreadcrumb from '../common/PageBreadcrumb';
import metamorphosysScreenshot from '../../assets/metamorphosys-preview.webp';
import {
  METAMORPHOSYS_WEBSITE_URL,
  cockpitPillars,
  platformCapabilities,
} from '../../data/metamorphosys';

export default function MetamorphosysPage({ onBackHome, onRequestDemo }) {
  return (
    <main className="site-main meta-page-main" tabIndex={-1}>
      <section className="site-section home-inner meta-page-hero" aria-labelledby="meta-page-title">
        <PageBreadcrumb sectionId="products" onBackHome={onBackHome} />

        <div className="home-flagship meta-page-hero-card">
          <div className="home-flagship-copy">
            <h1 id="meta-page-title" className="meta-page-title">
              Metamorphosys
            </h1>
            <p className="home-product-subtitle">
              The AI-Native Business Operating Platform
            </p>
            <p>
              Metamorphosys by The Guardian Corp is a unified workspace bringing organizational visibility and META
              Cockpit operational control into one intelligent dashboard. Instead of scattering strategy across
              disconnected tools, your leadership team gains a live operational twin that continuously observes,
              prioritizes, and guides execution.
            </p>

            <ul className="home-product-capabilities">
              {platformCapabilities.map(({ title }) => (
                <li key={title}>{title}</li>
              ))}
            </ul>

            <div className="home-flagship-actions">
              <a
                href={METAMORPHOSYS_WEBSITE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="site-button"
              >
                Open MetaMorphosys
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a
                href="/#contact"
                onClick={(event) => onRequestDemo?.('contact', event)}
                className="site-button site-button--outline"
              >
                Request Demo
              </a>
            </div>
          </div>

          <div className="meta-screenshot-stage meta-screenshot-stage--page">
            <figure className="meta-screenshot-figure">
              <img
                src={metamorphosysScreenshot}
                width={1024}
                height={505}
                alt="Metamorphosys application dashboard showing Nucleus, Early Prophase, Sync Rate, Recent Discovery, and Intelligence Budget"
              />
              <figcaption>Metamorphosys platform, Nucleus view</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="site-section home-inner meta-page-pillars" aria-labelledby="meta-pillars-title">
        <div className="meta-section-header">
          <h2 id="meta-pillars-title">Three Pillars of Operational Clarity</h2>
          <p>
            From indexing every system in your organization to ranking daily executive actions, Metamorphosys bridges
            strategy and day-to-day execution.
          </p>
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

      <section className="site-section home-inner meta-page-capabilities" aria-labelledby="meta-workspace-title">
        <div className="meta-section-header">
          <h2 id="meta-workspace-title">Interactive Capability Explorer</h2>
          <p>
            Switch between Overview, Workflows, Signals, and Next actions to inspect how Metamorphosys organizes
            enterprise intelligence.
          </p>
        </div>

        <CockpitPreview interactive caption="Interactive capability breakdown" />
      </section>

      <section className="site-section home-inner meta-page-capabilities" aria-labelledby="meta-cap-title">
        <div className="meta-section-header">
          <h2 id="meta-cap-title">Built for Mission-Critical Execution</h2>
          <p>
            Engineered by The Guardian Tech and informed by international PMO leadership across India, the UAE, and
            Europe.
          </p>
        </div>

        <div className="meta-cap-grid">
          {platformCapabilities.map(({ title, description }) => (
            <article key={title} className="meta-cap-card">
              <div className="meta-cap-head">
                <CheckCircle2 size={18} className="text-accent shrink-0" aria-hidden="true" />
                <h3>{title}</h3>
              </div>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="site-section home-inner meta-page-cta" aria-labelledby="meta-cta-title">
        <div className="meta-cta-banner">
          <div>
            <h2 id="meta-cta-title">Ready to Experience the META Cockpit?</h2>
            <p>
              Visit the official Metamorphosys website to explore live operational workflows or schedule a tailored
              walkthrough with our team.
            </p>
          </div>
          <div className="home-flagship-actions">
            <a
              href={METAMORPHOSYS_WEBSITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="site-button meta-cta-primary whitespace-nowrap"
            >
              Visit Metamorphosys Website
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <a
              href="/#contact"
              onClick={(event) => onRequestDemo?.('contact', event)}
              className="site-button meta-cta-secondary"
            >
              Request Demo
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
