import { Fragment, type CSSProperties } from 'react';
import Image from 'next/image';
import ClienteleSection from '@/components/ClienteleSection';
import ContactSection from '@/components/ContactSection';
import FloatingInquire from '@/components/FloatingInquire';
import Footer from '@/components/Footer';
import LnpLogo from '@/components/LnpLogo';
import Navbar from '@/components/Navbar';
import ScrollEffects from '@/components/ScrollEffects';
import ServiceShowcase from '@/components/ServiceShowcase';
import {
  EMAILS,
  FEATURED_PARTNERS,
  HERO_METRICS,
  PHONE_DISPLAY,
  PHONE_E164,
  PHONE_NUMBERS,
  STUDIO_PILLARS,
  TEAM_BREAKDOWN,
  TEAM_TOTAL,
  TICKER_ITEMS,
  TOTAL_SERVICES_COUNT,
  WEBSITE_DOMAIN,
  buildWhatsAppUrl,
} from '@/data/services';

export default function HomePage() {
  const craftWhatsappUrl = buildWhatsAppUrl(
    'Hello Laxmi Narayan Printers, I would like to discuss a printing job.'
  );

  return (
    <>
      <div className="cmyk-bar" aria-hidden="true" />
      <ScrollEffects />
      <Navbar />

      <main>
        <div className="partner-ticker" aria-label="Trusted enterprise partners">
          <div className="partner-ticker-track">
            {[0, 1].map((groupIdx) => (
              <div
                key={groupIdx}
                className="partner-ticker-group"
                aria-hidden={groupIdx === 1 || undefined}
              >
                {FEATURED_PARTNERS.map((partner) => (
                  <a
                    key={`${groupIdx}-${partner.name}`}
                    href="#clients"
                    className="ticker-partner-item"
                  >
                    <span className={`ticker-logo-box ticker-logo-box--${partner.logoTone}`}>
                      <img
                        src={partner.logo}
                        alt={groupIdx === 0 ? partner.name : ''}
                        decoding="async"
                      />
                    </span>
                    <span className="ticker-partner-name">{partner.name}</span>
                    <i>◆</i>
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="strip-bridge">
          <div className="strip-bridge-inner wrap">
            <span className="strip-bridge-rule" aria-hidden="true" />
            <p>
              Trusted by leading <em>brands &amp; institutions.</em>
            </p>
            <span className="strip-bridge-rule" aria-hidden="true" />
          </div>
        </div>

        <section className="hero" id="home">
          <div
            className="hero-image"
            role="img"
            aria-label="Commercial color printing machine in operation"
          />
          <video
            className="hero-video"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/assets/hero-poster.jpg"
            aria-hidden="true"
          >
            <source src="/assets/hero-printing.mp4" type="video/mp4" />
          </video>
          <div className="hero-shade" aria-hidden="true" />

          <div className="hero-content wrap">
            <div className="hero-stage">
              <div className="hero-copy">
                <div className="hero-badges">
                  <div className="eyebrow-row">
                    <div className="cmyk-dots" aria-hidden="true">
                      <span className="dot-c" />
                      <span className="dot-m" />
                      <span className="dot-y" />
                      <span className="dot-k" />
                    </div>
                    <p className="eyebrow">LNP · KALYANPUR, LUCKNOW</p>
                  </div>
                  <div className="exp-badge">
                    <span className="exp-star" aria-hidden="true">
                      ★
                    </span>
                    <span>10+ YEARS EXPERIENCE</span>
                  </div>
                </div>

                <h1>
                  Print that makes
                  <br />
                  <em>an impression.</em>
                </h1>

                <p className="hero-intro">
                  A pioneer in commercial &amp; promotional printing in Lucknow—combining skilled
                  designers, pre-press computers, multi-color offset &amp; PicoJet machines with
                  stringent quality checks at every stage.
                </p>

                <div className="hero-actions">
                  <a className="button button-gold" href="#catalogue">
                    Explore {TOTAL_SERVICES_COUNT}+ services <span>↘</span>
                  </a>
                  <a className="button button-glass" href={`tel:${PHONE_E164}`}>
                    Call {PHONE_DISPLAY} <span>↗</span>
                  </a>
                </div>
              </div>

              <aside className="hero-profile-card" aria-label="Company profile summary">
                <div className="hero-card-brand">
                  <LnpLogo variant="full" />
                </div>

                <div className="hero-card-facts">
                  <div className="hero-fact-row">
                    <span>DIRECT CALL &amp; INQUIRY</span>
                    <div className="hero-phone-list">
                      {PHONE_NUMBERS.map((phone) => (
                        <a key={phone.short} href={`tel:${phone.e164}`}>
                          {phone.display}
                        </a>
                      ))}
                      <a
                        href={buildWhatsAppUrl(
                          'Hello Laxmi Narayan Printers, I would like to submit a printing inquiry.'
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        WhatsApp Inquiry ↗
                      </a>
                    </div>
                  </div>

                  <div className="hero-fact-row">
                    <span>EMAIL &amp; WEB</span>
                    <a href={`mailto:${EMAILS[0]}`}>{EMAILS[0]}</a>
                    <small>{WEBSITE_DOMAIN}</small>
                  </div>
                </div>

                <div className="hero-card-foot">
                  <span>Zero-Loophole QC · On-Time Delivery</span>
                  <a href="#clients">View clients ↘</a>
                </div>
              </aside>
            </div>

            <div className="hero-metrics" aria-label="Studio highlights">
              {HERO_METRICS.map((metric) => (
                <div
                  key={metric.label}
                  className={`metric-pill${metric.highlight ? ' metric-pill-highlight' : ''}`}
                >
                  <strong>{metric.value}</strong>
                  <span>{metric.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-note wrap">
            <span>01 / 05</span>
            <span>IDEAS · INK · IMPACT</span>
          </div>
        </section>

        <div className="press-ticker" aria-hidden="true">
          <div className="ticker-track">
            {[0, 1].map((groupIdx) => (
              <div key={groupIdx} className="ticker-group">
                {TICKER_ITEMS.map((item) => (
                  <Fragment key={`${groupIdx}-${item}`}>
                    <span>{item}</span>
                    <i>◆</i>
                  </Fragment>
                ))}
              </div>
            ))}
          </div>
        </div>

        <ServiceShowcase />

        <ClienteleSection />

        <section className="section intro-band" id="about">
          <div className="about-bg-image" aria-hidden="true" />
          <video
            className="about-bg-video"
            muted
            loop
            playsInline
            preload="none"
            poster="/assets/about-poster.jpg"
            aria-hidden="true"
          >
            <source src="/assets/about-press.mp4" type="video/mp4" />
          </video>
          <div className="about-shade" aria-hidden="true" />

          <div className="wrap intro reveal">
            <div className="intro-left">
              <div className="section-kicker">03 — VISION, MISSION &amp; TEAM</div>
              <h2>
                Good printing is
                <br />
                <em>good business.</em>
              </h2>
              <p className="lead">
                Laxmi Narayan Printers (LNP) — 10+ years of pioneering print craft in Kalyanpur,
                Lucknow.
              </p>
              <p className="body-copy">
                We endeavor to give our valued patrons maximum benefit through high workmanship
                standards, expert pre-press and computer setup, latest multi-color offset &amp;
                PicoJet machinery, superior inks &amp; substrates, and stringent quality inspection
                at every production stage—delivered on schedule at competitive prices.
              </p>

              <div className="team-strip" aria-label="Total Company Employee breakdown">
                <div className="team-strip-head">
                  <span>TOTAL COMPANY EMPLOYEES</span>
                  <strong>{TEAM_TOTAL} Members</strong>
                </div>
                <div className="team-roles-grid">
                  {TEAM_BREAKDOWN.map((member) => (
                    <div key={member.role} className="team-role-pill">
                      <strong>{member.count}</strong>
                      <span>{member.role}</span>
                    </div>
                  ))}
                </div>
              </div>

              <a className="under-link" href="#contact">
                Talk to our print team <span>↗</span>
              </a>
            </div>

            <div className="pillars-grid">
              {STUDIO_PILLARS.map((pillar, idx) => (
                <article
                  key={pillar.index}
                  className={`pillar-card pillar-accent--${pillar.accent} reveal-item`}
                  style={{ '--stagger': `${idx * 85}ms` } as CSSProperties}
                >
                  <div className="pillar-top">
                    <span className="pillar-index">{pillar.index}</span>
                    <span className="pillar-icon" aria-hidden="true">
                      {pillar.index === '01' && (
                        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7">
                          <path d="M2 10s3.2-5 8-5 8 5 8 5-3.2 5-8 5-8-5-8-5Z" />
                          <circle cx="10" cy="10" r="2.3" />
                        </svg>
                      )}
                      {pillar.index === '02' && (
                        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7">
                          <circle cx="10" cy="10" r="7" />
                          <circle cx="10" cy="10" r="3.4" />
                          <circle cx="10" cy="10" r="1" fill="currentColor" />
                        </svg>
                      )}
                      {pillar.index === '03' && (
                        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7">
                          <path d="M10 2.5 4 5v4.5c0 4 2.5 6.8 6 8 3.5-1.2 6-4 6-8V5l-6-2.5Z" />
                          <path d="m7.3 10.2 1.9 1.9 3.6-3.8" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      )}
                      {pillar.index === '04' && (
                        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7">
                          <path d="M3 7.5 10 4l7 3.5-7 3.5-7-3.5Z" />
                          <path d="M3 11.5 10 15l7-3.5" />
                        </svg>
                      )}
                    </span>
                  </div>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.description}</p>
                  <div className="pillar-foot">
                    <span className="pillar-tag">{pillar.tag}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section statement-band" id="work">
          <video
            className="section-bg-video"
            muted
            loop
            playsInline
            preload="none"
            aria-hidden="true"
          >
            <source src="/assets/craft-bg.mp4" type="video/mp4" />
          </video>
          <div className="section-bg-shade" aria-hidden="true" />

          <div className="wrap statement section-fg reveal">
            <div className="statement-content">
              <div className="section-kicker">04 — OUR QUALITY GUARANTEE</div>
              <span className="quote-mark" aria-hidden="true">
                “
              </span>
              <h2>
                Your message deserves
                <br />a <em>zero-loophole print.</em>
              </h2>
              <p>
                Our entire printing workflow operates under the stringent supervision of expert
                quality inspectors—ensuring superior inks, paper, flex, vinyl, and acrylic substrates
                reach you on time and within budget.
              </p>
              <div className="statement-tags">
                <span>Expert QC Inspectors</span>
                <span>Pre-Press &amp; PicoJet</span>
                <span>On-Schedule Delivery</span>
              </div>
              <a
                className="button button-gold"
                href={craftWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Discuss your print job <span>↗</span>
              </a>
            </div>

            <div className="statement-frame">
              <Image
                src="/assets/studio-craft.jpg"
                alt="Multi-unit industrial offset printing press delivering vibrant full-color sheets"
                width={1200}
                height={750}
                loading="lazy"
              />
            </div>
          </div>
        </section>

        <ContactSection />
      </main>

      <Footer />
      <FloatingInquire />
    </>
  );
}
