import { ShoppingBag, ShoppingCart, Truck } from 'lucide-react';
import { PROCESS_STEPS } from '../data/buyfendData';

const STEP_ICONS = {
  bag: ShoppingBag,
  cart: ShoppingCart,
  truck: Truck,
};

export function ProcessSection() {
  return (
    <section id="process" className="px-3 sm:px-6 py-10 sm:py-16">
      <div className="max-w-[1380px] mx-auto">
        <div className="text-center max-w-xl mx-auto mb-10 sm:mb-12">
          <p className="text-[11px] sm:text-xs font-bold tracking-[0.14em] uppercase text-[#EA580C] mb-2">
            HOW IT WORKS
          </p>
          <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#14110F]">
            Simple Steps. Powerful Results.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 md:gap-6">
          {PROCESS_STEPS.map((step) => {
            const Icon = STEP_ICONS[step.iconKey];
            return (
              <div
                key={step.number}
                className="relative rounded-[20px] sm:rounded-[22px] bg-white border border-[#F5DCC5] p-5 sm:p-7 flex items-center gap-4 sm:gap-5 shadow-[0_10px_28px_-20px_rgba(234,88,12,0.18)] transition-all duration-200 hover:-translate-y-1 hover:border-[#EA580C]"
              >
                <span
                  aria-hidden="true"
                  className="absolute -top-3.5 left-5 sm:left-6 w-8 h-8 rounded-full bg-[#EA580C] text-white font-display text-sm font-extrabold flex items-center justify-center shadow-sm tabular-nums"
                >
                  {step.number}
                </span>

                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#FFF2E6] flex items-center justify-center shrink-0">
                  <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-[#EA580C]" strokeWidth={1.8} />
                </div>

                <div className="min-w-0">
                  <h3 className="font-display text-base sm:text-lg font-bold text-[#14110F]">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-[#6B5B51] leading-snug">
                    {step.description}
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
