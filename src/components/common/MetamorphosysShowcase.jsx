import React, { useState } from 'react';
import {
  Activity,
  CheckCircle2,
  Compass,
  Expand,
  Layers,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import metaNucleusImg from '../../assets/meta-screenshots/meta-nucleus.png';
import metaPhasesImg from '../../assets/meta-screenshots/meta-phases.png';
import metaCompanyImg from '../../assets/meta-screenshots/meta-company.png';
import metaSeoImg from '../../assets/meta-screenshots/meta-seo.png';

const STAGE_FEATURES = [
  {
    id: 'information',
    step: '01',
    title: 'Connect Daily Information',
    headline: 'Customers, projects, and finances in one connected place.',
    description: 'Unites everyday business updates so nothing stays buried in separate spreadsheets or chat threads.',
    screenshot: metaCompanyImg,
    alt: 'Meta-Morphosys company overview unifying organization identity and website coverage',
    visual: 'nodes',
    highlights: [
      { label: 'Focus', value: 'Unified Information' },
      { label: 'Scope', value: 'Customers & Finances' },
    ],
  },
  {
    id: 'intelligence',
    step: '02',
    title: 'Living Understanding',
    headline: 'Understand how your business actually runs.',
    description: 'Goes beyond static charts to maintain an evolving picture of processes and priorities.',
    screenshot: metaNucleusImg,
    alt: 'Meta-Morphosys Nucleus workspace showing live sync rate and recent discovery',
    visual: 'wave',
    highlights: [
      { label: 'Mode', value: 'Living Understanding' },
      { label: 'Clarity', value: 'Plain-language insights' },
    ],
  },
  {
    id: 'action',
    step: '03',
    title: 'Guided Action',
    headline: 'Move routine work forward without chasing.',
    description: 'Highlights what needs attention next and guides coordinated operational workflows.',
    screenshot: metaSeoImg,
    alt: 'Meta-Morphosys homepage technical report with actionable findings and severity counters',
    visual: 'pipeline',
    highlights: [
      { label: 'Execution', value: 'Coordinated Next Steps' },
      { label: 'Speed', value: 'Fewer manual bottlenecks' },
    ],
  },
  {
    id: 'growth',
    step: '04',
    title: 'Run on Autopilot',
    headline: 'Focus on growth, not repetitive oversight.',
    description: 'Frees lean founders and small teams from managing every daily step manually.',
    screenshot: metaPhasesImg,
    alt: 'Meta-Morphosys phased metamorphosis progression from Early Prophase to Telophase',
    visual: 'bars',
    highlights: [
      { label: 'Vision', value: 'Autopilot Rhythm' },
      { label: 'Built For', value: 'Lean & Growing Teams' },
    ],
  },
];

const COMPARISON_PILLARS = [
  { icon: Layers, title: 'Stores -> Understands', sub: 'Turns fragmented data into clarity' },
  { icon: Sparkles, title: 'Reports -> Intelligence', sub: 'Builds a living business view' },
  { icon: Compass, title: 'Waits -> Guides Action', sub: 'Surfaces what happens next' },
  { icon: TrendingUp, title: 'Manual -> Autopilot', sub: 'Frees time for strategic growth' },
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

export default function MetamorphosysShowcase({ onExpandImage }) {
  const [selectedStage, setSelectedStage] = useState('nucleus');
  const activeStage = STAGE_FEATURES.find((item) => item.id === selectedStage);
  const currentScreenshot = activeStage ? activeStage.screenshot : metaNucleusImg;
  const currentAlt = activeStage
    ? activeStage.alt
    : 'Meta-Morphosys Nucleus workspace showing live sync rate and organizational overview';
  const currentTitle = activeStage
    ? `Meta-Morphosys / ${activeStage.step} · ${activeStage.title}`
    : 'Meta-Morphosys / Nucleus Workspace';

  return (
    <section
      className="site-section home-inner meta-bento-section"
      aria-labelledby="meta-showcase-heading"
    >
      <header className="meta-bento-header">
        <h2 id="meta-showcase-heading">
          Run your business on Autopilot,<br />
          from Information to Growth.
        </h2>
      </header>

      <div className="meta-bento-split">
        <div className="meta-bento-stage">
          <div className="meta-bento-stage-bar">
            <span className="meta-bento-stage-title">{currentTitle}</span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onExpandImage?.({ src: currentScreenshot, alt: currentAlt, title: currentTitle })}
                className="meta-bento-reset inline-flex items-center gap-1"
                aria-label="Expand workspace screenshot"
              >
                <Expand size={12} aria-hidden="true" />
                <span>Zoom</span>
              </button>
              <button
                type="button"
                onClick={() => setSelectedStage('nucleus')}
                aria-pressed={selectedStage === 'nucleus'}
                className={`meta-bento-reset ${selectedStage === 'nucleus' ? 'is-current' : ''}`}
              >
                Nucleus Preview
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onExpandImage?.({ src: currentScreenshot, alt: currentAlt, title: currentTitle })}
            className="group relative block w-full text-left cursor-zoom-in overflow-hidden rounded-lg border border-rule"
            aria-label={`Inspect ${currentTitle} in full size`}
          >
            <img
              src={currentScreenshot}
              width={1024}
              height={540}
              alt={currentAlt}
              className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-[1.015]"
            />
          </button>

          {activeStage && (
            <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-rule">
              <div>
                <h3 className="text-base sm:text-lg font-semibold text-ink m-0">{activeStage.headline}</h3>
                <p className="text-sm text-ink-2 mt-1 mb-0">{activeStage.description}</p>
              </div>
              <div className="flex flex-wrap gap-2 shrink-0">
                {activeStage.highlights.map((h) => (
                  <span key={h.label} className="rounded-pill border border-rule bg-surface px-3 py-1 text-xs font-medium text-ink">
                    {h.value}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="meta-bento-cards" role="tablist" aria-label="Meta-Morphosys operational stages">
          {STAGE_FEATURES.map((stage) => {
            const selected = stage.id === selectedStage;
            return (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setSelectedStage(stage.id)}
                className={`meta-bento-card ${selected ? 'is-active' : ''}`}
              >
                <div className="meta-bento-card-head">
                  <span className="num text-xs font-bold text-accent">{stage.step}</span>
                  <strong>{stage.title}</strong>
                </div>
                <MiniCardPreview kind={stage.visual} />
                <p className="text-sm text-ink-2 m-0">{stage.headline}</p>
              </button>
            );
          })}
        </div>
      </div>

      <div className="meta-bento-footer">
        {COMPARISON_PILLARS.map(({ icon: Icon, title, sub }) => (
          <div key={title} className="meta-bento-pillar">
            <span className="meta-bento-pillar-icon" aria-hidden="true">
              <Icon size={16} />
            </span>
            <div>
              <strong>{title}</strong>
              <span className="text-sm text-ink-2">{sub}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
