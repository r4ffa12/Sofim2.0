import { ArrowDown, Sparkles } from 'lucide-react';
import { HERO_DATA } from '../data/content';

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
        <span className="hero-eyebrow">
          <Sparkles size={14} aria-hidden="true" />
          {HERO_DATA.eyebrow}
        </span>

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

        <ul className="hero-proof" aria-label="Diferenciais do nosso trabalho">
          {HERO_DATA.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>

      <a href="#quem-somos" className="next-section-arrow" aria-label="Rolar para conhecer a Maria e a Sofia">
        <ArrowDown size={20} aria-hidden="true" />
      </a>
    </section>
  );
}
