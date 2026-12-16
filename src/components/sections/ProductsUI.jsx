import React from 'react';
import { ArrowRight } from 'lucide-react';
import metamorphosysScreenshot from '../../assets/metamorphosys-preview.webp';
import { METAMORPHOSYS_PAGE_PATH, METAMORPHOSYS_STAGES } from '../../data/metamorphosys';

/**
 * Compact homepage teaser section for Meta-Morphosys.
 * Routes visitors to the dedicated /metamorphosys page for the full breakdown.
 */
export default function ProductsUI({ onOpenMetamorphosys }) {
  return (
    <section id="products" className="site-section home-inner site-product" aria-labelledby="products-title" tabIndex={-1}>
      <div className="home-flagship">
        <div className="home-flagship-copy">
          <span className="home-product-eyebrow">
            By The Guardian Group LLC ·
          </span>
          <h2 id="products-title">Meta-Morphosys</h2>
          <p className="home-product-subtitle">
            Run Your Business on Autopilot
          </p>
          <p>
            Your business should not depend on you managing every single activity manually.{' '}
            <strong className="text-ink">Meta-Morphosys</strong> brings daily information together and develops a{' '}
            <strong className="text-ink">Living Understanding</strong> that helps operations move forward.
          </p>
          <ol
            className="home-product-stages flex flex-wrap gap-x-4 gap-y-1 text-xs uppercase tracking-wide text-muted"
            aria-label="Meta-Morphosys stages"
          >
            {METAMORPHOSYS_STAGES.map((stage) => (
              <li key={stage.id}>
                <span className="num text-accent mr-1">{stage.step}</span>
                {stage.title}
              </li>
            ))}
          </ol>
          <br />

          <div className="home-flagship-actions">
            <a
              href={METAMORPHOSYS_PAGE_PATH}
              onClick={onOpenMetamorphosys}
              className="site-button site-button--dots"
            >
              Explore Meta-Morphosys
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
          aria-label="Open Meta-Morphosys platform details page"
        >
          <figure className="meta-screenshot-figure">
            <img
              src={metamorphosysScreenshot}
              width={1024}
              height={505}
              loading="lazy"
              decoding="async"
              alt="Meta-Morphosys Nucleus workspace preview"
            />
            <figcaption>
              <span>Meta-Morphosys Nucleus workspace</span>
              <span className="meta-stage-cue inline-flex items-center gap-1" aria-hidden="true">
                <span>See how it works</span>
                <ArrowRight size={13} aria-hidden="true" />
              </span>
            </figcaption>
          </figure>
        </a>
      </div>
    </section>
  );
}
