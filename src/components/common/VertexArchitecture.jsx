import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Briefcase,
  Building2,
  Check,
  Clock,
  Cpu,
  Eye,
  Globe2,
  HeartHandshake,
  Layers,
  Pause,
  Play,
  Scale,
  ShieldCheck,
  SquareCode,
  Target,
  UserRound,
} from 'lucide-react';

/**
 * Full-width diagonal hatched architectural spacer band with dashed hairline
 * boundaries and + registration marks (Vertex divider).
 */
export function VertexSpacerBand() {
  return (
    <div className="vertex-spacer-band" aria-hidden="true">
      <div className="vertex-spacer-rails">
        <div className="vertex-crosshair vertex-crosshair--tl">+</div>
        <div className="vertex-crosshair vertex-crosshair--tr">+</div>
        <div className="vertex-crosshair vertex-crosshair--bl">+</div>
        <div className="vertex-crosshair vertex-crosshair--br">+</div>
      </div>
    </div>
  );
}

const BENTO_WORKFLOW_ITEMS = [
  { id: 'advisory', icon: UserRound, label: 'Consulting & Strategy' },
  { id: 'pmo', icon: Briefcase, label: 'PMO Governance' },
  { id: 'tech', icon: SquareCode, label: 'Engineering & ERP' },
  { id: 'finance', icon: Scale, label: 'Finance & Legal Shelter' },
  { id: 'sync', icon: Cpu, label: 'Metamorphosys Live Sync' },
];

/**
 * Three-column dashed Bento feature strip inspired by Vertex:
 * 1) Advisory brief draft preview, 2) Unified Execution Architecture selector stack, 3) Approvals modal.
 */
export function VertexBentoShowcase() {
  const [selectedId, setSelectedId] = useState('pmo');
  const [approved, setApproved] = useState(true);

  return (
    <div className="vertex-bento-grid" aria-label="Unified Execution Architecture">
      {/* Column 1: Conversational brief preview */}
      <div className="vertex-bento-col">
        <div className="vertex-bento-stage">
          <div className="vertex-draft-prompt">Scope Q3 UAE entity launch</div>
          <p className="vertex-draft-meta">Execution brief prepared.</p>
          <div className="vertex-draft-card">
            <div className="vertex-draft-head">
              <span>PMO Charter</span>
              <span className="vertex-draft-badge">Dubai + Pune</span>
            </div>
            <strong className="vertex-draft-title">License, ERP &amp; Governance</strong>
            <span className="vertex-draft-sub">Milestones aligned across legal &amp; build teams...</span>
          </div>
        </div>
        <div className="vertex-bento-copy">
          <h3>Plain-language scoping</h3>
          <p>Turn executive objectives into sequenced charters across PMO and engineering teams.</p>
        </div>
      </div>

      {/* Column 2: Interactive glowing selector list */}
      <div className="vertex-bento-col">
        <div className="vertex-bento-stage vertex-bento-stage--stack">
          <p className="sr-only">Unified Execution Architecture</p>
          <div className="vertex-stack-list" role="group" aria-label="Unified Execution Architecture tracks">
            {BENTO_WORKFLOW_ITEMS.map((item) => {
              const Icon = item.icon;
              const isSelected = item.id === selectedId;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedId(item.id)}
                  className={`vertex-stack-item ${isSelected ? 'is-active' : ''}`}
                >
                  <Icon size={14} className="shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
        <div className="vertex-bento-copy">
          <h3>Unified Execution Architecture</h3>
          <p>Consulting, PMO, IT engineering, and legal setup connected in 1 accountable conduit.</p>
        </div>
      </div>

      {/* Column 3: Built-in governance approval widget */}
      <div className="vertex-bento-col">
        <div className="vertex-bento-stage vertex-bento-stage--approval">
          <div className="vertex-approval-card">
            <div className="vertex-approval-header">
              <span className="vertex-approval-mark" aria-hidden="true">
                <ShieldCheck size={14} />
              </span>
              <div>
                <strong>Leadership Gate</strong>
                <span>Phase 02 Readiness</span>
              </div>
            </div>
            <div className="vertex-approval-actions">
              <button
                type="button"
                aria-pressed={!approved}
                onClick={() => setApproved(false)}
                className={`vertex-btn-decline ${!approved ? 'is-selected' : ''}`}
              >
                Hold
              </button>
              <button
                type="button"
                aria-pressed={approved}
                onClick={() => setApproved(true)}
                className={`vertex-btn-approve ${approved ? 'is-selected' : ''}`}
              >
                Approve
              </button>
            </div>
          </div>
          <div className="vertex-dock-row" aria-hidden="true">
            <span className="vertex-dock-slot"><Building2 size={14} /></span>
            <span className="vertex-dock-slot"><Check size={14} /></span>
            <span className="vertex-dock-slot"><Cpu size={14} /></span>
            <span className="vertex-dock-slot"><Layers size={14} /></span>
            <span className="vertex-dock-slot"><Scale size={14} /></span>
          </div>
        </div>
        <div className="vertex-bento-copy">
          <h3>Approvals built in</h3>
          <p>Pause execution cleanly at regulatory, funding, and release sign-off gates.</p>
        </div>
      </div>
    </div>
  );
}

const TELEMETRY_STREAMS = [
  {
    id: 'dubai',
    icon: Globe2,
    code: 'DXB',
    name: 'Dubai Desk',
    role: 'Entity & Regulatory Ops',
    time: '4m ago',
    status: 'Charter approved',
    metric: '100% Compliance',
    pillIcon: Check,
    tone: 'success',
  },
  {
    id: 'nucleus',
    icon: Cpu,
    code: 'NCL',
    name: 'Nucleus Workspace',
    role: 'Living Understanding',
    time: 'Live',
    status: 'Operations connected',
    metric: 'Autopilot Ready',
    pillIcon: Clock,
    tone: 'accent',
  },
  {
    id: 'pune',
    icon: Building2,
    code: 'PNQ',
    name: 'Pune Delivery',
    role: 'PMO & ERP Systems',
    time: '2m ago',
    status: 'Stage 03 verified',
    metric: '96.2% On-time',
    pillIcon: Pause,
    tone: 'neutral',
  },
];

/**
 * Interactive 3-card staggered live telemetry showcase (clickable left/center/right).
 */
export function VertexWorkflowTelemetry() {
  const [centerIdx, setCenterIdx] = useState(1);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return undefined;
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }
    const timer = window.setInterval(() => {
      setCenterIdx((prev) => (prev + 1) % TELEMETRY_STREAMS.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [paused]);

  const ordered = [
    TELEMETRY_STREAMS[(centerIdx + 2) % 3],
    TELEMETRY_STREAMS[centerIdx],
    TELEMETRY_STREAMS[(centerIdx + 1) % 3],
  ];

  const active = TELEMETRY_STREAMS[centerIdx];

  return (
    <div
      className="vertex-telemetry-band"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="vertex-telemetry-stage">
        <div className="vertex-telemetry-cards" role="group" aria-label="Live regional delivery streams">
          {ordered.map((stream, slot) => {
            const isCenter = slot === 1;
            const AvatarIcon = stream.icon;
            const StatusIcon = stream.pillIcon;
            const realIndex = TELEMETRY_STREAMS.findIndex((item) => item.id === stream.id);

            return (
              <button
                key={stream.id}
                type="button"
                aria-pressed={isCenter}
                onClick={() => setCenterIdx(realIndex)}
                className={`vertex-status-card ${isCenter ? 'is-center' : 'is-side'}`}
              >
                <div className="vertex-status-top">
                  <div className={`vertex-status-avatar ${isCenter ? 'is-accent' : ''}`}>
                    <AvatarIcon size={15} aria-hidden="true" />
                  </div>
                  <small className="vertex-status-time">{stream.time}</small>
                </div>

                <strong>{stream.name}</strong>
                <div className="vertex-status-role">{stream.role}</div>

                <div className="vertex-status-footer">
                  <div className={`vertex-status-pill is-${stream.tone}`}>
                    <StatusIcon size={12} aria-hidden="true" />
                    <small>{stream.status}</small>
                  </div>
                  <small className="num vertex-status-metric">{stream.metric}</small>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="vertex-telemetry-caption">
        <h3>Operational telemetry &amp; clarity</h3>
        <p>
          Viewing <strong>{active.name}</strong> ({active.role}): monitor milestones, budget alignment, and live
          hub telemetry across every workstream.
        </p>
      </div>
    </div>
  );
}

/**
 * Full-width Vertex KPI showcase with sweeping exponential curve & 4-column bottom hairline strip.
 */
export function VertexGrowthCanvas() {
  return (
    <div className="vertex-growth-section">
      <div className="vertex-growth-canvas">
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 420"
          preserveAspectRatio="none"
          className="vertex-growth-svg"
        >
          <defs>
            <linearGradient id="vertex-curve-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--color-accent)" stopOpacity="0.18" />
              <stop offset="100%" stopColor="var(--color-accent)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0 398 C 360 385, 680 315, 920 175 C 1050 98, 1135 42, 1200 10 L 1200 420 L 0 420 Z"
            fill="url(#vertex-curve-fill)"
          />
          <path
            d="M0 398 C 360 385, 680 315, 920 175 C 1050 98, 1135 42, 1200 10"
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth="2.5"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        <dl
          aria-label="Guardian delivery achievements in numbers"
          className="vertex-kpi-grid"
        >
          <div className="vertex-kpi-item">
            <dd className="num vertex-kpi-val">2</dd>
            <dt className="vertex-kpi-label">Regional Hubs (Dubai &amp; Pune)</dt>
          </div>
          <div className="vertex-kpi-item">
            <dd className="num vertex-kpi-val">5</dd>
            <dt className="vertex-kpi-label">Integrated Divisions</dt>
          </div>
          <div className="vertex-kpi-item">
            <dd className="num vertex-kpi-val">4</dd>
            <dt className="vertex-kpi-label">UAE, India, Europe &amp; UK Corridors</dt>
          </div>
          <div className="vertex-kpi-item">
            <dd className="num vertex-kpi-val">2023+</dd>
            <dt className="vertex-kpi-label">Unified PMO Governance</dt>
          </div>
        </dl>
      </div>

      {/* Bottom 4-column hairline grid matching Vertex bottom strip */}
      <div className="vertex-principles-strip">
        <div className="vertex-principle-cell">
          <Eye size={15} className="text-accent" aria-hidden="true" />
          <h4>Vision</h4>
          <p>Turn enterprise strategy into measurable Project Management and Technology delivery.</p>
        </div>
        <div className="vertex-principle-cell">
          <Target size={15} className="text-accent" aria-hidden="true" />
          <h4>Mission</h4>
          <p>Ship practical PMO and software solutions with clear accountability and impact.</p>
        </div>
        <div className="vertex-principle-cell">
          <HeartHandshake size={15} className="text-accent" aria-hidden="true" />
          <h4>Values</h4>
          <p>Integrity, speed, and ownership as an embedded extension of your leadership team.</p>
        </div>
        <div className="vertex-principle-cell">
          <ShieldCheck size={15} className="text-accent" aria-hidden="true" />
          <h4>Nelson Komathan</h4>
          <p>Founder &amp; CEO, The Guardian Group LLC. Direct executive sponsorship from scope to launch.</p>
        </div>
      </div>
    </div>
  );
}

const TESTIMONIAL_ROWS = [
  [
    {
      brand: 'Global Logistics',
      quote: 'Their project management discipline kept our multi-phase cross-border transformation on schedule and accountable.',
      author: 'VP of Operations',
      meta: 'Dubai & Europe',
    },
    {
      brand: 'FinTech & SaaS',
      quote: 'The Guardian Group aligned multiple international vendors into one execution framework that cut operational noise.',
      author: 'CEO, Tech Services',
      meta: 'UK & India Corridor',
    },
    {
      brand: 'Venture Capital',
      quote: 'They operate like an extension of our C-suite, keeping strategic risk controlled and budgets strictly on target.',
      author: 'CFO, Investment Group',
      meta: 'UAE Free Zone',
    },
  ],
  [
    {
      brand: 'Manufacturing',
      quote: 'Structured ERP rollouts and PMO reporting gave leadership clear visibility from initial blueprint through launch.',
      author: 'Director of Systems',
      meta: 'United Kingdom',
    },
    {
      brand: 'Advisory & Legal',
      quote: 'Entity setup, regulatory licensing, and engineering mobilization moved cleanly under 1 single governance track.',
      author: 'Managing Partner',
      meta: 'Sharjah & Dubai',
    },
    {
      brand: 'Enterprise IT',
      quote: 'Metamorphosys consolidated scattered team trackers into a single operational command picture.',
      author: 'Head of Delivery',
      meta: 'Pune Hub',
    },
  ],
];

/**
 * Dual-row interactive continuously rotating client testimonials marquee.
 */
export function VertexTestimonialsGrid({ heading = 'Trusted Across Cross-Border Programs' }) {
  const [paused, setPaused] = useState(false);
  const [selectedBrand, setSelectedBrand] = useState(null);

  return (
    <div className="vertex-testimonials-wrap">
      <div className="vertex-testimonials-head">
        <h2>{heading}</h2>
        <p>Direct delivery feedback from leadership teams spanning the UAE, India, Europe, and the UK.</p>
        <div className="vertex-testimonials-controls">

          {selectedBrand && (
            <small className="vertex-marquee-selected">Pinned: {selectedBrand}</small>
          )}
        </div>
      </div>

      <div className={`vertex-testimonials-viewport vertex-marquee-stack ${paused ? 'is-paused' : ''}`}>
        {TESTIMONIAL_ROWS.map((row, rowIndex) => (
          <div key={rowIndex} className="vertex-marquee-row">
            <div className={`vertex-marquee-track ${rowIndex === 1 ? 'is-reverse' : ''}`}>
              {[false, true].map((isClone) => (
                <React.Fragment key={isClone ? 'clone' : 'primary'}>
                  {row.map((item) => {
                    const isSelected = selectedBrand === item.brand;
                    return (
                      <button
                        key={`${item.brand}-${isClone ? 'c' : 'p'}`}
                        type="button"
                        aria-hidden={isClone || undefined}
                        tabIndex={isClone ? -1 : undefined}
                        aria-pressed={!isClone ? isSelected : undefined}
                        onClick={() => {
                          if (isSelected) {
                            setSelectedBrand(null);
                            setPaused(false);
                          } else {
                            setSelectedBrand(item.brand);
                            setPaused(true);
                          }
                        }}
                        className={`vertex-testimonial-card vertex-marquee-card ${isSelected ? 'is-selected' : ''} ${isClone ? 'is-clone' : ''}`}
                      >
                        <div className="vertex-testimonial-brand">{item.brand}</div>
                        <p className="vertex-testimonial-quote">&ldquo;{item.quote}&rdquo;</p>
                        <div className="vertex-testimonial-author">
                          <div className="vertex-testimonial-avatar" aria-hidden="true">
                            {item.author.slice(0, 2).toUpperCase()}
                          </div>
                          <div>
                            <strong>{item.author}</strong>
                            <small>{item.meta}</small>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </React.Fragment>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Centered concentric orbital CTA band placed right above the grounded footer (Vertex closing band).
 */
export function VertexClosingCTA() {
  return (
    <section className="vertex-closing-band" aria-label="Start your initiative">
      <div className="vertex-orbit-rings" aria-hidden="true">
        <div className="vertex-orbit vertex-orbit--outer">
          <div className="vertex-orbit-icon vertex-orbit-icon--outer-a"><Layers size={16} /></div>
          <div className="vertex-orbit-icon vertex-orbit-icon--outer-b"><ShieldCheck size={16} /></div>
        </div>
        <div className="vertex-orbit vertex-orbit--mid">
          <div className="vertex-orbit-icon vertex-orbit-icon--mid-a"><Cpu size={16} /></div>
          <div className="vertex-orbit-icon vertex-orbit-icon--mid-b"><Scale size={16} /></div>
        </div>
        <div className="vertex-orbit vertex-orbit--inner" />
      </div>

      <div className="vertex-closing-inner">
        <h2>Bring structure and velocity to your next program</h2>
        <p>Start with an executive scoping session across Dubai, Pune, or remote teams.</p>
        <a href="#contact" className="vertex-closing-cta">
          Request Consultation
          <ArrowRight size={16} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
