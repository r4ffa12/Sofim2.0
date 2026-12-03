import { ArrowDown } from 'lucide-react';
import { BRAND, FOUNDERS } from '../data/content';

export function AboutUs() {
  const { maria, sofia, story } = FOUNDERS;

  return (
    <section id="quem-somos" className="section">
      <div className="container quem-somos-container">
        <article className="founder-card col-maria animate-on-scroll image-slide-left">
          <div className="founder-photo-wrap">
            <img
              src={maria.image}
              alt={maria.alt}
              className="profile-pic"
              width="600"
              height="900"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="founder-info">
            <h3 className="founder-name">{maria.name}</h3>
            <span className="founder-role">{maria.role}</span>
            <p className="founder-bio">{maria.bio}</p>
          </div>
        </article>

        <div className="text-col animate-on-scroll">
          <span className="section-eyebrow">{story.eyebrow}</span>
          <h2>{story.title}</h2>
          {story.paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
          <p className="highlight">{story.highlight}</p>
          <span className="signature">{BRAND.handle}</span>
        </div>

        <article className="founder-card col-sofia animate-on-scroll image-slide-right">
          <div className="founder-photo-wrap">
            <img
              src={sofia.image}
              alt={sofia.alt}
              className="profile-pic"
              width="600"
              height="900"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="founder-info">
            <h3 className="founder-name">{sofia.name}</h3>
            <span className="founder-role">{sofia.role}</span>
            <p className="founder-bio">{sofia.bio}</p>
          </div>
        </article>
      </div>

      <a href="#servicos-intro" className="next-section-arrow" aria-label="Rolar para nossos bastidores">
        <ArrowDown size={20} aria-hidden="true" />
      </a>
    </section>
  );
}
