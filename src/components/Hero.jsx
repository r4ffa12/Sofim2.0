import { ArrowDown, HeartHandshake, Sparkles, Video } from 'lucide-react';
import { HERO_DATA } from '../data/content';
import { DiamondDivider, EightPointStar, FourPointStar } from './BrandElements';

const HIGHLIGHT_ICONS = {
  heart: HeartHandshake,
  sparkles: Sparkles,
  video: Video,
};

export function Hero() {
  return (
    <section id="hero" className="section hero-brand-2027">
      <div className="hero-texture" aria-hidden="true" />

      <div className="hero-editorial-frame" aria-hidden="true">
        <span>SOFIM SOCIAL MEDIA</span>
        <span className="hero-frame-line" />
        <span>SOFIA &amp; MARIA</span>
      </div>

      <div className="hero-content">
        <p className="hero-script-kicker">
          <FourPointStar size={16} className="hero-star-left" />
          <span>{HERO_DATA.scriptAccent}</span>
          <EightPointStar size={15} className="hero-star-right" />
        </p>

        <h1>
          <span className="hero-title-line">{HERO_DATA.titleLine1}</span>
          <span className="hero-title-line hero-title-accent">{HERO_DATA.titleLine2}</span>
        </h1>

        <DiamondDivider light className="hero-divider" />

        <p className="hero-subtitle">{HERO_DATA.subtitle}</p>

        <div className="hero-actions">
          <a href="#contato" className="btn btn-light">
            {HERO_DATA.primaryCta}
          </a>
          <a href="#producao" className="portfolio-btn portfolio-btn-light">
            {HERO_DATA.secondaryCta}
          </a>
        </div>

        <ul className="hero-pillars" aria-label="Diferenciais do nosso trabalho">
          {HERO_DATA.highlights.map((item) => {
            const Icon = HIGHLIGHT_ICONS[item.icon] || Sparkles;
            return (
              <li key={item.title} className="hero-pillar-card">
                <span className="hero-pillar-icon" aria-hidden="true">
                  <Icon size={18} strokeWidth={1.85} />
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

      <a
        href="#manifesto"
        className="next-section-arrow next-arrow-light"
        aria-label="Rolar para conhecer nosso propósito"
      >
        <ArrowDown size={19} aria-hidden="true" />
      </a>
    </section>
  );
}
