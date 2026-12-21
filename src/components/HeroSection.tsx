import { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, MessageCircle, Star } from 'lucide-react';
import { HERO_IMAGE, HERO_VIDEO_URL, buildWhatsAppUrl } from '../data/barbershop';
import { ResilientImage } from './ResilientImage';

export function HeroSection() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const enforceSlowPlayback = () => {
      video.defaultPlaybackRate = 0.5;
      video.playbackRate = 0.5;
    };

    enforceSlowPlayback();
    video.addEventListener('loadedmetadata', enforceSlowPlayback);
    video.addEventListener('play', enforceSlowPlayback);

    return () => {
      video.removeEventListener('loadedmetadata', enforceSlowPlayback);
      video.removeEventListener('play', enforceSlowPlayback);
    };
  }, []);

  const whatsappHref = buildWhatsAppUrl(
    'Olá! Gostaria de agendar um horário na Nati Barber Barbearia.'
  );

  return (
    <section
      id="inicio"
      className="hero flex items-center border-b border-white/10"
    >
      <div className="absolute inset-0">
        {!videoFailed ? (
          <video
            ref={videoRef}
            src={HERO_VIDEO_URL}
            poster={HERO_IMAGE}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
            onError={() => setVideoFailed(true)}
            className="h-full w-full object-cover object-center"
          />
        ) : (
          <ResilientImage
            src={HERO_IMAGE}
            alt="Ambiente moderno da Nati Barber Barbearia com iluminação hexagonal em LED"
            fallbackLabel="Nati Barber Barbearia"
            className="h-full w-full object-cover object-center"
          />
        )}
        <div
          aria-hidden="true"
          className="hero-overlay absolute inset-0"
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pt-40 pb-20 sm:px-6 sm:pt-44 sm:pb-24 lg:px-8">
        <div className="max-w-2xl">
          <a
            href="#avaliacoes"
            className="hero-badge mb-6 text-[#F3F4F6] transition-transform duration-150 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EF4444]"
          >
            <Star
              className="h-4 w-4 shrink-0 fill-[#EF4444] text-[#EF4444]"
              aria-hidden="true"
            />
            <span className="font-semibold tabular-nums">5,0 no Google</span>
            <span aria-hidden="true" className="text-white/35">
              ·
            </span>
            <span className="tabular-nums text-[#D1D5DB]">16 avaliações</span>
          </a>

          <h1 className="hero-title text-white [text-wrap:balance]">
            Estilo, precisão na tesoura e atendimento de excelência.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#D1D5DB] sm:text-lg">
            Sua barbearia de confiança no Alto Boqueirão, Curitiba. Agende seu
            horário ou assine nosso clube ilimitado.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary min-h-[50px] text-sm font-semibold whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EF4444]"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Agendar Horário no WhatsApp</span>
            </a>

            <a
              href="#planos"
              className="btn-secondary min-h-[50px] text-sm font-medium whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA]"
            >
              <span>Conhecer Planos Ilimitados</span>
              <ArrowDownRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
