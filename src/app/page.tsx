import Image from 'next/image';
import ClienteleSection from '@/components/ClienteleSection';
import ContactSection from '@/components/ContactSection';
import FloatingInquire from '@/components/FloatingInquire';
import Footer from '@/components/Footer';
import LnpLogo from '@/components/LnpLogo';
import Navbar from '@/components/Navbar';
import ProcessSection from '@/components/ProcessSection';
import ReviewsSection from '@/components/ReviewsSection';
import ScrollEffects from '@/components/ScrollEffects';
import { SelectedServicesProvider } from '@/components/SelectedServicesContext';
import ServiceShowcase from '@/components/ServiceShowcase';
import WorkGallerySection from '@/components/WorkGallerySection';
import {
  FEATURED_PARTNERS,
  PHONE_DISPLAY,
  PHONE_E164,
  TOTAL_SERVICES_COUNT,
} from '@/data/services';

export default function HomePage() {
  return (
    <SelectedServicesProvider>
      <ScrollEffects />
      <Navbar />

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

      <main>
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
                <p className="eyebrow">LAXMI NARAYAN PRINTERS · KALYANPUR, LUCKNOW</p>

                <h1>
                  Print that makes
                  <br />
                  <em>an impression.</em>
                </h1>

                <p className="hero-intro">
                  Commercial offset, PicoJet hoardings, glow signs, UV cards, and corporate
                  stationery—with quality checked at every stage.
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

              <div className="hero-emblem-wrap" aria-label="Laxmi Narayan Printers emblem">
                <LnpLogo variant="full" />
              </div>
            </div>
          </div>
        </section>

        <ServiceShowcase />

        <WorkGallerySection />

        <ClienteleSection />

        <section className="section about-minimal-band" id="about">
          <div className="wrap about-minimal-grid reveal">
            <div className="about-minimal-copy">
              <div className="section-kicker">04 — ABOUT US</div>
              <h2>
                Good printing is
                <br />
                <em>good business.</em>
              </h2>
              <p className="lead">
                Established commercial &amp; promotional print house in Kalyanpur, Lucknow.
              </p>
              <p className="body-copy">
                We combine pre-press precision, multi-color offset &amp; PicoJet machinery, and
                quality checked at every stage to deliver print that represents your brand cleanly
                and arrives on schedule.
              </p>

              <div className="about-facts-row">
                <div className="about-fact">
                  <span>ESTABLISHED</span>
                  <strong>[Placeholder: Starting Year]</strong>
                </div>
                <div className="about-fact">
                  <span>OWNERSHIP</span>
                  <strong>3 Founding Pillars</strong>
                </div>
                <div className="about-fact">
                  <span>STANDARD</span>
                  <strong>Quality checked at every stage</strong>
                </div>
              </div>
            </div>

            <div className="statement-frame">
              <Image
                src="/assets/studio-craft.jpg"
                alt="Multi-unit industrial offset printing press delivering full-color sheets"
                width={1200}
                height={750}
                loading="lazy"
              />
            </div>
          </div>
        </section>

        <ProcessSection />

        <ReviewsSection />

        <ContactSection />
      </main>

      <Footer />
      <FloatingInquire />
    </SelectedServicesProvider>
  );
}
