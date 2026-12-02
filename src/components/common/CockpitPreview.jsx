import React, { useState } from 'react';
import { Workflow } from 'lucide-react';
import { cockpitViews } from '../../data/metamorphosys';

/**
 * Shared Metamorphosys AI Cockpit preview widget used in compact teaser mode on
 * the homepage and interactive tab mode on the dedicated Metamorphosys page.
 */
export default function CockpitPreview({ interactive = false, caption = 'Illustrative view', withBlueprintTrack = false }) {
  const [selectedViewId, setSelectedViewId] = useState(cockpitViews[0].id);
  const currentView = interactive
    ? (cockpitViews.find((view) => view.id === selectedViewId) || cockpitViews[0])
    : cockpitViews[0];

  return (
    <figure className="home-cockpit" aria-label="Metamorphosys AI Cockpit">
      <div className="home-cockpit-sidebar" aria-hidden={!interactive || undefined}>
        <strong>Metamorphosys</strong>
        <ul>
          {cockpitViews.map((view) => {
            const Icon = view.icon;
            const selected = view.id === currentView.id;
            return (
              <li key={view.id} data-selected={selected}>
                {interactive ? (
                  <button
                    type="button"
                    onClick={() => setSelectedViewId(view.id)}
                    className="meta-cockpit-tab"
                    aria-pressed={selected}
                  >
                    <Icon size={16} aria-hidden="true" />
                    <span>{view.label}</span>
                  </button>
                ) : (
                  <>
                    <Icon size={16} />
                    {view.label}
                  </>
                )}
              </li>
            );
          })}
        </ul>
      </div>

      <div className="home-cockpit-main" key={interactive ? currentView.id : 'static'}>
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
