import { MANIFESTO_DATA } from '../data/content';
import { DiamondDivider, FourPointStar } from './BrandElements';

export function BrandManifesto() {
  return (
    <section id="manifesto" className="section section-graphite manifesto-section">
      <div className="container manifesto-container">
        <span className="section-eyebrow animate-on-scroll">{MANIFESTO_DATA.eyebrow}</span>
        <DiamondDivider light />

        <div className="manifesto-grid animate-on-scroll">
          <div className="manifesto-lockup" aria-hidden="true">
            <FourPointStar size={24} className="manifesto-star" />
            <span className="manifesto-script">{MANIFESTO_DATA.scriptMark}</span>
            <span className="manifesto-sans">{MANIFESTO_DATA.sansMark}</span>
          </div>

          <div className="manifesto-copy">
            <p>{MANIFESTO_DATA.text}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
