import { Sparkles } from 'lucide-react';
import { CHRISTMAS_THEME } from '../data/content';

const SNOWFLAKES = [
  { left: '4%', size: 10, duration: '11s', delay: '0s', opacity: 0.45 },
  { left: '12%', size: 14, duration: '14s', delay: '-3s', opacity: 0.35 },
  { left: '21%', size: 8, duration: '10s', delay: '-6s', opacity: 0.5 },
  { left: '31%', size: 13, duration: '16s', delay: '-2s', opacity: 0.32 },
  { left: '42%', size: 9, duration: '12s', delay: '-8s', opacity: 0.42 },
  { left: '53%', size: 15, duration: '15s', delay: '-4s', opacity: 0.3 },
  { left: '64%', size: 10, duration: '11.5s', delay: '-7s', opacity: 0.46 },
  { left: '74%', size: 12, duration: '13.5s', delay: '-1s', opacity: 0.36 },
  { left: '84%', size: 9, duration: '10.5s', delay: '-5s', opacity: 0.48 },
  { left: '93%', size: 14, duration: '14.5s', delay: '-9s', opacity: 0.34 },
];

const LIGHT_BULBS = [
  { color: 'gold', delay: '0s' },
  { color: 'pine', delay: '0.6s' },
  { color: 'berry', delay: '1.2s' },
  { color: 'champagne', delay: '0.3s' },
  { color: 'gold', delay: '0.9s' },
  { color: 'pine', delay: '1.5s' },
  { color: 'berry', delay: '0.4s' },
  { color: 'champagne', delay: '1.1s' },
  { color: 'gold', delay: '0.7s' },
  { color: 'pine', delay: '1.3s' },
  { color: 'berry', delay: '0.2s' },
  { color: 'champagne', delay: '0.8s' },
  { color: 'gold', delay: '1.4s' },
  { color: 'pine', delay: '0.5s' },
];

export function ChristmasGarland() {
  if (!CHRISTMAS_THEME.enabled) return null;

  return (
    <div className="xmas-garland" aria-hidden="true">
      <div className="xmas-garland-wire" />
      <ul className="xmas-lights">
        {LIGHT_BULBS.map((bulb, idx) => (
          <li
            key={idx}
            className={`xmas-bulb xmas-bulb-${bulb.color}`}
            style={{ animationDelay: bulb.delay }}
          />
        ))}
      </ul>
    </div>
  );
}

export function ChristmasDecor({ onSelectService }) {
  if (!CHRISTMAS_THEME.enabled) return null;

  return (
    <>
      {/* Neve suave e sutil em toda a tela */}
      <div className="xmas-snow-layer" aria-hidden="true">
        {SNOWFLAKES.map((flake, idx) => (
          <span
            key={idx}
            className="xmas-snowflake"
            style={{
              left: flake.left,
              fontSize: `${flake.size}px`,
              animationDuration: flake.duration,
              animationDelay: flake.delay,
              opacity: flake.opacity,
            }}
          >
            ❄
          </span>
        ))}
      </div>

      {/* Faixa editorial de Agenda de Fim de Ano */}
      <aside className="xmas-ribbon" aria-label="Agenda de Natal e Fim de Ano">
        <div className="xmas-ribbon-inner">
          <span className="xmas-ribbon-text">
            <Sparkles size={14} aria-hidden="true" />
            {CHRISTMAS_THEME.ribbonText}
          </span>
          <a
            href="#contato"
            className="xmas-ribbon-cta"
            onClick={() => onSelectService('Cobertura de Eventos')}
          >
            {CHRISTMAS_THEME.ribbonCta} &rarr;
          </a>
        </div>
      </aside>
    </>
  );
}

export function ChristmasLogoHat() {
  if (!CHRISTMAS_THEME.enabled) return null;

  return (
    <svg
      className="xmas-logo-hat"
      width="22"
      height="18"
      viewBox="0 0 32 26"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M5 19C7 10 15 4 24 7C21 10 20 14 21 19H5Z"
        fill="#9B2C2C"
      />
      <rect x="3" y="18" width="20" height="5" rx="2.5" fill="#FFFDF9" stroke="#E5D5C3" strokeWidth="1" />
      <circle cx="26" cy="8.5" r="3.5" fill="#FFFDF9" stroke="#E5D5C3" strokeWidth="1" />
    </svg>
  );
}
