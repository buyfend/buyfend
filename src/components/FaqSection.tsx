import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS } from '../data/buyfendData';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="px-3 sm:px-6 py-10 sm:py-14">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-7 sm:mb-10">
          <p className="text-[11px] sm:text-xs font-bold tracking-[0.14em] uppercase text-[#EA580C] mb-2">
            QUICK ANSWERS
          </p>
          <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#14110F]">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="rounded-[20px] sm:rounded-[24px] bg-white/95 border border-[#F5DCC5] overflow-hidden divide-y divide-[#F6E4D3] shadow-[0_12px_32px_-24px_rgba(234,88,12,0.18)]">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={faq.question}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-5 sm:px-7 py-4 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-[#FFF9F3] transition-colors"
                >
                  <span className="font-display text-sm sm:text-base font-bold text-[#14110F] leading-snug">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#EA580C] shrink-0 transition-transform duration-150 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 sm:px-7 pb-5 text-sm leading-relaxed text-[#6B5B51]">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
