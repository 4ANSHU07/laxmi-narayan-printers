'use client';

import { useEffect, useState } from 'react';
import {
  PLACEHOLDER_REVIEWS,
  PORTFOLIO_PRESS_SAMPLES,
  type PressSample,
} from '@/data/services';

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
            <div className="section-kicker">06 — CUSTOMER REVIEWS &amp; PRESS PROOF</div>
            <h2>
              Feedback from businesses
              <br />
              <em>we print for.</em>
            </h2>
          </div>
          <p>
            Verified client testimonials will be published here once shared—meanwhile, explore real
            press-floor and campaign photographs from our 2023 portfolio.
          </p>
        </div>

        <div className="reviews-grid">
          {PLACEHOLDER_REVIEWS.map((item) => (
            <article key={item.id} className="review-card review-card--placeholder">
              <span className="review-placeholder-badge">{item.placeholderLabel}</span>
              <p className="review-placeholder-copy">{item.prompt}</p>
              <div className="review-placeholder-meta">
                <span>[Client Name] · [Business / Organisation]</span>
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
