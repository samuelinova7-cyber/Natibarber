import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/barbershop';
import { ScrollReveal } from './ScrollReveal';

export function FaqSection() {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0]?.id ?? '');

  return (
    <section
      id="faq"
      className="border-b border-white/10 bg-[#06080C] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center">
          <p className="text-sm font-medium text-[#60A5FA]">
            Tire suas dúvidas
          </p>
          <h2 className="mt-2 font-display text-3xl italic font-extrabold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
            Perguntas Frequentes
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base text-[#9CA3AF]">
            Respostas rápidas sobre o plano ilimitado, agendamentos e
            atendimento na Nati Barber Barbearia.
          </p>
        </ScrollReveal>

        <div className="mt-12 space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openId === item.id;

            return (
              <ScrollReveal key={item.id} delayMs={idx * 65}>
                <div
                  className={`overflow-hidden rounded-xl border transition-colors duration-200 ${
                    isOpen
                      ? 'border-[#60A5FA]/50 bg-[#0F141C]'
                      : 'border-white/10 bg-[#0B0F16] hover:border-white/25'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? '' : item.id)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${item.id}`}
                    className="flex min-h-[60px] w-full items-center justify-between gap-4 px-6 py-4 text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#60A5FA]"
                  >
                    <span className="font-medium text-[#F3F4F6] sm:text-base">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#60A5FA] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div
                      id={`faq-panel-${item.id}`}
                      className="border-t border-white/10 px-6 py-4 text-sm leading-relaxed text-[#D1D5DB]"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
