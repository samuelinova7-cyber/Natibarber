import { useEffect, useState } from 'react';
import { Calendar, Menu, X } from 'lucide-react';
import { LOGO_URL, TICKER_ITEMS, buildWhatsAppUrl } from '../data/barbershop';
import { ResilientImage } from './ResilientImage';

const NAV_LINKS = [
  { href: '#inicio', id: 'inicio', label: 'Início' },
  { href: '#planos', id: 'planos', label: 'Planos' },
  { href: '#servicos', id: 'servicos', label: 'Serviços' },
  { href: '#avaliacoes', id: 'avaliacoes', label: 'Avaliações' },
  { href: '#faq', id: 'faq', label: 'FAQ' },
  { href: '#localizacao', id: 'localizacao', label: 'Localização' },
];

export function Navbar({ quotaBannerVisible = false }: { quotaBannerVisible?: boolean }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeId, setActiveId] = useState('inicio');

  useEffect(() => {
    const updateProgress = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / docHeight)));
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  useEffect(() => {
    const elements = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const bookingUrl = buildWhatsAppUrl(
    'Olá! Gostaria de agendar um horário na Nati Barber Barbearia.'
  );

  return (
    <header
      className={`fixed left-0 right-0 z-40 transition-transform duration-200 ${
        quotaBannerVisible ? 'top-10' : 'top-0'
      }`}
    >
      <div className="topbar gap-4 md:gap-6">
        <a
          href="#inicio"
          className="flex items-center gap-3 md:gap-4 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#60A5FA]"
        >
          <span className="brand-logo-wrap">
            <span className="brand-logo-frame">
              <ResilientImage
                src={LOGO_URL}
                alt="Logo Nati Barber Barbearia"
                fallbackLabel="NB"
                className="brand-logo-img"
              />
            </span>
            <span className="brand-logo-reflection" aria-hidden="true" />
          </span>

          <span className="brand-wordmark text-[1.45rem] sm:text-[1.75rem] md:text-[2rem] leading-none whitespace-nowrap">
            Nati Barber
          </span>
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center gap-2.5"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`nav-glass-btn focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA] ${
                activeId === link.id ? 'is-active' : ''
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href={bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary hidden sm:inline-flex !rounded-full !py-2.5 !px-5 text-sm whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EF4444]"
          >
            <Calendar className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Agendar Horário</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            className="nav-glass-btn !p-0 h-11 w-11 lg:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Faixa informativa colada ao cabeçalho com luzes vermelhas e azuis */}
      <div
        className="info-ticker"
        role="region"
        aria-label="Informações da barbearia"
      >
        <div className="info-ticker-track">
          {[0, 1].map((dupIndex) => (
            <div
              key={dupIndex}
              aria-hidden={dupIndex === 1}
              className="flex items-center shrink-0"
            >
              {TICKER_ITEMS.map((item, idx) => (
                <div
                  key={`${dupIndex}-${idx}`}
                  className="flex items-center shrink-0 whitespace-nowrap"
                >
                  <span className="text-[12px] sm:text-[13px] font-medium tracking-wide text-[#F3F4F6]">
                    {item.text}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`mx-5 h-1.5 w-1.5 rounded-full shrink-0 ${
                      item.accent === 'red'
                        ? 'bg-[#EF4444] shadow-[0_0_8px_#EF4444,0_0_14px_#EF4444]'
                        : 'bg-[#60A5FA] shadow-[0_0_8px_#60A5FA,0_0_14px_#60A5FA]'
                    }`}
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Barra luminosa de progresso de scroll */}
      <div className="h-[2px] w-full bg-white/5 overflow-hidden" aria-hidden="true">
        <div
          className="scroll-progress-bar h-full w-full"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="border-b border-white/10 bg-[#06080C]/95 px-4 py-4 backdrop-blur-md lg:hidden"
        >
          <nav className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`nav-glass-btn min-h-[44px] w-full !justify-start text-base ${
                  activeId === link.id ? 'is-active' : ''
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href={bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="btn-primary mt-2 min-h-[44px] w-full !rounded-full text-sm"
            >
              <Calendar className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Agendar Horário no WhatsApp</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
