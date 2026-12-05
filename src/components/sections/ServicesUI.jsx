import React, { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { homepageCoreServices } from '../../data/services';

const PRACTICE_TABS = [
  { id: 'all', label: 'All Practices (4)' },
  { id: 'advisory', label: 'Advisory & Capital', ids: ['consultation', 'project-finance'] },
  { id: 'delivery', label: 'PMO & Systems', ids: ['project-management', 'it-services'] },
];

export default function ServicesUI({ onOpenServices }) {
  const gridRef = useRef(null);
  const [activeTab, setActiveTab] = useState('all');

  const visibleServices = useMemo(() => {
    const tab = PRACTICE_TABS.find((item) => item.id === activeTab);
    if (!tab?.ids) return homepageCoreServices;
    return homepageCoreServices.filter((service) => tab.ids.includes(service.id));
  }, [activeTab]);

  useLayoutEffect(() => {
    const grid = gridRef.current;
    if (!grid) return undefined;

    let lastWidth = -1;

    function syncClosedCardHeight(force = false) {
      const width = grid.clientWidth;
      if (!force && width === lastWidth) return;
      lastWidth = width;

      const cols = getComputedStyle(grid).gridTemplateColumns.trim().split(/\s+/).length;
      if (cols <= 1) {
        grid.style.removeProperty('--service-card-min');
        return;
      }

      grid.style.removeProperty('--service-card-min');
      const cards = [...grid.children];
      const closedHeights = cards.map((card) => {
        const details = card.querySelector('.service-details');
        const summary = details?.querySelector('summary');
        const extra = details?.open && summary ? details.offsetHeight - summary.offsetHeight : 0;
        return Math.ceil(card.offsetHeight - Math.max(0, extra));
      });
      const maxClosed = Math.max(0, ...closedHeights);
      if (maxClosed > 0) {
        grid.style.setProperty('--service-card-min', `${maxClosed}px`);
      }
    }

    syncClosedCardHeight(true);
    let cancelled = false;
    document.fonts?.ready?.then(() => {
      if (!cancelled) syncClosedCardHeight(true);
    });

    const observer = typeof ResizeObserver !== 'undefined'
      ? new ResizeObserver(() => syncClosedCardHeight(false))
      : null;
    observer?.observe(grid);

    const handleResize = () => syncClosedCardHeight(true);
    window.addEventListener('resize', handleResize, { passive: true });
    return () => {
      cancelled = true;
      observer?.disconnect();
      window.removeEventListener('resize', handleResize);
    };
  }, [activeTab]);

  return (
    <section id="services" className="site-section home-inner" aria-labelledby="services-title" tabIndex={-1}>
      <div className="home-services">
        <div className="home-services-intro flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <h2 id="services-title">Our Core Services</h2>
            <p>
              Measurable execution across <strong className="text-ink">3 core domains:</strong> Project Management,
              Consulting, and Technology.
            </p>
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter core service practices">
            {PRACTICE_TABS.map((tab) => {
              const active = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-sm border transition-colors cursor-pointer ${
                    active
                      ? 'bg-brand-accent border-accent text-accent-ink'
                      : 'bg-surface border-rule text-ink-2 hover:border-accent-edge'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="home-service-grid" ref={gridRef}>
          {visibleServices.map(({ icon: Icon, title, detail, detailTitle, capabilities, href }) => (
            <article key={title} className="home-service">
              <Icon className="home-line-icon" strokeWidth={1.5} aria-hidden="true" />
              <div>
                <h3>{title}</h3>
                <p>{detail}</p>
                <details className="service-details">
                  <summary aria-label={'Learn more about ' + title}>Learn More</summary>
                  {detailTitle && <h4>{detailTitle}</h4>}
                  <ul>
                    {capabilities.map((capability) => (
                      <li key={capability}>{capability}</li>
                    ))}
                  </ul>
                  {href && (
                    <a href={href} target="_blank" rel="noopener noreferrer">
                      Read More
                    </a>
                  )}
                </details>
              </div>
            </article>
          ))}
        </div>

        <p className="text-xs font-medium text-muted pt-6 mt-8 border-t border-rule">
          <strong className="text-ink">Unified Execution Architecture:</strong> Advisory, PMO, technology, and finance
          aligned under 1 accountable team.
        </p>

        <div className="home-services-actions">
          <a href="#contact" className="site-button">
            Start Conversation
            <ArrowRight size={16} aria-hidden="true" />
          </a>
          <a href="/services" onClick={onOpenServices} className="site-button site-button--outline">
            Explore Services Page
          </a>
          <a href="#products" className="site-link-quiet">Explore Products</a>
        </div>
      </div>
    </section>
  );
}
