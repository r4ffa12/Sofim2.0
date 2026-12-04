import { ArrowDown } from 'lucide-react';
import { REELS_PORTFOLIO } from '../data/content';

export function VideoPortfolio({ onSelectService }) {
  return (
    <section id="producao" className="section section-beige">
      <div className="container">
        <span className="section-eyebrow animate-on-scroll">Portfólio em movimento</span>
        <h2 className="animate-on-scroll">Produção e Edição de Vídeos</h2>
        <p className="section-subtitle animate-on-scroll">
          Reels gravados e editados por nós duas — com leveza, ritmo natural e gancho forte para
          prender a atenção logo nos primeiros segundos.
        </p>

        <div className="phone-mockup-wrapper animate-on-scroll">
          {REELS_PORTFOLIO.map((video) => (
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

        <div className="section-cta animate-on-scroll">
          <a
            href="#contato"
            className="btn"
            onClick={() => onSelectService('Serviços Individuais')}
          >
            Quero gravar Reels com vocês
          </a>
        </div>
      </div>

      <a href="#eventos" className="next-section-arrow" aria-label="Rolar para cobertura de eventos">
        <ArrowDown size={20} aria-hidden="true" />
      </a>
    </section>
  );
}
