export type ServiceCategoryId = 'offset' | 'stationery' | 'promo' | 'specialised';

export interface HeroMetric {
  value: string;
  label: string;
  highlight?: boolean;
}

export interface StudioPillar {
  index: string;
  title: string;
  description: string;
  tag: string;
  accent: 'cyan' | 'magenta' | 'gold' | 'amber';
}

export interface FeaturedService {
  badge: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  targetCategory: ServiceCategoryId;
  linkLabel: string;
}

export interface ServiceCategory {
  id: ServiceCategoryId;
  code: string;
  title: string;
  subtitle: string;
  finishNote: string;
  accent: 'cyan' | 'magenta' | 'gold' | 'amber';
  tabLabel: string;
  services: string[];
}

export interface FeaturedPartner {
  code: string;
  monogram: string;
  name: string;
  sector: string;
  accent: 'gold' | 'cyan' | 'crimson' | 'emerald' | 'amber';
  logo: string;
  logoTone: 'light' | 'dark';
}

export interface ClientGroup {
  sector: string;
  badge: string;
  subtitle: string;
  accent: 'gold' | 'cyan' | 'emerald' | 'amber';
  clients: string[];
}

export interface TeamRole {
  count: number;
  role: string;
}

export const COMPANY_NAME = 'Laxmi Narayan Printers';
export const COMPANY_SHORT = 'LNP';
export const WEBSITE_DOMAIN = 'www.laxminarayanprinters.com';
export const WEBSITE_URL = 'https://www.laxminarayanprinters.com';

export const WHATSAPP_NUMBER = '919839350794';
export const PHONE_DISPLAY = '+91 9839350794';
export const PHONE_E164 = '+919839350794';

export const PHONE_NUMBERS = [
  { display: '+91 9839350794', short: '+91 9839350794', e164: '+919839350794', primary: true },
] as const;

export const EMAILS = [
  'laxminarayanprinters01@gmail.com',
] as const;

export const ADDRESS_SHORT = 'C-38, Nehru Vihar, Kalyanpur, Lucknow - 226022';

export const MAPS_URL =
  'https://www.google.com/maps/place/LAXMI+NARAYAN+PRINTERS/@26.8989089,80.9686019,17z/data=!3m1!4b1!4m6!3m5!1s0x3999579f5dfed2f7:0x759c696ee6bd418e!8m2!3d26.8989041!4d80.9711768!16s%2Fg%2F11q88twnnl?entry=ttu&g_ep=EgoyMDI2MTIwOS4wIKXMDSoASAFQAw%3D%3D';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export interface OwnerPillar {
  id: string;
  pillarNumber: string;
  namePlaceholder: string;
  rolePlaceholder: string;
  bioPlaceholder: string;
}

export const THREE_PILLAR_OWNERS: OwnerPillar[] = [
  {
    id: 'owner-1',
    pillarNumber: 'PILLAR I',
    namePlaceholder: '[Placeholder: Owner 1 Name]',
    rolePlaceholder: '[Placeholder: Role / Division]',
    bioPlaceholder: 'Send owner photo, name, and a short line about their leadership at LNP.',
  },
  {
    id: 'owner-2',
    pillarNumber: 'PILLAR II',
    namePlaceholder: '[Placeholder: Owner 2 Name]',
    rolePlaceholder: '[Placeholder: Role / Division]',
    bioPlaceholder: 'Send owner photo, name, and a short line about their leadership at LNP.',
  },
  {
    id: 'owner-3',
    pillarNumber: 'PILLAR III',
    namePlaceholder: '[Placeholder: Owner 3 Name]',
    rolePlaceholder: '[Placeholder: Role / Division]',
    bioPlaceholder: 'Send owner photo, name, and a short line about their leadership at LNP.',
  },
];

export interface WorkGalleryItem {
  id: string;
  title: string;
  category: 'Offset' | 'Stationery' | 'Signage' | 'Press';
  image?: string;
  alt: string;
  caption: string;
  isPlaceholder?: boolean;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ReviewSlot {
  id: string;
  placeholderLabel: string;
  prompt: string;
}

export interface PressSample {
  id: string;
  category: string;
  title: string;
  caption: string;
  image: string;
  alt: string;
}

export const PORTFOLIO_PRESS_SAMPLES: PressSample[] = [
  {
    id: 'big-bazaar-roll-print',
    category: 'Wide-Format',
    title: 'Big Bazaar Campaign Roll Print',
    caption: 'High-volume retail campaign media printed on wide-format roll press at LNP.',
    image: '/assets/samples/big-bazaar-roll-print.jpg',
    alt: 'Wide-format roll press printing Big Bazaar retail campaign banners at Laxmi Narayan Printers',
  },
  {
    id: 'promo-van-branding',
    category: 'Roadshow & Van',
    title: 'Promotional Van Fabrication',
    caption: 'Complete rural dealership roadshow vehicle wrap and structural branding.',
    image: '/assets/samples/promo-van-branding.jpg',
    alt: 'Branded promotional campaign van printed and fabricated for rural dealership activation',
  },
  {
    id: 'exhibition-stall-branding',
    category: 'Events & Stalls',
    title: 'ADAMA Exhibition Stall Branding',
    caption: 'Full trade-fair stall backdrop, pillar wraps, and counter graphics.',
    image: '/assets/samples/exhibition-stall-branding.jpg',
    alt: 'Exhibition stall and trade-fair booth branding printed for ADAMA India Pvt. Ltd.',
  },
  {
    id: 'wide-format-banner-press',
    category: 'Wide-Format',
    title: 'In-House Banner Production',
    caption: 'Continuous Hindi awareness & institutional flex production in our workshop.',
    image: '/assets/samples/wide-format-banner-press.jpg',
    alt: 'Laxmi Narayan Printers technician inspecting freshly printed wide-format flex banners',
  },
  {
    id: 'offset-press-production',
    category: 'Offset Press',
    title: 'Multi-Color Offset Press Floor',
    caption: 'Commercial sheet-fed multi-color offset unit for brochures, books, and leaflets.',
    image: '/assets/samples/offset-press-production.jpg',
    alt: 'Multi-color industrial offset printing press running commercial sheets at Laxmi Narayan Printers',
  },
  {
    id: 'tiger-cutting-finishing',
    category: 'Finishing',
    title: 'Precision Guillotine Finishing',
    caption: 'Post-press trimming and batch finishing checked at every stage.',
    image: '/assets/samples/tiger-cutting-finishing.jpg',
    alt: 'Operator trimming printed stacks on the Tiger paper cutting machine at Laxmi Narayan Printers',
  },
];

export const HOW_WE_WORK_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Enquiry',
    description: 'Share your print quantity, size, paper or substrate preference via WhatsApp, call, or email.',
  },
  {
    step: '02',
    title: 'Design',
    description: 'Our pre-press studio prepares print-ready layouts or checks your supplied artwork.',
  },
  {
    step: '03',
    title: 'Proof',
    description: 'Review colours, spelling, and dimensions before plates or wide-format media go to press.',
  },
  {
    step: '04',
    title: 'Print',
    description: 'Produced on multi-color offset and PicoJet machines with quality checked at every stage.',
  },
  {
    step: '05',
    title: 'Delivery',
    description: 'Finished, trimmed, packed, and dispatched on schedule from our Kalyanpur press.',
  },
];

export const WORK_GALLERY_ITEMS: WorkGalleryItem[] = [
  {
    id: 'offset-press',
    title: 'Multi-Color Offset Production',
    category: 'Offset',
    image: '/assets/service-offset.jpg',
    alt: 'High-speed multi-color offset printing press sheets inside Laxmi Narayan Printers',
    caption: 'Commercial catalogues, brochures, magazines, and high-volume publication runs.',
  },
  {
    id: 'corporate-stationery',
    title: 'Executive Stationery & Cards',
    category: 'Stationery',
    image: '/assets/service-stationery.jpg',
    alt: 'Printed visiting cards, letterheads, envelopes, and executive stationery flatlay',
    caption: 'Visiting cards, letterheads, envelopes, corporate diaries, and UV wedding cards.',
  },
  {
    id: 'wide-format-signage',
    title: 'PicoJet Signage & Roll Press',
    category: 'Signage',
    image: '/assets/service-rollpress.jpg',
    alt: 'Large-format roll press and industrial signage fabrication',
    caption: 'Hoardings, glow sign boards, vinyl, one-way vision, and acrylic alphabet boards.',
  },
  {
    id: 'press-craft',
    title: 'Quality-Checked Press Floor',
    category: 'Press',
    image: '/assets/studio-craft.jpg',
    alt: 'Multi-unit industrial offset printing press delivering full-color sheets',
    caption: 'Calibrated ink density and finishing inspected at every production stage.',
  },
  {
    id: 'placeholder-signage',
    title: '[Placeholder: Real Outdoor Hoarding / Glow Sign]',
    category: 'Signage',
    alt: 'Placeholder for real hoarding or glow sign installation photo',
    caption: 'Send a real outdoor hoarding or acrylic board photo to display here.',
    isPlaceholder: true,
  },
  {
    id: 'placeholder-uv',
    title: '[Placeholder: Real Brochure / UV Card Sample]',
    category: 'Stationery',
    alt: 'Placeholder for real UV wedding card or brochure sample photo',
    caption: 'Send a real printed brochure or UV card photo to display here.',
    isPlaceholder: true,
  },
];

export const PLACEHOLDER_REVIEWS: ReviewSlot[] = [
  {
    id: 'review-1',
    placeholderLabel: '[Placeholder: Customer Review 01]',
    prompt: 'Client name, organisation & real feedback quote will appear here once provided.',
  },
  {
    id: 'review-2',
    placeholderLabel: '[Placeholder: Customer Review 02]',
    prompt: 'Client name, organisation & real feedback quote will appear here once provided.',
  },
  {
    id: 'review-3',
    placeholderLabel: '[Placeholder: Customer Review 03]',
    prompt: 'Client name, organisation & real feedback quote will appear here once provided.',
  },
];

export const HERO_METRICS: HeroMetric[] = [
  { value: '41+ Services', label: 'Offset, Signage & Events' },
  { value: 'Stage-Wise QC', label: 'Quality checked at every stage' },
];

export const TICKER_ITEMS: string[] = [
  'OFFSET & LEAFLETS',
  'HOARDINGS & GLOW SIGNS',
  'UV WEDDING CARDS',
  'ACRYLIC ALPHABET BOARDS',
  'ONE WAY VISION & RADIUM',
  'BROCHURES & CATALOGUES',
  'PROMOTIONAL VANS & ROAD SHOWS',
  'CUSTOM T-SHIRT & CUP PRINTING',
  '23-MEMBER IN-HOUSE PRESS TEAM',
  'TRUSTED BY TATA MOTORS, RVNL & SYNGENTA',
];

export const FEATURED_CLIENTS: string[] = [
  'Tata Motors',
  'Mahindra',
  'TVS',
  'Vodafone',
  'MP Birla Group',
  'JK Lakshmi Cement',
  'Jaypee Group',
  'Big Bazaar',
  'Smart Bazaar',
  'LuLu',
  "Spencer's",
  'Rail Vikas Nigam (RVNL)',
  'UP State Bridge Corp.',
  'Precision Urology Hospital',
  'Syngenta',
  'NFL',
  'KRIBHCO',
  'World Vision India',
];

export const FEATURED_PARTNERS: FeaturedPartner[] = [
  { code: 'P—01', monogram: 'TATA', name: 'Tata Motors', sector: 'Automotive · Gram Mitra', accent: 'cyan', logo: '/assets/partners/tata-motors.svg', logoTone: 'light' },
  { code: 'P—02', monogram: 'M&M', name: 'Mahindra', sector: 'Automotive Major', accent: 'crimson', logo: '/assets/partners/mahindra.svg', logoTone: 'light' },
  { code: 'P—03', monogram: 'TVS', name: 'TVS', sector: 'Two-Wheelers & BTL', accent: 'cyan', logo: '/assets/partners/tvs.svg', logoTone: 'light' },
  { code: 'P—04', monogram: 'Vi', name: 'Vodafone', sector: 'Telecom Campaigns', accent: 'crimson', logo: '/assets/partners/vodafone.svg', logoTone: 'light' },
  { code: 'P—05', monogram: 'RVNL', name: 'Rail Vikas Nigam', sector: 'Govt. of India PSU', accent: 'gold', logo: '/assets/partners/rvnl.png', logoTone: 'light' },
  { code: 'P—06', monogram: 'UPSBC', name: 'UP State Bridge Corp.', sector: 'State Infrastructure', accent: 'gold', logo: '/assets/partners/upsbc.svg', logoTone: 'light' },
  { code: 'P—07', monogram: 'MPB', name: 'MP Birla Group', sector: 'Cement & Building', accent: 'amber', logo: '/assets/partners/mp-birla-icon.png', logoTone: 'dark' },
  { code: 'P—08', monogram: 'JKL', name: 'JK Lakshmi Cement', sector: 'Cement & Infra', accent: 'crimson', logo: '/assets/partners/jk-lakshmi.png', logoTone: 'light' },
  { code: 'P—09', monogram: 'JAYPEE', name: 'Jaypee Group', sector: 'Cement & Dealer Prints', accent: 'gold', logo: '/assets/partners/jaypee.svg', logoTone: 'light' },
  { code: 'P—10', monogram: 'BB·fbb', name: 'Big Bazaar & fbb', sector: 'National Retail', accent: 'amber', logo: '/assets/partners/big-bazaar.svg', logoTone: 'light' },
  { code: 'P—11', monogram: 'SMART', name: 'Smart Bazaar', sector: 'Modern Retail', accent: 'crimson', logo: '/assets/partners/smart-bazaar.png', logoTone: 'light' },
  { code: 'P—12', monogram: 'LuLu', name: 'LuLu', sector: 'Hypermarket Retail', accent: 'emerald', logo: '/assets/partners/lulu.png', logoTone: 'light' },
  { code: 'P—13', monogram: 'SPN', name: "Spencer's", sector: 'Supermarket Retail', accent: 'amber', logo: '/assets/partners/spencers.svg', logoTone: 'light' },
  { code: 'P—14', monogram: 'SYN', name: 'Syngenta', sector: 'Agri-Science Global', accent: 'emerald', logo: '/assets/partners/syngenta.svg', logoTone: 'light' },
  { code: 'P—15', monogram: 'NFL', name: 'National Fertilizers', sector: 'PSU · Agri Sector', accent: 'emerald', logo: '/assets/partners/nfl.svg', logoTone: 'light' },
  { code: 'P—16', monogram: 'KRIBH', name: 'KRIBHCO', sector: 'Co-op Fertilizers', accent: 'emerald', logo: '/assets/partners/kribhco.png', logoTone: 'light' },
  { code: 'P—17', monogram: 'PUH', name: 'Precision Urology', sector: 'Hospital · Lucknow', accent: 'cyan', logo: '/assets/partners/precision-urology.png', logoTone: 'dark' },
  { code: 'P—18', monogram: 'WVI', name: 'World Vision India', sector: 'Global NGO', accent: 'amber', logo: '/assets/partners/world-vision.svg', logoTone: 'light' },
];

export const CLIENT_GROUPS: ClientGroup[] = [
  {
    sector: 'Auto, Cement, Telecom & Retail',
    badge: 'CORPORATE',
    subtitle: 'National conglomerates, automotive leaders, cement plants & retail chains',
    accent: 'gold',
    clients: [
      'Tata Motors',
      'Mahindra',
      'TVS',
      'Vodafone',
      'MP Birla Group',
      'JK Lakshmi Cement Ltd.',
      'Jaypee Group',
      'Big Bazaar',
      'fbb',
      'Smart Bazaar',
      'LuLu',
      "Spencer's",
    ],
  },
  {
    sector: 'Government, PSU & Healthcare',
    badge: 'PUBLIC SECTOR',
    subtitle: 'Railways infrastructure undertakings, state corporations & hospitals',
    accent: 'cyan',
    clients: [
      'Rail Vikas Nigam Ltd. (RVNL)',
      'UP State Bridge Corporation',
      'UP Bhumi Sudhar Nigam',
      'CDS (UP Jal Nigam)',
      'Precision Urology Hospital',
      'TimeCity',
      'Cavier',
      'SORFO',
    ],
  },
  {
    sector: 'Social & Development Organizations',
    badge: 'GLOBAL NGOs',
    subtitle: 'International humanitarian, child welfare, health & education missions',
    accent: 'amber',
    clients: [
      'World Vision India',
      'CARE',
      'Plan International',
      'Room to Read',
      'Educate Girls',
      'PSI',
      'HLFPPT',
      'ADRA',
    ],
  },
  {
    sector: 'Agri-Science, Fertilizers & Seeds',
    badge: 'AGRI LEADERS',
    subtitle: 'Global crop science, cooperative fertilizer PSUs & leading seed brands',
    accent: 'emerald',
    clients: [
      'Syngenta',
      'NFL (National Fertilizers Ltd.)',
      'NSC (National Seeds Corp.)',
      'KRIBHCO',
      'Coromandel',
      'Indofil',
      'Nuziveedu Seeds',
      'Ankur Seeds Pvt. Ltd.',
      'Dhaanya Seeds (A Tata Enterprise)',
      'Adama India',
      'Rasi Seeds',
      'Yara',
      'Oswal',
      'Willowood',
      'HPM',
      'Tropical Agro',
    ],
  },
];

export const TOTAL_ROSTER_CLIENTS = CLIENT_GROUPS.reduce(
  (sum, group) => sum + group.clients.length,
  0
);

export const STUDIO_PILLARS: StudioPillar[] = [
  {
    index: '01',
    title: 'Our Vision',
    tag: 'Pre-Press & Value',
    accent: 'cyan',
    description:
      'A pioneer in the printing industry—combining capable craftspeople, computers, pre-press infrastructure, and modern presses to deliver maximum value at competitive prices.',
  },
  {
    index: '02',
    title: 'Our Mission',
    tag: 'Precision & Substrates',
    accent: 'magenta',
    description:
      'Handling complex commercial and promotional print jobs with accurate precision using superior ink, paper, flex, vinyl, and continuously upgraded international-grade machinery.',
  },
  {
    index: '03',
    title: 'Quality & On-Time Delivery',
    tag: 'Quality checked at every stage',
    accent: 'gold',
    description:
      'Quality checked at every stage by experienced inspectors, backed by reliable turnaround within committed deadlines.',
  },
  {
    index: '04',
    title: 'Modern Press Infrastructure',
    tag: 'Offset · PicoJet · Bindery',
    accent: 'amber',
    description:
      'Complete in-house production floor equipped with PicoJet wide-format, multi-color offset presses, pre-press computers, and precision finishing equipment.',
  },
];

export const FEATURED_SERVICES: FeaturedService[] = [
  {
    badge: '01 · OFFSET & PUBLICATIONS',
    title: 'High-volume runs with crisp ink fidelity.',
    description:
      'Calibrated multi-color offset presses and pre-press workstations for catalogues, brochures, leaflets, booklets, magazines, newspapers, posters, and bill books.',
    image: '/assets/service-offset.jpg',
    alt: 'High-speed multi-color offset printing press sheets inside Laxmi Narayan Printers',
    targetCategory: 'offset',
    linkLabel: 'View offset services',
  },
  {
    badge: '02 · STATIONERY & IDENTITY',
    title: 'Precision print for everyday brand touchpoints.',
    description:
      'Sharp letterheads, executive visiting cards, printed envelopes, stickers, corporate diaries, wall calendars, and UV wedding cards inspected at every stage.',
    image: '/assets/service-stationery.jpg',
    alt: 'Printed luxury visiting cards, letterheads, envelopes, and executive stationery flatlay',
    targetCategory: 'stationery',
    linkLabel: 'Explore stationery',
  },
  {
    badge: '03 · SIGNAGE, PROMO & EVENTS',
    title: 'Built to stand out across markets & activations.',
    description:
      'From PicoJet hoardings, flex banners, glow signs, radium, one-way vision, and acrylic alphabet boards to carry bags, danglers, T-shirts, road shows, and promotional vans.',
    image: '/assets/service-rollpress.jpg',
    alt: 'Large-format roll press and industrial signage fabrication',
    targetCategory: 'promo',
    linkLabel: 'Browse signage & promo',
  },
];

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'offset',
    code: 'CAT 01',
    title: 'Commercial, Offset & Publications',
    subtitle: 'High-speed multi-color sheets & crisp bookwork',
    finishNote: 'Calibrated CMYK inks · Gloss & matte stocks',
    accent: 'cyan',
    tabLabel: 'Offset & Print',
    services: [
      'Commercial Offset',
      'Newspaper Printing',
      'Catalogues',
      'Brochures',
      'Leaflets',
      'Booklets',
      'Magazines',
      'Books',
      'Posters',
      'Bill Books & Vouchers',
    ],
  },
  {
    id: 'stationery',
    code: 'CAT 02',
    title: 'Corporate Stationery, Cards & Calendars',
    subtitle: 'Executive office identity & milestone card stocks',
    finishNote: 'Heavy GSM boards · Custom envelopes & binding',
    accent: 'magenta',
    tabLabel: 'Stationery',
    services: [
      'Visiting Cards',
      'Business Cards',
      'Letter Heads',
      'Envelopes',
      'Stickers',
      'Corporate Diaries',
      'Calendars',
      'Wedding Invitations',
      'Certificates',
    ],
  },
  {
    id: 'promo',
    code: 'CAT 03',
    title: 'Outdoor Signage, Display & Promotional Merch',
    subtitle: 'PicoJet hoardings, illuminated boards & custom brand merch',
    finishNote: 'Weather-ready flex, vinyl & laser-cut acrylic alphabets',
    accent: 'gold',
    tabLabel: 'Signage & Promo',
    services: [
      'Hoardings',
      'Banners',
      'Glow Sign Boards',
      'Vinyl & Signboards',
      'Radium',
      'One Way Vision',
      'Acrylic Alphabet Boards',
      'Danglers',
      'Carry Bags',
      'Printed Bags',
      'T-Shirt Printing',
      'Cup Printing',
      'Caps',
      'Badges',
      'Keychains',
    ],
  },
  {
    id: 'specialised',
    code: 'CAT 04',
    title: 'Specialised Finishes & Event Activations',
    subtitle: 'Raised spot UV, metal gravure & end-to-end BTL activations',
    finishNote: 'Embossed UV finishes · Promotional vans & road shows',
    accent: 'amber',
    tabLabel: 'Specialised & Events',
    services: [
      'UV Wedding Cards',
      'Metal Offset Jobs',
      'Gravure Printing',
      'Digital Curtain Printing',
      'Road Shows',
      'Promotional Van',
      'Events Management',
    ],
  },
];

export const TOTAL_SERVICES_COUNT = SERVICE_CATEGORIES.reduce(
  (sum, category) => sum + category.services.length,
  0
);
