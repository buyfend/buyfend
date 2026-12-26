export const BRAND = {
  name: 'BuyFend',
  namePart1: 'Buy',
  namePart2: 'Fend',
  tagline: 'Your Creative Growth Partner',
  whatsappNumber: '923047112514',
  whatsappDisplay: '+92 304 7112514',
  whatsappRaw: '+923047112514',
  founder: 'Sahir Yasin',
  coFounder: 'Ahmad Nadeem',
  office: 'BuyFend Model Town, Multan',
  cityRegion: 'Multan, Punjab, Pakistan',
  hours: 'Mon – Sat · 10:00 AM – 8:00 PM PKT',
} as const;

export const ASSETS = {
  logoLight: '/assets/aistudio/20261226_172419_76b38e12.png',
  logoDark: '/assets/aistudio/20261226_172351_b6ec0949.png',
  peachHero: '/src/assets/images/buyfend_peach_hero_1798281295804.jpg',
  marketplaceOps: '/src/assets/images/buyfend_marketplace_ops_1798280524526.jpg',
  creativeAds: '/src/assets/images/buyfend_creative_ads_1798280523711.jpg',
  webDesign: '/src/assets/images/buyfend_web_design_1798280523748.jpg',
  heroStudio: '/src/assets/images/buyfend_hero_studio_1798280524099.jpg',
  ebayMgmt: '/src/assets/images/svc_ebay_mgmt_1798287983904.jpg',
  etsyMgmt: '/src/assets/images/svc_etsy_mgmt_1798287984609.jpg',
  metaAds: '/src/assets/images/svc_meta_ads_1798287983869.jpg',
  tiktokAds: '/src/assets/images/svc_tiktok_ads_1798287983118.jpg',
  proxyServer: '/src/assets/images/svc_proxy_server_1798288002289.jpg',
  rdpDesktop: '/src/assets/images/svc_rdp_desktop_1798287984792.jpg',
} as const;

export function getWhatsAppUrl(serviceName?: string, customNote?: string): string {
  const baseText = customNote
    ? customNote
    : serviceName
      ? `Hi BuyFend, I need info about ${serviceName}.`
      : 'Hi BuyFend, I want to discuss your services.';
  return `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(baseText)}`;
}

export type ServiceCategory =
  | 'All'
  | 'Marketplace'
  | 'Ads & Growth'
  | 'Web & Brand'
  | 'Proxy & RDP';

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  category: Exclude<ServiceCategory, 'All'>;
  shortDesc: string;
  image: string;
  imagePosition?: string;
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  'All',
  'Marketplace',
  'Ads & Growth',
  'Web & Brand',
  'Proxy & RDP',
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'order-processing',
    index: '01',
    title: 'Order Processing',
    category: 'Marketplace',
    shortDesc: 'Daily fulfilment, tracking uploads & returns.',
    image: ASSETS.marketplaceOps,
  },
  {
    id: 'ebay-account-management',
    index: '02',
    title: 'eBay Account Management',
    category: 'Marketplace',
    shortDesc: 'SEO listings, research & account scaling.',
    image: ASSETS.ebayMgmt,
  },
  {
    id: 'etsy-account-management',
    index: '03',
    title: 'Etsy Account Management',
    category: 'Marketplace',
    shortDesc: 'Rank optimization, setup & daily orders.',
    image: ASSETS.etsyMgmt,
  },
  {
    id: 'ugc-ads',
    index: '04',
    title: 'UGC Ads',
    category: 'Ads & Growth',
    shortDesc: 'Short creator videos built to convert.',
    image: ASSETS.creativeAds,
  },
  {
    id: 'meta-ads',
    index: '05',
    title: 'Meta Ads',
    category: 'Ads & Growth',
    shortDesc: 'ROAS-driven Facebook & Instagram ads.',
    image: ASSETS.metaAds,
  },
  {
    id: 'tiktok-ads',
    index: '06',
    title: 'TikTok Ads',
    category: 'Ads & Growth',
    shortDesc: 'TikTok Shop & Spark Ad campaigns.',
    image: ASSETS.tiktokAds,
  },
  {
    id: 'shopify-store-design',
    index: '07',
    title: 'Shopify Store Design',
    category: 'Web & Brand',
    shortDesc: 'Mobile-first stores built for sales.',
    image: ASSETS.webDesign,
  },
  {
    id: 'cheap-proxy',
    index: '08',
    title: 'Cheap Proxy',
    category: 'Proxy & RDP',
    shortDesc: 'Clean UK/US residential & ISP proxies.',
    image: ASSETS.proxyServer,
  },
  {
    id: 'rdp-services',
    index: '09',
    title: 'RDP Services',
    category: 'Proxy & RDP',
    shortDesc: 'Fast dedicated private-IP Windows RDP.',
    image: ASSETS.rdpDesktop,
  },
  {
    id: 'digital-marketing',
    index: '10',
    title: 'Digital Marketing',
    category: 'Ads & Growth',
    shortDesc: 'Multan SEO, social media & lead growth.',
    image: ASSETS.heroStudio,
  },
  {
    id: 'branding',
    index: '11',
    title: 'Branding',
    category: 'Web & Brand',
    shortDesc: 'Logos, color systems & packaging look.',
    image: ASSETS.peachHero,
    imagePosition: 'object-right',
  },
  {
    id: 'web-development',
    index: '12',
    title: 'Web Development',
    category: 'Web & Brand',
    shortDesc: 'Fast, SEO-ready custom websites.',
    image: ASSETS.webDesign,
    imagePosition: 'object-[22%_45%]',
  },
];

export interface HeroFeature {
  title: string;
  subtitle: string;
  iconKey: 'refresh' | 'package' | 'shield' | 'users';
}

export const HERO_FEATURES: HeroFeature[] = [
  { title: '12 Core Services', subtitle: 'All-in-one agency', iconKey: 'refresh' },
  { title: 'Multan Based', subtitle: 'Model Town office', iconKey: 'package' },
  { title: 'Global Delivery', subtitle: 'UK, US, EU & PK', iconKey: 'shield' },
  { title: 'Seller Focused', subtitle: 'Built for your growth', iconKey: 'users' },
];

export interface HighlightItem {
  title: string;
  subtitle: string;
  iconKey: 'refresh' | 'sparkles' | 'truck' | 'box' | 'badgePercent' | 'radar';
}

export const HIGHLIGHT_ITEMS: HighlightItem[] = [
  { title: 'Fast Fulfilment', subtitle: 'Same-day order care.', iconKey: 'truck' },
  { title: 'eBay & Etsy', subtitle: 'Safe store scaling.', iconKey: 'sparkles' },
  { title: 'High-ROAS Ads', subtitle: 'Meta, TikTok & UGC.', iconKey: 'refresh' },
  { title: 'No Long Contracts', subtitle: 'Flexible monthly plans.', iconKey: 'box' },
  { title: 'Agency Pricing', subtitle: 'Fair rates for sellers.', iconKey: 'badgePercent' },
  { title: 'Order Tracking', subtitle: 'Daily WhatsApp updates.', iconKey: 'radar' },
];

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  iconKey: 'bag' | 'cart' | 'truck';
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '1',
    title: 'Choose a Service',
    description: 'Pick from our 12 ecommerce and marketing services.',
    iconKey: 'bag',
  },
  {
    number: '2',
    title: 'Chat on WhatsApp',
    description: 'Tap any service to open WhatsApp at +92 304 7112514.',
    iconKey: 'cart',
  },
  {
    number: '3',
    title: 'We Launch & Scale',
    description: 'Our Multan team handles setup, ads, and daily orders.',
    iconKey: 'truck',
  },
];

export const CTA_CHECKS = [
  'Daily Order Processing',
  'eBay & Etsy Management',
  'Meta, TikTok & UGC Ads',
  'Custom Shopify Stores',
  'Clean Proxies & RDP',
  'Direct WhatsApp Support',
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    question: 'Where is BuyFend located in Multan?',
    answer:
      'Our office is BuyFend Model Town, Multan, Punjab, Pakistan. We work with local Multan businesses and global UK, US, and EU sellers.',
  },
  {
    question: 'How do I start any service?',
    answer:
      'Tap any service card on this website to open our WhatsApp (+92 304 7112514) with your service pre-filled. We reply quickly with pricing.',
  },
  {
    question: 'Do you handle eBay and Etsy account management?',
    answer:
      'Yes. We manage product research, SEO listings, daily order processing, tracking updates, and store health.',
  },
  {
    question: 'Are your cheap proxies and RDP services reliable?',
    answer:
      'Yes. We offer clean residential/ISP proxies and fast private-IP Windows RDPs built for stable multi-store operations.',
  },
  {
    question: 'Who leads BuyFend?',
    answer:
      'BuyFend is led by Founder Sahir Yasin and Co-Founder Ahmad Nadeem from Model Town, Multan.',
  },
];
