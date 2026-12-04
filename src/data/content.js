export const SITE_FEATURES = {
  showVideos: false, // Troque para true quando quiser reativar Produção de Vídeos e Cobertura de Eventos
};

export const CHRISTMAS_THEME = {
  enabled: false, // Troque para true se quiser reativar o tema natalino
  ribbonText: 'Agenda de Natal & Fim de Ano aberta — Garanta seus Reels e coberturas de dezembro',
  ribbonCta: 'Reservar data',
};

export const BRAND = {
  name: 'SofiM',
  fullName: 'SofiM — Social Media por Sofia & Maria',
  handle: '@sofim.socialmedia',
  instagramUrl: 'https://www.instagram.com/sofim.socialmedia',
  email: 'sofim.socialmedia@gmail.com',
  googleScriptUrl:
    'https://script.google.com/macros/s/AKfycbyL7sKsAUs4WvqckXdN10tSHUPuB7DfGKoMyjndoMW5agtzjUCJXPKzvQQQrLZXqyakbg/exec',
  contacts: {
    maria: {
      name: 'Maria',
      phoneDisplay: '+55 (73) 98151-0026',
      whatsappNumber: '5573981510026',
    },
    sofia: {
      name: 'Sofia',
      phoneDisplay: '+55 (73) 99821-4238',
      whatsappNumber: '5573998214238',
    },
  },
};

export function buildWhatsAppUrl(number, message) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export const NAV_LINKS = [
  { href: '#hero', label: 'Início' },
  { href: '#quem-somos', label: 'A gente' },
  { href: '#gestao', label: 'Pacotes' },
  { href: '#diagnostico', label: 'Diagnóstico' },
  ...(SITE_FEATURES.showVideos
    ? [{ href: '#producao', label: 'Portfólio' }]
    : [{ href: '#servicos-intro', label: 'Bastidores' }]),
  { href: '#contato', label: 'Vamos conversar', isCta: true },
];

export const HERO_DATA = {
  scriptAccent: 'Presença digital com cuidado',
  titleLine1: 'Excelência fora das telas,',
  titleLine2: 'reconhecimento também no digital.',
  subtitle:
    'Estratégia, criatividade e posicionamento que transformam redes sociais em conexão, autoridade e clientes.',
  primaryCta: 'Conversar com a gente',
  secondaryCta: 'Ver nossos trabalhos',
};

export const CLOSING_BANNER_DATA = {
  image: '/imagem/brand/cta-pronto.jpg',
  alt: 'Sofia gravando um bolo de casamento no celular durante cobertura de evento',
  scriptTitle: 'Pronto para começar?',
  subtitle: 'Conte pra gente sobre a sua marca — vamos construir seu posicionamento digital de perto.',
  ctaLabel: 'Falar com a Maria e a Sofia',
};

export const BASTIDORES_PHOTOS = [
  {
    src: '/imagem/servico-1.jpg',
    alt: 'Gravação de vídeo profissional em consultório médico',
    caption: 'Gravação no seu espaço',
    width: 338,
    height: 339,
    className: 'img-1',
  },
  {
    src: '/imagem/servico-2.jpg',
    alt: 'Feed harmonizado e estratégico no Instagram para escritório de advocacia',
    caption: 'Feed com identidade',
    width: 342,
    height: 336,
    className: 'img-2',
  },
  {
    src: '/imagem/servico-3.jpg',
    alt: 'Maria e Sofia nos bastidores de uma cobertura de evento noturno',
    caption: 'Nós duas nos bastidores',
    width: 335,
    height: 330,
    className: 'img-3',
  },
  {
    src: '/imagem/servico-4.jpg',
    alt: 'Produção de Reel e entrevista em evento gastronômico',
    caption: 'Reels & cobertura real',
    width: 291,
    height: 362,
    className: 'img-4',
  },
];

export const PLANS = [
  {
    id: 'movimento',
    icon: 'compass',
    eyebrow: 'Para começar no digital',
    name: 'Movimento',
    serviceKey: 'Pacote Movimento',
    tagline: 'Para quem quer começar e ainda não sabe por onde',
    featured: false,
    priceFidelity: '600',
    priceNoFidelity: '750',
    savings: 'Economize R$ 150/mês',
    items: [
      'Briefing',
      'Planejamento estratégico',
      'Produção de 5 conteúdos',
      'Suporte no WhatsApp',
    ],
    bonus: 'Padronização do perfil',
    ctaLabel: 'Quero o Movimento',
  },
  {
    id: 'conecta',
    icon: 'video',
    eyebrow: 'Presença com estratégia',
    name: 'Conecta',
    serviceKey: 'Pacote Conecta',
    tagline: 'Para ganhar segurança e afinidade com a gravação',
    featured: false,
    priceFidelity: '800',
    priceNoFidelity: '1.000',
    savings: 'Economize R$ 200/mês',
    items: [
      'Briefing',
      'Planejamento estratégico',
      'Produção de 8 conteúdos',
      'Padronização do perfil',
      'Suporte no WhatsApp',
    ],
    bonus: 'Estratégia de stories',
    ctaLabel: 'Quero o Conecta',
  },
  {
    id: 'crescimento',
    icon: 'sparkles',
    eyebrow: 'Gestão das redes sociais',
    badge: 'Mais completo',
    name: 'Crescimento',
    serviceKey: 'Pacote Crescimento',
    tagline: 'Gestão completa para escalar autoridade e resultados',
    featured: true,
    priceFidelity: '1.500',
    priceNoFidelity: '1.750',
    savings: 'Economize R$ 250/mês',
    items: [
      'Reunião introdutória de Onboarding',
      'Briefing e estratégia completa do perfil',
      'Calendário estratégico mensal',
      'Produção de no mínimo 12 conteúdos',
      'Site de aprovação de carrosséis',
      'Padronização do perfil',
      'Gestão e publicação no Instagram',
      'Estratégia de stories',
      'Análise mensal de métricas e relatório',
      'Reuniões de alinhamento e suporte no WhatsApp',
    ],
    bonus: 'Automatização',
    ctaLabel: 'Quero o Crescimento',
  },
];

export const INDIVIDUAL_SERVICES = [
  {
    name: 'Edição de vídeo',
    serviceKey: 'Serviços Individuais',
  },
  {
    name: 'Criação de card',
    serviceKey: 'Serviços Individuais',
  },
  {
    name: 'Pacote 4 vídeos (Reels / TikTok)',
    serviceKey: 'Serviços Individuais',
  },
  {
    name: 'Calendário estratégico',
    serviceKey: 'Calendário Estratégico',
  },
];

export const STRATEGY_PILLARS = [
  {
    id: 'marca',
    type: 'circle',
    tabLabel: 'Seu trabalho',
    title: 'O seu trabalho',
    items: [
      'Escutamos o que faz o seu serviço ou produto ser único de verdade.',
      'Traduzimos o seu conhecimento em posts claros, sem termos complicados.',
      'Deixamos o seu perfil harmônico e profissional para passar confiança no primeiro olhar.',
    ],
  },
  {
    id: 'conteudo',
    type: 'center',
    tabLabel: 'Conteúdo',
    title: '← Conteúdo →',
    description:
      'É a ponte natural entre o cuidado que você coloca no seu trabalho e as pessoas que estão procurando exatamente por ele.',
  },
  {
    id: 'publico',
    type: 'circle',
    tabLabel: 'Público',
    title: 'Quem te acompanha',
    items: [
      'Qual é a principal dúvida ou dor que essa pessoa quer resolver?',
      'Que tipo de vídeo e post prende a atenção dela no dia a dia?',
      'O que ela precisa enxergar no seu perfil para se sentir segura em te chamar?',
      'Qual é a solução real que você entrega na prática?',
    ],
  },
];

export const REELS_PORTFOLIO = [
  {
    id: '1141148838',
    title: 'Portfólio SofiM — Produção e edição de Reel 1',
    tag: 'Ritmo & narrativa',
  },
  {
    id: '1141147633',
    title: 'Portfólio SofiM — Produção e edição de Reel 2',
    tag: 'Autoridade & proximidade',
  },
  {
    id: '1141153057',
    title: 'Portfólio SofiM — Produção e edição de Reel 3',
    tag: 'Edição dinâmica',
  },
];

export const EVENTS_PORTFOLIO = [
  {
    id: '1141144546',
    title: 'Portfólio SofiM — Cobertura de evento 1',
    tag: 'Melhores momentos',
  },
  {
    id: '1141150081',
    title: 'Portfólio SofiM — Cobertura de evento 2',
    tag: 'Bastidores & energia',
  },
];

export const SERVICE_OPTIONS = [
  { value: 'Pacote Movimento', label: 'Pacote Movimento (a partir de R$ 600/mês)' },
  { value: 'Pacote Conecta', label: 'Pacote Conecta (a partir de R$ 800/mês)' },
  { value: 'Pacote Crescimento', label: 'Pacote Crescimento (a partir de R$ 1.500/mês)' },
  { value: 'Calendário Estratégico', label: 'Calendário Estratégico Avulso' },
  { value: 'Cobertura de Eventos', label: 'Cobertura de Eventos' },
  { value: 'Serviços Individuais', label: 'Serviços Individuais (Vídeo / Card / 4 Reels)' },
];
