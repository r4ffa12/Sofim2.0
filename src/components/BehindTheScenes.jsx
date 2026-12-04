import { ArrowDown } from 'lucide-react';
import { BASTIDORES_PHOTOS, BRAND } from '../data/content';
import { DiamondDivider, EightPointStar, FourPointStar } from './BrandElements';

export function BehindTheScenes() {
  return (
    <section id="servicos-intro" className="section section-beige">
      <div className="container servicos-intro-container">
        <div className="image-collage animate-on-scroll image-slide-left">
          <FourPointStar size={34} className="collage-star-top" />
          <EightPointStar size={26} className="collage-star-bottom" />
          {BASTIDORES_PHOTOS.map((photo) => (
            <figure key={photo.src} className={`collage-card ${photo.className}`}>
              <img
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                loading="lazy"
                decoding="async"
              />
              <figcaption>{photo.caption}</figcaption>
            </figure>
          ))}
        </div>

        <div className="text-col animate-on-scroll">
          <span className="section-eyebrow">Na prática, de pertinho</span>
          <h2>Do primeiro roteiro aos bastidores reais</h2>
          <p className="section-script-sub">com a sua identidade em cada detalhe</p>
          <DiamondDivider className="divider-left" />
          <p>
            A gente entra na rotina do seu negócio para captar o que ele tem de mais genuíno:
            pensamos no roteiro, dirigimos as gravações no seu espaço e editamos tudo com estética
            leve e intencional.
          </p>
          <a href="#gestao" className="btn">
            Ver como podemos te ajudar
          </a>
          <span className="signature">{BRAND.handle}</span>
        </div>
      </div>

      <a href="#gestao" className="next-section-arrow" aria-label="Rolar para planos e serviços">
        <ArrowDown size={20} aria-hidden="true" />
      </a>
    </section>
  );
}
