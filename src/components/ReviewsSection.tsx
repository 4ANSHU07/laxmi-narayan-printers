'use client';

import { useEffect, useState } from 'react';
import {
  MAPS_URL,
  PORTFOLIO_PRESS_SAMPLES,
  buildWhatsAppUrl,
  type PressSample,
} from '@/data/services';

const PORTFOLIO_HIGHLIGHTS = [
  {
    id: 'retail-roll',
    tag: 'RETAIL & TELECOM',
    title: 'Wide-Format Campaign Runs',
    summary:
      'High-volume roll-to-roll flex, vinyl, and store branding produced for Big Bazaar, Smart Bazaar, Spencer’s, and Vodafone.',
  },
  {
    id: 'agri-roadshow',
    tag: 'AGRI, PSU & NGO',
    title: 'Roadshow Vans, Stalls & Offset',
    summary:
      'Promotional vehicle fabrication, exhibition booths (ADAMA), and multi-color offset print for Tata Motors, RVNL, Syngenta, and World Vision.',
  },
] as const;

export default function ReviewsSection() {
  const [activeSample, setActiveSample] = useState<PressSample | null>(null);

  useEffect(() => {
    if (!activeSample) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveSample(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeSample]);

  return (
    <section className="section reviews-band" id="reviews">
      <div className="wrap reveal">
        <div className="section-top">
          <div>
            <div className="section-kicker">06 — CLIENT FEEDBACK &amp; PRESS PROOF</div>
            <h2>
              Proven on the press floor,
              <br />
              <em>verified on Google.</em>
            </h2>
          </div>
          <p>
            Read verified customer reviews directly on our Google Maps listing or explore real
            production photographs from our 2023 portfolio below.
          </p>
        </div>

        <div className="reviews-grid">
          <article className="review-card review-card--google">
            <span className="review-placeholder-badge">GOOGLE MAPS REVIEWS</span>
            <p className="review-highlight-title">Read or Leave a Review</p>
            <p className="review-placeholder-copy">
              View authentic customer ratings and feedback for Laxmi Narayan Printers, Kalyanpur,
              Lucknow directly on Google.
            </p>
            <div className="review-actions">
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary review-action-btn"
              >
                View on Google Maps ↗
              </a>
              <a
                href={buildWhatsAppUrl(
                  'Hello Laxmi Narayan Printers, I would like to share feedback about my print order.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost review-action-btn"
              >
                Send Feedback
              </a>
            </div>
          </article>

          {PORTFOLIO_HIGHLIGHTS.map((item) => (
            <article key={item.id} className="review-card review-card--highlight">
              <span className="review-placeholder-badge">{item.tag}</span>
              <p className="review-highlight-title">{item.title}</p>
              <p className="review-placeholder-copy">{item.summary}</p>
              <div className="review-placeholder-meta">
                <span>From LNP 2023 Client Portfolio</span>
              </div>
            </article>
          ))}
        </div>

        <div className="reviews-portfolio-block">
          <div className="reviews-portfolio-head">
            <span className="section-kicker">FROM OUR 2023 PORTFOLIO</span>
            <span className="reviews-portfolio-note">Click any photograph to enlarge</span>
          </div>

          <div className="gallery-grid">
            {PORTFOLIO_PRESS_SAMPLES.map((sample) => (
              <article
                key={sample.id}
                className="gallery-card"
                onClick={() => setActiveSample(sample)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    setActiveSample(sample);
                  }
                }}
                role="button"
                tabIndex={0}
                aria-label={`Enlarge ${sample.title}`}
              >
                <div className="gallery-media">
                  <img
                    src={sample.image}
                    alt={sample.alt}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="gallery-zoom-badge">Enlarge ↗</span>
                </div>
                <div className="gallery-card-body">
                  <span className="gallery-cat">{sample.category}</span>
                  <h3>{sample.title}</h3>
                  <p>{sample.caption}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {activeSample && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeSample.title}
          onClick={() => setActiveSample(null)}
        >
          <div className="lightbox-dialog" onClick={(event) => event.stopPropagation()}>
            <button
              type="button"
              className="lightbox-close"
              onClick={() => setActiveSample(null)}
              aria-label="Close enlarged photo"
            >
              ✕
            </button>
            <div className="lightbox-media">
              <img src={activeSample.image} alt={activeSample.alt} />
            </div>
            <div className="lightbox-caption">
              <h3>{activeSample.title}</h3>
              <p>{activeSample.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
