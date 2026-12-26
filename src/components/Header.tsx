import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ASSETS, BRAND, getWhatsAppUrl } from '../data/buyfendData';
import { WhatsAppIcon } from './WhatsAppIcon';

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'How It Works', href: '#process' },
  { label: 'Why Us', href: '#highlights' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export function BuyFendLogo({ dark = false }: { dark?: boolean }) {
  return (
    <span
      className={`inline-flex items-center shrink-0 overflow-hidden ${
        dark ? 'w-[162px] sm:w-[186px] aspect-[3/1]' : 'w-[114px] sm:w-[132px] aspect-[3/1]'
      }`}
    >
      <img
        src={dark ? ASSETS.logoDark : ASSETS.logoLight}
        alt="BuyFend – Your Creative Growth Partner"
        className="w-full h-full object-cover object-[50%_48%] select-none"
      />
    </span>
  );
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="sticky top-0 z-40 px-3 sm:px-6 pt-3">
      <header className="nav-peach-glass max-w-[1380px] mx-auto rounded-full px-4 sm:px-6 h-[60px] sm:h-16 flex items-center justify-between gap-3 sm:gap-8 backdrop-blur-md">
        {/* Zone 1: Uploaded Light BuyFend Logo */}
        <a href="#top" className="shrink-0 flex items-center" aria-label="BuyFend Home">
          <BuyFendLogo />
        </a>

        {/* Zone 2: Clean single-line text links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 lg:gap-7 text-sm font-semibold text-[#1E1916]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#EA580C] transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Compact Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-white bg-[#EA580C] hover:bg-[#C2410C] rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 shadow-xs"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span>WhatsApp</span>
          </a>

          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="sm:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#25D366] text-white hover:bg-[#1EBE5B] transition-colors shrink-0"
          >
            <WhatsAppIcon className="w-4 h-4" />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-white border border-[#F5D5B8] text-[#14110F] hover:bg-[#FFF1E5] transition-colors shrink-0"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Dropdown Menu with clean mobile-friendly WhatsApp card button */}
      {menuOpen && (
        <div className="md:hidden mt-2 max-w-[1380px] mx-auto rounded-2xl bg-white/95 backdrop-blur-md border border-[#F5D5B8] shadow-lg px-4 py-4">
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="px-2 py-3 text-[15px] font-semibold text-[#14110F] hover:text-[#EA580C] border-b border-[#F8E7D8] last:border-b-0"
              >
                {link.label}
              </a>
            ))}
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="mt-3.5 flex items-center justify-center gap-3 w-full px-4 py-3 rounded-2xl bg-[#25D366] hover:bg-[#1EBE5B] text-white transition-colors"
            >
              <WhatsAppIcon className="w-5 h-5 shrink-0" />
              <span className="text-left leading-tight">
                <span className="block text-sm font-bold whitespace-nowrap">Chat on WhatsApp</span>
                <span className="block text-xs text-white/90 tabular-nums whitespace-nowrap">
                  {BRAND.whatsappDisplay}
                </span>
              </span>
            </a>
          </nav>
        </div>
      )}
    </div>
  );
}
