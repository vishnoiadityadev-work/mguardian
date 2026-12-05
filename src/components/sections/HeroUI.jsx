import React from 'react';
import desktopPoster from '../../assets/guardian-motion/desktop.webp';
import mobilePoster from '../../assets/guardian-motion/mobile.webp';
import { COMPACT_FILM } from '../../motion/useHeroFilm.js';
import BlueprintTrace from '../layout/BlueprintTrace';
import { CYMATIC_DEMO_KEY, SliderRevolutionHero } from '../ui/cymatic-particle-hero';
import '../../styles/hero-motion.css';

export default function HeroUI() {
  return (
    <section id="home" className="site-section site-hero" aria-labelledby="home-title" tabIndex={-1}>
      <div className="home-motion-track">
        <div className="home-masthead">
          <div className="home-inner home-intro">
            <h1 id="home-title">
              Transforming <span className="text-accent">Concept</span><br />{' '}to <span className="text-accent">Reality</span>.
            </h1>
            <p className="home-lede">
              The Guardian Corp specializes in providing comprehensive services such as Project Management, IT Services,
              and Project Finance.
            </p>
            <div className="home-actions">
              <a href="#products" className="site-button site-button--dots">Metamorphosys</a>
              <a href="#services" className="site-button site-button--outline">Our services</a>
            </div>
          </div>

          <div className="home-hero-media">
            <picture>
              <source media={COMPACT_FILM} srcSet={mobilePoster} />
              <img src={desktopPoster} width={1152} height={864} alt="" fetchPriority="high" />
            </picture>
            <SliderRevolutionHero
              embedKey={CYMATIC_DEMO_KEY}
              ariaLabel="Cymatic 3D particle morphing hero"
              className="absolute inset-0 h-full w-full"
              placeholderClassName="h-full w-full min-h-0 bg-transparent"
            />
          </div>
        </div>
      </div>

      <div className="home-inner home-body">
        <BlueprintTrace variant="plan" />
        <div className="home-story" id="guardian-story" tabIndex={-1}>
          <h2>Who we are</h2>
          <div className="space-y-4">
            <div className="home-story-copy">
              <p>
                We deliver the <strong className="text-ink">highest standard of execution:</strong> uniting PMO,
                consulting, and custom engineering.
              </p>
              <p className="home-story-promise">
                <strong className="text-accent">2 hubs (Dubai &amp; Pune), 1 unified standard:</strong>{' '}
                Consistent, predictable delivery.
              </p>
            </div>

            <dl className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-4 border-t border-rule text-sm">
              <div className="border-l border-rule-2 pl-3.5">
                <dt className="font-bold text-ink">
                  <span className="num text-accent mr-1.5">01</span> The execution gap
                </dt>
                <dd className="text-muted text-xs mt-1">No siloed vendors or split accountability.</dd>
              </div>
              <div className="border-l border-rule-2 pl-3.5">
                <dt className="font-bold text-ink">
                  <span className="num text-accent mr-1.5">02</span> 1 guided system
                </dt>
                <dd className="text-muted text-xs mt-1">PMO, legal, and build unified across 2 hubs.</dd>
              </div>
              <div className="border-l border-rule-2 pl-3.5">
                <dt className="font-bold text-ink">
                  <span className="num text-accent mr-1.5">03</span> Predictable delivery
                </dt>
                <dd className="text-muted text-xs mt-1">Structured milestones from scope to launch.</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
