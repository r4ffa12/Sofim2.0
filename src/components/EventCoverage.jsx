import { ArrowDown, Check } from 'lucide-react';
import { EVENTS_PORTFOLIO } from '../data/content';

export function EventCoverage({ onSelectService }) {
  return (
    <section id="eventos" className="section">
      <div className="container eventos-container">
        <span className="section-eyebrow animate-on-scroll">Presentes nos momentos importantes</span>
        <h2 className="animate-on-scroll">Cobertura de Eventos</h2>

        <div className="content-wrapper">
          <div className="phone-mockup-wrapper animate-on-scroll">
            {EVENTS_PORTFOLIO.map((video) => (
              <div key={video.id} className="mockup-item">
                <div className="phone-mockup">
                  <iframe
                    src={`https://player.vimeo.com/video/${video.id}?title=0&byline=0&portrait=0`}
                    title={video.title}
                    loading="lazy"
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                  />
                </div>
                <span className="mockup-tag">{video.tag}</span>
              </div>
            ))}
          </div>

          <div className="text-col animate-on-scroll">
            <h3>O que entregamos para você</h3>
            <p className="eventos-intro">
              Enquanto você aproveita e recebe seus convidados, nós duas registramos cada detalhe com
              olhar atento e sensível.
            </p>
            <ul>
              <li>
                <Check size={17} className="check-icon" aria-hidden="true" />
                <span>Captação de vídeos e fotos durante todo o evento</span>
              </li>
              <li>
                <Check size={17} className="check-icon" aria-hidden="true" />
                <span>
                  Vídeo editado no formato Reel com o resumo e os melhores momentos prontos para
                  postar
                </span>
              </li>
              <li>
                <Check size={17} className="check-icon" aria-hidden="true" />
                <span>Pasta organizada no Google Drive com todas as fotos capturadas</span>
              </li>
            </ul>
            <a
              href="#contato"
              className="btn"
              onClick={() => onSelectService('Cobertura de Eventos')}
            >
              Chamar para cobrir meu evento
            </a>
          </div>
        </div>
      </div>

      <a href="#pronto" className="next-section-arrow" aria-label="Rolar para começar seu projeto">
        <ArrowDown size={20} aria-hidden="true" />
      </a>
    </section>
  );
}
