'use client';

import Image from 'next/image';
import { useMemo, useState, type CSSProperties } from 'react';
import {
  FEATURED_SERVICES,
  SERVICE_CATEGORIES,
  TOTAL_SERVICES_COUNT,
  buildWhatsAppUrl,
  type ServiceCategoryId,
} from '@/data/services';

type FilterValue = 'all' | ServiceCategoryId;

export default function ServiceShowcase() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedServices, setSelectedServices] = useState<string[]>([]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const categoryMatches = useMemo(() => {
    return SERVICE_CATEGORIES.map((category) => {
      const categoryVisible = activeFilter === 'all' || category.id === activeFilter;
      const visibleMap = new Map<string, boolean>();
      let visibleCount = 0;

      for (const service of category.services) {
        const matches =
          categoryVisible && (!normalizedQuery || service.toLowerCase().includes(normalizedQuery));
        visibleMap.set(service, matches);
        if (matches) visibleCount += 1;
      }

      return { category, visibleMap, visibleCount };
    });
  }, [activeFilter, normalizedQuery]);

  const hasVisibleGroups = categoryMatches.some((item) => item.visibleCount > 0);
  const isSingleFocus = activeFilter !== 'all' || normalizedQuery.length > 0;

  const toggleService = (name: string) => {
    setSelectedServices((prev) =>
      prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name]
    );
  };

  const selectedCount = selectedServices.length;
  const quoteHref =
    selectedCount === 0
      ? buildWhatsAppUrl(
          'Hello Laxmi Narayan Printers, I would like to enquire about a printing service.'
        )
      : buildWhatsAppUrl(
          `Hello Laxmi Narayan Printers, I would like a quotation for: ${selectedServices.join(', ')}.`
        );

  return (
    <section className="section services-band" id="catalogue">
      <video
        className="section-bg-video"
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
      >
        <source src="/assets/services-bg.mp4" type="video/mp4" />
      </video>
      <div className="section-bg-shade" aria-hidden="true" />

      <div className="wrap section-fg">
        <div className="section-top reveal">
          <div>
            <div className="section-kicker">01 — PRINT CATALOGUE &amp; SERVICES</div>
            <h2>
              Explore all {TOTAL_SERVICES_COUNT}+ print
              <br />
              <em>services &amp; finishes.</em>
            </h2>
          </div>
          <p>
            Select any combination of offset, stationery, outdoor signage, or event branding
            services below to generate a tailored WhatsApp quote instantly.
          </p>
        </div>

        <div className="catalogue-shell reveal">
          <div className="catalogue-shell-head">
            <div className="shell-head-left">
              <div className="cmyk-dots" aria-hidden="true">
                <span className="dot-c" />
                <span className="dot-m" />
                <span className="dot-y" />
                <span className="dot-k" />
              </div>
              <span>INTERACTIVE PRINT SPECIFIER</span>
            </div>
            <span className="shell-head-hint">
              Tap services to select · Multi-select supported
            </span>
          </div>

          <div className="catalogue-controls">
            <div className="filter-tabs" role="tablist" aria-label="Filter printing services">
              <button
                className={`filter-tab${activeFilter === 'all' ? ' is-active' : ''}`}
                type="button"
                role="tab"
                aria-selected={activeFilter === 'all'}
                onClick={() => setActiveFilter('all')}
              >
                All Services <span>{TOTAL_SERVICES_COUNT}</span>
              </button>
              {SERVICE_CATEGORIES.map((category) => (
                <button
                  key={category.id}
                  className={`filter-tab${activeFilter === category.id ? ' is-active' : ''}`}
                  type="button"
                  role="tab"
                  aria-selected={activeFilter === category.id}
                  onClick={() => setActiveFilter(category.id)}
                >
                  {category.tabLabel} <span>{category.services.length}</span>
                </button>
              ))}
            </div>

            <label className="search-box">
              <span className="sr-only">Search printing services</span>
              <svg
                className="search-icon"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <circle cx="9" cy="9" r="5.75" />
                <path d="m13.5 13.5 3.5 3.5" strokeLinecap="round" />
              </svg>
              <input
                type="search"
                id="service-search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search services (hoarding, UV, brochure)..."
                autoComplete="off"
              />
              {searchQuery && (
                <button
                  type="button"
                  className="search-clear"
                  aria-label="Clear search"
                  onClick={() => setSearchQuery('')}
                >
                  ×
                </button>
              )}
            </label>
          </div>

          <div className={`service-catalogue${isSingleFocus ? ' service-catalogue--focused' : ''}`}>
            {categoryMatches.map(({ category, visibleMap, visibleCount }, idx) => {
              const isWideBand =
                isSingleFocus || category.id === 'promo' || category.id === 'specialised';

              return (
                <article
                  key={category.id}
                  className={`catalogue-group catalogue-accent--${category.accent}${
                    isWideBand ? ' catalogue-group--wide' : ''
                  }${category.id === 'specialised' ? ' catalogue-group--compact4' : ''} reveal-item`}
                  style={{ '--stagger': `${idx * 75}ms` } as CSSProperties}
                  hidden={visibleCount === 0}
                >
                  <header className="group-head">
                    <div className="group-head-top">
                      <span className="catalogue-index">{category.code}</span>
                      <span className="catalogue-count">
                        {visibleCount} {visibleCount === 1 ? 'Service' : 'Services'}
                      </span>
                    </div>
                    <h3>{category.title}</h3>
                    <p className="group-subtitle">{category.subtitle}</p>
                  </header>

                  <div className="service-tiles">
                    {category.services.map((serviceName) => {
                      const isSelected = selectedServices.includes(serviceName);
                      return (
                        <button
                          key={serviceName}
                          type="button"
                          className={`service-tile${isSelected ? ' is-selected' : ''}`}
                          hidden={!visibleMap.get(serviceName)}
                          onClick={() => toggleService(serviceName)}
                          aria-pressed={isSelected}
                        >
                          <span className="tile-name">{serviceName}</span>
                          <span className="tile-check" aria-hidden="true">
                            {isSelected ? '✓' : '+'}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <footer className="group-foot">
                    <span className="group-foot-dot" aria-hidden="true" />
                    <span>{category.finishNote}</span>
                  </footer>
                </article>
              );
            })}
          </div>

          <p className="empty-search" hidden={hasVisibleGroups}>
            No matching services found. Try another keyword or switch back to All Services.
          </p>

          <div className="services-cta">
            <div className="cta-copy">
              <div className="cta-status-row">
                <span className={`cta-count-badge${selectedCount > 0 ? ' is-active' : ''}`}>
                  {selectedCount === 0
                    ? 'NO ITEMS SELECTED'
                    : `${selectedCount} ${selectedCount === 1 ? 'SERVICE' : 'SERVICES'} SELECTED`}
                </span>
                <strong>
                  {selectedCount === 0
                    ? 'Select any print services above to build an instant enquiry.'
                    : 'Your custom quotation list is ready to send on WhatsApp.'}
                </strong>
              </div>

              {selectedCount > 0 ? (
                <div className="cta-selected-chips" aria-label="Selected services">
                  {selectedServices.map((name) => (
                    <button
                      key={name}
                      type="button"
                      className="selected-tag"
                      onClick={() => toggleService(name)}
                      title={`Remove ${name}`}
                    >
                      <span>{name}</span>
                      <span aria-hidden="true">×</span>
                    </button>
                  ))}
                </div>
              ) : (
                <span className="cta-helper">
                  Tap one or more tiles above to include them automatically in your WhatsApp request.
                </span>
              )}
            </div>

            <div className="cta-buttons">
              <button
                type="button"
                className="button button-ghost"
                hidden={selectedCount === 0}
                onClick={() => setSelectedServices([])}
              >
                Clear All
              </button>
              <a
                className="button button-gold"
                href={quoteHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                {selectedCount === 0
                  ? 'Enquire on WhatsApp'
                  : `Get quote for ${selectedCount} item${selectedCount > 1 ? 's' : ''}`}{' '}
                <span>↗</span>
              </a>
            </div>
          </div>
        </div>

        <div className="service-grid featured-services reveal" id="services">
          {FEATURED_SERVICES.map((service, idx) => (
            <article
              key={service.badge}
              className="service-card reveal-item"
              style={{ '--stagger': `${idx * 85}ms` } as CSSProperties}
            >
              <div className="card-media">
                <Image
                  src={service.image}
                  alt={service.alt}
                  width={1200}
                  height={750}
                  loading="lazy"
                />
                <span className="service-number">{service.badge}</span>
              </div>
              <div className="card-body">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <a
                  className="card-link"
                  href="#catalogue"
                  onClick={() => setActiveFilter(service.targetCategory)}
                >
                  {service.linkLabel} <span>→</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
