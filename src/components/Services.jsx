import { useState } from 'react';
import { ArrowDown, ArrowRight, Check, Compass, Gift, Sparkles, Video } from 'lucide-react';
import { INDIVIDUAL_SERVICES, PLANS } from '../data/content';
import { DiamondDivider, FourPointStar } from './BrandElements';

const PLAN_ICONS = {
  compass: Compass,
  video: Video,
  sparkles: Sparkles,
};

export function Services({ onSelectService }) {
  const [billingMode, setBillingMode] = useState('fidelity'); // 'fidelity' | 'no-fidelity'
  const isFidelity = billingMode === 'fidelity';

  return (
    <section id="gestao" className="section">
      <div className="container gestao-container">
        <span className="section-eyebrow animate-on-scroll">Como podemos caminhar juntas</span>
        <h2 className="animate-on-scroll">Nossos pacotes</h2>
        <p className="section-script-sub animate-on-scroll">
          escolha o formato ideal para o momento da sua marca
        </p>
        <DiamondDivider />

        {/* Toggle interativo Com Fidelidade / Sem Fidelidade */}
        <div
          className="billing-toggle"
          role="group"
          aria-label="Escolher modalidade de fidelidade"
        >
          <button
            type="button"
            className={`billing-btn ${isFidelity ? 'active' : ''}`.trim()}
            aria-pressed={isFidelity}
            onClick={() => setBillingMode('fidelity')}
          >
            <span>Com fidelidade</span>
            <span className="billing-save-pill">Melhor valor</span>
          </button>
          <button
            type="button"
            className={`billing-btn ${!isFidelity ? 'active' : ''}`.trim()}
            aria-pressed={!isFidelity}
            onClick={() => setBillingMode('no-fidelity')}
          >
            <span>Sem fidelidade</span>
          </button>
        </div>

        {/* Grid 3 colunas: Movimento | Conecta | Crescimento (Destaque Marrom Café) */}
        <div className="plans-grid animate-on-scroll">
          {PLANS.map((plan) => {
            const Icon = PLAN_ICONS[plan.icon] || Sparkles;
            const mainPrice = isFidelity ? plan.priceFidelity : plan.priceNoFidelity;
            const altPrice = isFidelity ? plan.priceNoFidelity : plan.priceFidelity;
            const altLabel = isFidelity ? 'sem fidelidade' : 'com fidelidade';

            return (
              <article
                key={plan.id}
                className={`plan-card ${plan.featured ? 'plan-card-featured' : ''}`.trim()}
              >
                {plan.featured && <FourPointStar size={26} className="plan-deco-star" />}

                <div className="plan-top">
                  <span className="plan-eyebrow">{plan.eyebrow}</span>
                  {plan.badge ? (
                    <span className="badge badge-sand">
                      <Sparkles size={11} aria-hidden="true" />
                      {plan.badge}
                    </span>
                  ) : (
                    <span className="plan-icon" aria-hidden="true">
                      <Icon size={18} strokeWidth={1.85} />
                    </span>
                  )}
                </div>

                <div className="plan-header">
                  <h3>{plan.name}</h3>
                  <p className="plan-tagline">{plan.tagline}</p>
                </div>

                {/* Bloco de Preço claro e transparente */}
                <div className="plan-pricing">
                  <div className="plan-price-row">
                    <span className="plan-currency">R$</span>
                    <strong className="plan-amount">{mainPrice}</strong>
                    <span className="plan-period">,00 /mês</span>
                  </div>
                  <p className="plan-price-alt">
                    {isFidelity ? (
                      <>
                        <span className="plan-savings">{plan.savings}</span>
                        <span> &middot; ou R$ {altPrice},00 {altLabel}</span>
                      </>
                    ) : (
                      <>Flexível &middot; ou R$ {altPrice},00 {altLabel}</>
                    )}
                  </p>
                </div>

                <ul className="plan-list">
                  {plan.items.map((item) => (
                    <li key={item}>
                      <Check size={15} className="plan-check" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Destaque visual do Bônus exclusivo */}
                <div className="plan-bonus">
                  <Gift size={15} className="plan-bonus-icon" aria-hidden="true" />
                  <span>
                    <strong>Bônus:</strong> {plan.bonus}
                  </span>
                </div>

                <a
                  href="#contato"
                  className={`btn ${plan.featured ? 'btn-light' : 'btn-outline'} plan-btn`.trim()}
                  onClick={() => onSelectService(plan.serviceKey)}
                >
                  {plan.ctaLabel}
                </a>
              </article>
            );
          })}
        </div>

        {/* Bloco limpo de Serviços Individuais / Extras (sem valores expostos) */}
        <div className="extras-box animate-on-scroll">
          <div className="extras-header">
            <div>
              <span className="extras-eyebrow">Serviços individuais &amp; extras</span>
              <h3>Prefere contratar algo avulso?</h3>
            </div>
            <a
              href="#contato"
              className="text-cta"
              onClick={() => onSelectService('Serviços Individuais')}
            >
              Pedir orçamento avulso <ArrowRight size={15} aria-hidden="true" />
            </a>
          </div>

          <div className="extras-grid">
            {INDIVIDUAL_SERVICES.map((item) => (
              <a
                key={item.name}
                href="#contato"
                className="extra-item-card"
                onClick={() => onSelectService(item.serviceKey)}
              >
                <span className="extra-item-name">{item.name}</span>
                <span className="extra-item-cta">
                  Consultar <ArrowRight size={14} aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>

      <a href="#importancia" className="next-section-arrow" aria-label="Rolar para como pensamos conteúdo">
        <ArrowDown size={20} aria-hidden="true" />
      </a>
    </section>
  );
}
