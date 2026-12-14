import LnpLogo from '@/components/LnpLogo';
import {
  ADDRESS_SHORT,
  EMAILS,
  MAPS_URL,
  PHONE_DISPLAY,
  PHONE_E164,
  TEAM_TOTAL,
  TOTAL_SERVICES_COUNT,
  WEBSITE_DOMAIN,
  buildWhatsAppUrl,
} from '@/data/services';

const QUICK_LINKS = [
  { href: '#catalogue', label: '01 · Print Catalogue' },
  { href: '#clients', label: '02 · Trusted Clients' },
  { href: '#about', label: '03 · Vision & Team' },
  { href: '#work', label: '04 · Quality Check' },
  { href: '#contact', label: '05 · Contact Desk' },
] as const;

export default function SideInfoPanel() {
  const quoteUrl = buildWhatsAppUrl(
    'Hello Laxmi Narayan Printers, I would like to submit a printing inquiry.'
  );

  return (
    <aside className="site-side-panel" aria-label="Quick contact and studio information">
      <div className="side-panel-card">
        <div className="side-panel-head">
          <LnpLogo variant="compact" />
          <span className="side-panel-exp">10+ YRS</span>
        </div>

        <div className="side-panel-block">
          <span className="side-panel-kicker">DIRECT CALL &amp; INQUIRY</span>
          <a href={`tel:${PHONE_E164}`} className="side-panel-phone">
            {PHONE_DISPLAY}
          </a>
          <div className="side-panel-btn-row">
            <a href={`tel:${PHONE_E164}`} className="side-panel-btn">
              Call Now ↗
            </a>
            <a
              href={quoteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="side-panel-btn side-panel-btn--gold"
            >
              WhatsApp ↗
            </a>
          </div>
        </div>

        <div className="side-panel-block">
          <span className="side-panel-kicker">STUDIO &amp; TEAM</span>
          <p className="side-panel-text">
            <strong>{TEAM_TOTAL} In-House Specialists</strong> · {TOTAL_SERVICES_COUNT}+ Services
          </p>
          <p className="side-panel-sub">Zero-Loophole QC · On-Time Delivery</p>
        </div>

        <div className="side-panel-block">
          <span className="side-panel-kicker">EMAIL &amp; WEB</span>
          <a href={`mailto:${EMAILS[0]}`} className="side-panel-link">
            {EMAILS[0]}
          </a>
          <span className="side-panel-sub">{WEBSITE_DOMAIN}</span>
        </div>

        <div className="side-panel-block">
          <span className="side-panel-kicker">PRESS LOCATION</span>
          <p className="side-panel-sub">{ADDRESS_SHORT}</p>
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="side-panel-map-link"
          >
            Locate Us on Maps ↗
          </a>
        </div>

        <nav className="side-panel-nav" aria-label="Quick section jump">
          <span className="side-panel-kicker">QUICK JUMP</span>
          <div className="side-panel-nav-list">
            {QUICK_LINKS.map((item) => (
              <a key={item.href} href={item.href} className="side-panel-nav-item">
                {item.label}
              </a>
            ))}
          </div>
        </nav>

        <a
          href={quoteUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="button button-gold side-panel-cta"
        >
          Inquire Now ↗
        </a>
      </div>
    </aside>
  );
}
