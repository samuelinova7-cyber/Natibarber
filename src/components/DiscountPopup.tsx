import { useEffect, useState, type FormEvent } from 'react';
import { Check, Copy, Gift, MessageCircle, X } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/barbershop';

const COUPON_CODE = 'NATI10';
const SESSION_SHOWN_KEY = 'nati_popup_shown_session_v1';
const SAVED_LEAD_KEY = 'nati_barber_discount_lead_v1';

interface SavedLead {
  nome: string;
  telefone: string;
  email: string;
  coupon: string;
  savedAt: string;
}

function formatPhoneBR(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export function DiscountPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [nome, setNome] = useState('');
  const [telefone, setTelefone] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submittedLead, setSubmittedLead] = useState<SavedLead | null>(null);
  const [copied, setCopied] = useState(false);

  // Restore saved lead if the visitor already claimed the coupon
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(SAVED_LEAD_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SavedLead;
        if (parsed?.coupon && parsed?.nome) {
          setSubmittedLead(parsed);
        }
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  // Polite open after >= 12s dwell + user scroll interaction (once per session)
  useEffect(() => {
    let alreadyShown = false;
    try {
      alreadyShown = window.sessionStorage.getItem(SESSION_SHOWN_KEY) === '1';
    } catch {
      alreadyShown = false;
    }
    if (alreadyShown) return;

    let interacted = false;
    let timerDone = false;

    const tryOpen = () => {
      if (!interacted || !timerDone) return;
      try {
        if (window.sessionStorage.getItem(SESSION_SHOWN_KEY) === '1') return;
        window.sessionStorage.setItem(SESSION_SHOWN_KEY, '1');
      } catch {
        // Ignore storage errors
      }
      setIsOpen(true);
      cleanup();
    };

    const onInteract = () => {
      interacted = true;
      tryOpen();
    };

    const timer = window.setTimeout(() => {
      timerDone = true;
      tryOpen();
    }, 12000);

    const cleanup = () => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', onInteract);
      window.removeEventListener('pointerdown', onInteract);
    };

    window.addEventListener('scroll', onInteract, { passive: true, once: true });
    window.addEventListener('pointerdown', onInteract, { passive: true, once: true });

    return cleanup;
  }, []);

  // Close with Escape key
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const handleClose = () => {
    setIsOpen(false);
    try {
      window.sessionStorage.setItem(SESSION_SHOWN_KEY, '1');
    } catch {
      // Ignore storage errors
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedNome = nome.trim();
    const digitsTelefone = telefone.replace(/\D/g, '');
    const trimmedEmail = email.trim();

    if (trimmedNome.length < 2) {
      setError('Por favor, informe seu nome completo.');
      return;
    }
    if (digitsTelefone.length < 10) {
      setError('Por favor, informe um WhatsApp / telefone válido com DDD.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Por favor, informe um e-mail válido.');
      return;
    }

    const lead: SavedLead = {
      nome: trimmedNome,
      telefone: telefone.trim(),
      email: trimmedEmail,
      coupon: COUPON_CODE,
      savedAt: new Date().toISOString(),
    };

    try {
      window.localStorage.setItem(SAVED_LEAD_KEY, JSON.stringify(lead));
    } catch {
      // Ignore storage errors
    }

    setError('');
    setSubmittedLead(lead);
  };

  const handleCopyCoupon = async () => {
    try {
      await navigator.clipboard.writeText(COUPON_CODE);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const whatsappClaimUrl = buildWhatsAppUrl(
    `Olá! Acabei de resgatar meu cupom ${COUPON_CODE} (10% OFF) no site da Nati Barber Barbearia.${
      submittedLead ? ` Meu nome é ${submittedLead.nome}.` : ''
    }`
  );

  return (
    <>
      {/* Botão flutuante discreto para abrir a oferta a qualquer momento */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="nati-offer-fab focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFBE2E]"
        aria-label="Abrir oferta especial de 10% OFF"
      >
        <Gift className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>10% OFF</span>
      </button>

      {/* Modal de Captura */}
      <div
        id="natiCaptureModal"
        className={`nati-modal-backdrop ${isOpen ? 'is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="natiModalTitle"
        aria-hidden={!isOpen}
        onClick={(e) => {
          if (e.target === e.currentTarget) handleClose();
        }}
      >
        <div className="nati-modal">
          <button
            type="button"
            className="nati-close-btn focus-visible:outline-2 focus-visible:outline-[#FFBE2E]"
            onClick={handleClose}
            aria-label="Fechar pop-up"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>

          {!submittedLead ? (
            <div>
              <div className="mb-5 text-center">
                <div className="nati-badge">Oferta Especial</div>
                <div className="nati-offer-highlight">GANHE 10% OFF!</div>
                <h2
                  id="natiModalTitle"
                  className="font-display text-lg font-extrabold tracking-[0.06em] uppercase text-white mb-2"
                >
                  Resgate seu desconto
                </h2>
                <p className="text-sm leading-relaxed text-[#B8B8C2]">
                  Cadastre seus dados e desbloqueie 10% de desconto em qualquer
                  produto.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="flex flex-col gap-3.5" noValidate>
                <div className="nati-field flex flex-col gap-1.5">
                  <label
                    htmlFor="natiNome"
                    className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#F3F3F7]"
                  >
                    Seu Nome
                  </label>
                  <input
                    id="natiNome"
                    name="nome"
                    type="text"
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    placeholder="Digite seu nome completo"
                    autoComplete="name"
                    required
                  />
                </div>

                <div className="nati-field flex flex-col gap-1.5">
                  <label
                    htmlFor="natiTelefone"
                    className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#F3F3F7]"
                  >
                    WhatsApp / Telefone
                  </label>
                  <input
                    id="natiTelefone"
                    name="telefone"
                    type="tel"
                    value={telefone}
                    onChange={(e) => setTelefone(formatPhoneBR(e.target.value))}
                    placeholder="(41) 99999-9999"
                    autoComplete="tel"
                    required
                  />
                </div>

                <div className="nati-field flex flex-col gap-1.5">
                  <label
                    htmlFor="natiEmail"
                    className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#F3F3F7]"
                  >
                    E-mail mais utilizado
                  </label>
                  <input
                    id="natiEmail"
                    name="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Digite seu melhor e-mail"
                    autoComplete="email"
                    required
                  />
                </div>

                <div
                  className="min-h-[18px] text-center text-xs text-[#FF6B6B]"
                  aria-live="polite"
                >
                  {error}
                </div>

                <button type="submit" className="nati-submit-btn">
                  Resgatar meu desconto
                </button>
              </form>

              <p className="mt-3.5 text-center text-xs text-[#8F8F9D]">
                Seus dados estão protegidos. Sem spam — apenas sua oferta
                especial.
              </p>
            </div>
          ) : (
            <div className="py-2 text-center">
              <div className="nati-badge">Desconto Liberado</div>
              <div className="nati-offer-highlight">PARABÉNS!</div>
              <h2
                id="natiModalTitle"
                className="font-display text-lg font-extrabold tracking-[0.04em] uppercase text-white"
              >
                {submittedLead.nome}, seu cupom está pronto
              </h2>
              <p className="mt-2 text-sm text-[#B8B8C2]">
                Apresente o código abaixo na Nati Barber Barbearia para garantir
                seus 10% OFF:
              </p>

              <div className="nati-coupon-box">{submittedLead.coupon}</div>

              <div className="flex flex-col gap-3">
                <button
                  type="button"
                  onClick={handleCopyCoupon}
                  className="nati-submit-btn !mt-0 inline-flex items-center justify-center gap-2"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>Cupom copiado!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Copiar cupom</span>
                    </>
                  )}
                </button>

                <a
                  href={whatsappClaimUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nati-secondary-btn inline-flex items-center justify-center gap-2 text-sm"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Enviar cupom no WhatsApp</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
