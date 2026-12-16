import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  Compass,
  Expand,
  FolderKanban,
  Layers,
  MessageSquare,
  Sparkles,
  Users,
  Wallet,
  X,
} from 'lucide-react';
import earlyProphaseImg from '../../assets/earlyprophase.png';
import prophaseImg from '../../assets/prophase.png';
import metaphaseImg from '../../assets/metaphase.png';
import anaphaseImg from '../../assets/anaphase.png';
import telophaseImg from '../../assets/telophase.png';
import metaNucleusImg from '../../assets/meta-screenshots/meta-nucleus.png';
import metaPhasesImg from '../../assets/meta-screenshots/meta-phases.png';
import metaCompanyImg from '../../assets/meta-screenshots/meta-company.png';
import metaSeoImg from '../../assets/meta-screenshots/meta-seo.png';
import AiSaasHero from '@/components/ui/ai-saas-workflow-hero';
import CausticMistCanvas from '../common/CausticMistCanvas';
import MetaCoreVisual from '../common/MetaCoreVisual';
import MetamorphosysShowcase from '../common/MetamorphosysShowcase';
import PageBreadcrumb from '../common/PageBreadcrumb';
import SpotlightComparisonTable from '../common/SpotlightComparisonTable';
import {
  METAMORPHOSYS_WEBSITE_URL,
  WHY_BUSINESSES_NEED_IT,
  cockpitPillars,
  platformCapabilities,
} from '../../data/metamorphosys';

const ORDERED_WORKFLOW_NODES = [
  {
    id: 'connect-info',
    title: '01 Connect Daily Information',
    iconName: 'automation',
    metric: 'Customers, projects & finances',
    description: 'Brings daily business activity into one unified hub.',
  },
  {
    id: 'living-understanding',
    title: '02 Living Understanding',
    iconName: 'realtime',
    metric: 'Knows how your business runs',
    description: 'Connects operations beyond static charts.',
  },
  {
    id: 'business-intelligence',
    title: '03 Business Intelligence',
    iconName: 'scalability',
    metric: 'Signals & clarity',
    description: 'Spots priorities and bottlenecks early.',
  },
  {
    id: 'guided-action',
    title: '04 Guided Action',
    iconName: 'flexibility',
    metric: 'Coordinated workflows',
    description: 'Turns insight into structured next tasks.',
  },
];

const BUTTERFLY_STAGES = [
  {
    step: '01',
    label: 'Connect Daily Information',
    summary: 'Unifies customers, team work, projects, and finances.',
    image: earlyProphaseImg,
  },
  {
    step: '02',
    label: 'Living Understanding',
    summary: 'Learns how your business operates day to day.',
    image: prophaseImg,
  },
  {
    step: '03',
    label: 'Business Intelligence',
    summary: 'Surfaces signals, priorities, and key opportunities.',
    image: metaphaseImg,
  },
  {
    step: '04',
    label: 'Guided Action',
    summary: 'Coordinates workflows without manual chasing.',
    image: anaphaseImg,
  },
  {
    step: '05',
    label: 'Run on Autopilot',
    summary: 'Frees lean teams to focus on growth.',
    image: telophaseImg,
  },
];

const LIVE_PRODUCT_VIEWS = [
  {
    id: 'nucleus',
    title: 'Nucleus Workspace',
    subtitle: 'Live sync telemetry, recent discoveries, and unified overview.',
    src: metaNucleusImg,
  },
  {
    id: 'phases',
    title: '5-Stage Evolution Sidebar',
    subtitle: 'Guided progression unlocked as Meta-Morphosys learns your business.',
    src: metaPhasesImg,
  },
  {
    id: 'company',
    title: 'Company Profile & Coverage',
    subtitle: 'Evidence-backed view of organization identity and web journeys.',
    src: metaCompanyImg,
  },
  {
    id: 'seo',
    title: 'Automated Intelligence Checks',
    subtitle: 'Structured site health, findings, and prioritized remediation.',
    src: metaSeoImg,
  },
];

const METAMORPHOSYS_ECOSYSTEM_LOGOS = [
  { name: 'Customers', symbol: <Users className="h-4 w-4" aria-hidden="true" /> },
  { name: 'Team', symbol: <Briefcase className="h-4 w-4" aria-hidden="true" /> },
  { name: 'Projects', symbol: <FolderKanban className="h-4 w-4" aria-hidden="true" /> },
  { name: 'Finances', symbol: <Wallet className="h-4 w-4" aria-hidden="true" /> },
  { name: 'Communication', symbol: <MessageSquare className="h-4 w-4" aria-hidden="true" /> },
  { name: 'Operations', symbol: <Compass className="h-4 w-4" aria-hidden="true" /> },
  { name: 'Nucleus', symbol: <Layers className="h-4 w-4" aria-hidden="true" /> },
  { name: 'ZEN Mode', symbol: <Sparkles className="h-4 w-4" aria-hidden="true" /> },
];

export default function MetamorphosysPage({ onBackHome, onRequestDemo }) {
  const [expandedPreview, setExpandedPreview] = useState(null);

  useEffect(() => {
    if (!expandedPreview) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setExpandedPreview(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [expandedPreview]);

  return (
    <main className="site-main meta-page-main meta-admin-theme" tabIndex={-1}>
      <div className="site-section home-inner pb-0 pt-6">
        <PageBreadcrumb sectionId="products" onBackHome={onBackHome} />
      </div>

      {/* Hero with client_verification dark-accent card integration */}
      <AiSaasHero
        navigation={null}
        badge={{ text: 'The AI-Native Business Operating Platform · By The Guardian Corp' }}
        headline={{
          line1: 'Meta-Morphosys:',
          line2: 'run your business',
          highlight: 'on Autopilot.',
        }}
        subheadline="Bring daily business information together into a Living Understanding—so your business moves forward without manual micromanagement."
        primaryAction={{
          label: 'Open MetaMorphosys',
          href: METAMORPHOSYS_WEBSITE_URL,
          target: '_blank',
          rel: 'noopener noreferrer',
        }}
        secondaryAction={{
          label: 'Request Demo',
          href: '/contact',
          onClick: (event) => onRequestDemo?.('contact', event),
        }}
        workflow={{ nodes: ORDERED_WORKFLOW_NODES }}
        customVisual={<MetaCoreVisual />}
        socialProof={{
          kicker: 'DAILY BUSINESS ACTIVITIES CONNECTED IN ONE SYSTEM',
          logos: METAMORPHOSYS_ECOSYSTEM_LOGOS,
        }}
      />

      {/* Ordered 01 -> 05 Stage Diagram with Butterfly Visuals & Click-to-Expand Cards */}
      <section className="site-section home-inner py-10 sm:py-14" aria-labelledby="meta-5node-title">
        <div
          className="rounded-[28px] p-6 sm:p-10 text-white border border-white/15 shadow-xl relative overflow-hidden"
          style={{
            background: 'linear-gradient(155deg, #132143 0%, #09142d 55%, #071023 100%)',
          }}
        >
          <div className="max-w-2xl mb-8">
            <p className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: '#99ebec' }}>
              5-Stage Operating Progression
            </p>
            <h2 id="meta-5node-title" className="text-2xl sm:text-4xl font-semibold tracking-tight text-white mb-2">
              From Scattered Data to Business Autopilot
            </h2>
            <p className="text-sm sm:text-base m-0" style={{ color: '#b8c0d3' }}>
              Select any stage below to inspect how Meta-Morphosys transforms daily operations.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {BUTTERFLY_STAGES.map((stage) => (
              <button
                key={stage.step}
                type="button"
                onClick={() =>
                  setExpandedPreview({
                    src: stage.image,
                    alt: `${stage.label} butterfly stage artwork`,
                    title: `${stage.step} · ${stage.label}`,
                    caption: stage.summary,
                  })
                }
                className="group text-left rounded-2xl p-5 border border-white/15 bg-white/5 hover:bg-white/10 transition-all cursor-zoom-in flex flex-col justify-between gap-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="num text-xs font-bold" style={{ color: '#99ebec' }}>
                    {stage.step}
                  </span>
                  <Expand size={14} className="opacity-60 group-hover:opacity-100" aria-hidden="true" />
                </div>

                <div className="flex items-center justify-center py-2">
                  <img
                    src={stage.image}
                    alt={`${stage.label} butterfly mark`}
                    width={96}
                    height={96}
                    className="w-20 h-20 object-contain drop-shadow-md transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                <div>
                  <h3 className="text-base font-semibold text-white mb-1">{stage.label}</h3>
                  <p className="text-xs sm:text-sm leading-relaxed m-0" style={{ color: '#b8c0d3' }}>
                    {stage.summary}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Live Meta.theguardiancorp.com Showcase with Zoom */}
      <MetamorphosysShowcase onExpandImage={setExpandedPreview} />

      {/* Traditional Software vs. Meta-Morphosys */}
      <section className="site-section home-inner meta-page-pillars" aria-labelledby="meta-difference-title">
        <div className="meta-section-header">
          <h2 id="meta-difference-title">What Makes Meta-Morphosys Different</h2>
          <p className="text-sm sm:text-base">
            Connected intelligence that understands your business and coordinates what happens next.
          </p>
        </div>

        <div className="meta-why-grid" aria-label="Why growing businesses need Meta-Morphosys">
          {WHY_BUSINESSES_NEED_IT.map(({ step, icon: Icon, title, body }) => (
            <button
              key={step}
              type="button"
              onClick={() =>
                setExpandedPreview({
                  title: `${step} · ${title}`,
                  caption: body,
                })
              }
              className="meta-why-card text-left cursor-pointer hover:border-accent-edge transition-colors"
            >
              <div className="meta-why-head">
                <Icon className="home-line-icon" strokeWidth={1.6} aria-hidden="true" />
                <span className="num text-xs font-bold text-accent">{step}</span>
              </div>
              <h3 className="text-base sm:text-lg">{title}</h3>
              <p className="text-sm">{body}</p>
            </button>
          ))}
        </div>

        <SpotlightComparisonTable />
      </section>

      {/* Core Platform Concepts (trimmed & crisp font sizes) */}
      <section className="site-section home-inner meta-page-pillars" aria-labelledby="meta-pillars-title">
        <div className="meta-section-header">
          <h2 id="meta-pillars-title">Inside Meta-Morphosys</h2>
          <p className="text-sm sm:text-base">Four foundations built for lean teams and calm daily execution.</p>
        </div>

        <div className="home-pillar-grid">
          {cockpitPillars.map(({ step, icon: Icon, title, subtitle, summary }) => (
            <button
              key={title}
              type="button"
              onClick={() =>
                setExpandedPreview({
                  title: `${title} — ${subtitle}`,
                  caption: summary,
                })
              }
              className="home-pillar text-left cursor-pointer"
            >
              <div className="flex flex-col items-center gap-1">
                <Icon className="home-line-icon" strokeWidth={1.5} aria-hidden="true" />
                <span className="num text-xs font-bold text-accent">{step}</span>
              </div>
              <div>
                <h3 className="text-base sm:text-lg">{title}</h3>
                <p className="home-pillar-label">{subtitle}</p>
                <p className="text-sm">{summary}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Click-to-Expand Live Workspace Screenshot Gallery */}
      <section className="site-section home-inner meta-page-capabilities" aria-labelledby="meta-workspace-title">
        <div className="meta-section-header">
          <h2 id="meta-workspace-title">Live Workspace Gallery</h2>
          <p className="text-sm sm:text-base">
            Click any view from meta.theguardiancorp.com to expand it for closer inspection.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {LIVE_PRODUCT_VIEWS.map((view) => (
            <button
              key={view.id}
              type="button"
              onClick={() =>
                setExpandedPreview({
                  src: view.src,
                  alt: view.title,
                  title: view.title,
                  caption: view.subtitle,
                })
              }
              className="group text-left rounded-2xl border border-rule bg-surface p-4 sm:p-5 hover:border-accent-edge transition-colors cursor-zoom-in"
            >
              <div className="overflow-hidden rounded-lg border border-rule mb-4 relative">
                <img
                  src={view.src}
                  alt={view.title}
                  width={960}
                  height={520}
                  className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-pill px-3 py-1 text-xs font-semibold text-white bg-black/70">
                  <Expand size={12} aria-hidden="true" />
                  Inspect
                </span>
              </div>
              <h3 className="text-base sm:text-lg font-semibold text-ink mb-1">{view.title}</h3>
              <p className="text-sm text-ink-2 m-0">{view.subtitle}</p>
            </button>
          ))}
        </div>
      </section>

      {/* Everyday Clarity */}
      <section className="site-section home-inner meta-page-capabilities" aria-labelledby="meta-cap-title">
        <div className="meta-section-header">
          <h2 id="meta-cap-title">Transformation Architecture &amp; Everyday Clarity</h2>
          <p className="text-sm sm:text-base">Built under The Guardian Corp to turn operational complexity into calm execution.</p>
        </div>

        <div className="vertex-marquee-stack mt-6" aria-label="Meta-Morphosys core strengths">
          {[platformCapabilities.slice(0, 3), platformCapabilities.slice(3, 5)].map((rowItems, rowIndex) => (
            <div key={rowIndex} className="vertex-marquee-row">
              <div className={`vertex-marquee-track ${rowIndex === 1 ? 'is-reverse' : ''}`}>
                {[false, true].map((isClone) => (
                  <React.Fragment key={isClone ? 'clone' : 'primary'}>
                    {rowItems.map(({ title, description }) => (
                      <article
                        key={`${title}-${isClone ? 'c' : 'p'}`}
                        aria-hidden={isClone || undefined}
                        className={`meta-cap-card vertex-marquee-card ${isClone ? 'is-clone' : ''}`}
                      >
                        <div className="meta-cap-head">
                          <CheckCircle2 size={18} className="text-accent shrink-0" aria-hidden="true" />
                          {isClone ? <span className="meta-cap-title">{title}</span> : <h3>{title}</h3>}
                        </div>
                        <p className="text-sm">{description}</p>
                      </article>
                    ))}
                  </React.Fragment>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Closing CTA */}
      <section className="site-section home-inner meta-page-cta" aria-labelledby="meta-cta-title">
        <div className="meta-cta-banner">
          <CausticMistCanvas />
          <div className="meta-cta-content">
            <h2 id="meta-cta-title">Your Business Should Not Depend on Managing Every Activity Manually.</h2>
            <p className="meta-cta-sub">Run your business on Autopilot.</p>
            <div className="home-flagship-actions meta-cta-actions">
              <a
                href={METAMORPHOSYS_WEBSITE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="site-button site-button--dots meta-cta-primary whitespace-nowrap"
              >
                Visit Metamorphosys Website
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a
                href="/contact"
                onClick={(event) => onRequestDemo?.('contact', event)}
                className="site-button meta-cta-secondary"
              >
                Request Demo
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Accessible Click-to-Expand Zoom Modal */}
      {expandedPreview && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={expandedPreview.title || 'Expanded preview'}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 sm:p-8"
          onClick={() => setExpandedPreview(null)}
        >
          <div
            className="relative max-w-5xl w-full rounded-2xl border border-white/15 p-5 sm:p-7 text-white shadow-2xl"
            style={{ background: '#09142d' }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setExpandedPreview(null)}
              aria-label="Close expanded preview"
              className="absolute top-4 right-4 rounded-lg border border-white/20 p-2 text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X size={18} aria-hidden="true" />
            </button>

            <h3 className="text-lg sm:text-2xl font-semibold text-white pr-10 mb-2">
              {expandedPreview.title}
            </h3>
            {expandedPreview.caption && (
              <p className="text-sm sm:text-base mb-4" style={{ color: '#cbd5e1' }}>
                {expandedPreview.caption}
              </p>
            )}
            {expandedPreview.src && (
              <div className="overflow-hidden rounded-xl border border-white/15 bg-black/30">
                <img
                  src={expandedPreview.src}
                  alt={expandedPreview.alt || expandedPreview.title}
                  className="w-full max-h-[72vh] object-contain mx-auto"
                />
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
