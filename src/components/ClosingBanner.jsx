import { CLOSING_BANNER_DATA } from '../data/content';
import { DiamondDivider } from './BrandElements';

export function ClosingBanner() {
  return (
    <section id="pronto" className="closing-banner" aria-label="Pronto para começar">
      <img
        src={CLOSING_BANNER_DATA.image}
        alt={CLOSING_BANNER_DATA.alt}
        width="1600"
        height="900"
        loading="lazy"
        decoding="async"
        className="closing-banner-img"
      />
      <div className="closing-banner-veil" aria-hidden="true" />

      <div className="container closing-banner-content animate-on-scroll">
        <span className="closing-banner-eyebrow">SOFIM SOCIAL MEDIA &middot; SOFIA &amp; MARIA</span>
        <h2 className="closing-banner-script">{CLOSING_BANNER_DATA.scriptTitle}</h2>
        <DiamondDivider light />
        <p className="closing-banner-sub">{CLOSING_BANNER_DATA.subtitle}</p>
        <a href="#contato" className="btn btn-light">
          {CLOSING_BANNER_DATA.ctaLabel}
        </a>
      </div>
    </section>
  );
}
