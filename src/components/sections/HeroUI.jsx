import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowRight } from 'lucide-react';
import desktopPoster from '../../assets/guardian-motion/desktop.webp';
import mobilePoster from '../../assets/guardian-motion/mobile.webp';
import telophaseButterfly from '../../assets/telophase.png';
import { COMPACT_FILM } from '../../motion/useHeroFilm.js';
import { METAMORPHOSYS_PATH } from '../../navigation/sectionHistory.js';
import BlueprintTrace from '../layout/BlueprintTrace';
import '../../styles/hero-motion.css';

const CYMATIC_DEMO_KEY = 'ek_biqgfhte6l7dhaya3qyw';

const SLIDE_CONTENT = [
  {
    id: 'guardian',
    durationMs: 3000,
    heading: 'Your Guardian from Concept to Reality.',
    body: 'Every venture starts as an untested spark—we turn raw ideas into reality through Business Consultation & Assessment, Project Management, IT Services, and Project Finance.',
    blocks: [
      { text: 'Your Guardian from Concept to Reality.', variant: 'heading' },
      {
        text: 'Every venture starts as an untested spark—we turn raw ideas into reality through Business Consultation & Assessment, Project Management, IT Services, and Project Finance.',
        variant: 'body',
      },
    ],
  },
  {
    id: 'metamorphosys',
    durationMs: 3000,
    eyebrow: 'Your Business Digital Twin',
    heading: 'Run Your Business on Autopilot.',
    body: 'Meta-Morphosys connects daily customers, teams, projects, and finances into a Living Understanding—so you spot priorities clearly and move operations forward without manual chasing.',
    blocks: [
      { text: 'Your Business Digital Twin', variant: 'eyebrow' },
      { text: 'Run Your Business on Autopilot.', variant: 'heading' },
      {
        text: 'Meta-Morphosys connects daily customers, teams, projects, and finances into a Living Understanding—so you spot priorities clearly and move operations forward without manual chasing.',
        variant: 'body',
      },
    ],
  },
];

/** Renders static accessible hero text on SSR and upgrades to unified particle canvas on client mount. */
function HeroCopyStage({ Component, slide, phase }) {
  if (Component) {
    return (
      <Component
        as="h1"
        id="home-title"
        align="left"
        theme="auto"
        phase={phase}
        autoCycle={false}
        blocks={slide.blocks}
        className="h-[315px] sm:h-[345px] mb-4"
        style={{ width: 'min(100%, 540px)', maxWidth: '100%' }}
      />
    );
  }
  return (
    <>
      {slide.eyebrow && <p className="text-sm font-semibold text-accent mb-2">{slide.eyebrow}</p>}
      <h1 id="home-title">{slide.heading}</h1>
      <p className="home-lede">{slide.body}</p>
    </>
  );
}

export function WhoWeAreSection() {
  return (
    <section
      id="guardian-story"
      className="site-section home-inner py-14 sm:py-16 border-t border-rule"
      aria-labelledby="who-we-are-title"
      tabIndex={-1}
    >
      <BlueprintTrace variant="plan" />
      <div className="home-story pt-2 pb-2">
        <h2 id="who-we-are-title">Who we are</h2>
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
    </section>
  );
}

export default function HeroUI({ onNavigatePage }) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [phase, setPhase] = useState('idle'); // 'idle' | 'breaking' | 'forming'
  const [pulse, setPulse] = useState(0);
  const [HeroCanvasComp, setHeroCanvasComp] = useState(null);
  const [ParticleTitleComp, setParticleTitleComp] = useState(null);
  const timersRef = useRef([]);
  const frostFilmRef = useRef(null);

  useEffect(() => {
    let active = true;
    Promise.all([
      import('../ui/cymatic-particle-hero'),
      import('../ui/particle-title'),
    ]).then(([heroMod, titleMod]) => {
      if (!active) return;
      setHeroCanvasComp(() => heroMod.SliderRevolutionHero);
      setParticleTitleComp(() => titleMod.default);
    });
    return () => {
      active = false;
    };
  }, []);

  const clearTimers = useCallback(() => {
    for (const id of timersRef.current) window.clearTimeout(id);
    timersRef.current = [];
  }, []);

  const switchToSlide = useCallback(
    (targetIdx) => {
      if (targetIdx === activeSlide) return;
      clearTimers();
      setPhase('breaking');
      setPulse((p) => p + 1);

      const tSwap = window.setTimeout(() => {
        setActiveSlide(targetIdx);
        setPhase('forming');
        setPulse((p) => p + 1);

        const tForm = window.setTimeout(() => {
          setPhase('idle');
        }, 40);
        timersRef.current.push(tForm);
      }, 310);

      timersRef.current.push(tSwap);
    },
    [activeSlide, clearTimers],
  );

  useEffect(() => clearTimers, [clearTimers]);

  const currentSlide = SLIDE_CONTENT[activeSlide];

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }
    const delay = currentSlide?.durationMs ?? 3000;
    const timer = window.setTimeout(() => {
      switchToSlide((activeSlide + 1) % SLIDE_CONTENT.length);
    }, delay);
    return () => window.clearTimeout(timer);
  }, [activeSlide, currentSlide, switchToSlide]);

  useEffect(() => {
    const syncFrostStart = () => {
      const film = frostFilmRef.current;
      if (!film) return;
      const svEl = document.getElementById('services');
      const top = svEl ? svEl.getBoundingClientRect().top : window.innerHeight;
      film.style.setProperty('--frost-start', `${Math.round(top)}px`);
    };

    syncFrostStart();
    window.addEventListener('scroll', syncFrostStart, { passive: true });
    window.addEventListener('resize', syncFrostStart, { passive: true });
    return () => {
      window.removeEventListener('scroll', syncFrostStart);
      window.removeEventListener('resize', syncFrostStart);
    };
  }, [HeroCanvasComp]);

  return (
    <section
      id="home"
      className="site-section site-hero relative overflow-hidden"
      aria-labelledby="home-title"
      tabIndex={-1}
    >
      <div className="home-motion-track" data-bf-phase={phase} style={{ background: 'transparent' }}>
        <div className="home-masthead">
          <div className="home-inner home-intro">
            <HeroCopyStage
              Component={ParticleTitleComp}
              slide={currentSlide}
              phase={phase}
            />

            <div
              className="home-actions hero-bf-block"
              style={{ '--bf-x': '0px', '--bf-y': '10px', '--bf-rot': '0deg', '--bf-delay': '60ms' }}
            >
              {activeSlide === 0 ? (
                <>
                  <a
                    href="/contact"
                    onClick={(event) => onNavigatePage?.('contact', event)}
                    className="site-button site-button--dots"
                  >
                    Book a Free Consulting Call
                    <ArrowRight size={16} aria-hidden="true" />
                  </a>
                  <a href="#services" className="site-button site-button--outline">
                    Our services
                  </a>
                </>
              ) : (
                <>
                  <a
                    href="/contact"
                    onClick={(event) => onNavigatePage?.('contact', event)}
                    className="site-button site-button--dots"
                  >
                    Book a Demo
                    <ArrowRight size={16} aria-hidden="true" />
                  </a>
                  <a
                    href={METAMORPHOSYS_PATH}
                    onClick={(event) => onNavigatePage?.('metamorphosys', event)}
                    className="site-button site-button--outline"
                  >
                    Explore Meta-Morphosys
                  </a>
                </>
              )}
            </div>

            {activeSlide === 0 && (
              <div className="sr-only">
                <p>{SLIDE_CONTENT[1].eyebrow}</p>
                <h2>{SLIDE_CONTENT[1].heading}</h2>
                <p>{SLIDE_CONTENT[1].body}</p>
                <a href="/contact">Book a Demo</a>
                <a href={METAMORPHOSYS_PATH}>Explore Meta-Morphosys</a>
              </div>
            )}
          </div>

          {!HeroCanvasComp && (
            <div className="home-hero-media">
              <picture>
                <source media={COMPACT_FILM} srcSet={mobilePoster} />
                <img src={desktopPoster} width={1152} height={864} alt="" fetchPriority="high" />
              </picture>
            </div>
          )}
        </div>
      </div>

      {HeroCanvasComp &&
        typeof document !== 'undefined' &&
        createPortal(
          <div className="fixed inset-0 z-[1] pointer-events-none" aria-hidden="true">
            <HeroCanvasComp
              embedKey={CYMATIC_DEMO_KEY}
              targetMode={activeSlide === 1 ? 'butterfly' : 'sphere'}
              imageSrc={telophaseButterfly}
              transitionPulse={pulse}
              ariaLabel={
                activeSlide === 1
                  ? 'Meta-Morphosys 3D dotted butterfly visual'
                  : 'The Guardian Corp 3D stippled sphere visual'
              }
              className="h-full w-full"
              placeholderClassName="h-full w-full min-h-0 bg-transparent"
            />
            <div ref={frostFilmRef} className="particle-frost-film absolute inset-0 pointer-events-none" />
          </div>,
          document.querySelector('.site-shell') || document.body,
        )}
    </section>
  );
}
