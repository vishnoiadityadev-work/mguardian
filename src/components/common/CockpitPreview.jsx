import React, { useId, useState } from 'react';
import { Workflow } from 'lucide-react';
import { cockpitViews } from '../../data/metamorphosys';

/**
 * Interactive Meta-Morphosys Nucleus concept preview showing Nucleus, Four Stages,
 * ZEN Mode, and Autopilot without fabricated SaaS telemetry.
 */
export default function CockpitPreview({ interactive = false, caption = 'Nucleus Concept Preview', withBlueprintTrack = false }) {
  const [selectedViewId, setSelectedViewId] = useState(cockpitViews[0].id);
  const baseId = useId();
  const currentView = interactive
    ? (cockpitViews.find((view) => view.id === selectedViewId) || cockpitViews[0])
    : cockpitViews[0];

  const handleKeyDown = (event, index) => {
    if (!interactive) return;
    let nextIndex = null;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIndex = (index + 1) % cockpitViews.length;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIndex = (index - 1 + cockpitViews.length) % cockpitViews.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = cockpitViews.length - 1;
    }
    if (nextIndex !== null) {
      event.preventDefault();
      setSelectedViewId(cockpitViews[nextIndex].id);
      const nextBtn = document.getElementById(`${baseId}-tab-${cockpitViews[nextIndex].id}`);
      nextBtn?.focus();
    }
  };

  return (
    <figure className="home-cockpit" aria-label="Meta-Morphosys Platform Workspace">
      <div className="home-cockpit-sidebar" aria-hidden={!interactive || undefined}>
        <strong>Meta-Morphosys</strong>
        {interactive ? (
          <div role="tablist" aria-label="Meta-Morphosys workspace concepts" className="home-cockpit-tablist">
            {cockpitViews.map((view, index) => {
              const Icon = view.icon;
              const selected = view.id === currentView.id;
              return (
                <button
                  key={view.id}
                  id={`${baseId}-tab-${view.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setSelectedViewId(view.id)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  className="meta-cockpit-tab"
                >
                  <Icon size={16} aria-hidden="true" />
                  <span>{view.label}</span>
                </button>
              );
            })}
          </div>
        ) : (
          <ul>
            {cockpitViews.map((view) => {
              const Icon = view.icon;
              const selected = view.id === currentView.id;
              return (
                <li key={view.id} data-selected={selected}>
                  <Icon size={16} />
                  {view.label}
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <div
        className="home-cockpit-main"
        key={interactive ? currentView.id : 'static'}
        role={interactive ? 'tabpanel' : undefined}
        aria-labelledby={interactive ? `${baseId}-tab-${currentView.id}` : undefined}
      >
        <strong className="home-cockpit-heading">{currentView.heading}</strong>
        <dl className="home-cockpit-capabilities">
          {currentView.highlights.map(({ title, summary }) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>{summary}</dd>
            </div>
          ))}
        </dl>
        <div className="home-cockpit-panels" aria-hidden="true">
          <div className="home-cockpit-chart">
            <strong>{currentView.metricLabel}</strong>
            <svg
              viewBox="0 0 320 92"
              preserveAspectRatio="none"
              data-blueprint-track={withBlueprintTrack ? '' : undefined}
            >
              <path className="home-chart-grid" d="M0 16h320M0 40h320M0 64h320M0 88h320" />
              <path
                className="home-chart-fill"
                d="M0 78C25 74 28 48 59 54S97 77 123 48 150 36 174 45 204 26 226 32 251 55 267 25 293 20 320 12V92H0Z"
              />
              <path
                className="home-chart-line"
                d="M0 78C25 74 28 48 59 54S97 77 123 48 150 36 174 45 204 26 226 32 251 55 267 25 293 20 320 12"
                pathLength={withBlueprintTrack ? '100' : undefined}
                data-blueprint-draw={withBlueprintTrack ? '' : undefined}
              />
            </svg>
          </div>
          <div className="home-cockpit-status">
            <strong>{currentView.statusLabel}</strong>
            <div className="home-cockpit-ring">
              <Workflow size={19} />
            </div>
          </div>
        </div>
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
