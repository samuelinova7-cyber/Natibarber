import { useEffect, useState } from 'react';
import {
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useMap,
} from '@vis.gl/react-google-maps';
import {
  Check,
  Clock,
  Copy,
  Instagram,
  MapPin,
  MessageCircle,
  Navigation,
} from 'lucide-react';
import {
  ADDRESS_TEXT,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  MAPS_URL,
  PARTNER_IMAGES,
  PHONE_DISPLAY,
  buildWhatsAppUrl,
} from '../data/barbershop';
import { usePlaceData, type LatLngPoint } from '../context/PlaceDataContext';
import { ResilientImage } from './ResilientImage';
import { ScrollReveal } from './ScrollReveal';

const CURITIBA_VIEWPORT: LatLngPoint = {
  lat: -25.4284,
  lng: -49.2733,
};

function MapCameraFocus({
  target,
}: {
  target?: LatLngPoint;
}) {
  const map = useMap();

  useEffect(() => {
    if (!map || !target) return;
    map.panTo(target);
    map.setZoom(16);
  }, [map, target?.lat, target?.lng]);

  return null;
}

function BarbershopMarker({
  position,
  title,
  address,
  mapsUri,
}: {
  position: LatLngPoint;
  title: string;
  address: string;
  mapsUri: string;
}) {
  const [infoOpen, setInfoOpen] = useState(true);
  const [markerRef, marker] = useAdvancedMarkerRef();

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={position}
        title={title}
        onClick={() => setInfoOpen(true)}
      >
        <Pin
          background="#DC2626"
          borderColor="#FCA5A5"
          glyphColor="#FFFFFF"
          scale={1.25}
        />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={260}
          onCloseClick={() => setInfoOpen(false)}
        >
          <div className="p-1 text-[#0B0E14]">
            <p className="font-bold text-sm">{title}</p>
            <p className="mt-1 text-xs leading-snug text-[#374151]">{address}</p>
            <a
              href={mapsUri}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block text-xs font-semibold text-[#DC2626] underline"
            >
              Abrir rota no Google Maps
            </a>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

export function LocationFooterSection() {
  const [copied, setCopied] = useState(false);
  const { placeInfo, loading, error } = usePlaceData();
  const hasApiKey = Boolean(import.meta.env.VITE_GOOGLE_MAPS_API_KEY);

  const onlineBookingUrl = buildWhatsAppUrl(
    'Olá! Gostaria de agendar um horário na Nati Barber Barbearia.'
  );
  const hiringUrl = buildWhatsAppUrl(
    'Olá! Vi o anúncio no site e tenho interesse na vaga de barbeiro na Nati Barber Barbearia.'
  );

  const resolvedMapsUrl = placeInfo?.googleMapsURI || MAPS_URL;
  const resolvedAddress = placeInfo?.formattedAddress || ADDRESS_TEXT;
  const resolvedName = placeInfo?.displayName || 'Nati Barber Barbearia';

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(ADDRESS_TEXT);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <section
        id="localizacao"
        className="border-b border-white/10 bg-[#0A0D14] py-20 sm:py-24 overflow-hidden"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="max-w-2xl">
            <p className="text-sm font-medium text-[#60A5FA]">
              Visite a Barbearia
            </p>
            <h2 className="mt-2 font-display text-3xl italic font-extrabold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
              Horários, Localização e Contato
            </h2>
          </ScrollReveal>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <ScrollReveal direction="left" className="lg:col-span-5">
              <div className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#0F141C] p-7">
                <div>
                  <div className="flex items-center gap-2.5 text-sm font-semibold text-[#60A5FA]">
                    <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Horários de Atendimento</span>
                  </div>

                  <dl className="mt-6 divide-y divide-white/10 border-t border-b border-white/10 text-sm">
                    <div className="flex items-center justify-between gap-4 py-4">
                      <dt className="text-[#9CA3AF]">Segunda a Sexta</dt>
                      <dd className="font-medium text-white tabular-nums">
                        09h às 20h
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-4 py-4">
                      <dt className="text-[#9CA3AF]">Sábado</dt>
                      <dd className="font-medium text-white tabular-nums">
                        09h às 18h
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-6 space-y-3 text-sm">
                    <a
                      href={onlineBookingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2.5 text-[#E5E7EB] transition-colors hover:text-white"
                    >
                      <MessageCircle
                        className="h-4 w-4 shrink-0 text-[#EF4444]"
                        aria-hidden="true"
                      />
                      <span className="tabular-nums">
                        WhatsApp / Telefone: {PHONE_DISPLAY}
                      </span>
                    </a>

                    <a
                      href={INSTAGRAM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2.5 text-[#E5E7EB] transition-colors hover:text-white"
                    >
                      <Instagram
                        className="h-4 w-4 shrink-0 text-[#60A5FA]"
                        aria-hidden="true"
                      />
                      <span>Instagram: {INSTAGRAM_HANDLE}</span>
                    </a>
                  </div>
                </div>

                <div className="mt-8 border-t border-white/10 pt-6">
                  <div className="flex items-center gap-2.5 text-sm font-semibold text-[#60A5FA]">
                    <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Endereço</span>
                  </div>

                  <p className="mt-3 text-base font-medium leading-snug text-white">
                    {ADDRESS_TEXT}
                  </p>

                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="mt-3 inline-flex items-center gap-2 text-xs font-medium text-[#9CA3AF] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA]"
                  >
                    {copied ? (
                      <>
                        <Check
                          className="h-3.5 w-3.5 text-[#60A5FA]"
                          aria-hidden="true"
                        />
                        <span className="text-[#60A5FA]">Endereço copiado</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copiar endereço</span>
                      </>
                    )}
                  </button>

                  <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <a
                      href={resolvedMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary min-h-[46px] flex-1 !px-4 text-sm font-medium whitespace-nowrap"
                    >
                      <Navigation className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Como Chegar</span>
                    </a>

                    <a
                      href={onlineBookingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary min-h-[46px] flex-1 !px-4 text-sm font-semibold whitespace-nowrap"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Agendar On-line</span>
                    </a>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right" className="lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#0F141C] shadow-[0_18px_40px_rgba(0,0,0,0.45)]">
                <div className="relative h-[380px] w-full sm:h-[460px]">
                  {hasApiKey ? (
                    <GoogleMap
                      mapId="DEMO_MAP_ID"
                      internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                      defaultCenter={CURITIBA_VIEWPORT}
                      defaultZoom={11}
                      gestureHandling="greedy"
                      className="h-full w-full"
                    >
                      <MapCameraFocus target={placeInfo?.location} />
                      {placeInfo?.location && (
                        <BarbershopMarker
                          position={placeInfo.location}
                          title={resolvedName}
                          address={resolvedAddress}
                          mapsUri={resolvedMapsUrl}
                        />
                      )}
                    </GoogleMap>
                  ) : (
                    <div className="flex h-full flex-col items-center justify-center gap-4 bg-[#0B0F16] px-6 text-center">
                      <MapPin className="h-8 w-8 text-[#EF4444]" aria-hidden="true" />
                      <p className="max-w-sm text-sm text-[#D1D5DB]">
                        Mapa interativo indisponível no momento. Clique abaixo
                        para abrir o endereço diretamente no Google Maps.
                      </p>
                      <a
                        href={MAPS_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary text-sm"
                      >
                        Abrir no Google Maps
                      </a>
                    </div>
                  )}

                  {loading && !placeInfo?.location && (
                    <div className="pointer-events-none absolute top-3 left-3 rounded-lg border border-white/15 bg-[#06080C]/85 px-3 py-1.5 text-xs text-[#E5E7EB] backdrop-blur-md">
                      Localizando barbearia no mapa...
                    </div>
                  )}

                  {error && !placeInfo?.location && (
                    <div className="absolute bottom-3 left-3 right-3 rounded-lg border border-[#EF4444]/40 bg-[#06080C]/90 px-4 py-2.5 text-xs text-[#FCA5A5] backdrop-blur-md">
                      {error}
                    </div>
                  )}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <footer className="relative bg-[#06080C] py-12">
        <div
          aria-hidden="true"
          className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-[#ef4444] via-[#60a5fa]/70 to-transparent"
        />
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Imagens estáticas lado a lado no rodapé */}
          <div className="mb-10 flex flex-wrap items-center justify-center gap-8 sm:gap-12 rounded-2xl border border-white/10 bg-[#0F141C]/75 px-6 py-6">
            {PARTNER_IMAGES.map((item) => (
              <div
                key={item.id}
                className="flex h-16 sm:h-20 items-center justify-center"
              >
                <ResilientImage
                  src={item.src}
                  alt={item.alt}
                  fallbackLabel="Nati Barber"
                  className="h-full w-auto max-w-[200px] sm:max-w-[240px] object-contain drop-shadow-[0_4px_14px_rgba(0,0,0,0.45)]"
                />
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-white/10 bg-[#0F141C] px-5 py-4 text-sm text-[#9CA3AF] flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p>
              <span className="font-medium text-[#E5E7EB]">
                Estamos contratando barbeiro
              </span>{' '}
              — Requisitos: pontualidade, mínimo 1 ano de experiência, comissão
              escalável (Alto Boqueirão).
            </p>
            <a
              href={hiringUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-[#F87171] whitespace-nowrap shrink-0 hover:underline underline-offset-4"
            >
              Candidatar-se no WhatsApp
            </a>
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-6 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
            <div>
              <a
                href="#inicio"
                className="font-elegant text-xl italic font-bold tracking-tight text-white"
              >
                Nati Barber Barbearia
              </a>
              <p className="mt-1 text-xs text-[#9CA3AF]">
                Alto Boqueirão, Curitiba - PR
              </p>
            </div>

            <nav
              aria-label="Links rápidos do rodapé"
              className="flex flex-wrap items-center gap-6 text-sm text-[#9CA3AF]"
            >
              <a href="#inicio" className="hover:text-white transition-colors">
                Início
              </a>
              <a href="#planos" className="hover:text-white transition-colors">
                Planos
              </a>
              <a href="#servicos" className="hover:text-white transition-colors">
                Serviços
              </a>
              <a href="#avaliacoes" className="hover:text-white transition-colors">
                Avaliações
              </a>
              <a href="#faq" className="hover:text-white transition-colors">
                FAQ
              </a>
              <a href="#localizacao" className="hover:text-white transition-colors">
                Localização
              </a>
            </nav>
          </div>
        </div>
      </footer>
    </>
  );
}
