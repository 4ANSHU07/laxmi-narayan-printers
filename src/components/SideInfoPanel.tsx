import LnpLogo from '@/components/LnpLogo';
import {
  ADDRESS_SHORT,
  EMAILS,
  MAPS_URL,
  PHONE_DISPLAY,
  PHONE_E164,
  TOTAL_SERVICES_COUNT,
  WEBSITE_DOMAIN,
  buildWhatsAppUrl,
} from '@/data/services';

const QUICK_LINKS = [
  { href: '#catalogue', label: '01 · Print Catalogue' },
  { href: '#gallery', label: '02 · Work Gallery' },
  { href: '#clients', label: '03 · Clients' },
  { href: '#about', label: '04 · About LNP' },
  { href: '#process', label: '05 · How We Work' },
  { href: '#contact', label: '07 · Contact' },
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
          <span className="side-panel-kicker">PRINT CAPABILITY</span>
          <p className="side-panel-text">
            <strong>{TOTAL_SERVICES_COUNT}+ Print Services</strong> · Offset &amp; Signage
          </p>
          <p className="side-panel-sub">Quality checked at every stage</p>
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
