import { Box, Check } from 'lucide-react';
import { BRAND, CTA_CHECKS, getWhatsAppUrl } from '../data/buyfendData';
import { WhatsAppIcon } from './WhatsAppIcon';

export function ContactSection() {
  return (
    <section id="contact" className="px-3 sm:px-6 pt-6 pb-14 sm:pb-20">
      <div className="cta-peach-banner max-w-[1380px] mx-auto rounded-[24px] sm:rounded-[28px] px-5 sm:px-10 lg:px-12 py-8 sm:py-11">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-8 items-center">
          {/* Left Icon + Headline */}
          <div className="lg:col-span-5 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5">
            <div className="w-14 h-14 sm:w-20 sm:h-20 rounded-full bg-white border border-[#F6DEC8] flex items-center justify-center shrink-0 shadow-xs">
              <Box className="w-7 h-7 sm:w-9 sm:h-9 text-[#EA580C]" strokeWidth={1.75} />
            </div>
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#14110F] leading-[1.15]">
                Start growing smarter with {BRAND.name}
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-[#6B5B51] leading-snug">
                Full-service ecommerce, ads &amp; infrastructure from {BRAND.office}.
              </p>
            </div>
          </div>

          {/* Center 2-Column Orange Check List */}
          <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2.5 text-xs sm:text-sm font-medium text-[#3D312B]">
            {CTA_CHECKS.map((item) => (
              <div key={item} className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#EA580C] shrink-0" strokeWidth={2.5} />
                <span>{item}</span>
              </div>
            ))}
          </div>

          {/* Right Solid Orange CTA Button with authentic WhatsApp logo */}
          <div className="lg:col-span-3 flex flex-col items-stretch sm:items-start lg:items-center">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-bold text-white bg-[#EA580C] hover:bg-[#C2410C] rounded-xl transition-colors duration-150 whitespace-nowrap shadow-[0_8px_22px_-8px_rgba(234,88,12,0.55)]"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>Chat on WhatsApp</span>
            </a>
            <p className="mt-2 text-center sm:text-left lg:text-center text-[11px] text-[#7D6C61] tabular-nums">
              {BRAND.whatsappRaw} · Fast reply
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
