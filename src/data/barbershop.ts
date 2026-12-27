export const LOGO_URL =
  'https://res.cloudinary.com/kdbmsk8y/image/upload/v1797721464/WhatsApp_Image_2026-12-19_at_7.59.15_PM-Photoroom.png';
export const WHATSAPP_NUMBER = '5541995976405';
export const PHONE_DISPLAY = '+55 (41) 99597-6405';
export const INSTAGRAM_HANDLE = '@nataschabarber';
export const INSTAGRAM_URL = 'https://www.instagram.com/nataschabarber/';
export const ADDRESS_TEXT = 'R. Francisco Derosso, 5768 – Alto Boqueirão, Curitiba - PR, 81770-263';
export const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=R.+Francisco+Derosso,+5768+-+Alto+Boqueir%C3%A3o,+Curitiba+-+PR,+81770-263';

export const TICKER_ITEMS: { text: string; accent: 'red' | 'blue' }[] = [
  { text: '5,0 no Google (16 avaliações)', accent: 'red' },
  { text: 'Plano Corte Ilimitado: R$ 69,90/mês', accent: 'blue' },
  { text: 'Plano Barba Ilimitada: R$ 74,90/mês', accent: 'red' },
  { text: 'Plano Corte + Barba: R$ 134,90/mês', accent: 'blue' },
  { text: 'Seg a Sex: 09h às 20h · Sáb: 09h às 18h', accent: 'red' },
  { text: 'R. Francisco Derosso, 5768 – Alto Boqueirão, Curitiba', accent: 'blue' },
  { text: 'WhatsApp: +55 (41) 99597-6405', accent: 'red' },
  { text: 'Agendamento prévio obrigatório', accent: 'blue' },
];

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export interface SubscriptionPlan {
  id: string;
  titlePrefix: string;
  titleHighlight: string;
  name: string;
  billingLabel: string;
  description: string;
  features: string[];
  ctaLabel: string;
  priceInteger: string;
  priceCents: string;
  price: string;
  period: string;
  featuredLabel?: string;
  whatsappMessage: string;
}

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: 'corte',
    titlePrefix: 'Plano',
    titleHighlight: 'Corte',
    name: 'Corte',
    billingLabel: 'Faturamento mensal',
    description: 'Corte profissional com acabamento perfeito para manter o visual sempre alinhado.',
    features: [
      'Corte social, degradê ou na tesoura',
      'Cortes ilimitados durante todo o mês',
      'Acabamento limpo em cada atendimento',
      'Agendamento prévio pelo WhatsApp',
    ],
    ctaLabel: 'Assinar Corte',
    priceInteger: '69',
    priceCents: ',90',
    price: 'R$ 69,90',
    period: '/ mês',
    whatsappMessage:
      'Olá! Tenho interesse em assinar o Plano Corte (R$ 69,90/mês) na Nati Barber Barbearia.',
  },
  {
    id: 'barba',
    titlePrefix: 'Plano',
    titleHighlight: 'Barba',
    name: 'Barba',
    billingLabel: 'Faturamento mensal',
    description: 'Barba alinhada e estilo em dia com modelagem precisa na navalha.',
    features: [
      'Barba modelada e alinhada na navalha',
      'Atendimentos ilimitados durante o mês',
      'Contorno limpo e finalização caprichada',
      'Atendimento prioritário via WhatsApp',
    ],
    ctaLabel: 'Assinar agora',
    priceInteger: '74',
    priceCents: ',90',
    price: 'R$ 74,90',
    period: '/ mês',
    featuredLabel: 'MAIS ESCOLHIDO',
    whatsappMessage:
      'Olá! Tenho interesse em assinar o Plano Barba (R$ 74,90/mês) na Nati Barber Barbearia.',
  },
  {
    id: 'corte-barba',
    titlePrefix: 'Plano',
    titleHighlight: 'Corte + Barba',
    name: 'Corte + Barba',
    billingLabel: 'Faturamento mensal',
    description: 'O combo perfeito para um visual completo com economia real todo mês.',
    features: [
      'Corte e barba ilimitados no mês',
      'Precisão na tesoura e na navalha',
      'Economia real frente ao valor avulso',
      'Horário reservado sem espera na cadeira',
    ],
    ctaLabel: 'Contratar agora',
    priceInteger: '134',
    priceCents: ',90',
    price: 'R$ 134,90',
    period: '/ mês',
    whatsappMessage:
      'Olá! Tenho interesse em assinar o Plano Corte + Barba (R$ 134,90/mês) na Nati Barber Barbearia.',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'como-funciona-plano',
    question: 'Como funciona o Plano Mensal Ilimitado?',
    answer:
      'É uma assinatura mensal de valor fixo: você pode cortar o cabelo e/ou fazer a barba quantas vezes quiser durante o mês, conforme o plano escolhido (Corte, Barba ou Corte + Barba).',
  },
  {
    id: 'agendamento-previo',
    question: 'Preciso agendar horário mesmo sendo assinante?',
    answer:
      'Sim! O agendamento prévio é obrigatório para todos os atendimentos e assinantes. Isso garante pontualidade e evita espera na cadeira.',
  },
  {
    id: 'horarios-funcionamento',
    question: 'Quais são os dias e horários de atendimento?',
    answer:
      'Atendemos de Segunda a Sexta das 09h às 20h, e aos Sábados das 09h às 18h.',
  },
  {
    id: 'servicos-avulsos',
    question: 'Posso combinar mais de um serviço avulso no mesmo horário?',
    answer:
      'Com certeza! Na tabela de Serviços & Valores você pode selecionar tudo o que deseja (por exemplo, Corte + Sobrancelhas + Hidratação) e enviar a lista pronta direto pelo WhatsApp.',
  },
  {
    id: 'onde-fica',
    question: 'Onde fica a Nati Barber Barbearia?',
    answer:
      'Estamos na R. Francisco Derosso, 5768 – Alto Boqueirão, Curitiba - PR, 81770-263. Logo abaixo você encontra o mapa interativo com opção de traçar rota no Google Maps.',
  },
  {
    id: 'como-agendar',
    question: 'Como faço para agendar meu horário?',
    answer:
      'Basta clicar em qualquer botão de agendamento no site para chamar diretamente no nosso WhatsApp (+55 41 99597-6405) e escolher o melhor horário.',
  },
];

export const PLAN_RULES: string[] = [
  'Plano no formato de assinatura mensal',
  'Corte/barba ilimitado quantas vezes quiser no mês',
  'Agendamento prévio obrigatório',
];

export interface BarberService {
  id: string;
  name: string;
  description: string;
  priceValue: number;
  priceFormatted: string;
  featuredLabel?: string;
}

export const BARBER_SERVICES: BarberService[] = [
  {
    id: 'corte',
    name: 'Corte',
    description: 'Corte social, degradê ou na tesoura com acabamento limpo.',
    priceValue: 40,
    priceFormatted: 'R$ 40,00',
    featuredLabel: 'Mais Pedido',
  },
  {
    id: 'barba',
    name: 'Barba',
    description: 'Modelagem, alinhamento na navalha e finalização.',
    priceValue: 40,
    priceFormatted: 'R$ 40,00',
  },
  {
    id: 'raspar-maquina',
    name: 'Raspar cabelo em uma máquina',
    description: 'Raspagem uniforme em uma altura com acabamento.',
    priceValue: 30,
    priceFormatted: 'R$ 30,00',
  },
  {
    id: 'acabamento',
    name: 'Acabamento / Pezinho',
    description: 'Contorno da nuca, costeletas e linha frontal.',
    priceValue: 20,
    priceFormatted: 'R$ 20,00',
  },
  {
    id: 'depilacao',
    name: 'Depilação nariz ou orelha',
    description: 'Remoção precisa e higiênica para visual sempre limpo.',
    priceValue: 20,
    priceFormatted: 'R$ 20,00',
  },
  {
    id: 'hidratacao',
    name: 'Hidratação',
    description: 'Tratamento capilar para maciez e brilho dos fios.',
    priceValue: 20,
    priceFormatted: 'R$ 20,00',
  },
  {
    id: 'sobrancelhas',
    name: 'Sobrancelhas na navalha',
    description: 'Limpeza e alinhamento natural com precisão.',
    priceValue: 15,
    priceFormatted: 'R$ 15,00',
  },
];

export const BARBER_DIFFERENTIALS = [
  {
    index: '01',
    title: 'Especialista em tesoura',
    description:
      'Domínio técnico para cortes sociais, texturizados e acabamento natural com caimento sob medida.',
  },
  {
    index: '02',
    title: 'Expert em atendimento ao cliente',
    description:
      'Escuta atenta, pontualidade e cuidado em cada detalhe para garantir confiança em toda visita.',
  },
  {
    index: '03',
    title: 'Ambiente climatizado, moderno e aconchegante',
    description:
      'Estrutura pensada para o seu conforto no Alto Boqueirão, com iluminação em LED hexagonal e espaço acolhedor.',
  },
];

export const GALLERY_ITEMS = [
  {
    id: 'corte-tesoura',
    src: '/src/assets/images/gallery_scissor_cut_1797543958325.jpg',
    alt: 'Execução de corte masculino com precisão na tesoura na Nati Barber Barbearia',
    caption: 'Corte na tesoura & acabamento limpo',
  },
  {
    id: 'barba-navalha',
    src: '/src/assets/images/gallery_beard_grooming_1797543958814.jpg',
    alt: 'Alinhamento de barba na navalha com precisão e cuidado na Nati Barber Barbearia',
    caption: 'Desenho e alinhamento de barba na navalha',
  },
  {
    id: 'ambiente-barbearia',
    src: '/src/assets/images/gallery_lounge_interior_1797543958843.jpg',
    alt: 'Ambiente climatizado e moderno da Nati Barber Barbearia com iluminação hexagonal em LED',
    caption: 'Ambiente climatizado no Alto Boqueirão',
  },
];

export const HERO_IMAGE = '/src/assets/images/hero_barbershop_hex_led_1797543957140.jpg';
export const HERO_VIDEO_URL =
  'https://res.cloudinary.com/kdbmsk8y/video/upload/v1797723709/Camera_moving_toward_chair_8355ed5e.mp4';
export const NATASCHA_PORTRAIT =
  'https://res.cloudinary.com/kdbmsk8y/image/upload/v1797723704/WhatsApp_Image_2026-12-19_at_8.40.49_PM.jpg';

export const PARTNER_IMAGES = [
  {
    id: 'strip-1',
    src: 'https://res.cloudinary.com/kdbmsk8y/image/upload/v1797727559/WhatsApp_Image_2026-12-19_at_9.39.39_PM.png',
    alt: 'Selo e identidade visual Nati Barber Barbearia 1',
  },
  {
    id: 'strip-2',
    src: 'https://res.cloudinary.com/kdbmsk8y/image/upload/v1797727557/WhatsApp_Image_2026-12-19_at_9.39.39_PM_1.png',
    alt: 'Selo e identidade visual Nati Barber Barbearia 2',
  },
  {
    id: 'strip-3',
    src: 'https://res.cloudinary.com/kdbmsk8y/image/upload/v1797727556/WhatsApp_Image_2026-12-19_at_9.39.40_PM.png',
    alt: 'Selo e identidade visual Nati Barber Barbearia 3',
  },
];
