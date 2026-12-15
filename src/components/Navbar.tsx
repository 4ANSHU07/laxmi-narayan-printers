'use client';

import { useEffect, useState } from 'react';
import LnpLogo from '@/components/LnpLogo';
import ThemeToggle from '@/components/ThemeToggle';
import { useSelectedServices } from '@/components/SelectedServicesContext';

const NAV_ITEMS = [
  { href: '#catalogue', id: 'catalogue', label: 'Services' },
  { href: '#gallery', id: 'gallery', label: 'Hall of Fame' },
  { href: '#clients', id: 'clients', label: 'Clients' },
  { href: '#about', id: 'about', label: 'About' },
  { href: '#process', id: 'process', label: 'Process' },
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

  const { selectedServices, quoteHref } = useSelectedServices();
  const count = selectedServices.length;

  return (
    <header className="site-header" id="top">
      <div className="header-inner wrap">
        <a className="brand" href="#home" aria-label="LNP Laxmi Narayan Printers home">
          <LnpLogo variant="compact" />
        </a>

        <div className="header-right">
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
              href={quoteHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
            >
              {count > 0 ? `Get a quote (${count})` : 'Get a quote'} <span>↗</span>
            </a>
          </nav>

          <ThemeToggle />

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
        </div>
      </div>
    </header>
  );
}
