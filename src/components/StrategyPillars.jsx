import { useEffect, useRef, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { BRAND, STRATEGY_PILLARS } from '../data/content';
import { DiamondDivider } from './BrandElements';

const AUTO_SWITCH_MS = 5000;

export function StrategyPillars() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isInView, setIsInView] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node || !('IntersectionObserver' in window)) {
      setIsInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isAutoPlaying || !isInView || prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % STRATEGY_PILLARS.length);
    }, AUTO_SWITCH_MS);

    return () => window.clearInterval(timer);
  }, [isAutoPlaying, isInView]);

  const handleTabClick = (idx) => {
    setIsAutoPlaying(false);
    setActiveIndex(idx);
  };

  return (
    <section id="importancia" className="section section-graphite" ref={sectionRef}>
      <div className="container">
        <span className="section-eyebrow animate-on-scroll">Nosso jeito de criar</span>
        <h2 className="animate-on-scroll">Por que o conteúdo autêntico conecta tanto</h2>
        <p className="section-script-sub section-script-sub-light animate-on-scroll">
          estratégia, verdade e constância
        </p>
        <DiamondDivider light />

        {/* Abas interativas (visíveis no tablet/celular) */}
        <div
          className="pillars-tabs"
          role="tablist"
          aria-label="Pilares do conteúdo estratégico"
        >
          {STRATEGY_PILLARS.map((pillar, idx) => {
            const isActive = activeIndex === idx;
            return (
              <button
                key={pillar.id}
                id={`pillar-tab-${pillar.id}`}
                type="button"
                role="tab"
                className={`pillar-tab ${isActive ? 'active' : ''}`.trim()}
                aria-selected={isActive}
                aria-controls={`pillar-panel-${pillar.id}`}
                onClick={() => handleTabClick(idx)}
              >
                <span className="pillar-tab-label">{pillar.tabLabel}</span>
                {isActive && isAutoPlaying && isInView && (
                  <span
                    key={activeIndex}
                    className="pillar-tab-progress"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Cards: 3 colunas no desktop | 1 card completo por aba no tablet/mobile */}
        <div className="venn-diagram animate-on-scroll">
          {STRATEGY_PILLARS.map((pillar, idx) => {
            const isActive = activeIndex === idx;
            const baseClass = pillar.type === 'center' ? 'venn-center' : 'venn-circle';
            return (
              <div
                key={pillar.id}
                id={`pillar-panel-${pillar.id}`}
                role="tabpanel"
                aria-labelledby={`pillar-tab-${pillar.id}`}
                className={`${baseClass} ${isActive ? 'is-tab-active' : 'is-tab-inactive'}`}
              >
                <h3>{pillar.title}</h3>
                {pillar.description ? (
                  <p>{pillar.description}</p>
                ) : (
                  <ul>
                    {pillar.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>

        <span className="signature animate-on-scroll">{BRAND.handle}</span>
      </div>

      <a href="#diagnostico" className="next-section-arrow next-arrow-light" aria-label="Rolar para o diagnóstico rápido do seu perfil">
        <ArrowDown size={20} aria-hidden="true" />
      </a>
    </section>
  );
}
