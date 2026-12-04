import { ArrowDown, Instagram } from 'lucide-react';
import { BRAND, MOODBOARD_POSTS } from '../data/content';
import {
  DiamondDivider,
  EditorialCursor,
  EightPointStar,
  FourPointStar,
  ThinCircle,
} from './BrandElements';

export function MoodboardFeed() {
  return (
    <section id="moodboard" className="section moodboard-section">
      <div className="container">
        <span className="section-eyebrow animate-on-scroll">Universo SofiM • Identidade 2027</span>
        <h2 className="animate-on-scroll">Nosso olhar criativo no feed</h2>
        <p className="section-script-sub animate-on-scroll">
          estética acolhedora, rotina real e conteúdo que gera conversa
        </p>
        <DiamondDivider />

        <div className="moodboard-stage animate-on-scroll">
          <ThinCircle size={92} className="mood-deco-circle" />
          <FourPointStar size={32} className="mood-deco-star4" />
          <EightPointStar size={24} className="mood-deco-star8" />

          <div className="moodboard-grid">
            {MOODBOARD_POSTS.map((post) => (
              <a
                key={post.src}
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mood-card"
                aria-label={`${post.topLine} ${post.scriptLine} — Ver no Instagram ${BRAND.handle}`}
              >
                <img
                  src={post.src}
                  alt={post.alt}
                  width="600"
                  height="600"
                  loading="lazy"
                  decoding="async"
                />
                <div className="mood-overlay">
                  <span className="mood-tag">{post.tag}</span>
                  <div className="mood-caption">
                    <span className="mood-top">{post.topLine}</span>
                    <span className="mood-script">{post.scriptLine}</span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>

        <div className="moodboard-footer animate-on-scroll">
          <a
            href={BRAND.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn moodboard-cta"
          >
            <Instagram size={16} aria-hidden="true" />
            <span>Acompanhe {BRAND.handle}</span>
            <EditorialCursor size={22} className="cta-cursor-icon" />
          </a>
        </div>
      </div>

      <a href="#servicos-intro" className="next-section-arrow" aria-label="Rolar para bastidores">
        <ArrowDown size={19} aria-hidden="true" />
      </a>
    </section>
  );
}
