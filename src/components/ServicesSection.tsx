import { useState } from 'react';
import {
  Check,
  ChevronRight,
  Crosshair,
  Droplets,
  MessageCircle,
  Scissors,
  Star,
} from 'lucide-react';
import { BARBER_SERVICES, buildWhatsAppUrl } from '../data/barbershop';
import { ScrollReveal } from './ScrollReveal';

function BeardIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-5 w-5"
    >
      <path d="M6 10a6 6 0 0 1 12 0" />
      <path d="M6 12c0 4.5 2.5 8 6 8s6-3.5 6-8c-1.1 1.6-2.5 2.4-4.1 2.4-.7 0-1.3-.2-1.9-.6-.6.4-1.2.6-1.9.6-1.6 0-3-.8-4.1-2.4Z" />
      <path d="M9.5 14.8c.8-.8 1.7-.8 2.5-.2.8-.6 1.7-.6 2.5.2" />
    </svg>
  );
}

function ClipperIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-5 w-5"
    >
      <rect x="8" y="6" width="8" height="14" rx="3" />
      <path d="M9 6V3M12 6V3M15 6V3" />
      <circle cx="12" cy="13" r="1.2" />
    </svg>
  );
}

function StraightRazorIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-5 w-5"
    >
      <path d="M4 17 15 6l3 3-9 9" />
      <path d="M4 17c1.8 1.8 5.2 2.2 8.5 1.5l7.5-2" />
      <circle cx="5.5" cy="16.5" r="0.8" fill="currentColor" />
    </svg>
  );
}

function TrimmerIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-5 w-5"
    >
      <path d="M7 5h10l-1 4H8L7 5Z" />
      <path d="M9 9h6v9a3 3 0 0 1-6 0V9Z" />
      <path d="M12 13v2" />
    </svg>
  );
}

function ServiceIcon({ id }: { id: string }) {
  switch (id) {
    case 'corte':
      return <Scissors className="h-5 w-5 -rotate-45" strokeWidth={1.9} aria-hidden="true" />;
    case 'barba':
      return <BeardIcon />;
    case 'raspar-maquina':
      return <ClipperIcon />;
    case 'acabamento':
      return <TrimmerIcon />;
    case 'depilacao':
      return <Crosshair className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />;
    case 'hidratacao':
      return <Droplets className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />;
    case 'sobrancelhas':
      return <StraightRazorIcon />;
    default:
      return <Scissors className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />;
  }
}

export function ServicesSection() {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const toggleService = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectedServices = BARBER_SERVICES.filter((s) =>
    selectedIds.includes(s.id)
  );
  const totalValue = selectedServices.reduce(
    (sum, item) => sum + item.priceValue,
    0
  );

  const formattedTotal = totalValue.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });

  const bookingMessage =
    selectedServices.length > 0
      ? `Olá! Gostaria de agendar os seguintes serviços na Nati Barber Barbearia: ${selectedServices
          .map((s) => `${s.name} (${s.priceFormatted})`)
          .join(', ')}. Total estimado: ${formattedTotal}.`
      : 'Olá! Gostaria de agendar um serviço na Nati Barber Barbearia.';

  const bookingHref = buildWhatsAppUrl(bookingMessage);

  return (
    <section
      id="servicos"
      className="relative isolate overflow-hidden border-b border-white/10 bg-[#06080C] py-20 sm:py-24"
    >
      {/* Red ambient glow behind center */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[520px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#EF4444]/14 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 -z-10 h-80 w-80 rounded-full bg-[#3B82F6]/12 blur-[110px]"
      />

      {/* Barber poles framing left and right edges */}
      <div
        aria-hidden="true"
        className="plans-barber-pole left-0 rounded-r-full"
      />
      <div
        aria-hidden="true"
        className="plans-barber-pole right-0 rounded-l-full"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Coluna Esquerda — Painel de Resumo / CTA (sticky) */}
          <ScrollReveal
            direction="left"
            className="lg:col-span-5 lg:sticky lg:top-32"
          >
            <div className="service-summary-card rounded-2xl p-7 sm:p-8">
              <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#F87171]">
                Atendimento Avulso
              </p>
              <h2 className="mt-2 font-display text-3xl italic font-extrabold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
                Serviços & Valores
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#D1D5DB] sm:text-base">
                Atendimento individual com foco em precisão, conforto e respeito
                ao seu horário. Selecione os itens ao lado para montar sua lista
                antes de enviar pelo WhatsApp.
              </p>

              {/* Caixa interna tracejada / translúcida */}
              <div className="mt-6 rounded-xl border border-dashed border-white/20 bg-white/[0.03] p-5">
                {selectedServices.length > 0 ? (
                  <div>
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="text-xs font-semibold tracking-wide text-[#9CA3AF]">
                        Selecionados ({selectedServices.length})
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelectedIds([])}
                        className="text-xs font-semibold text-[#F87171] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EF4444]"
                      >
                        Limpar lista
                      </button>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#F3F4F6]">
                      {selectedServices.map((s) => s.name).join(' · ')}
                    </p>
                    <div className="mt-4 flex items-baseline justify-between border-t border-white/10 pt-3.5">
                      <span className="text-sm font-medium text-[#9CA3AF]">
                        Total estimado
                      </span>
                      <span className="font-display text-3xl font-extrabold text-white tabular-nums">
                        {formattedTotal}
                      </span>
                    </div>
                  </div>
                ) : (
                  <p className="text-sm leading-relaxed text-[#9CA3AF]">
                    Nenhum serviço selecionado — você pode agendar diretamente
                    ou escolher um ou mais itens ao lado.
                  </p>
                )}
              </div>

              <div className="mt-6">
                <a
                  href={bookingHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary min-h-[50px] w-full !rounded-full text-sm font-bold whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EF4444]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Agendar Serviço</span>
                  <ChevronRight className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />
                </a>
              </div>
            </div>
          </ScrollReveal>

          {/* Coluna Direita — 7 Cards Horizontais Interativos */}
          <div className="lg:col-span-7 space-y-4">
            {BARBER_SERVICES.map((service, idx) => {
              const isSelected = selectedIds.includes(service.id);
              const isFeatured = Boolean(service.featuredLabel);

              return (
                <ScrollReveal key={service.id} delayMs={idx * 60}>
                  <div className={isFeatured ? 'pt-3' : ''}>
                    <button
                      type="button"
                      onClick={() => toggleService(service.id)}
                      aria-pressed={isSelected}
                      className={`service-row-dynamic flex w-full items-center justify-between gap-4 rounded-2xl px-5 py-4 text-left sm:px-6 sm:py-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EF4444] ${
                        isFeatured ? 'is-featured' : ''
                      } ${isSelected ? 'is-selected' : ''}`}
                    >
                      {service.featuredLabel && (
                        <span className="pointer-events-none absolute -top-3.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 rounded-full border border-[#FCA5A5]/80 bg-gradient-to-r from-[#B91C1C] via-[#DC2626] to-[#B91C1C] px-3.5 py-0.5 text-[11px] font-bold tracking-wide text-white whitespace-nowrap shadow-[0_0_16px_rgba(239,68,68,0.55)]">
                          <Star className="h-3 w-3 fill-white text-white" aria-hidden="true" />
                          <span>{service.featuredLabel}</span>
                          <Star className="h-3 w-3 fill-white text-white" aria-hidden="true" />
                        </span>
                      )}

                      <div className="flex min-w-0 items-center gap-3.5 sm:gap-4">
                        {/* Checkbox */}
                        <span
                          aria-hidden="true"
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-all duration-150 ${
                            isSelected
                              ? 'scale-110 border-[#FCA5A5] bg-[#EF4444] text-white shadow-[0_0_12px_rgba(239,68,68,0.7)]'
                              : 'border-white/30 bg-white/[0.03] text-transparent'
                          }`}
                        >
                          <Check className="h-3.5 w-3.5 stroke-[2.8]" />
                        </span>

                        {/* Icon */}
                        <span
                          aria-hidden="true"
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-white"
                        >
                          <ServiceIcon id={service.id} />
                        </span>

                        {/* Title + microdescription */}
                        <div className="min-w-0">
                          <p className="font-display text-lg font-extrabold tracking-tight text-white leading-tight sm:text-xl">
                            {service.name}
                          </p>
                          <p className="mt-0.5 truncate text-xs text-[#9CA3AF] sm:text-sm sm:whitespace-normal">
                            {service.description}
                          </p>
                        </div>
                      </div>

                      {/* Price aligned right */}
                      <span className="shrink-0 whitespace-nowrap font-display text-xl font-extrabold text-white tabular-nums sm:text-2xl">
                        {service.priceFormatted}
                      </span>
                    </button>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
