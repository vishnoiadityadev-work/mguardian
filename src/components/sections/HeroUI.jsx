import React, { useCallback, useEffect, useRef, useState } from 'react';
import desktopPoster from '../../assets/guardian-motion/desktop.webp';
import mobilePoster from '../../assets/guardian-motion/mobile.webp';
import { COMPACT_FILM, useHeroFilm } from '../../motion/useHeroFilm.js';
import BlueprintTrace from '../layout/BlueprintTrace';
import '../../styles/hero-motion.css';

const heroSlides = [
  {
    id: 'consultation',
    eyebrow: 'YOUR GUARDIAN FROM CONCEPT TO REALITY',
    title: 'Business Consultation & Assessment',
    desc: 'We offer full-service business consulting. We specialize in assisting clients in launching their business operations',
    href: 'https://theguardiancorp.com/business-consultation-assessment',
  },
  {
    id: 'pmo',
    eyebrow: 'YOUR GUARDIAN FROM CONCEPT TO REALITY',
    title: 'Project Management',
    desc: 'We initiate, plan, execute, and manage how new projects or changes are implemented using specified procedures and principles. We do this while working within constraints like budgets and schedules',
    href: 'https://theguardiancorp.com/project-managment',
  },
  {
    id: 'it-services',
    eyebrow: 'YOUR GUARDIAN FROM CONCEPT TO REALITY',
    title: 'IT Services',
    desc: 'Our IT services can help your business thrive in today’s digital landscape. Our team of experts can provide a variety of services, including Website Development, Custom Software Development and ERP Consulting',
    href: '#services',
  },
  {
    id: 'metamorphosys',
    eyebrow: 'YOUR GUARDIAN FROM CONCEPT TO REALITY',
    title: 'Metamorphosys',
    desc: 'The AI-Native Business Operating Platform bringing organizational visibility and META Cockpit operational control into one intelligent dashboard.',
    href: '#products',
  },
];

export default function HeroUI() {
  const track = useRef(null);
  const masthead = useRef(null);
  const video = useRef(null);
  const story = useRef(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isUserScrolling, setIsUserScrolling] = useState(false);

  const seek = useCallback(time => { if (video.current) video.current.currentTime = time; }, []);
  const film = useHeroFilm({ track, masthead, video, seek });

  // 1. Content loads/progresses while user scrolls the page
  useEffect(() => {
    let scrollTimeout = 0;
    const onScroll = () => {
      if (!track.current || !masthead.current) return;
      const rect = track.current.getBoundingClientRect();
      const header = document.querySelector('.site-header');
      const headerBottom = header?.getBoundingClientRect().bottom ?? 0;
      const travel = track.current.offsetHeight - masthead.current.offsetHeight;
      const scrolled = headerBottom - rect.top;

      if (travel > 0 && scrolled > 10) {
        setIsUserScrolling(true);
        const p = Math.max(0, Math.min(0.999, scrolled / travel));
        const slideIdx = Math.min(heroSlides.length - 1, Math.floor(p * heroSlides.length));
        setCurrentSlide(slideIdx);

        window.clearTimeout(scrollTimeout);
        scrollTimeout = window.setTimeout(() => {
          setIsUserScrolling(false);
        }, 800);
      } else if (scrolled <= 10) {
        setIsUserScrolling(false);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.clearTimeout(scrollTimeout);
    };
  }, []);

  // 2. The animation animates itself automatically (no need to wait for user to scroll)
  useEffect(() => {
    if (isPaused || isUserScrolling) return;
    const interval = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % heroSlides.length);
    }, 5500);
    return () => clearInterval(interval);
  }, [isPaused, isUserScrolling]);

  return (
    <section id="home" className="site-section site-hero" aria-labelledby="home-title" tabIndex={-1}>
      <div className="home-motion-track" ref={track} data-motion-active={film.active}>
        <div className="home-masthead" ref={masthead}>
          <div
            className="home-inner home-intro"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocus={() => setIsPaused(true)}
            onBlur={() => setIsPaused(false)}
          >
            <div className="hero-slider-layout">
              <div className="hero-slider-content">
                <div className="hero-slides-viewport" role="region" aria-roledescription="carousel" aria-label="Core Capabilities">
                  {heroSlides.map((slide, idx) => {
                    const isActive = idx === currentSlide;
                    return (
                      <article
                        key={slide.id}
                        id={`hero-slide-${idx}`}
                        role="tabpanel"
                        aria-roledescription="slide"
                        aria-label={`${idx + 1} of ${heroSlides.length}: ${slide.title}`}
                        className={`hero-slide ${isActive ? 'is-active' : ''}`}
                        aria-hidden={!isActive}
                      >
                        <p className="home-eyebrow text-brand-gradient">
                          {slide.eyebrow}
                          <span className="hero-tagline-hidden"> · Transforming Concept to Reality.</span>
                        </p>
                        {idx === 0 ? (
                          <h1 id="home-title" className="hero-slide-title">
                            {slide.title}
                          </h1>
                        ) : (
                          <p className="hero-slide-title" role="heading" aria-level={1}>
                            {slide.title}
                          </p>
                        )}
                        <p className="hero-slide-desc">
                          {slide.desc}
                        </p>
                        <p className="home-lede">
                          The Guardian Corp specializes in providing comprehensive services such as Project Management, IT Services, and Project Finance.
                        </p>
                        <div className="hero-slide-actions">
                          <a
                            href={slide.href}
                            className="hero-details-btn"
                            aria-label={`View details for ${slide.title}`}
                          >
                            Details
                            <svg className="hero-details-arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <line x1="5" y1="12" x2="19" y2="12"></line>
                              <polyline points="12 5 19 12 12 19"></polyline>
                            </svg>
                          </a>
                          <a href="#services" className="site-button">Our services</a>
                          <a href="#products" className="site-button site-button--outline">Metamorphosys</a>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>

              {/* Vertical slide pagination */}
              <nav className="hero-slider-nav" role="tablist" aria-label="Hero slides pagination">
                {heroSlides.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === currentSlide}
                    aria-controls={`hero-slide-${idx}`}
                    className={`hero-nav-item ${idx === currentSlide ? 'is-active' : ''}`}
                    onClick={() => setCurrentSlide(idx)}
                    aria-label={`Go to slide ${idx + 1}: ${slide.title}`}
                  >
                    <span className="hero-nav-dash" aria-hidden="true" />
                    0{idx + 1}
                  </button>
                ))}
              </nav>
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
