import '../styles/marquee.css';

const MARQUEE_WORDS = [
  'Estratégia com Intenção',
  'Gestão de Redes Sociais',
  'Direção Criativa',
  'Posicionamento Digital',
  'Roteiros & Produção',
  'Autoridade & Conexão',
  'Do Primeiro Roteiro ao Resultado',
];

function FourPointStar() {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      className="sofim-marquee-star"
      aria-hidden="true"
    >
      <path d="M16 1C17.2 10.6 21.4 14.8 31 16C21.4 17.2 17.2 21.4 16 31C14.8 21.4 10.6 17.2 1 16C10.6 14.8 14.8 10.6 16 1Z" />
    </svg>
  );
}

export default function MarqueeSofiM() {
  return (
    <div className="sofim-marquee-bar" role="region" aria-label="Especialidades da SofiM">
      <div className="sofim-marquee-track">
        {[0, 1].map((dup) => (
          <div key={dup} className="sofim-marquee-group" aria-hidden={dup === 1}>
            {MARQUEE_WORDS.map((word) => (
              <div key={`${dup}-${word}`} className="sofim-marquee-item">
                <span>{word}</span>
                <FourPointStar />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
