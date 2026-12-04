export const CHRISTMAS_THEME = {
  enabled: true, // Troque para false para desativar todo o tema natalino de uma vez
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
  { href: '#moodboard', label: 'Nosso feed' },
  { href: '#gestao', label: 'Planos' },
  { href: '#producao', label: 'Portfólio' },
  { href: '#contato', label: 'Vamos conversar', isCta: true },
];

export const MANIFESTO_DATA = {
  eyebrow: 'Nosso Propósito',
  scriptMark: 'SofiM',
  sansMark: 'Social Media',
  text: 'A SofiM nasceu para quem já faz um trabalho de excelência fora das telas e quer ser reconhecido por ele também no digital. Unimos estratégia, criatividade e posicionamento para transformar redes sociais em uma ferramenta real de crescimento, com conteúdos que geram conexão, autoridade e clientes. Cada marca que acompanhamos é tratada com cuidado, do primeiro roteiro ao resultado.',
};

export const MOODBOARD_POSTS = [
  {
    src: '/imagem/brand/mood-1.jpg',
    alt: 'Bastidores criativos com notebook e café — Momentos do dia a dia que viram conteúdo',
    topLine: 'Momentos do dia a dia',
    scriptLine: 'que viram conteúdo',
    tag: 'Rotina real',
  },
  {
    src: '/imagem/brand/mood-2.jpg',
    alt: 'Xícara de café espresso — Energia para finalmente gravar conteúdo',
    topLine: 'Energia para',
    scriptLine: 'finalmente gravar',
    tag: 'Criatividade',
  },
  {
    src: '/imagem/brand/mood-3.jpg',
    alt: 'Sofia e Maria sorrindo juntas no espelho — Bastidores da SofiM',
    topLine: '5 segredos que não',
    scriptLine: 'contamos até agora…',
    tag: 'Nós duas',
  },
  {
    src: '/imagem/brand/mood-4.jpg',
    alt: 'Sofia em reunião de alinhamento e estratégia pelo Google Meet',
    topLine: 'Todo mundo passa',
    scriptLine: 'pelas mesmas dúvidas',
    tag: 'Briefing',
  },
  {
    src: '/imagem/brand/mood-5.jpg',
    alt: 'Mesa de trabalho de social media com luminária, vela e caderno de roteiros',
    topLine: 'Nossos indispensáveis',
    scriptLine: 'mesa de social media',
    tag: 'Planejamento',
  },
  {
    src: '/imagem/brand/mood-6.jpg',
    alt: 'Maria e Sofia refletidas em espelho orgânico — Jornada da SofiM',
    topLine: 'Se a gente tivesse desistido…',
    scriptLine: 'não estaríamos aqui',
    tag: 'Propósito',
  },
];

export const CLOSING_BANNER_DATA = {
  image: '/imagem/brand/cta-pronto.jpg',
  alt: 'Sofia gravando um bolo de casamento no celular durante cobertura de evento',
  scriptTitle: 'Pronto para começar?',
  subtitle: 'Conte pra gente sobre a sua marca — vamos construir seu posicionamento digital de perto.',
  ctaLabel: 'Falar com a Maria e a Sofia',
};

export const HERO_DATA = {
  scriptAccent: 'Presença digital com cuidado',
  titleLine1: 'Excelência fora das telas,',
  titleLine2: 'reconhecimento também no digital.',
  subtitle:
    'Unimos estratégia, criatividade e posicionamento para transformar redes sociais em uma ferramenta real de crescimento — feito de perto pela Maria e pela Sofia.',
  primaryCta: 'Conversar com a gente',
  secondaryCta: 'Ver nossos trabalhos',
  highlights: [
    {
      icon: 'heart',
      title: 'Feito por nós duas',
      description: 'Atendimento próximo, direto com a Maria e a Sofia',
    },
    {
      icon: 'sparkles',
      title: 'Estratégia + Estética',
      description: 'Calendário editorial, feed harmônico e Reels',
    },
    {
      icon: 'video',
      title: 'De perto na prática',
      description: 'Gravações no seu espaço e cobertura de eventos',
    },
  ],
};

export const FOUNDERS = {
  maria: {
    name: 'Maria',
    role: 'Estratégia & Comunicação',
    image: '/imagem/maria.jpg',
    alt: 'Maria, cofundadora da SofiM Social Media',
    bio: 'Formada em Ciências Biológicas e apaixonada por comunicação digital. Gosta de organizar ideias, ouvir a história de cada cliente e transformar tudo em conteúdo leve e claro.',
  },
  sofia: {
    name: 'Sofia',
    role: 'Criatividade & Olhar Visual',
    image: '/imagem/sofia.jpg',
    alt: 'Sofia, cofundadora da SofiM Social Media',
    bio: 'Estudante de Biomedicina e entusiasta de marketing e empreendedorismo. Ama direção criativa, tendências de vídeo e descobrir o jeito mais autêntico de mostrar cada trabalho.',
  },
  story: {
    eyebrow: 'Quem faz acontecer',
    title: 'Primas, amigas e parceiras de criação',
    paragraphs: [
      'A SofiM não é uma agência distante cheia de intermediários — somos nós duas, Maria e Sofia, colocando a mão na massa junto com você.',
      'Acreditamos que cada marca tem uma voz própria. Por isso, trabalhamos de perto: entendemos a sua rotina, planejamos com método e criamos conteúdos leves, bonitos e que têm a sua cara.',
    ],
    highlight:
      'Você foca no que ama fazer pelo seu cliente, e a gente cuida para que o seu perfil mostre todo o valor do seu trabalho.',
  },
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

export const FEATURED_SERVICE = {
  badge: 'Nosso xodó',
  title: 'Calendário Estratégico de Conteúdo',
  serviceKey: 'Calendário Estratégico',
  description:
    'Sabe quando você quer postar, mas trava sem saber o que falar? A gente monta o seu planejamento completo com leveza e propósito — para você ter constância, alcance e conteúdo que aproxima quem compra de você.',
  columns: [
    [
      'Conversa e briefing profundo sobre você e seu público',
      'Calendário semanal com temas pensados para o seu nicho',
      'Datas comemorativas que realmente fazem sentido para a sua marca',
      'Ganchos prontos + direcionamento claro do que gravar',
    ],
    [
      'Roteiros práticos para Cards e Reels',
      'Ideias de Stories naturais para o dia a dia',
      'Criação de cards harmônicos (Canva / Instagram)',
      'Edições para Reels e legendas que convidam à conversa',
    ],
  ],
};

export const PACKAGES = [
  {
    id: 'intermediario',
    name: 'Pacote Intermediário',
    serviceKey: 'Pacote Intermediário',
    tagline: 'Para manter o seu perfil ativo, bonito e com constância toda semana',
    featured: false,
    items: [
      'Criação de 2 cards estratégicos por semana',
      'Produção e edição de 2 vídeos (Reels) por semana',
      'Padronização visual do perfil e destaques',
      'Legendas pensadas para gerar engajamento',
    ],
    ctaLabel: 'Quero saber mais desse pacote',
  },
  {
    id: 'completo',
    name: 'Pacote Completo',
    serviceKey: 'Pacote Completo',
    badge: 'O mais escolhido',
    tagline: 'Acompanhamento de perto com nós duas para acelerar alcance e resultados',
    featured: true,
    items: [
      'Criação recorrente de cards sob medida para o seu objetivo',
      'Produção e edição recorrente de vídeos (Reels)',
      'Acompanhamento estratégico de alcance e posicionamento',
      'Padronização completa do perfil, bio e destaques',
      'Contato direto com a Maria e a Sofia pelo WhatsApp',
    ],
    ctaLabel: 'Quero o Pacote Completo',
  },
];

export const INDIVIDUAL_SERVICES = [
  'Edição de vídeo avulsa',
  'Criação de card / carrossel',
  'Pacote de 4 vídeos para Reels ou TikTok',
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
  { value: 'Calendário Estratégico', label: 'Calendário Estratégico de Conteúdo' },
  { value: 'Pacote Completo', label: 'Gestão de Redes — Pacote Completo' },
  { value: 'Pacote Intermediário', label: 'Gestão de Redes — Pacote Intermediário' },
  { value: 'Cobertura de Eventos', label: 'Cobertura de Eventos' },
  { value: 'Serviços Individuais', label: 'Serviços Avulsos (Reels / Cards)' },
];
