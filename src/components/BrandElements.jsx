export function DiamondDivider({ light = false, className = '' }) {
  return (
    <div
      className={`brand-divider ${light ? 'brand-divider-light' : ''} ${className}`.trim()}
      aria-hidden="true"
    >
      <span className="brand-divider-line" />
      <span className="brand-divider-diamond" />
      <span className="brand-divider-line" />
    </div>
  );
}

export function FourPointStar({ size = 28, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      className={`brand-star ${className}`.trim()}
      aria-hidden="true"
    >
      <path
        d="M24 2C24.9 14.5 33.5 23.1 46 24C33.5 24.9 24.9 33.5 24 46C23.1 33.5 14.5 24.9 2 24C14.5 23.1 23.1 14.5 24 2Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function EightPointStar({ size = 22, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      className={`brand-star ${className}`.trim()}
      aria-hidden="true"
    >
      <path
        d="M24 2L26.8 18.2L39.5 8.5L29.8 21.2L46 24L29.8 26.8L39.5 39.5L26.8 29.8L24 46L21.2 29.8L8.5 39.5L18.2 26.8L2 24L18.2 21.2L8.5 8.5L21.2 18.2L24 2Z"
        fill="currentColor"
      />
    </svg>
  );
}

/* Círculo fino editorial (Página 5 do Manual) */
export function ThinCircle({ size = 76, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      fill="none"
      className={`brand-thin-circle ${className}`.trim()}
      aria-hidden="true"
    >
      <circle cx="40" cy="40" r="37" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  );
}

/* Cursor estilizado (Página 5 do Manual) */
export function EditorialCursor({ size = 24, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      className={`brand-cursor ${className}`.trim()}
      aria-hidden="true"
    >
      <path
        d="M7 5L25 13.2L16.8 16.4L13.6 24.6L7 5Z"
        fill="#F7F5F1"
        stroke="#3A3836"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* Pena em aquarela oficial extraída da Página 7 do Manual */
export function BrandFeather({ className = '' }) {
  return (
    <img
      src="/imagem/brand/pena.png"
      alt=""
      width="160"
      height="489"
      loading="lazy"
      decoding="async"
      aria-hidden="true"
      className={`brand-feather ${className}`.trim()}
    />
  );
}

/* Selo oficial SOCIAL MEDIA / SofiM (Página 5 do Manual — com Optima/Marcellus) */
export function SofimSeal({ light = false, className = '' }) {
  const color = light ? '#F7F5F1' : '#56402F';
  const arcColor = light ? '#E6D8C7' : '#56402F';

  return (
    <svg
      viewBox="0 0 220 116"
      width="184"
      height="97"
      className={`sofim-seal ${className}`.trim()}
      role="img"
      aria-label="SofiM Social Media"
    >
      <defs>
        <path
          id={light ? 'sofimArcLight' : 'sofimArcDark'}
          d="M 38,98 A 66,66 0 0,1 146,20"
          fill="none"
        />
      </defs>
      <text
        fill={arcColor}
        fontFamily="Poppins, sans-serif"
        fontSize="11"
        fontWeight="500"
        letterSpacing="3.4"
      >
        <textPath href={light ? '#sofimArcLight' : '#sofimArcDark'} startOffset="4%">
          SOCIAL MEDIA
        </textPath>
      </text>
      <text
        x="122"
        y="78"
        textAnchor="middle"
        fill={color}
        fontFamily="'Optima', 'Marcellus', Georgia, serif"
        fontSize="41"
        fontWeight="700"
        letterSpacing="-0.5"
      >
        SofiM
      </text>
    </svg>
  );
}
