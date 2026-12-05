import React, { useState } from 'react';
import {
  Activity,
  CheckCircle2,
  Compass,
  Layers,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import metamorphosysScreenshot from '../../assets/metamorphosys-preview.webp';

const STAGE_FEATURES = [
  {
    id: 'information',
    step: '01',
    title: 'Information',
    headline: 'Bring all business activity into one place.',
    description:
      'Brings daily information together across customers, projects, team members, communication, finances, and operations—so nothing stays buried in silos.',
    traditional: 'Traditional software: Stores fragmented records across separate apps.',
    metaWay: 'Meta-Morphosys: Connects your business information into a shared picture.',
    visual: 'nodes',
    highlights: [
      { label: 'Focus', value: 'Unified Information' },
      { label: 'Covers', value: 'Customers, Projects & Finances' },
      { label: 'Outcome', value: 'Zero scattered spreadsheets' },
    ],
  },
  {
    id: 'intelligence',
    step: '02',
    title: 'Intelligence',
    headline: 'Move beyond static reports to Living Understanding.',
    description:
      'Instead of merely storing numbers or displaying charts, Meta-Morphosys understands how your business runs and spots what needs attention.',
    traditional: 'Traditional software: Displays static dashboards and waits for you to interpret them.',
    metaWay: 'Meta-Morphosys: Builds a Living Understanding of what matters right now.',
    visual: 'wave',
    highlights: [
      { label: 'Mode', value: 'Living Understanding' },
      { label: 'Insight', value: 'Identifies bottlenecks early' },
      { label: 'Clarity', value: 'Accessible without tech jargon' },
    ],
  },
  {
    id: 'action',
    step: '03',
    title: 'Action',
    headline: 'Turn understanding into coordinated action.',
    description:
      'Identifies what needs to happen next and moves routine operations forward through guided workflows—without requiring constant manual intervention.',
    traditional: 'Traditional software: Waits for manual instructions on every step.',
    metaWay: 'Meta-Morphosys: Coordinates next steps and workflows automatically.',
    visual: 'pipeline',
    highlights: [
      { label: 'Execution', value: 'Guided Action Queues' },
      { label: 'Workload', value: 'Less repetitive manual busywork' },
      { label: 'Control', value: 'Human-aligned clarity' },
    ],
  },
  {
    id: 'growth',
    step: '04',
    title: 'Growth',
    headline: 'Run your business on Autopilot—and scale.',
    description:
      'Built especially to empower lean founders and growing organizations to step out of daily micromanagement and focus on building the business.',
    traditional: 'Traditional software: Demands heavier coordination as your team grows.',
    metaWay: 'Meta-Morphosys: Moves operations toward autonomy so you can scale.',
    visual: 'bars',
    highlights: [
      { label: 'Vision', value: 'Autopilot Operations' },
      { label: 'Built For', value: 'Solo founders to multi-team firms' },
      { label: 'Benefit', value: 'Time back for growth' },
    ],
  },
];

const COMPARISON_PILLARS = [
  { icon: Layers, title: 'Stores → Understands', sub: 'Turns raw information into clarity' },
  { icon: Sparkles, title: 'Reports → Intelligence', sub: 'Develops a living view of your business' },
  { icon: Compass, title: 'Waits → Guides Action', sub: 'Surfaces what needs to happen next' },
  { icon: TrendingUp, title: 'Manual → Autopilot', sub: 'Frees owners to focus on growth' },
];

function MiniCardPreview({ kind }) {
  if (kind === 'nodes') {
    return (
      <div className="meta-bento-mini meta-bento-mini--nodes" aria-hidden="true">
        <span className="meta-mini-chip">Customers</span>
        <span className="meta-mini-link" />
        <span className="meta-mini-core"><Layers size={13} /></span>
        <span className="meta-mini-link" />
        <span className="meta-mini-chip">Finances</span>
      </div>
    );
  }
  if (kind === 'wave') {
    return (
      <div className="meta-bento-mini meta-bento-mini--wave" aria-hidden="true">
        <svg viewBox="0 0 180 48" preserveAspectRatio="none">
          <path
            d="M0 38 C 28 36, 44 14, 72 22 C 98 30, 120 8, 148 16 C 162 20, 170 12, 180 10"
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth="2"
          />
          <circle cx="72" cy="22" r="3" fill="var(--color-accent)" />
          <circle cx="148" cy="16" r="3" fill="var(--color-teal)" />
        </svg>
      </div>
    );
  }
  if (kind === 'pipeline') {
    return (
      <div className="meta-bento-mini meta-bento-mini--pipeline" aria-hidden="true">
        <span className="meta-mini-step is-done"><CheckCircle2 size={11} /> Understand</span>
        <span className="meta-mini-step is-active"><Activity size={11} /> Guide</span>
        <span className="meta-mini-step">Complete</span>
      </div>
    );
  }
  return (
    <div className="meta-bento-mini meta-bento-mini--bars" aria-hidden="true">
      <div className="meta-mini-bar" style={{ width: '92%' }}><span>Autopilot</span></div>
      <div className="meta-mini-bar is-mid" style={{ width: '68%' }}><span>Coordinated</span></div>
      <div className="meta-mini-bar is-low" style={{ width: '44%' }}><span>Manual</span></div>
    </div>
  );
}

export default function MetamorphosysShowcase() {
  // 'nucleus' displays real screenshot preview; clicking any right stage explains how Meta-Morphosys transforms that layer
  const [selectedStage, setSelectedStage] = useState('nucleus');
  const activeStage = STAGE_FEATURES.find((item) => item.id === selectedStage);

  return (
    <section
      className="site-section home-inner meta-bento-section"
      aria-labelledby="meta-showcase-heading"
    >
      <header className="meta-bento-header">
        <h2 id="meta-showcase-heading">
          Run your business on Autopilot, from<br />
          Information to Growth.
        </h2>
      </header>

      <div className="meta-bento-split">
        <div className="meta-bento-stage">
          <div className="meta-bento-stage-bar">
            <span className="meta-bento-stage-title">
              {activeStage
                ? `Meta-Morphosys / ${activeStage.step} · ${activeStage.title}`
                : 'Meta-Morphosys / Nucleus Workspace'}
            </span>
            <button
              type="button"
              onClick={() => setSelectedStage('nucleus')}
              aria-pressed={selectedStage === 'nucleus'}
              className={`meta-bento-reset ${selectedStage === 'nucleus' ? 'is-current' : ''}`}
            >
              Nucleus Preview
            </button>
          </div>

          {selectedStage === 'nucleus' ? (
            <figure className="meta-bento-screenshot">
              <img
                src={metamorphosysScreenshot}
                width={1024}
                height={505}
                alt="Meta-Morphosys Nucleus workspace showing early sync progress and organizational overview"
              />
            </figure>
          ) : (
            <div className="meta-bento-live-view">
              <div className="space-y-2 pb-2">
                <h3 className="text-xl text-ink" style={{ fontFamily: 'var(--font-display)' }}>
                  {activeStage.headline}
                </h3>
                <p className="text-sm text-ink-2 leading-relaxed m-0">
                  {activeStage.description}
                </p>
              </div>

              <div className="meta-bento-kpis">
                {activeStage.highlights.map((item) => (
                  <div key={item.label} className="meta-bento-kpi">
                    <span className="meta-bento-kpi-head">
                      <span>{item.label}</span>
                    </span>
                    <strong className="text-sm font-semibold">{item.value}</strong>
                  </div>
                ))}
              </div>

              <div className="meta-bento-chart">
                <div className="space-y-2 py-2 text-xs">
                  <p className="text-muted m-0">{activeStage.traditional}</p>
                  <p className="text-accent font-semibold m-0">{activeStage.metaWay}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right 2x2 Bento: The Four Key Stages */}
        <div className="meta-bento-right" role="group" aria-label="Meta-Morphosys four key stages">
          {STAGE_FEATURES.map((stage) => {
            const isSelected = selectedStage === stage.id;
            return (
              <button
                key={stage.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedStage(isSelected ? 'nucleus' : stage.id)}
                className={`meta-bento-card ${isSelected ? 'is-selected' : ''}`}
              >
                <MiniCardPreview kind={stage.visual} />
                <h3>
                  <span className="num text-accent mr-1.5">{stage.step}</span>
                  {stage.title}
                </h3>
                <p>{stage.description}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Traditional Software vs Meta-Morphosys Shift */}
      <div className="meta-bento-stack-row">
        {COMPARISON_PILLARS.map(({ icon: Icon, title, sub }) => (
          <div key={title} className="meta-bento-stack-item">
            <span className="meta-bento-stack-icon" aria-hidden="true">
              <Icon size={17} />
            </span>
            <div>
              <strong>{title}</strong>
              <span>{sub}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
