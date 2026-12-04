import { ArrowDown } from 'lucide-react';
import { HERO_DATA, SITE_FEATURES } from '../data/content';
import { DiamondDivider, EightPointStar, FourPointStar } from './BrandElements';

export function Hero() {
  return (
    <section id="hero" className="section hero-brand-2027">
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
          <a
            href={SITE_FEATURES.showVideos ? '#producao' : '#gestao'}
            className="portfolio-btn portfolio-btn-light"
          >
            {SITE_FEATURES.showVideos ? HERO_DATA.secondaryCta : 'Conhecer pacotes'}
          </a>
        </div>
      </div>

      <a
        href="#quem-somos"
        className="next-section-arrow next-arrow-light"
        aria-label="Rolar para conhecer a Sofia e a Maria"
      >
        <ArrowDown size={19} aria-hidden="true" />
      </a>
    </section>
  );
}
