import {
  RefreshCw,
  Sparkles,
  Truck,
  Box,
  BadgePercent,
  Radar,
} from 'lucide-react';
import { HIGHLIGHT_ITEMS } from '../data/buyfendData';

const HIGHLIGHT_ICONS = {
  refresh: RefreshCw,
  sparkles: Sparkles,
  truck: Truck,
  box: Box,
  badgePercent: BadgePercent,
  radar: Radar,
};

export function ShowcaseSection() {
  return (
    <section id="highlights" className="px-3 sm:px-6 py-6 sm:py-12">
      <div className="max-w-[1380px] mx-auto rounded-[24px] sm:rounded-[28px] bg-white/85 border border-[#F5DCC5] shadow-[0_14px_40px_-28px_rgba(234,88,12,0.18)] p-3.5 sm:p-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3">
          {HIGHLIGHT_ITEMS.map((item) => {
            const Icon = HIGHLIGHT_ICONS[item.iconKey];
            return (
              <div
                key={item.title}
                className="flex items-start gap-3 p-3.5 sm:p-4 rounded-2xl bg-[#FFFDFB] border border-[#F7E5D4] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F2C39B] hover:shadow-xs"
              >
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#EA580C] text-white flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4" strokeWidth={2} />
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-sm font-bold text-[#14110F] leading-tight">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#6B5B51] leading-snug">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
