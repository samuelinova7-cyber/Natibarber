import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  BadgeCheck,
  Camera,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Gem,
  MapPin,
  MessageSquarePlus,
  Star,
  ThumbsUp,
  X,
} from 'lucide-react';
import { usePlaceData } from '../context/PlaceDataContext';
import { MAPS_URL } from '../data/barbershop';
import { ScrollReveal } from './ScrollReveal';

interface DisplayReview {
  id: string;
  authorName: string;
  rating: number;
  text: string;
  relativeTime: string;
  source: 'google' | 'local';
  authorUri?: string;
}

const LOCAL_REVIEWS_KEY = 'nati_barber_visitor_reviews_v1';

const DIFFERENTIALS = [
  { id: 'atendimento', label: 'Atendimento Premium', Icon: Star },
  { id: 'qualidade', label: 'Qualidade Garantida', Icon: Check },
  { id: 'horario', label: 'Horário Flexível', Icon: Clock },
  { id: 'localizacao', label: 'Localização Privilegiada', Icon: MapPin },
  { id: 'clientes', label: 'Clientes Satisfeitos', Icon: ThumbsUp },
];

function GoogleGIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path
        fill="#4285F4"
        d="M23.52 12.27c0-.85-.08-1.68-.22-2.48H12v4.69h6.46a5.52 5.52 0 0 1-2.39 3.62v3h3.87c2.26-2.08 3.58-5.15 3.58-8.83Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.07 7.94-2.9l-3.87-3c-1.08.72-2.45 1.15-4.07 1.15-3.13 0-5.78-2.11-6.73-4.96H1.27v3.1A12 12 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29A7.2 7.2 0 0 1 4.9 12c0-.8.14-1.57.37-2.29V6.61H1.27A12 12 0 0 0 0 12c0 1.94.46 3.77 1.27 5.39l4-3.1Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.76 0 3.34.6 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.27 6.61l4 3.1c.95-2.85 3.6-4.96 6.73-4.96Z"
      />
    </svg>
  );
}

export function GoogleReviewsSection() {
  const { placeInfo, loading } = usePlaceData();
  const [localReviews, setLocalReviews] = useState<DisplayReview[]>([]);
  const [formOpen, setFormOpen] = useState(false);
  const [name, setName] = useState('');
  const [comment, setComment] = useState('');
  const [stars, setStars] = useState(5);
  const [formError, setFormError] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(false);
  const [startIndex, setStartIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(LOCAL_REVIEWS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as DisplayReview[];
        if (Array.isArray(parsed)) {
          setLocalReviews(parsed);
        }
      }
    } catch {
      // Ignore storage parsing errors
    }
  }, []);

  const googleReviews: DisplayReview[] = useMemo(
    () =>
      (placeInfo?.reviews ?? []).map((r) => ({
        id: r.id,
        authorName: r.authorName,
        rating: r.rating,
        text: r.text,
        relativeTime: r.relativeTime,
        source: 'google' as const,
        authorUri: r.authorUri,
      })),
    [placeInfo?.reviews]
  );

  const combinedReviews = useMemo(
    () => [...localReviews, ...googleReviews],
    [localReviews, googleReviews]
  );

  const totalCount = combinedReviews.length;
  const visibleCount = 4;

  // Auto-advance carousel every 4.5s when there are multiple reviews
  useEffect(() => {
    if (isPaused || totalCount <= 1) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timer = window.setInterval(() => {
      setStartIndex((prev) => (prev + 1) % totalCount);
    }, 4500);

    return () => window.clearInterval(timer);
  }, [isPaused, totalCount]);

  useEffect(() => {
    if (startIndex >= totalCount && totalCount > 0) {
      setStartIndex(0);
    }
  }, [startIndex, totalCount]);

  const handlePrev = () => {
    if (totalCount === 0) return;
    setStartIndex((prev) => (prev - 1 + totalCount) % totalCount);
  };

  const handleNext = () => {
    if (totalCount === 0) return;
    setStartIndex((prev) => (prev + 1) % totalCount);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedComment = comment.trim();
    if (!trimmedName || !trimmedComment) {
      setFormError('Por favor, informe seu nome e comentário.');
      return;
    }

    const newReview: DisplayReview = {
      id: `local-${Date.now()}`,
      authorName: trimmedName,
      rating: stars,
      text: trimmedComment,
      relativeTime: 'Agora mesmo',
      source: 'local',
    };

    const next = [newReview, ...localReviews];
    setLocalReviews(next);
    setStartIndex(0);
    try {
      window.localStorage.setItem(LOCAL_REVIEWS_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }

    setName('');
    setComment('');
    setStars(5);
    setFormError('');
    setFormOpen(false);
    setSubmittedNotice(true);
    window.setTimeout(() => setSubmittedNotice(false), 4500);
  };

  const displayRating =
    typeof placeInfo?.rating === 'number'
      ? placeInfo.rating.toFixed(1).replace('.', ',')
      : '5,0';
  const displayReviewCount =
    typeof placeInfo?.userRatingCount === 'number'
      ? placeInfo.userRatingCount
      : 16;

  const writeGoogleReviewUrl =
    placeInfo?.writeReviewURI || placeInfo?.googleMapsURI || MAPS_URL;

  // Build 4-card window for carousel display
  const visibleReviews: DisplayReview[] = [];
  if (totalCount > 0) {
    const countToShow = Math.min(visibleCount, totalCount);
    for (let i = 0; i < countToShow; i += 1) {
      visibleReviews.push(combinedReviews[(startIndex + i) % totalCount]);
    }
  }

  const promptSlotsNeeded = Math.max(0, visibleCount - visibleReviews.length);

  return (
    <section
      id="avaliacoes"
      className="relative isolate overflow-hidden border-b border-white/10 bg-[#06080C] py-20 sm:py-24"
    >
      {/* Ambient red & gold glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 left-1/2 -z-10 h-72 w-[560px] -translate-x-1/2 rounded-full bg-[#FACC15]/14 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1/4 -left-24 -z-10 h-80 w-80 rounded-full bg-[#EF4444]/14 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -right-24 -z-10 h-80 w-80 rounded-full bg-[#3B82F6]/12 blur-[110px]"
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
        {/* Bloco Central de Conversão (Google 5 Estrelas) */}
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <div
            className="inline-flex items-center justify-center gap-2 sm:gap-3"
            aria-label={`Nota ${displayRating} de 5 estrelas no Google`}
          >
            {[1, 2, 3, 4, 5].map((n) => (
              <Star
                key={n}
                className="h-9 w-9 fill-[#FACC15] text-[#FACC15] drop-shadow-[0_0_14px_rgba(250,204,21,0.75)] sm:h-11 sm:w-11"
                aria-hidden="true"
              />
            ))}
          </div>

          <p className="mt-5 text-xs font-bold tracking-[0.18em] uppercase text-[#F87171]">
            Sua Opinião Importa
          </p>

          <h2 className="mt-2 font-display text-3xl italic font-extrabold tracking-tight text-white sm:text-5xl [text-wrap:balance]">
            Avaliar{' '}
            <span className="text-[#FACC15] drop-shadow-[0_0_18px_rgba(250,204,21,0.45)]">
              Cinco Estrelas
            </span>{' '}
            no Google
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#D1D5DB] sm:text-base">
            Curtiu o visual? Tire uma foto do corte, da barba ou dos dois, deixe
            um comentário detalhado e dê cinco estrelas para apoiar o
            crescimento da Nati Barber!
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <a
              href={writeGoogleReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-google-gold min-h-[54px] text-sm sm:text-base whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15]"
            >
              <Star className="h-4 w-4 fill-[#111827] text-[#111827]" aria-hidden="true" />
              <span>Avaliar no Google Agora</span>
              <Star className="h-4 w-4 fill-[#111827] text-[#111827]" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setFormOpen((prev) => !prev)}
              className="btn-secondary min-h-[50px] !rounded-full !px-5 text-sm font-medium whitespace-nowrap"
            >
              <MessageSquarePlus className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Deixar comentário</span>
            </button>
          </div>

          <p className="mt-4 inline-flex items-center gap-2 text-xs text-[#9CA3AF]">
            <GoogleGIcon className="h-4 w-4" />
            <span className="font-semibold text-white tabular-nums">
              {displayRating} no Google
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{displayReviewCount} avaliações</span>
          </p>
        </ScrollReveal>

        {submittedNotice && (
          <div className="mt-6 rounded-xl border border-[#FACC15]/45 bg-[#FACC15]/10 px-4 py-3 text-center text-sm text-[#FEF08A]">
            Avaliação registrada neste navegador! Para publicar oficialmente no
            Google, clique em <strong>Avaliar no Google Agora</strong>.
          </div>
        )}

        {formOpen && (
          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-8 max-w-2xl rounded-2xl border border-[#EF4444]/55 bg-[#0F141C] p-6 sm:p-7"
          >
            <div className="flex items-center justify-between gap-4">
              <h3 className="font-display text-xl font-bold text-white">
                Escreva sua avaliação
              </h3>
              <button
                type="button"
                onClick={() => setFormOpen(false)}
                aria-label="Fechar formulário de avaliação"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/15 text-[#9CA3AF] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4">
              <span className="block text-xs font-medium text-[#9CA3AF]">
                Sua nota
              </span>
              <div className="mt-2 flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((value) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setStars(value)}
                    aria-label={`${value} estrelas`}
                    className="p-1 transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-[#FACC15]"
                  >
                    <Star
                      className={`h-6 w-6 ${
                        value <= stars
                          ? 'fill-[#FACC15] text-[#FACC15]'
                          : 'text-white/25'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4 space-y-4">
              <div>
                <label
                  htmlFor="review-name"
                  className="block text-xs font-medium text-[#9CA3AF]"
                >
                  Seu nome
                </label>
                <input
                  id="review-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ex.: Carlos M."
                  className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#06080C] px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-[#FACC15] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="review-comment"
                  className="block text-xs font-medium text-[#9CA3AF]"
                >
                  Comentário
                </label>
                <textarea
                  id="review-comment"
                  rows={3}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Conte como foi seu corte, barba ou atendimento..."
                  className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#06080C] px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-[#FACC15] focus:outline-none"
                />
              </div>
            </div>

            {formError && (
              <p className="mt-3 text-sm text-[#F87171]">{formError}</p>
            )}

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className="btn-google-gold min-h-[44px] !py-2.5 !px-6 text-sm"
              >
                Publicar avaliação
              </button>
              <a
                href={writeGoogleReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-medium text-[#60A5FA] hover:underline"
              >
                Ou avaliar diretamente no Google Maps
              </a>
            </div>
          </form>
        )}

        {/* Faixa de Avaliações — 4 Visíveis com setas < e > e auto-avanço */}
        <div
          className="mt-14"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={() => setIsPaused(false)}
        >
          <div className="relative flex items-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              disabled={totalCount <= 1}
              aria-label="Avaliação anterior"
              className="hidden sm:inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#EF4444]/55 bg-[#0F141C]/90 text-white transition-colors hover:border-[#FCA5A5] hover:bg-[#1C1216] disabled:opacity-35 disabled:pointer-events-none focus-visible:outline-2 focus-visible:outline-[#FACC15]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="w-full min-w-0">
              {loading && totalCount === 0 ? (
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {[0, 1, 2, 3].map((skeleton) => (
                    <div
                      key={skeleton}
                      className="h-56 animate-pulse rounded-2xl border border-[#EF4444]/30 bg-[#0F141C]"
                    />
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {visibleReviews.map((rev, idx) => (
                    <article
                      key={`${rev.id}-${idx}`}
                      className="review-glass-card flex min-h-[224px] flex-col justify-between rounded-2xl p-5"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-0.5 text-[#FACC15]">
                            {Array.from({
                              length: Math.max(1, Math.min(5, Math.round(rev.rating))),
                            }).map((_, sIdx) => (
                              <Star
                                key={sIdx}
                                className="h-4 w-4 fill-[#FACC15] text-[#FACC15]"
                                aria-hidden="true"
                              />
                            ))}
                          </span>
                          <GoogleGIcon className="h-4 w-4 shrink-0" />
                        </div>

                        <p className="mt-4 line-clamp-4 text-sm leading-relaxed text-[#E5E7EB]">
                          “{rev.text}”
                        </p>
                      </div>

                      <div className="mt-5 flex items-center justify-between gap-2 border-t border-white/10 pt-3">
                        <div className="flex min-w-0 items-center gap-1.5">
                          {rev.authorUri ? (
                            <a
                              href={rev.authorUri}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="truncate text-sm font-semibold text-white hover:text-[#FACC15]"
                            >
                              {rev.authorName}
                            </a>
                          ) : (
                            <span className="truncate text-sm font-semibold text-white">
                              {rev.authorName}
                            </span>
                          )}
                          <BadgeCheck
                            className={`h-4 w-4 shrink-0 ${
                              rev.source === 'google'
                                ? 'text-[#60A5FA]'
                                : 'text-[#FACC15]'
                            }`}
                            aria-hidden="true"
                          />
                        </div>
                        <span className="shrink-0 text-[11px] text-[#9CA3AF]">
                          {rev.source === 'google' ? rev.relativeTime : 'Visitante'}
                        </span>
                      </div>
                    </article>
                  ))}

                  {/* Slots de convite caso o Google retorne menos de 4 avaliações */}
                  {Array.from({ length: promptSlotsNeeded }).map((_, pIdx) => (
                    <a
                      key={`invite-${pIdx}`}
                      href={writeGoogleReviewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="review-glass-card flex min-h-[224px] flex-col items-center justify-center rounded-2xl p-6 text-center hover:border-[#FACC15]/75"
                    >
                      <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#FACC15]/45 bg-[#FACC15]/10 text-[#FACC15]">
                        {pIdx % 2 === 0 ? (
                          <Camera className="h-5 w-5" aria-hidden="true" />
                        ) : (
                          <Star className="h-5 w-5 fill-[#FACC15]" aria-hidden="true" />
                        )}
                      </span>
                      <p className="mt-4 font-display text-base font-bold text-white">
                        {pIdx % 2 === 0
                          ? 'Compartilhe sua foto'
                          : 'Avalie 5 estrelas'}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#9CA3AF]">
                        Mostre seu corte ou barba e deixe seu comentário no
                        Google Maps.
                      </p>
                    </a>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={handleNext}
              disabled={totalCount <= 1}
              aria-label="Próxima avaliação"
              className="hidden sm:inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#EF4444]/55 bg-[#0F141C]/90 text-white transition-colors hover:border-[#FCA5A5] hover:bg-[#1C1216] disabled:opacity-35 disabled:pointer-events-none focus-visible:outline-2 focus-visible:outline-[#FACC15]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Controles mobile + paginação */}
          <div className="mt-6 flex flex-col items-center gap-3">
            {totalCount > 1 && (
              <div className="flex items-center gap-2">
                {combinedReviews.map((item, idx) => (
                  <button
                    key={`dot-${item.id}`}
                    type="button"
                    onClick={() => setStartIndex(idx)}
                    aria-label={`Ir para avaliação ${idx + 1}`}
                    className={`h-2 rounded-full transition-all duration-200 ${
                      idx === startIndex
                        ? 'w-7 bg-[#FACC15] shadow-[0_0_10px_rgba(250,204,21,0.75)]'
                        : 'w-2 bg-white/25 hover:bg-white/50'
                    }`}
                  />
                ))}
              </div>
            )}

            <p className="text-xs text-[#9CA3AF] tabular-nums">
              {totalCount > 0
                ? `Avaliação ${startIndex + 1} de ${totalCount} exibidas · ${displayReviewCount} avaliações no Google`
                : `${displayReviewCount} avaliações no Google`}
            </p>

            {totalCount > 1 && (
              <div className="flex items-center gap-3 sm:hidden">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Avaliação anterior"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#EF4444]/55 bg-[#0F141C] text-white"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Próxima avaliação"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#EF4444]/55 bg-[#0F141C] text-white"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Fechamento de Autoridade — Por que escolher a Nati Barber? */}
        <ScrollReveal
          delayMs={220}
          className="mt-16 border-t border-[#EF4444]/25 pt-12"
        >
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
