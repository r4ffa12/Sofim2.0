import { ArrowDown, HeartHandshake, Sparkles, Video } from 'lucide-react';
import { HERO_DATA } from '../data/content';

const HIGHLIGHT_ICONS = {
  heart: HeartHandshake,
  sparkles: Sparkles,
  video: Video,
};

export function Hero() {
  return (
    <section id="hero" className="section">
      <div className="hero-background" aria-hidden="true">
        <img
          src="/imagem/hero-bg.avif"
          alt=""
          width="1920"
          height="1080"
          fetchPriority="high"
          decoding="async"
        />
      </div>

      <div className="hero-content">
        <h1>{HERO_DATA.title}</h1>
        <p className="hero-subtitle">{HERO_DATA.subtitle}</p>

        <div className="hero-actions">
          <a href="#contato" className="btn btn-primary">
            {HERO_DATA.primaryCta}
          </a>
          <a href="#producao" className="portfolio-btn">
            {HERO_DATA.secondaryCta}
          </a>
        </div>

        <ul className="hero-pillars" aria-label="Diferenciais do nosso trabalho">
          {HERO_DATA.highlights.map((item) => {
            const Icon = HIGHLIGHT_ICONS[item.icon] || Sparkles;
            return (
              <li key={item.title} className="hero-pillar-card">
                <span className="hero-pillar-icon" aria-hidden="true">
                  <Icon size={18} strokeWidth={1.9} />
                </span>
                <div className="hero-pillar-text">
                  <strong>{item.title}</strong>
                  <span>{item.description}</span>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <a href="#quem-somos" className="next-section-arrow" aria-label="Rolar para conhecer a Maria e a Sofia">
        <ArrowDown size={20} aria-hidden="true" />
      </a>
    </section>
  );
}
