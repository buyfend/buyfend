import {
  ArrowRight,
  PlayCircle,
  RefreshCw,
  Package,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { ASSETS, BRAND, HERO_FEATURES, getWhatsAppUrl } from '../data/buyfendData';
import { ImageFrame } from './ImageFrame';
import { WhatsAppIcon } from './WhatsAppIcon';

const FEATURE_ICONS = {
  refresh: RefreshCw,
  package: Package,
  shield: ShieldCheck,
  users: Users,
};

export function Hero() {
  return (
    <section id="top" className="px-3 sm:px-6 pt-4 sm:pt-6 pb-8 sm:pb-12">
      <div className="hero-peach-card max-w-[1380px] mx-auto rounded-[24px] sm:rounded-[28px] overflow-hidden relative">
        {/* Main Hero Split */}
        <div className="relative grid grid-cols-1 lg:grid-cols-12 items-center">
          {/* Desktop Right Studio Visual fading softly */}
          <div className="hidden lg:block absolute inset-y-0 right-0 w-[62%] pointer-events-none select-none">
            <ImageFrame
              src={ASSETS.peachHero}
              alt="BuyFend ecommerce and marketing studio showcase"
              fallbackTitle="BuyFend Studio"
              priority
              className="w-full h-full object-cover object-right"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#FFFBF6] via-[#FFFBF6]/55 to-transparent"
            />
          </div>

          {/* Left Copy Column */}
          <div className="relative z-10 lg:col-span-7 px-5 sm:px-10 lg:px-14 pt-8 sm:pt-14 pb-6 sm:pb-8 lg:pb-12">
            <p className="animate-fade-up text-[10px] sm:text-xs font-bold tracking-[0.14em] uppercase text-[#EA580C] mb-3.5 sm:mb-5">
              BUYFEND ECOMMERCE &amp; MARKETING AGENCY
            </p>

            <h1 className="animate-fade-up-delay-1 font-display text-[clamp(2.1rem,8.5vw,4.35rem)] font-extrabold tracking-[-0.035em] leading-[1.06] text-[#111111]">
              <span className="block">Your Creative</span>
              <span className="block text-[#EA580C]">Growth Partner.</span>
              <span className="block">Built for Sellers.</span>
            </h1>

            <p className="animate-fade-up-delay-2 mt-4 sm:mt-5 text-sm sm:text-base text-[#5C4E45] leading-relaxed max-w-lg">
              Order processing, eBay &amp; Etsy management, Shopify stores, UGC, Meta &amp; TikTok
              ads, branding, proxies, and RDP — managed by {BRAND.name}.
            </p>

            {/* Mobile-friendly Action Pills */}
            <div className="animate-fade-up-delay-3 mt-6 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-white bg-[#EA580C] hover:bg-[#C2410C] rounded-full transition-colors duration-150 whitespace-nowrap shadow-[0_8px_24px_-8px_rgba(234,88,12,0.55)]"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>Start on WhatsApp</span>
              </a>

              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-[#14110F] bg-white/90 hover:bg-white border border-[#F2CFAF] hover:border-[#EA580C] rounded-full transition-colors duration-150 whitespace-nowrap"
              >
                <span>Browse Services</span>
                <ArrowRight className="w-4 h-4 shrink-0 text-[#EA580C]" />
              </a>

              <a
                href="#process"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-[#14110F] bg-white/75 hover:bg-white border border-[#F2CFAF] rounded-full transition-colors duration-150 whitespace-nowrap"
              >
                <PlayCircle className="w-4 h-4 shrink-0 text-[#EA580C]" />
                <span>How It Works</span>
              </a>
            </div>
          </div>

          {/* Mobile Hero Studio Visual */}
          <div className="lg:hidden px-5 sm:px-10 pb-5">
            <div className="rounded-2xl overflow-hidden border border-[#F5DAC2] bg-[#FFF5EB]">
              <ImageFrame
                src={ASSETS.peachHero}
                alt="BuyFend ecommerce and marketing studio showcase"
                fallbackTitle="BuyFend Studio"
                priority
                className="w-full h-48 sm:h-64 object-cover object-right"
              />
            </div>
          </div>
        </div>

        {/* Bottom 4-Column Feature Strip inside Hero Card */}
        <div className="relative z-10 px-4 sm:px-8 lg:px-12 pb-5 sm:pb-8">
          <div className="rounded-2xl lg:rounded-full border border-[#F4D8BF] bg-white/75 backdrop-blur-sm grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#F4D8BF] overflow-hidden">
            {HERO_FEATURES.map((item) => {
              const Icon = FEATURE_ICONS[item.iconKey];
              return (
                <div
                  key={item.title}
                  className="flex items-center gap-3 px-4 sm:px-5 py-3.5 lg:py-4.5"
                >
                  <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white border border-[#F6DEC8] flex items-center justify-center shrink-0 shadow-xs">
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-[#EA580C]" strokeWidth={1.85} />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-sm font-bold text-[#14110F] truncate">
                      {item.title}
                    </p>
                    <p className="text-xs text-[#6B5B51] truncate">{item.subtitle}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
