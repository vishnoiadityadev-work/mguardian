import React, { useLayoutEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { deliveryImpact, homepageCoreServices } from '../../data/services';

export default function ServicesUI({ onOpenServices }) {
  const gridRef = useRef(null);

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
  }, []);

  return (
    <section id="services" className="site-section home-inner" aria-labelledby="services-title" tabIndex={-1}>
      <div className="home-services">
        <div className="home-services-intro">
          <h2 id="services-title">Our Core Services</h2>
          <p>
            We translate strategy into results across three interdependent domains: Project Management, Consulting, and
            Technology.
          </p>
        </div>

        <div className="home-service-grid" ref={gridRef}>
          {homepageCoreServices.map(({ icon: Icon, title, detail, detailTitle, capabilities, href }) => (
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

        <dl
          aria-label="Cross-border delivery record"
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8 pt-6 border-t border-rule text-sm"
        >
          {deliveryImpact.slice(0, 3).map((item) => (
            <div key={item.step}>
              <dt className="font-bold text-ink mb-1">
                {item.title} ({item.timeframe.replace('–', ' to ')})
              </dt>
              <dd className="text-muted leading-relaxed">
                {item.summary.replace('—', ': ').replace('mission-critical', 'core enterprise')}
              </dd>
            </div>
          ))}
        </dl>

        <div className="home-services-actions">
          <a href="/services" onClick={onOpenServices} className="site-button">
            Explore Services Page
            <ArrowRight size={16} aria-hidden="true" />
          </a>
          <a href="#products" className="site-button site-button--outline">Explore Products</a>
          <a href="#contact" className="site-button site-button--outline">Start Conversation</a>
        </div>
      </div>
    </section>
  );
}
