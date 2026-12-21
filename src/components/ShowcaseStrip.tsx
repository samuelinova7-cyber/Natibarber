import { PARTNER_IMAGES } from '../data/barbershop';
import { ResilientImage } from './ResilientImage';

export function ShowcaseStrip() {
  return (
    <section
      aria-label="Destaques Nati Barber"
      className="relative border-b border-white/10 bg-[#06080C]"
    >
      <div
        aria-hidden="true"
        className="h-px w-full bg-gradient-to-r from-[#ef4444]/80 via-[#60a5fa]/70 to-[#ef4444]/80"
      />
      <div className="image-marquee-strip py-6 sm:py-8">
        <div className="image-marquee-track !w-[200%]">
          {[0, 1].map((dupIndex) => (
            <div
              key={dupIndex}
              aria-hidden={dupIndex === 1}
              className="flex w-1/2 shrink-0 items-center justify-around gap-12 px-8 sm:gap-24 sm:px-16 lg:gap-32"
            >
              {PARTNER_IMAGES.map((item) => (
                <div
                  key={`${dupIndex}-${item.id}`}
                  className="flex h-16 sm:h-20 md:h-24 shrink-0 items-center justify-center"
                >
                  <ResilientImage
                    src={item.src}
                    alt={item.alt}
                    fallbackLabel="Nati Barber"
                    className="h-full w-auto max-w-[200px] sm:max-w-[260px] object-contain drop-shadow-[0_4px_14px_rgba(0,0,0,0.5)] transition-transform duration-200 hover:scale-105"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
