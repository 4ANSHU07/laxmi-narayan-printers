'use client';

import { useEffect, useRef, useState } from 'react';
import {
  EMAILS,
  MAPS_URL,
  PHONE_DISPLAY,
  PHONE_E164,
  PHONE_NUMBERS,
  WEBSITE_DOMAIN,
  WEBSITE_URL,
  buildWhatsAppUrl,
} from '@/data/services';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopyPhone = () => {
    if (!navigator.clipboard) return;
    navigator.clipboard
      .writeText(PHONE_E164)
      .then(() => {
        setCopied(true);
        if (timerRef.current !== null) {
          window.clearTimeout(timerRef.current);
        }
        timerRef.current = window.setTimeout(() => {
          setCopied(false);
        }, 2000);
      })
      .catch(() => {});
  };

  const whatsappContactUrl = buildWhatsAppUrl(
    'Hello Laxmi Narayan Printers, I have a printing enquiry.'
  );

  return (
    <section className="section contact" id="contact">
      <div className="wrap contact-layout section-fg reveal">
        <div className="contact-intro">
          <div className="section-kicker">07 — GET IN TOUCH</div>
          <h2>
            Let&apos;s get
            <br />
            <em>printing.</em>
          </h2>
          <p className="contact-lead">
            Have a commercial offset run, hoarding campaign, corporate branding, or wedding
            invitation order in mind? Connect directly with Laxmi Narayan Printers in Kalyanpur,
            Lucknow.
          </p>

          <div className="contact-actions">
            <a
              className="button button-gold"
              href={whatsappContactUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Message us on WhatsApp <span>↗</span>
            </a>
            <button type="button" className="button button-glass" onClick={handleCopyPhone}>
              {copied ? 'Number copied ✓' : `Copy ${PHONE_DISPLAY}`}
            </button>
          </div>
        </div>

        <div className="contact-details">
          <div
            className="detail-card detail-card--gold reveal-item"
            style={{ '--stagger': '0ms' } as React.CSSProperties}
          >
            <div className="detail-card-head">
              <div className="detail-card-title">
                <span className="detail-icon" aria-hidden="true">
                  <svg viewBox="0 0 20 20" fill="currentColor">
                    <path d="M2.5 3.75A1.75 1.75 0 0 1 4.25 2h2.2a1.75 1.75 0 0 1 1.7 1.33l.52 2.11a1.75 1.75 0 0 1-.52 1.7l-.95.9a12.3 12.3 0 0 0 4.76 4.76l.9-.95a1.75 1.75 0 0 1 1.7-.52l2.11.52A1.75 1.75 0 0 1 18 13.55v2.2a1.75 1.75 0 0 1-1.75 1.75h-.75C8.32 17.5 2.5 11.68 2.5 4.5v-.75Z" />
                  </svg>
                </span>
                <div>
                  <span className="detail-kicker">PHONE &amp; WHATSAPP INQUIRY</span>
                </div>
              </div>
            </div>

            <div className="detail-phone-row">
              {PHONE_NUMBERS.map((phone) => (
                <a key={phone.short} className="phone-link" href={`tel:${phone.e164}`}>
                  {phone.display}
                </a>
              ))}
              <div className="detail-inline-actions">
                <a className="detail-chip-btn" href={`tel:${PHONE_E164}`}>
                  Call Now ↗
                </a>
                <a
                  className="detail-chip-btn detail-chip-btn--gold"
                  href={whatsappContactUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp ↗
                </a>
              </div>
            </div>
          </div>

          <div
            className="detail-card detail-card--cyan reveal-item"
            style={{ '--stagger': '85ms' } as React.CSSProperties}
          >
            <div className="detail-card-head">
              <div className="detail-card-title">
                <span className="detail-icon" aria-hidden="true">
                  <svg viewBox="0 0 20 20" fill="currentColor">
                    <path d="M3 4.75A1.75 1.75 0 0 1 4.75 3h10.5A1.75 1.75 0 0 1 17 4.75v.68L10 9.65 3 5.43v-.68Zm0 2.43v8.07c0 .97.78 1.75 1.75 1.75h10.5A1.75 1.75 0 0 0 17 15.25V7.18l-6.61 3.99a.75.75 0 0 1-.78 0L3 7.18Z" />
                  </svg>
                </span>
                <div>
                  <span className="detail-kicker">EMAIL &amp; OFFICIAL WEB</span>
                </div>
              </div>
            </div>

            <div className="contact-links-grid">
              {EMAILS.map((email) => (
                <a key={email} className="contact-row-link" href={`mailto:${email}`}>
                  <span>{email}</span>
                  <em>Email ↗</em>
                </a>
              ))}
              <a
                className="contact-row-link contact-row-link--web"
                href={WEBSITE_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>{WEBSITE_DOMAIN}</span>
                <em>Visit ↗</em>
              </a>
            </div>
          </div>

          <div
            className="detail-card detail-card--amber reveal-item"
            style={{ '--stagger': '170ms' } as React.CSSProperties}
          >
            <div className="detail-card-head">
              <div className="detail-card-title">
                <span className="detail-icon" aria-hidden="true">
                  <svg viewBox="0 0 20 20" fill="currentColor">
                    <path
                      fillRule="evenodd"
                      d="M9.69 18.933l.003.001C9.89 19.02 10 19 10 19s.11.02.308-.066l.002-.001.006-.003.018-.008a5.741 5.741 0 00.281-.14c.186-.096.446-.24.757-.433.62-.384 1.445-.966 2.274-1.765C15.302 14.988 17 12.493 17 9A7 7 0 103 9c0 3.492 1.698 5.988 3.355 7.584a13.731 13.731 0 002.273 1.765 11.842 11.842 0 00.976.544l.062.029.018.008.006.003zM10 11.25a2.25 2.25 0 100-4.5 2.25 2.25 0 000 4.5z"
                      clipRule="evenodd"
                    />
                  </svg>
                </span>
                <div>
                  <span className="detail-kicker">VISIT OUR PRESS STUDIO</span>
                </div>
              </div>
            </div>

            <p className="detail-address-copy">
              C-38, Nehru Vihar Colony, Behind Jagrani Hospital, Kanchna Bihari Marg, Kalyanpur,
              Lucknow – 226022, Uttar Pradesh
            </p>
            <a
              className="under-link"
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open in Google Maps <span>↗</span>
            </a>
          </div>

          <div
            className="detail-card detail-card--gold reveal-item"
            style={{ '--stagger': '220ms' } as React.CSSProperties}
          >
            <div className="detail-card-head">
              <div className="detail-card-title">
                <span className="detail-icon" aria-hidden="true">
                  <svg viewBox="0 0 20 20" fill="currentColor">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm.75-13a.75.75 0 0 0-1.5 0v5c0 .414.336.75.75.75h3.5a.75.75 0 0 0 0-1.5h-2.75V5Z"
                      clipRule="evenodd"
                    />
                  </svg>
                </span>
                <div>
                  <span className="detail-kicker">WORKING HOURS &amp; GSTIN</span>
                </div>
              </div>
            </div>

            <div className="business-meta-list">
              <div className="business-meta-row">
                <span>Working Hours</span>
                <strong>[Placeholder: Opening days &amp; hours]</strong>
              </div>
              <div className="business-meta-row">
                <span>GSTIN</span>
                <strong>[Placeholder: 09XXXXXXXXXXXXX]</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
