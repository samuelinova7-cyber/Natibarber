import {
  Calendar,
  ChevronRight,
  Instagram,
  MapPin,
  Scissors,
  Star,
  Trophy,
  Zap,
} from 'lucide-react';
import {
  GALLERY_ITEMS,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  NATASCHA_PORTRAIT,
  buildWhatsAppUrl,
} from '../data/barbershop';
import { ResilientImage } from './ResilientImage';
import { ScrollReveal } from './ScrollReveal';

const AUTHORITY_PILLARS = [
  {
    id: 'tesoura',
    title: 'Cortes na Tesoura',
    description: 'Especialização e caimento perfeito.',
    Icon: Scissors,
    iconClass: '-rotate-45',
  },
  {
    id: 'acabamento',
    title: 'Acabamento Cirúrgico',
    description: 'Detalhes impecáveis e precisão.',
    Icon: Zap,
    iconClass: '',
  },
  {
    id: 'melhor-servico',
    title: 'Melhor Serviço de Curitiba',
    description: 'Avaliado com 5 estrelas.',
    Icon: Trophy,
    iconClass: '',
  },
];

export function AboutGallerySection() {
  const bookingUrl = buildWhatsAppUrl(
    'Olá! Gostaria de agendar um corte na tesoura na Nati Barber Barbearia.'
  );

  return (
    <section
      id="sobre"
      className="relative isolate overflow-hidden border-b border-white/10 bg-[#0A0A0B] py-20 sm:py-24"
    >
      {/* Ambient crimson & subtle cool glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/4 -z-10 h-96 w-96 rounded-full bg-[#EF4444]/16 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1/4 right-1/4 -z-10 h-80 w-80 rounded-full bg-[#3B82F6]/10 blur-[120px]"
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
        {/* Grade Editorial em 2 Colunas */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Coluna Esquerda — Card Fotográfico em Glassmorphism */}
          <ScrollReveal direction="left" className="lg:col-span-5">
            <div className="relative pt-4">
              <div className="pointer-events-none absolute top-0 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FCA5A5]/80 bg-gradient-to-r from-[#B91C1C] via-[#DC2626] to-[#B91C1C] px-4 py-1 text-xs font-bold tracking-wide text-white shadow-[0_0_18px_rgba(239,68,68,0.55)]">
                  <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Curitiba • Referência em Tesoura</span>
                </span>
              </div>

              <div className="nati-portrait-float authority-photo-frame overflow-hidden rounded-2xl bg-[#0F141C]">
                <div className="relative">
                  <ResilientImage
                    src={NATASCHA_PORTRAIT}
                    alt="Natascha Pscheidt realizando corte com precisão na tesoura na Nati Barber Barbearia em Curitiba"
                    fallbackLabel="Nati Barber — Curitiba"
                    className="aspect-[3/4] w-full object-cover object-top"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0A0A0B]/90 via-[#0A0A0B]/30 to-transparent"
                  />
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Coluna Direita — Bloco de Autoridade e Conversão */}
          <ScrollReveal direction="right" className="lg:col-span-7">
            <p className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.16em] uppercase text-[#F59E0B]">
              <Star
                className="h-3.5 w-3.5 fill-[#F59E0B] text-[#F59E0B]"
                aria-hidden="true"
              />
              <span>Autoridade em Tesouras</span>
            </p>

            <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl [text-wrap:balance]">
              Nati Barber: Precisão na Tesoura em Curitiba
            </h2>

            <p className="mt-4 text-lg font-medium leading-snug text-[#F3F4F6]">
              Especialistas em cortes clássicos e modernos, dominando a arte da
              tesoura para resultados sob medida.
            </p>

            <p className="mt-4 text-sm leading-relaxed text-[#D1D5DB] sm:text-base">
              À frente da barbearia, Natascha Pscheidt conduz cada atendimento
              com técnica avançada, texturização artesanal e atenção minuciosa
              aos detalhes — unindo o clássico da barbearia à sofisticação de
              cortes estruturados na tesoura para caimento natural, acabamento
              impecável e o melhor serviço de Curitiba.
            </p>

            {/* 3 Cards de Pilares em vidro escurecido */}
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {AUTHORITY_PILLARS.map(({ id, title, description, Icon, iconClass }) => (
                <div
                  key={id}
                  className="authority-pillar-card rounded-xl p-5"
                >
                  <span
                    aria-hidden="true"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#EF4444]/40 bg-[#EF4444]/12 text-[#F87171]"
                  >
                    <Icon className={`h-5 w-5 ${iconClass}`} strokeWidth={2} />
                  </span>
                  <h3 className="mt-3 font-display text-base font-bold leading-tight text-white">
                    {title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#9CA3AF]">
                    {description}
                  </p>
                </div>
              ))}
            </div>

            {/* CTA Principal + link Instagram */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary min-h-[50px] !rounded-full !px-7 text-sm font-bold whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EF4444]"
              >
                <Calendar className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Agendar Horário</span>
                <ChevronRight className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />
              </a>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#D1D5DB] transition-colors hover:text-[#F59E0B]"
              >
                <Instagram className="h-4 w-4 text-[#F87171]" aria-hidden="true" />
                <span>{INSTAGRAM_HANDLE}</span>
              </a>
            </div>
          </ScrollReveal>
        </div>

        {/* Galeria de trabalhos */}
        <div className="mt-20 border-t border-white/10 pt-14">
          <ScrollReveal className="flex flex-wrap items-baseline justify-between gap-4">
            <h3 className="font-display text-2xl italic font-bold tracking-tight text-white">
              Cortes, Barbas e Ambiente
            </h3>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-[#60A5FA] hover:underline underline-offset-4"
            >
              Ver mais no Instagram ({INSTAGRAM_HANDLE})
            </a>
          </ScrollReveal>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {GALLERY_ITEMS.map((item, idx) => (
              <ScrollReveal key={item.id} delayMs={idx * 100}>
                <figure className="overflow-hidden rounded-2xl border border-white/10 bg-[#0F141C] transition-transform duration-300 hover:-translate-y-1">
                  <div className="aspect-[4/3] overflow-hidden">
                    <ResilientImage
                      src={item.src}
                      alt={item.alt}
                      fallbackLabel={item.caption}
                      className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.04]"
                    />
                  </div>
                  <figcaption className="px-4 py-3 text-sm text-[#D1D5DB]">
                    {item.caption}
                  </figcaption>
                </figure>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
