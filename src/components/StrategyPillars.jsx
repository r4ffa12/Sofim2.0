import { useRef, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { BRAND, STRATEGY_PILLARS } from '../data/content';

export function StrategyPillars() {
  const carouselRef = useRef(null);
  const scrollTimer = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToCard = (index) => {
    const container = carouselRef.current;
    if (!container) return;
    const card = container.children[index];
    if (!card) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    card.scrollIntoView({
      behavior: prefersReduced ? 'auto' : 'smooth',
      block: 'nearest',
      inline: 'center',
    });
    setActiveIndex(index);
  };

  const handleScroll = () => {
    window.clearTimeout(scrollTimer.current);
    scrollTimer.current = window.setTimeout(() => {
      const container = carouselRef.current;
      if (!container) return;
      const center = container.scrollLeft + container.clientWidth / 2;
      let closestIdx = 0;
      let smallestDist = Infinity;

      Array.from(container.children).forEach((card, idx) => {
        const cardCenter = card.offsetLeft + card.offsetWidth / 2;
        const dist = Math.abs(center - cardCenter);
        if (dist < smallestDist) {
          smallestDist = dist;
          closestIdx = idx;
        }
      });

      setActiveIndex(closestIdx);
    }, 60);
  };

  return (
    <section id="importancia" className="section">
      <div className="container">
        <span className="section-eyebrow animate-on-scroll">Nosso jeito de criar</span>
        <h2 className="animate-on-scroll">Por que o conteúdo autêntico conecta tanto</h2>

        <div
          ref={carouselRef}
          className="venn-diagram animate-on-scroll"
          tabIndex={0}
          aria-label="Pilares do conteúdo estratégico"
          onScroll={handleScroll}
        >
          {STRATEGY_PILLARS.map((pillar) => (
            <div
              key={pillar.id}
              className={pillar.type === 'center' ? 'venn-center' : 'venn-circle'}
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
          ))}
        </div>

        <div className="carousel-indicator" role="tablist" aria-label="Navegar entre os pilares">
          {STRATEGY_PILLARS.map((pillar, idx) => (
            <button
              key={pillar.id}
              type="button"
              role="tab"
              className={`carousel-dot ${activeIndex === idx ? 'active' : ''}`.trim()}
              aria-label={`Ver card ${pillar.title}`}
              aria-selected={activeIndex === idx}
              onClick={() => scrollToCard(idx)}
            />
          ))}
        </div>

        <span className="signature animate-on-scroll">{BRAND.handle}</span>
      </div>

      <a href="#producao" className="next-section-arrow" aria-label="Rolar para o portfólio de vídeos">
        <ArrowDown size={20} aria-hidden="true" />
      </a>
    </section>
  );
}
