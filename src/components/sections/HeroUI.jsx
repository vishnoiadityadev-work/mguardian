import React, { useCallback, useRef } from 'react';
import desktopPoster from '../../assets/guardian-motion/desktop.webp';
import mobilePoster from '../../assets/guardian-motion/mobile.webp';
import { COMPACT_FILM, useHeroFilm } from '../../motion/useHeroFilm.js';
import BlueprintTrace from '../layout/BlueprintTrace';
import '../../styles/hero-motion.css';

const chapters = {
  concept: ['01', 'Concept blueprint', 'Define the plan'],
  delivery: ['02', 'Delivery layers', 'Planning · Finance · Technology'],
  outcome: ['03', 'Metamorphosys', 'Illustrative workflow'],
};

export default function HeroUI() {
  const track = useRef(null);
  const masthead = useRef(null);
  const video = useRef(null);
  const story = useRef(null);
  const seek = useCallback(time => { if (video.current) video.current.currentTime = time; }, []);
  const film = useHeroFilm({ track, masthead, video, seek });
  const [chapterNumber, chapterTitle, chapterDetail] = chapters[film.chapter];

  function skipMotion() {
    story.current?.focus({ preventScroll: true });
    story.current?.scrollIntoView({ block: 'start' });
  }

  return (
    <section id="home" className="site-section site-hero" aria-labelledby="home-title" tabIndex={-1}>
      <div className="home-motion-track" ref={track} data-motion-active={film.active}>
        <div className="home-masthead" ref={masthead}>
        <div className="home-inner home-intro">
          <p className="home-eyebrow">THE GUARDIAN Group LLC · WHO WE ARE</p>
          <h1 id="home-title">Transforming <em>Concept</em><br />{' '}to <em>Reality.</em></h1>
          <p className="home-lede">
            The Guardian Corp specializes in providing comprehensive services such as Project Management, IT Services, and Project Finance.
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
          {film.src && <video ref={video} className="home-film" data-variant={film.variant}
            data-shown={film.shown} src={film.src}
            muted playsInline preload="auto" disablePictureInPicture aria-hidden="true" />}
          {film.active && (
            <div className="home-film-caption" data-chapter={film.chapter} aria-hidden="true">
              <span className="home-film-index">{chapterNumber}<span> / 03</span></span>
              <span className="home-film-title">{chapterTitle}</span>
              <span className="home-film-detail">{chapterDetail}</span>
            </div>
          )}
          {film.active && <>
            <div className="home-film-controls">
              <button type="button" className="home-film-replay" onClick={film.replay} aria-label="Replay intro" title="Replay intro">
                <svg viewBox="0 0 20 20" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 4.75v4.5h4.5M3.2 9.1a6.85 6.85 0 1 1 .9 4.8" />
                </svg>
              </button>
              <button type="button" className="home-film-skip" onClick={skipMotion}>Skip motion</button>
            </div>
            <div className="home-film-progress" aria-hidden="true" />
          </>}
        </div>
        </div>
      </div>

      <div className="home-inner home-body">
        <BlueprintTrace variant="plan" />
        <div className="home-story" id="guardian-story" tabIndex={-1} ref={story}>
          <h2>Who we are</h2>
          <div className="home-story-copy">
            <p>We are dedicated to delivering the highest standard of excellence, guaranteeing our clients’ utmost certainty and complete satisfaction through our exceptional work and service.</p>
            <p>We aim to empower our clients to achieve their objectives by providing innovative and tailored project management and Technology solutions, delivered with the highest level of professionalism, integrity, and commitment.</p>
            <p className="home-story-promise">The Guardian Corp has delivered quality products to every client &amp; We assure to deliver the same quality work.</p>
            <p>By combining a variety of voices and technology, we embrace an open style of working. We work closely together, openly exchange ideas, and quickly implement ground-breaking technologies that have an exponential influence on how business is conducted.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
