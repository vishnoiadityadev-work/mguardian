import React from 'react';
import {
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  Compass,
  FolderKanban,
  Layers,
  MessageSquare,
  Sparkles,
  Users,
  Wallet,
} from 'lucide-react';
import AiSaasHero from '@/components/ui/ai-saas-workflow-hero';
import CausticMistCanvas from '../common/CausticMistCanvas';
import CockpitPreview from '../common/CockpitPreview';
import MetaCoreVisual from '../common/MetaCoreVisual';
import MetamorphosysShowcase from '../common/MetamorphosysShowcase';
import PageBreadcrumb from '../common/PageBreadcrumb';
import SpotlightComparisonTable from '../common/SpotlightComparisonTable';
import {
  METAMORPHOSYS_WEBSITE_URL,
  TRANSFORMATION_ROADMAP,
  WHY_BUSINESSES_NEED_IT,
  cockpitPillars,
  platformCapabilities,
} from '../../data/metamorphosys';

const METAMORPHOSYS_WORKFLOW_NODES = [
  {
    id: 'information',
    title: '01 Information',
    iconName: 'automation',
    metric: 'Customers, projects & finances',
    description: 'Brings daily business information together in one connected place.',
  },
  {
    id: 'growth',
    title: '04 Growth',
    iconName: 'scalability',
    metric: 'Run on Autopilot',
    description: 'Frees founders and small teams from manual busywork so operations can scale.',
  },
  {
    id: 'action',
    title: '03 Action',
    iconName: 'flexibility',
    metric: 'Coordinated workflows',
    description: 'Turns understanding into practical tasks without constant micromanagement.',
  },
  {
    id: 'intelligence',
    title: '02 Intelligence',
    iconName: 'realtime',
    metric: 'Living Understanding',
    description: 'Understands how your business works beyond static dashboards.',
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
  return (
    <main className="site-main meta-page-main" tabIndex={-1}>
      <div className="site-section home-inner pb-0 pt-6">
        <PageBreadcrumb sectionId="products" onBackHome={onBackHome} />
      </div>

      {/* Authentic Meta-Morphosys Operating Platform Hero */}
      <AiSaasHero
        navigation={null}
        badge={{ text: 'The AI-Native Business Operating Platform ' }}
        headline={{
          line1: 'Meta-Morphosys:',
          line2: 'run your business',
          highlight: 'on Autopilot.',
        }}
        subheadline="Your business should not depend on you managing every single activity manually. Meta-Morphosys brings daily information together and builds a Living Understanding of what needs to happen next."
        primaryAction={{
          label: 'Open MetaMorphosys',
          href: METAMORPHOSYS_WEBSITE_URL,
          target: '_blank',
          rel: 'noopener noreferrer',
        }}
        secondaryAction={{
          label: 'Request Demo',
          href: '/#contact',
          onClick: (event) => onRequestDemo?.('contact', event),
        }}
        workflow={{ nodes: METAMORPHOSYS_WORKFLOW_NODES }}
        customVisual={<MetaCoreVisual />}
        socialProof={{
          kicker: 'DAILY BUSINESS ACTIVITIES CONNECTED IN ONE SYSTEM',
          logos: METAMORPHOSYS_ECOSYSTEM_LOGOS,
        }}
      />

      {/* Interactive 4-Stage Explanation: Information -> Intelligence -> Action -> Growth */}
      <MetamorphosysShowcase />

      {/* Why Businesses Need It + Traditional Software vs. Meta-Morphosys Comparison */}
      <section className="site-section home-inner meta-page-pillars" aria-labelledby="meta-difference-title">
        <div className="meta-section-header">
          <h2 id="meta-difference-title">What Makes Meta-Morphosys Different</h2>
          <p>
            Traditional business software stores records and waits for instructions. Meta-Morphosys creates a connected
            understanding of your business so daily operations move forward cleanly.
          </p>
        </div>

        <div className="meta-why-grid" aria-label="Why growing businesses need Meta-Morphosys">
          {WHY_BUSINESSES_NEED_IT.map(({ step, icon: Icon, title, body }) => (
            <article key={step} className="meta-why-card">
              <div className="meta-why-head">
                <Icon className="home-line-icon" strokeWidth={1.6} aria-hidden="true" />
                <span className="num text-xs font-bold text-accent">{step}</span>
              </div>
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>

        <SpotlightComparisonTable />
      </section>

      {/* Core Platform Concepts: Nucleus, ZEN Mode, Living Understanding, Autopilot */}
      <section className="site-section home-inner meta-page-pillars" aria-labelledby="meta-pillars-title">
        <div className="meta-section-header">
          <h2 id="meta-pillars-title">Inside Meta-Morphosys</h2>
          <p>
            Designed for clarity rather than overwhelming complexity, uniting key product concepts that keep lean 1 or 2
            person teams and growing companies in control.
          </p>
        </div>

        <div className="home-pillar-grid">
          {cockpitPillars.map(({ step, icon: Icon, title, subtitle, body }) => (
            <article key={title} className="home-pillar">
              <div className="flex flex-col items-center gap-1">
                <Icon className="home-line-icon" strokeWidth={1.5} aria-hidden="true" />
                <span className="num text-[11px] font-bold text-accent">{step}</span>
              </div>
              <div>
                <h3>{title}</h3>
                <p className="home-pillar-label">{subtitle}</p>
                <p>{body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Interactive Workspace Stage Explorer */}
      <section className="site-section home-inner meta-page-capabilities" aria-labelledby="meta-workspace-title">
        <div className="meta-section-header">
          <h2 id="meta-workspace-title">Explore the Meta-Morphosys Workspace</h2>
          <p>
            Select Nucleus or step through Early Prophase, Prophase, Metaphase, Anaphase, and Telophase to see how
            operations evolve across every stage.
          </p>
        </div>

        <CockpitPreview interactive caption="Nucleus & Transformation Stages" />
      </section>

      {/* Transformation Cadence & Approachable Capabilities */}
      <section className="site-section home-inner meta-page-capabilities" aria-labelledby="meta-cap-title">
        <div className="meta-section-header">
          <h2 id="meta-cap-title">Transformation Architecture &amp; Everyday Clarity</h2>
          <p>
            Structured around biological metamorphosis terminology to evolve your business from manual juggling to calm,
            coordinated operations under The Guardian Corp.
          </p>
        </div>

        <div className="meta-roadmap-grid" aria-label="Transformation cadence stages">
          {TRANSFORMATION_ROADMAP.map(({ phase, focus, note }, idx) => (
            <article key={phase} className="meta-roadmap-card">
              <span className="num text-xs font-bold text-accent">0{idx + 1} · {phase}</span>
              <h3>{focus}</h3>
              <p>{note}</p>
            </article>
          ))}
        </div>

        <div className="vertex-marquee-stack mt-8" aria-label="Meta-Morphosys core strengths">
          {[platformCapabilities.slice(0, 3), platformCapabilities.slice(3, 6)].map((rowItems, rowIndex) => (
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
                        <p>{description}</p>
                      </article>
                    ))}
                  </React.Fragment>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bigger Vision Closing CTA */}
      <section className="site-section home-inner meta-page-cta" aria-labelledby="meta-cta-title">
        <div className="meta-cta-banner">
          <CausticMistCanvas />
          <div className="meta-cta-content">
            <h2 id="meta-cta-title">Your Business Should Not Depend on Managing Every Activity Manually.</h2>
            <p className="meta-cta-sub">
              Run your business on Autopilot.
            </p>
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
                href="/#contact"
                onClick={(event) => onRequestDemo?.('contact', event)}
                className="site-button meta-cta-secondary"
              >
                Request Demo
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
