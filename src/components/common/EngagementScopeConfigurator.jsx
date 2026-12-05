import React, { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, Globe2, ToggleLeft, ToggleRight } from 'lucide-react';

const REGIONS = [
  { id: 'uae', label: 'UAE (Dubai / Sharjah)', entity: 'The Guardian Group LLC · Dubai / Sharjah', hours: 'Sun–Fri · GST (UTC+4)' },
  { id: 'india', label: 'India (Pune)', entity: 'The Guardian Corp · Pune, India', hours: 'Mon–Sat · IST (UTC+5:30)' },
  { id: 'cross-border', label: 'Cross-Border (UAE & India)', entity: 'Dual-Hub Delivery · Dubai & Pune', hours: 'Synchronized GST & IST coverage' },
];

const WORKSTREAMS = [
  {
    id: 'setup-legal',
    name: 'Entity Setup & Legal Compliance',
    weeks: 2,
    summary: 'Jurisdiction licensing, corporate structuring & free-zone compliance roadmap',
  },
  {
    id: 'pmo',
    name: 'PMO Governance & Turnkey Delivery',
    weeks: 2,
    summary: 'Critical-path schedule charter, risk register & vendor handover controls',
  },
  {
    id: 'software-erp',
    name: 'Custom Software, Web & ERP',
    weeks: 3,
    summary: 'Production software engineering, ERP/CRM adapters & cloud readiness',
  },
  {
    id: 'finance-dpr',
    name: 'Project Finance & Investor DPR',
    weeks: 2,
    summary: 'Bankable Detailed Project Report (DPR) & risk-adjusted capital structuring',
  },
  {
    id: 'metamorphosys',
    name: 'Meta-Morphosys Onboarding',
    weeks: 1,
    summary: 'Connecting business information, Nucleus clarity, and guided Autopilot workflows',
  },
];

/**
 * Multi-toggle UAE / India Engagement Scope Configurator
 * (inspired by 21st.dev Toggleable Add-on Configurator).
 */
export default function EngagementScopeConfigurator({ onNavigatePage }) {
  const [regionId, setRegionId] = useState('uae');
  const [selectedIds, setSelectedIds] = useState(['setup-legal', 'pmo']);

  const selectedRegion = useMemo(
    () => REGIONS.find((item) => item.id === regionId) || REGIONS[0],
    [regionId],
  );

  const activeWorkstreams = useMemo(
    () => WORKSTREAMS.filter((item) => selectedIds.includes(item.id)),
    [selectedIds],
  );

  const toggleWorkstream = (id) => {
    setSelectedIds((prev) => {
      if (prev.includes(id)) {
        return prev.length > 1 ? prev.filter((item) => item !== id) : prev;
      }
      return [...prev, id];
    });
  };

  const totalWeeks = activeWorkstreams.reduce((sum, item) => sum + item.weeks, 0);
  const windowLabel = totalWeeks <= 3 ? '2 to 4 weeks' : `${totalWeeks} to ${totalWeeks + 2} weeks`;

  return (
    <section
      id="scope-builder"
      className="site-section home-inner meta-page-capabilities"
      aria-labelledby="scope-builder-title"
    >
      <div className="meta-section-header">
        <h2 id="scope-builder-title">Interactive Scope &amp; Hub Configurator</h2>
        <p>
          Toggle the delivery workstreams you need and choose your target region to estimate combined kickoff scope.
        </p>
      </div>

      <div className="bg-paper-2 rounded-card p-6 sm:p-8 border border-rule grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-6 space-y-6">
          <div>
            <p className="text-sm font-bold text-ink mb-2.5">
              <span className="num text-accent mr-1.5">01</span> Select delivery region
            </p>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Target delivery region">
              {REGIONS.map((region) => {
                const active = region.id === selectedRegion.id;
                return (
                  <button
                    key={region.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setRegionId(region.id)}
                    className={`px-3.5 py-2 text-xs font-medium rounded-sm border transition-colors cursor-pointer ${
                      active
                        ? 'bg-brand-accent border-accent text-accent-ink'
                        : 'bg-surface border-rule text-ink-2 hover:border-accent-edge'
                    }`}
                  >
                    {region.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="text-sm font-bold text-ink mb-2.5">
              <span className="num text-accent mr-1.5">02</span> Toggle workstreams ({activeWorkstreams.length} active)
            </p>
            <div className="space-y-2.5" role="group" aria-label="Toggleable engagement workstreams">
              {WORKSTREAMS.map((item) => {
                const active = selectedIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleWorkstream(item.id)}
                    className={`w-full text-left px-3.5 py-2.5 rounded-sm border flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                      active
                        ? 'bg-surface border-accent shadow-card'
                        : 'bg-paper border-rule text-ink-2 hover:border-accent-edge'
                    }`}
                  >
                    <div className="min-w-0">
                      <span className="text-xs sm:text-sm font-bold text-ink block">{item.name}</span>
                      <span className="text-xs text-muted block truncate">{item.summary}</span>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="num text-xs font-medium text-accent">+{item.weeks}w</span>
                      {active ? (
                        <ToggleRight size={22} className="text-accent" aria-hidden="true" />
                      ) : (
                        <ToggleLeft size={22} className="text-muted" aria-hidden="true" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 border-t lg:border-t-0 lg:border-l border-rule pt-6 lg:pt-0 lg:pl-8 space-y-5">
          <div className="flex items-start justify-between gap-4 border-b border-rule pb-4">
            <div>
              <div className="flex items-center gap-1.5 text-xs font-medium text-accent mb-1">
                <Globe2 size={14} aria-hidden="true" />
                <span>Recommended Delivery Desk</span>
              </div>
              <h3 className="text-lg font-medium text-ink">{selectedRegion.entity}</h3>
              <p className="text-xs text-muted mt-0.5">{selectedRegion.hours}</p>
            </div>
            <div className="text-right shrink-0">
              <span className="text-xs text-muted block">Est. Scope Window</span>
              <strong className="num text-sm font-bold text-ink">{windowLabel}</strong>
            </div>
          </div>

          <div>
            <p className="text-xs font-bold text-ink mb-2">
              Combined Deliverables ({activeWorkstreams.length} Selected Modules):
            </p>
            <ul className="space-y-2">
              {activeWorkstreams.map((item) => (
                <li key={item.id} className="flex items-start gap-2 text-sm text-ink-2">
                  <CheckCircle2 size={15} className="text-accent shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="text-ink">{item.name}:</strong> {item.summary}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-surface rounded-sm border border-rule p-3.5 text-xs text-muted">
            <strong className="text-ink block mb-1">Always included in every scope:</strong>
            Executive PMO charter, single point of accountability, and weekly milestone cadence.
          </div>

          <div className="pt-1">
            <a
              href="/contact"
              onClick={(event) => onNavigatePage?.('contact', event)}
              className="site-button"
            >
              Request Tailored Scope
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
