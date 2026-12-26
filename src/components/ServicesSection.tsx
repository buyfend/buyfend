import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  SERVICE_CATEGORIES,
  SERVICES,
  getWhatsAppUrl,
  type ServiceCategory,
} from '../data/buyfendData';
import { ServiceBrandLogo } from './ServiceBrandLogo';
import { WhatsAppIcon } from './WhatsAppIcon';

export function ServicesSection() {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('All');

  const filteredServices =
    activeCategory === 'All'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeCategory);

  return (
    <section id="services" className="px-3 sm:px-6 py-10 sm:py-16">
      <div className="max-w-[1380px] mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6 mb-7 sm:mb-10 animate-fade-up">
          <div className="max-w-md">
            <p className="text-[11px] sm:text-xs font-bold tracking-[0.14em] uppercase text-[#EA580C] mb-2">
              SERVICES BY CATEGORY
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight leading-[1.12] text-[#14110F]">
              Explore our core services.
            </h2>
            <p className="mt-2 text-sm text-[#6B5B51]">
              Tap any service card to chat instantly on WhatsApp.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter services"
            className="flex flex-wrap items-center gap-1 p-1 rounded-2xl sm:rounded-full bg-white/90 border border-[#F4D8BF] self-start lg:self-end"
          >
            {SERVICE_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold rounded-full transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#EA580C] text-white shadow-xs'
                      : 'text-[#5C4E45] hover:text-[#14110F] hover:bg-[#FFF3E8]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Fast Zero-Network Brand Logo Service Cards with subtle stagger animation */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
          {filteredServices.map((service, idx) => (
            <a
              key={`${activeCategory}-${service.id}`}
              href={getWhatsAppUrl(service.title)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Inquire about ${service.title} on WhatsApp`}
              style={{ animationDelay: `${Math.min(idx * 40, 280)}ms` }}
              className="animate-fade-up card-peach-tint group rounded-[20px] sm:rounded-[24px] p-5 flex flex-col justify-between transition-all duration-200 hover:border-[#EA580C] hover:-translate-y-1 hover:shadow-[0_16px_34px_-16px_rgba(234,88,12,0.3)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2.5">
                  <div className="transition-transform duration-200 group-hover:scale-105">
                    <ServiceBrandLogo serviceId={service.id} />
                  </div>
                  <span className="text-[10px] font-bold tracking-[0.05em] uppercase text-[#9A5A32] bg-white/85 border border-[#F3DAC2] rounded-full px-2.5 py-1 whitespace-nowrap">
                    {service.category}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-base sm:text-lg font-extrabold tracking-tight text-[#14110F] group-hover:text-[#EA580C] transition-colors leading-snug">
                  {service.title}
                </h3>

                <p className="mt-1.5 text-sm text-[#6B5B51] leading-snug">
                  {service.shortDesc}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#F4DEC9] flex items-center justify-between text-xs font-bold text-[#EA580C]">
                <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                  <WhatsAppIcon className="w-3.5 h-3.5 shrink-0 text-[#25D366]" />
                  <span>WhatsApp Us</span>
                </span>
                <ArrowUpRight className="w-4 h-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
