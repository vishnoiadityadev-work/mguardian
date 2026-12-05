import React, { useState } from 'react';
import { Banknote, Briefcase, Database, Scale, SquareCode, UserRound } from 'lucide-react';

const PRACTICE_NODES = [
  {
    id: 'advisory',
    icon: UserRound,
    title: 'Consulting & Strategy',
    metric: 'Market Entry & KPIs',
    detail: 'Operational roadmaps, Lean Six Sigma audits, and free-zone feasibility.',
  },
  {
    id: 'pmo',
    icon: Briefcase,
    title: 'PMO Governance',
    metric: 'Milestones & P&L',
    detail: 'Single-threaded schedule tracking, vendor alignment, and risk mitigation.',
  },
  {
    id: 'tech',
    icon: SquareCode,
    title: 'Engineering & ERP',
    metric: 'Custom Software & Cloud',
    detail: 'Production web apps, ERP integrations, and custom platforms.',
  },
  {
    id: 'finance-legal',
    icon: Scale,
    title: 'Finance & Legal Shelter',
    metric: 'DPR & Licensing',
    detail: 'Investor-ready DPR structuring paired with cross-border regulatory setup.',
  },
];

/**
 * Interactive Guardian Delivery Hub node diagram adapted cleanly to the light
 * editorial palette (inspired by 21st.dev AI SaaS Workflow Hero).
 */
export function DeliveryNodeNetwork() {
  const [activeId, setActiveId] = useState(PRACTICE_NODES[0].id);
  const current = PRACTICE_NODES.find((node) => node.id === activeId) || PRACTICE_NODES[0];

  return (
    <div className="eco-network mt-10 pt-8 pb-6 border-t border-b border-rule">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-rule pb-4 mb-5">
        <div>
          <p className="text-xs font-bold text-accent mb-1">Unified Execution Architecture</p>
          <h3 className="text-xl text-ink">How 4 Practices Connect Into 1 Guided System</h3>
        </div>
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-pill bg-paper-2 border border-rule text-xs font-medium text-ink self-start lg:self-auto">
          <Database size={14} className="text-accent shrink-0" aria-hidden="true" />
          <span>Dubai &amp; Pune, Single Accountable Hub</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 relative">
        {PRACTICE_NODES.map((node, index) => {
          const Icon = node.icon;
          const active = node.id === current.id;
          return (
            <button
              key={node.id}
              type="button"
              aria-pressed={active}
              onClick={() => setActiveId(node.id)}
              className={`eco-node-btn text-left p-4 rounded-sm border transition-colors cursor-pointer ${
                active
                  ? 'bg-surface border-accent shadow-card'
                  : 'bg-paper-2 border-rule hover:border-accent-edge'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <Icon size={17} className="text-accent shrink-0" aria-hidden="true" />
                <span className="num text-[11px] font-bold text-muted">0{index + 1}</span>
              </div>
              <strong className="text-sm font-bold text-ink block">{node.title}</strong>
              <span className="text-xs font-medium text-accent block mt-0.5">{node.metric}</span>
            </button>
          );
        })}
      </div>

      <div className="eco-conduit-bar mt-4 pt-4 border-t border-rule flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-2.5 text-sm text-ink-2">
          <Banknote size={16} className="text-accent shrink-0 mt-0.5" aria-hidden="true" />
          <span>
            <strong className="text-ink">{current.title}:</strong> {current.detail}
          </span>
        </div>
        <span className="text-xs font-medium text-muted shrink-0">Live Conduit Active</span>
      </div>
    </div>
  );
}
