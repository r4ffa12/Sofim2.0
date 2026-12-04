import { ArrowDown, ArrowRight, Check, Sparkles } from 'lucide-react';
import {
  BRAND,
  FEATURED_SERVICE,
  INDIVIDUAL_SERVICES,
  PACKAGES,
  buildWhatsAppUrl,
} from '../data/content';
import { DiamondDivider, FourPointStar } from './BrandElements';

export function Services({ onSelectService }) {
  const calendarWhatsApp = buildWhatsAppUrl(
    BRAND.contacts.maria.whatsappNumber,
    'Oi Maria e Sofia! Quero saber mais sobre o Calendário Estratégico da SofiM.'
  );

  return (
    <section id="gestao" className="section">
      <div className="container gestao-container">
        <span className="section-eyebrow animate-on-scroll">Como podemos caminhar juntas</span>
        <h2 className="animate-on-scroll">Nossos serviços &amp; planos</h2>
        <DiamondDivider />

        <div className="service-highlight service-highlight-coffee animate-on-scroll">
          <FourPointStar size={32} className="highlight-deco-star" />
          <div className="highlight-header">
            <h3>{FEATURED_SERVICE.title}</h3>
            <span className="badge badge-sand">
              <Sparkles size={13} aria-hidden="true" />
              {FEATURED_SERVICE.badge}
            </span>
          </div>

          <p className="description">{FEATURED_SERVICE.description}</p>

          <div className="highlight-grid">
            {FEATURED_SERVICE.columns.map((column, colIdx) => (
              <ul key={colIdx}>
                {column.map((item) => (
                  <li key={item}>
                    <Sparkles size={14} className="list-icon" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            ))}
          </div>

          <div className="highlight-footer">
            <a
              href="#contato"
              className="btn btn-light"
              onClick={() => onSelectService(FEATURED_SERVICE.serviceKey)}
            >
              Quero o Calendário Estratégico
            </a>
            <a
              href={calendarWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cta text-cta-light"
            >
              Tirar dúvidas no WhatsApp <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>

        <h3 className="subsection-title animate-on-scroll">Acompanhamento de Redes Sociais</h3>

        <div className="packages-grid animate-on-scroll">
          {PACKAGES.map((pkg) => (
            <article
              key={pkg.id}
              className={`package-card ${pkg.featured ? 'featured' : ''}`.trim()}
            >
              {pkg.badge && <span className="badge featured-badge">{pkg.badge}</span>}
              <div className="package-header">
                <h4>{pkg.name}</h4>
                <p className="package-tagline">{pkg.tagline}</p>
              </div>
              <ul>
                {pkg.items.map((item) => (
                  <li key={item}>
                    <Check size={16} className="check-icon" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#contato"
                className={`btn ${pkg.featured ? '' : 'btn-outline'} package-btn`.trim()}
                onClick={() => onSelectService(pkg.serviceKey)}
              >
                {pkg.ctaLabel}
              </a>
            </article>
          ))}
        </div>

        <div className="individual-services animate-on-scroll">
          <h3>Precisa de algo pontual?</h3>
          <ul className="inline-list">
            {INDIVIDUAL_SERVICES.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <a
            href="#contato"
            className="text-cta"
            onClick={() => onSelectService('Serviços Individuais')}
          >
            Pedir um orçamento avulso <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>

      <a href="#importancia" className="next-section-arrow" aria-label="Rolar para como pensamos conteúdo">
        <ArrowDown size={20} aria-hidden="true" />
      </a>
    </section>
  );
}
