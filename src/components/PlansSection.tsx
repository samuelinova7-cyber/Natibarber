import {
  Check,
  ChevronRight,
  Clock,
  Crown,
  Gem,
  MapPin,
  Scissors,
  Star,
  ThumbsUp,
} from 'lucide-react';
import {
  PLAN_RULES,
  SUBSCRIPTION_PLANS,
  buildWhatsAppUrl,
} from '../data/barbershop';
import { ScrollReveal } from './ScrollReveal';

function BeardFaceIcon({ className = 'h-12 w-12' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {/* Hairline & brow */}
      <path d="M12 19c0-6.8 5.2-12 12-12s12 5.2 12 12" />
      <path d="M16 14c2.4-1.8 5.2-2.6 8-2.6s5.6.8 8 2.6" />
      {/* Ears */}
      <path d="M12 20c-2 0-3 1.4-3 3.2S10 26.5 12 26.5" />
      <path d="M36 20c2 0 3 1.4 3 3.2s-1 3.3-3 3.3" />
      {/* Eyes */}
      <path d="M18 22h2" />
      <path d="M28 22h2" />
      {/* Full groomed beard */}
      <path d="M12 24.5c0 8.5 5 16.5 12 16.5s12-8 12-16.5c-2.2 3.2-5 4.8-8.2 4.8-1.4 0-2.6-.3-3.8-1-1.2.7-2.4 1-3.8 1-3.2 0-6-1.6-8.2-4.8Z" />
      {/* Mustache */}
      <path d="M18.5 30.5c1.6-1.5 3.6-1.6 5.5-.4 1.9-1.2 3.9-1.1 5.5.4" />
    </svg>
  );
}

function PlanIcon({ planId }: { planId: string }) {
  if (planId === 'corte') {
    return (
      <Scissors
        className="h-12 w-12 -rotate-45 text-white"
        strokeWidth={2}
        aria-hidden="true"
      />
    );
  }

  if (planId === 'barba') {
    return <BeardFaceIcon className="h-12 w-12 text-white" />;
  }

  return (
    <div className="flex items-center justify-center gap-1.5 text-white">
      <Scissors
        className="h-9 w-9 -rotate-45"
        strokeWidth={2}
        aria-hidden="true"
      />
      <BeardFaceIcon className="h-10 w-10" />
    </div>
  );
}

const DIFFERENTIALS = [
  { id: 'atendimento', label: 'Atendimento Premium', Icon: Star },
  { id: 'qualidade', label: 'Qualidade Garantida', Icon: Check },
  { id: 'horario', label: 'Horário Flexível', Icon: Clock },
  { id: 'localizacao', label: 'Localização Privilegiada', Icon: MapPin },
  { id: 'clientes', label: 'Clientes Satisfeitos', Icon: ThumbsUp },
];

export function PlansSection() {
  return (
    <section
      id="planos"
      className="relative isolate overflow-hidden border-b border-white/10 bg-[#06080C] py-20 sm:py-24"
    >
      {/* Subtle red & blue ambient light beams */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 -z-10 h-96 w-96 rounded-full bg-[#EF4444]/16 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 -z-10 h-96 w-96 rounded-full bg-[#3B82F6]/16 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -right-28 -z-10 h-80 w-80 -translate-y-1/2 rounded-full bg-[#EF4444]/12 blur-[100px]"
      />

      {/* Barber poles softly framing left and right edges */}
      <div
        aria-hidden="true"
        className="plans-barber-pole left-0 rounded-r-full"
      />
      <div
        aria-hidden="true"
        className="plans-barber-pole right-0 rounded-l-full"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-8 lg:px-10">
        {/* Cabeçalho */}
        <ScrollReveal className="text-center">
          <div className="inline-flex items-center justify-center gap-3">
            <Crown
              className="h-8 w-8 shrink-0 text-[#FBBF24] drop-shadow-[0_0_12px_rgba(251,191,36,0.45)] sm:h-9 sm:w-9"
              strokeWidth={2}
              aria-hidden="true"
            />
            <h2 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Nossos Planos
            </h2>
          </div>
          <p className="mt-3 text-base text-[#E5E7EB] sm:text-lg">
            Escolha o plano ideal para você:
          </p>
        </ScrollReveal>

        {/* Cards de Planos (3 colunas) */}
        <div className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-3 md:items-stretch">
          {SUBSCRIPTION_PLANS.map((plan, index) => {
            const isFeatured = Boolean(plan.featuredLabel);
            const whatsappHref = buildWhatsAppUrl(plan.whatsappMessage);

            return (
              <ScrollReveal
                key={plan.id}
                delayMs={index * 110}
                className="flex"
              >
                <article
                  className={`plan-card-dynamic flex w-full flex-col justify-between rounded-2xl px-7 pt-10 pb-8 text-center ${
                    isFeatured
                      ? 'is-featured md:-translate-y-2'
                      : ''
                  }`}
                >
                  {plan.featuredLabel && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FCA5A5]/80 bg-gradient-to-r from-[#B91C1C] via-[#DC2626] to-[#B91C1C] px-4 py-1 text-xs font-bold tracking-wide text-white shadow-[0_0_18px_rgba(239,68,68,0.55)]">
                        <Star
                          className="h-3 w-3 fill-white text-white"
                          aria-hidden="true"
                        />
                        <span>{plan.featuredLabel}</span>
                        <Star
                          className="h-3 w-3 fill-white text-white"
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  )}

                  <div className="flex flex-col items-center">
                    <div className="plan-icon-stage">
                      <PlanIcon planId={plan.id} />
                    </div>

                    <h3 className="mt-4 flex flex-col items-center leading-tight text-white">
                      <span className="text-sm font-medium text-[#D1D5DB]">
                        {plan.titlePrefix}
                      </span>
                      <span className="font-display text-3xl font-extrabold tracking-tight text-white">
                        {plan.titleHighlight}
                      </span>
                    </h3>

                    <p className="mt-3 max-w-[24ch] text-sm leading-relaxed text-[#D1D5DB]">
                      {plan.description}
                    </p>

                    <div className="mt-6 flex items-baseline justify-center tabular-nums text-white">
                      <span className="mr-1 text-base font-semibold text-[#E5E7EB]">
                        R$
                      </span>
                      <span className="font-display text-5xl font-extrabold tracking-tight leading-none">
                        {plan.priceInteger}
                      </span>
                      <span className="text-xl font-bold text-[#E5E7EB]">
                        {plan.priceCents}
                      </span>
                    </div>
                    <span className="mt-1 text-xs font-medium text-[#9CA3AF]">
                      por mês · ilimitado
                    </span>
                  </div>

                  <div className="mt-8">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-plan-capsule focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EF4444]"
                    >
                      <span>Assinar Agora</span>
                      <ChevronRight
                        className="h-4 w-4 shrink-0"
                        strokeWidth={2.5}
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Regras rápidas da assinatura */}
        <ScrollReveal delayMs={200}>
          <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-xs text-[#9CA3AF] sm:text-sm">
            {PLAN_RULES.map((rule) => (
              <li key={rule} className="inline-flex items-center gap-2">
                <Check
                  className="h-4 w-4 shrink-0 text-[#EF4444]"
                  aria-hidden="true"
                />
                <span>{rule}</span>
              </li>
            ))}
          </ul>
        </ScrollReveal>

        {/* Seção de Diferenciais */}
        <ScrollReveal delayMs={260} className="mt-16 border-t border-[#EF4444]/25 pt-12">
          <div className="flex flex-wrap items-center justify-center gap-2.5 text-center">
            <Gem
              className="h-6 w-6 shrink-0 text-[#EF4444] drop-shadow-[0_0_10px_rgba(239,68,68,0.55)]"
              strokeWidth={2}
              aria-hidden="true"
            />
            <h3 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Por que escolher a Nati Barber?
            </h3>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-y-8 sm:grid-cols-3 lg:grid-cols-5 lg:gap-y-0 lg:divide-x lg:divide-[#EF4444]/25">
            {DIFFERENTIALS.map(({ id, label, Icon }) => (
              <div
                key={id}
                className="flex flex-col items-center gap-3 px-4 text-center"
              >
                <span
                  aria-hidden="true"
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-[#FCA5A5]/45 bg-gradient-to-b from-[#EF4444] to-[#B91C1C] text-white shadow-[0_0_16px_rgba(239,68,68,0.42)]"
                >
                  <Icon className="h-5 w-5" strokeWidth={2.2} />
                </span>
                <span className="max-w-[16ch] text-sm font-medium leading-snug text-[#F3F4F6]">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
