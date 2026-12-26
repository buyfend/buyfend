import { BRAND, SERVICES, getWhatsAppUrl } from '../data/buyfendData';
import { BuyFendLogo } from './Header';
import { WhatsAppIcon } from './WhatsAppIcon';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <>
      <footer className="bg-espresso-footer text-[#D6C7BD]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-9 sm:gap-10">
            {/* Brand & Leadership (transparent dark-mode logo directly on espresso) */}
            <div className="lg:col-span-4">
              <BuyFendLogo dark />
              <p className="mt-3 text-sm text-[#BBA99D] leading-relaxed max-w-xs">
                Ecommerce &amp; digital marketing agency serving Multan, Pakistan, UK, US, and
                global sellers.
              </p>

              <dl className="mt-5 space-y-1.5 text-sm">
                <div className="flex flex-wrap gap-x-2">
                  <dt className="text-[#9B877A]">Founder :</dt>
                  <dd className="font-semibold text-white">{BRAND.founder}</dd>
                </div>
                <div className="flex flex-wrap gap-x-2">
                  <dt className="text-[#9B877A]">Co-Founder :</dt>
                  <dd className="font-semibold text-white">{BRAND.coFounder}</dd>
                </div>
                <div className="flex flex-wrap gap-x-2">
                  <dt className="text-[#9B877A]">Office :</dt>
                  <dd className="font-semibold text-white">{BRAND.office}</dd>
                </div>
              </dl>
            </div>

            {/* Marketplace & Ads */}
            <div className="lg:col-span-3">
              <h3 className="text-xs font-bold tracking-[0.14em] uppercase text-white mb-4">
                Marketplace &amp; Ads
              </h3>
              <ul className="space-y-2.5 text-sm text-[#CBBBAE]">
                {SERVICES.slice(0, 6).map((service) => (
                  <li key={service.id}>
                    <a
                      href={getWhatsAppUrl(service.title)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#F97316] transition-colors"
                    >
                      {service.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Web, Brand & Tech */}
            <div className="lg:col-span-3">
              <h3 className="text-xs font-bold tracking-[0.14em] uppercase text-white mb-4">
                Web, Brand &amp; Tech
              </h3>
              <ul className="space-y-2.5 text-sm text-[#CBBBAE]">
                {SERVICES.slice(6).map((service) => (
                  <li key={service.id}>
                    <a
                      href={getWhatsAppUrl(service.title)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#F97316] transition-colors"
                    >
                      {service.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Stay In Touch */}
            <div className="lg:col-span-2">
              <h3 className="text-xs font-bold tracking-[0.14em] uppercase text-white mb-4">
                Stay In Touch
              </h3>
              <p className="text-sm font-semibold text-white tabular-nums">
                {BRAND.whatsappRaw}
              </p>
              <p className="mt-1 text-xs text-[#A89486]">{BRAND.hours}</p>

              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#25D366] hover:bg-[#1EBE5B] text-white text-xs font-bold transition-colors whitespace-nowrap"
              >
                <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>

          <div className="mt-10 sm:mt-12 pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#9B877A]">
            <p>
              © {currentYear} {BRAND.name}. All rights reserved. {BRAND.office}.
            </p>
            <div className="flex items-center gap-5">
              <a href="#services" className="hover:text-white transition-colors">
                Services
              </a>
              <a href="#process" className="hover:text-white transition-colors">
                How It Works
              </a>
              <a href="#faq" className="hover:text-white transition-colors">
                FAQ
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Authentic WhatsApp Support Floating Card */}
      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Need help? Chat with BuyFend support on WhatsApp at ${BRAND.whatsappRaw}`}
        className="animate-soft-float fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex items-center gap-3 p-1.5 sm:pr-5 sm:pl-3 sm:py-2.5 rounded-full sm:rounded-2xl bg-white border border-[#BBF7D0] shadow-[0_12px_32px_-8px_rgba(37,211,102,0.3)] hover:shadow-[0_16px_38px_-8px_rgba(37,211,102,0.42)] transition-shadow duration-150"
      >
        <span className="w-11 h-11 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0">
          <WhatsAppIcon className="w-6 h-6" />
        </span>
        <span className="hidden sm:block text-left leading-tight">
          <span className="block text-xs font-bold text-[#14110F]">Need help?</span>
          <span className="block text-[11px] text-[#5C4E45]">
            Chat with support on WhatsApp
          </span>
        </span>
      </a>
    </>
  );
}
