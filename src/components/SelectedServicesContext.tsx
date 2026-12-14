'use client';

import { createContext, useContext, useState, type ReactNode } from 'react';
import { buildWhatsAppUrl } from '@/data/services';

interface SelectedServicesContextValue {
  selectedServices: string[];
  toggleService: (name: string) => void;
  clearServices: () => void;
  quoteHref: string;
}

const SelectedServicesContext = createContext<SelectedServicesContextValue | null>(null);

export function buildSelectedServicesPrompt(selectedServices: string[]): string {
  if (selectedServices.length === 0) {
    return 'Hello Laxmi Narayan Printers, I would like to inquire about a printing service.';
  }

  const numberedList = selectedServices.map((item, idx) => `${idx + 1}. ${item}`).join('\n');
  return [
    'Hello Laxmi Narayan Printers,',
    '',
    'I would like to inquire and get a quotation for the following printing work:',
    numberedList,
    '',
    'Please share pricing, material/paper options, and delivery timeline.',
  ].join('\n');
}

export function SelectedServicesProvider({ children }: { children: ReactNode }) {
  const [selectedServices, setSelectedServices] = useState<string[]>([]);

  const toggleService = (name: string) => {
    setSelectedServices((prev) =>
      prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name]
    );
  };

  const clearServices = () => setSelectedServices([]);

  const quoteHref = buildWhatsAppUrl(buildSelectedServicesPrompt(selectedServices));

  return (
    <SelectedServicesContext.Provider
      value={{ selectedServices, toggleService, clearServices, quoteHref }}
    >
      {children}
    </SelectedServicesContext.Provider>
  );
}

export function useSelectedServices(): SelectedServicesContextValue {
  const ctx = useContext(SelectedServicesContext);
  if (!ctx) {
    return {
      selectedServices: [],
      toggleService: () => {},
      clearServices: () => {},
      quoteHref: buildWhatsAppUrl(buildSelectedServicesPrompt([])),
    };
  }
  return ctx;
}
