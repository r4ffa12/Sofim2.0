import { ArrowDown } from 'lucide-react';
import '../styles/fundadoras.css';

const FOUNDERS = [
  {
    id: 'sofia',
    badge: 'Estratégia & Comunicação',
    name: 'Sofia Fraife',
    handle: '@sofiafraife_',
    instagramUrl: 'https://instagram.com/sofiafraife_',
    role: 'Co-fundadora • Estratégia & Comunicação',
    quote:
      '“Quando sua comunicação tem clareza e estratégia, o cliente certo reconhece o seu valor antes mesmo da primeira consulta.”',
    bio: 'Responsável pela arquitetura estratégica, comunicação de marca, identidade verbal e planejamento editorial para traduzir a excelência técnica em autoridade clara.',
  },
  {
    id: 'maria',
    badge: 'Reels & Audiovisual',
    name: 'Maria Dias',
    handle: '@maaria_dias',
    instagramUrl: 'https://instagram.com/maaria_dias',
    role: 'Co-fundadora • Reels, Roteiros & Produção Audiovisual',
    quote:
      '“Um bom Reels não é só estética: é movimento, naturalidade e narrativa visual que criam conexão real na frente das câmeras.”',
    bio: 'À frente dos Reels, roteiros dinâmicos de vídeo, direção de gravação, enquadramento e narrativa audiovisual para trazer leveza, retenção e autenticidade ao perfil.',
  },
];

function FourPointStar({ className = '' }) {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" className={className} aria-hidden="true">
      <path d="M16 1C17.2 10.6 21.4 14.8 31 16C21.4 17.2 17.2 21.4 16 31C14.8 21.4 10.6 17.2 1 16C10.6 14.8 14.8 10.6 16 1Z" />
    </svg>
  );
}

function SparkleBurst({ className = '' }) {
  return (
    <svg viewBox="0 0 28 28" fill="currentColor" className={className} aria-hidden="true">
      <path d="M14 0L15.8 9.6L23.9 4.1L18.4 12.2L28 14L18.4 15.8L23.9 23.9L15.8 18.4L14 28L12.2 18.4L4.1 23.9L9.6 15.8L0 14L9.6 12.2L4.1 4.1L12.2 9.6L14 0Z" />
    </svg>
  );
}

function BrandPointer({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M5 3L19 10.5L12.5 12.8L10.2 19.3L5 3Z"
        fill="#F7F5F1"
        stroke="#3A3836"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      className="founder-ig-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

export default function ApresentacaoFundadoras({
  fotoInicial = '/imagem/s-e-m.jpg',
}) {
  const sofia = FOUNDERS[0];
  const maria = FOUNDERS[1];

  return (
    <section id="quem-somos" className="section fundadoras-section">
      <div className="fundadoras-wrapper">
        {/* Cabeçalho Centralizado */}
        <div className="fundadoras-header animate-on-scroll">
          <span className="fundadoras-eyebrow">Quem está por trás da SofiM</span>
          <h2 className="fundadoras-script-title">Duas mentes, um mesmo olhar</h2>
          <p className="fundadoras-subtitle">
            Você não fala com robôs nem com atendimento impessoal. Toda a estratégia, comunicação e
            produção dos Reels passam diretamente pelas mãos da Sofia e da Maria.
          </p>
        </div>

        {/* Composição Central: Balão Sofia (Esq.) + Foto no Arco (Centro) + Balão Maria (Dir.) */}
        <div className="fundadoras-grid">
          {/* Balão Esquerda: Sofia Fraife */}
          <article className="founder-bubble bubble-sofia animate-on-scroll">
            <div className="bubble-tail tail-right" aria-hidden="true" />

            <div className="bubble-top">
              <span className="bubble-badge badge-light">
                <FourPointStar className="badge-star" />
                <span>{sofia.badge}</span>
              </span>

              <a
                href={sofia.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bubble-handle"
              >
                <InstagramIcon />
                <span>{sofia.handle}</span>
              </a>
            </div>

            <h3 className="bubble-name">{sofia.name}</h3>
            <p className="bubble-role">{sofia.role}</p>

            <blockquote className="bubble-quote">{sofia.quote}</blockquote>
            <p className="bubble-bio">{sofia.bio}</p>
          </article>

          {/* Centro: Foto das Duas Juntas no Arco Arquitetônico */}
          <div className="fundadoras-center animate-on-scroll">
            <FourPointStar className="arch-deco-star" />
            <SparkleBurst className="arch-deco-burst" />

            <div className="arch-stage">
              <div className="arch-outer-outline" aria-hidden="true" />

              <div className="arch-photo-box">
                <img
                  src={fotoInicial}
                  alt="Sofia Fraife (à esquerda) e Maria Dias (à direita) juntas na SofiM"
                  width="800"
                  height="1000"
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <div className="arch-pills">
                <span className="arch-pill pill-sofia">
                  <BrandPointer className="pill-pointer" />
                  <span>Sofia &bull; Estratégia</span>
                </span>
                <span className="arch-pill pill-maria">
                  <span>Maria &bull; Reels</span>
                  <FourPointStar className="pill-star" />
                </span>
              </div>
            </div>
          </div>

          {/* Balão Direita: Maria Dias */}
          <article className="founder-bubble bubble-maria animate-on-scroll">
            <div className="bubble-tail tail-left" aria-hidden="true" />

            <div className="bubble-top">
              <span className="bubble-badge badge-coffee">
                <FourPointStar className="badge-star badge-star-light" />
                <span>{maria.badge}</span>
              </span>

              <a
                href={maria.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bubble-handle"
              >
                <InstagramIcon />
                <span>{maria.handle}</span>
              </a>
            </div>

            <h3 className="bubble-name">{maria.name}</h3>
            <p className="bubble-role">{maria.role}</p>

            <blockquote className="bubble-quote">{maria.quote}</blockquote>
            <p className="bubble-bio">{maria.bio}</p>
          </article>
        </div>

        {/* Faixa Inferior de Sinergia + CTA */}
        <div className="synergy-bar animate-on-scroll">
          <div className="synergy-copy">
            <FourPointStar className="synergy-star" />
            <p>
              <strong>Cúmplices de uma empresa:</strong> enquanto a Sofia estrutura o posicionamento
              e a comunicação, a Maria dá vida e movimento aos Reels.
            </p>
          </div>

          <a href="#contato" className="synergy-cta">
            <span>Agendar reunião com as fundadoras</span>
            <span aria-hidden="true">&rarr;</span>
          </a>
        </div>
      </div>

      <a href="#manifesto" className="next-section-arrow" aria-label="Rolar para nosso propósito">
        <ArrowDown size={19} aria-hidden="true" />
      </a>
    </section>
  );
}
