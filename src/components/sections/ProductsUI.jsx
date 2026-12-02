import React from 'react';
import { ArrowRight } from 'lucide-react';
import metamorphosysScreenshot from '../../assets/metamorphosys-preview.webp';
import { METAMORPHOSYS_PAGE_PATH, cockpitPillars } from '../../data/metamorphosys';

export default function ProductsUI({ onOpenMetamorphosys }) {
  return (
    <section id="products" className="site-section home-inner site-product" aria-labelledby="products-title" tabIndex={-1}>
      <div className="home-flagship">
        <div className="home-flagship-copy">
          <h2 id="products-title">Metamorphosys</h2>
          <p className="home-product-subtitle">
            The AI-Native Business Operating Platform
          </p>
          <p>
            Metamorphosys by The Guardian Corp is a unified workspace bringing organizational visibility and META Cockpit
            operational control into one intelligent dashboard. Replace disconnected spreadsheets and fragmented status
            reports with one live operating picture for leadership.
          </p>
          <ul className="home-product-capabilities" aria-label="Metamorphosys highlights">
            {cockpitPillars.map(({ title, subtitle }) => (
              <li key={title}>
                {title}: {subtitle}
              </li>
            ))}
          </ul>
          <div className="home-flagship-actions">
            <a
              href={METAMORPHOSYS_PAGE_PATH}
              onClick={onOpenMetamorphosys}
              className="site-button"
            >
              Explore Metamorphosys
              <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a href="#contact" className="site-button site-button--outline">
              Request Walkthrough
            </a>
          </div>
        </div>

        <a
          href={METAMORPHOSYS_PAGE_PATH}
          onClick={onOpenMetamorphosys}
          className="meta-screenshot-stage"
          aria-label="Open Metamorphosys platform details page"
        >
          <figure className="meta-screenshot-figure">
            <img
              src={metamorphosysScreenshot}
              width={1024}
              height={505}
              loading="lazy"
              decoding="async"
              alt="Metamorphosys Nucleus workspace showing organization sync rate, recent discovery, and intelligence budget"
            />
            <figcaption>Metamorphosys workspace preview</figcaption>
          </figure>
        </a>
      </div>
    </section>
  );
}
