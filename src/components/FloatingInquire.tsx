'use client';

import { useSelectedServices } from '@/components/SelectedServicesContext';
import {
  MAPS_URL,
  PHONE_DISPLAY,
  PHONE_E164,
} from '@/data/services';

export default function FloatingInquire() {
  const { selectedServices, quoteHref } = useSelectedServices();
  const count = selectedServices.length;

  return (
    <aside className="floating-inquire" aria-label="Quick inquiry actions">
      <a href={`tel:${PHONE_E164}`} className="floating-call" aria-label={`Call ${PHONE_DISPLAY}`}>
        <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path d="M2.5 3.75A1.75 1.75 0 0 1 4.25 2h2.2a1.75 1.75 0 0 1 1.7 1.33l.52 2.11a1.75 1.75 0 0 1-.52 1.7l-.95.9a12.3 12.3 0 0 0 4.76 4.76l.9-.95a1.75 1.75 0 0 1 1.7-.52l2.11.52A1.75 1.75 0 0 1 18 13.55v2.2a1.75 1.75 0 0 1-1.75 1.75h-.75C8.32 17.5 2.5 11.68 2.5 4.5v-.75Z" />
        </svg>
        <span className="floating-call-desktop">{PHONE_DISPLAY}</span>
        <span className="floating-call-mobile">Call</span>
      </a>

      <a
        href={MAPS_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-locate"
        aria-label="Locate Laxmi Narayan Printers on Google Maps"
      >
        <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          <path d="M8 1.5a4.75 4.75 0 0 0-4.75 4.75c0 3.55 4.1 7.77 4.28 7.95a.65.65 0 0 0 .94 0c.18-.18 4.28-4.4 4.28-7.95A4.75 4.75 0 0 0 8 1.5Zm0 6.5a1.75 1.75 0 1 1 0-3.5 1.75 1.75 0 0 1 0 3.5Z" />
        </svg>
        <span>Locate</span>
      </a>

      <a
        href={quoteHref}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-cta"
      >
        <span>{count > 0 ? `Inquire Now (${count})` : 'Inquire Now'}</span>
        <span aria-hidden="true">↗</span>
      </a>
    </aside>
  );
}
