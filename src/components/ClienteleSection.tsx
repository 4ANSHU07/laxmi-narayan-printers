'use client';

import { useState } from 'react';
import { CLIENT_GROUPS, FEATURED_PARTNERS, TOTAL_ROSTER_CLIENTS } from '@/data/services';

export default function ClienteleSection() {
  const [activeSector, setActiveSector] = useState<string>('ALL');
  const [failedLogos, setFailedLogos] = useState<Record<string, boolean>>({});
  const isFiltered = activeSector !== 'ALL';

  return (
    <section className="section clients-band" id="clients">
      <div className="wrap reveal">
        <div className="section-top clients-head">
          <div>
            <div className="section-kicker">02 — OUR CLIENTELE · PAN-INDIA &amp; LUCKNOW</div>
            <h2>
              Trusted by leading
              <br />
              <em>brands &amp; institutions.</em>
            </h2>
          </div>
          <p>
            From national enterprises, automotive &amp; cement majors, and retail chains to
            government corporations, hospitals, and global NGOs—our print workmanship serves diverse
            industries on deadline.
          </p>
        </div>

        <div className="partner-wall-shell">
          <div className="partner-wall-bar">
            <span className="partner-wall-title">KEY TRUSTED PARTNERS</span>
            <span className="partner-wall-meta">
              Automotive · Railways &amp; Infra PSU · Retail · Agri-Science · Global NGOs
            </span>
          </div>

          <div className="partner-emblem-grid" aria-label="Key enterprise partner logos">
            {FEATURED_PARTNERS.map((partner) => {
              const showFallback = Boolean(failedLogos[partner.name]);
              return (
                <div
                  key={partner.name}
                  className={`partner-plaque partner-accent--${partner.accent}`}
                >
                  <div className="plaque-top">
                    <span className="plaque-code">{partner.code}</span>
                    <span className="plaque-dot" aria-hidden="true" />
                  </div>

                  {showFallback ? (
                    <div className="plaque-emblem" aria-hidden="true">
                      <span>{partner.monogram}</span>
                    </div>
                  ) : (
                    <div
                      className={`plaque-logo-stage plaque-logo-stage--${partner.logoTone}`}
                    >
                      <img
                        src={partner.logo}
                        alt={`${partner.name} official logo`}
                        className="plaque-logo-img"
                        loading="lazy"
                        decoding="async"
                        onError={() =>
                          setFailedLogos((prev) => ({ ...prev, [partner.name]: true }))
                        }
                      />
                    </div>
                  )}

                  <div className="plaque-copy">
                    <strong>{partner.name}</strong>
                    <small>{partner.sector}</small>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="directory-shell">
          <div className="directory-toolbar">
            <div className="directory-title-wrap">
              <span className="directory-label">COMPLETE CLIENT ROSTER BY INDUSTRY</span>
              <span className="directory-sub">
                {TOTAL_ROSTER_CLIENTS} Verified Corporate, PSU, Agri &amp; NGO Organizations
              </span>
            </div>

            <div className="sector-filter-bar" role="tablist" aria-label="Filter clients by industry">
              <button
                type="button"
                role="tab"
                aria-selected={activeSector === 'ALL'}
                className={`filter-tab${activeSector === 'ALL' ? ' is-active' : ''}`}
                onClick={() => setActiveSector('ALL')}
              >
                All Sectors <span>{TOTAL_ROSTER_CLIENTS}</span>
              </button>
              {CLIENT_GROUPS.map((group) => (
                <button
                  key={group.badge}
                  type="button"
                  role="tab"
                  aria-selected={activeSector === group.badge}
                  className={`filter-tab${activeSector === group.badge ? ' is-active' : ''}`}
                  onClick={() => setActiveSector(group.badge)}
                >
                  {group.badge} <span>{group.clients.length}</span>
                </button>
              ))}
            </div>
          </div>

          <div
            className={`client-sectors-grid${isFiltered ? ' client-sectors-grid--focused' : ''}`}
          >
            {CLIENT_GROUPS.map((group) => {
              const isWide =
                isFiltered || group.badge === 'CORPORATE' || group.badge === 'AGRI LEADERS';
              return (
                <article
                  key={group.sector}
                  className={`client-sector-card sector-accent--${group.accent}${
                    isWide ? ' client-sector-card--wide' : ''
                  }`}
                  hidden={activeSector !== 'ALL' && group.badge !== activeSector}
                >
                  <header className="sector-card-head">
                    <div className="sector-card-top">
                      <span className="sector-badge">{group.badge}</span>
                      <span className="sector-count">{group.clients.length} Organizations</span>
                    </div>
                    <h3>{group.sector}</h3>
                    <p className="sector-subtitle">{group.subtitle}</p>
                  </header>

                  <div className="client-ledger-grid">
                    {group.clients.map((name) => (
                      <div key={name} className="client-ledger-item">
                        <span className="ledger-dot" aria-hidden="true" />
                        <span>{name}</span>
                      </div>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
