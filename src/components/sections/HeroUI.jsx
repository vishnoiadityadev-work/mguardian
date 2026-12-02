import React, { useRef } from 'react';
import desktopPoster from '../../assets/guardian-motion/desktop.webp';
import mobilePoster from '../../assets/guardian-motion/mobile.webp';
import { COMPACT_FILM, useHeroFilm } from '../../motion/useHeroFilm.js';
import BlueprintTrace from '../layout/BlueprintTrace';
import '../../styles/hero-motion.css';

export default function HeroUI() {
  const video = useRef(null);
  const film = useHeroFilm({ video });

  return (
    <section id="home" className="site-section site-hero" aria-labelledby="home-title" tabIndex={-1}>
      <div className="home-motion-track" data-motion-active={film.active}>
        <div className="home-masthead">
          <div className="home-inner home-intro">
            <h1 id="home-title">
              Transforming Concept<br />{' '}to Reality.
            </h1>
            <p className="home-lede">
              The Guardian Corp specializes in providing comprehensive services such as Project Management, IT Services,
              and Project Finance.
            </p>
            <div className="home-actions">
              <a href="#services" className="site-button">Our services</a>
              <a href="#products" className="site-button site-button--outline">Metamorphosys</a>
            </div>
          </div>

          <div className="home-hero-media">
            <picture>
              <source media={COMPACT_FILM} srcSet={mobilePoster} />
              <img src={desktopPoster} width={1152} height={864} alt="" fetchPriority="high" />
            </picture>
            {film.src && (
              <video
                ref={video}
                className="home-film"
                data-variant={film.variant}
                data-shown={film.shown}
                src={film.src}
                poster={film.variant === 'mobile' ? mobilePoster : desktopPoster}
                muted
                loop
                autoPlay
                playsInline
                preload="auto"
                disablePictureInPicture
                aria-hidden="true"
              />
            )}
          </div>
        </div>
      </div>

      <div className="home-inner home-body">
        <BlueprintTrace variant="plan" />
        <div className="home-story" id="guardian-story" tabIndex={-1}>
          <h2>Who we are</h2>
          <div className="space-y-6">
            <div className="home-story-copy">
              <p>
                We are dedicated to delivering the highest standard of excellence, guaranteeing our clients’ utmost
                certainty and complete satisfaction through our exceptional work and service.
              </p>
              <p>
                We aim to empower our clients to achieve their objectives by providing innovative and tailored project
                management and Technology solutions, delivered with the highest level of professionalism, integrity, and
                commitment.
              </p>
              <p className="home-story-promise">
                The Guardian Corp has delivered quality products to every client &amp; We assure to deliver the same quality
                work.
              </p>
              <p>
                By combining a variety of voices and technology, we embrace an open style of working. We work closely
                together, openly exchange ideas, and quickly implement ground-breaking technologies that have an exponential
                influence on how business is conducted.
              </p>
            </div>

            <dl className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-rule text-sm">
              <div>
                <dt className="font-bold text-ink mb-1">The execution gap</dt>
                <dd className="text-muted leading-relaxed">
                  Splitting strategy, legal setup, engineering, and finance across separate vendors slows delivery and obscures accountability.
                </dd>
              </div>
              <div>
                <dt className="font-bold text-ink mb-1">One guided system</dt>
                <dd className="text-muted leading-relaxed">
                  Operating from Dubai and Pune, our teams align PMO discipline, regulatory setup, and custom technology under one roof.
                </dd>
              </div>
              <div>
                <dt className="font-bold text-ink mb-1">Predictable delivery</dt>
                <dd className="text-muted leading-relaxed">
                  Every engagement moves from initial scope and investor structuring to live systems and operational clarity.
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
