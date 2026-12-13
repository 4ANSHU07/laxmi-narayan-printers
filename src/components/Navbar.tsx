'use client';

import { useEffect, useState } from 'react';
import LnpLogo from '@/components/LnpLogo';
import {
  ADDRESS_SHORT,
  EMAILS,
  MAPS_URL,
  PHONE_NUMBERS,
  buildWhatsAppUrl,
} from '@/data/services';

const NAV_ITEMS = [
  { href: '#catalogue', id: 'catalogue', label: 'Catalogue' },
  { href: '#services', id: 'services', label: 'Services' },
  { href: '#clients', id: 'clients', label: 'Clients' },
  { href: '#about', id: 'about', label: 'Vision & Team' },
  { href: '#work', id: 'work', label: 'Quality' },
  { href: '#contact', id: 'contact', label: 'Contact' },
] as const;

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    let scheduled = false;

    const updateActiveSection = () => {
      scheduled = false;
      const y = window.scrollY;
      const probeY = y + window.innerHeight * 0.35;
      const sections = Array.from(document.querySelectorAll<HTMLElement>('main section[id]'));

      let currentId = '';
      for (const sec of sections) {
        if (probeY >= sec.offsetTop) {
          currentId = sec.id;
        }
      }

      if (currentId === 'catalogue') {
        const divisionsEl = document.getElementById('services');
        if (divisionsEl && probeY >= divisionsEl.getBoundingClientRect().top + y - 40) {
          currentId = 'services';
        }
      }

      setActiveId(currentId);
    };

    const onScroll = () => {
      if (!scheduled) {
        scheduled = true;
        requestAnimationFrame(updateActiveSection);
      }
    };

    updateActiveSection();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const headerQuoteHref = buildWhatsAppUrl(
    'Hello Laxmi Narayan Printers, I would like a printing quotation.'
  );

  return (
    <header className="site-header" id="top">
      <div className="top-utility">
        <div className="top-utility-inner wrap">
          <div className="utility-left">
            <span className="utility-pill">10+ YRS EXPERIENCE</span>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="utility-address"
            >
              {ADDRESS_SHORT}
            </a>
          </div>

          <div className="utility-right">
            <div className="utility-phones">
              {PHONE_NUMBERS.map((phone, idx) => (
                <a key={phone.short} href={`tel:${phone.e164}`} className="utility-link">
                  {idx === 0 ? `Call ${phone.display}` : phone.short}
                </a>
              ))}
            </div>
            <a href={`mailto:${EMAILS[0]}`} className="utility-link utility-email">
              {EMAILS[0]}
            </a>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="utility-locate"
            >
              <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <path d="M8 1.5a4.75 4.75 0 0 0-4.75 4.75c0 3.55 4.1 7.77 4.28 7.95a.65.65 0 0 0 .94 0c.18-.18 4.28-4.4 4.28-7.95A4.75 4.75 0 0 0 8 1.5Zm0 6.5a1.75 1.75 0 1 1 0-3.5 1.75 1.75 0 0 1 0 3.5Z" />
              </svg>
              <span>Locate Us ↗</span>
            </a>
          </div>
        </div>
      </div>

      <div className="header-inner wrap">
        <a className="brand" href="#home" aria-label="LNP Laxmi Narayan Printers home">
          <LnpLogo variant="compact" />
        </a>

        <button
          type="button"
          className="menu-toggle"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span />
          <span />
        </button>

        <nav className={`nav-links${menuOpen ? ' open' : ''}`} aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className={activeId === item.id ? 'is-current' : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a
            className="nav-cta"
            href={headerQuoteHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
          >
            Get a quote <span>↗</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
