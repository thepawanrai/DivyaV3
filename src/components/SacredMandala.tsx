import React from 'react';

interface SacredMandalaProps {
  variant?: 'hero' | 'compact' | 'cta';
  className?: string;
}

/**
 * Subtle counter-rotating sacred geometry astrolabe rings inspired by
 * contemporary occult learning aesthetics. Pure inline SVG hairlines
 * using compositor-only transform rotation and respecting reduced motion.
 */
export const SacredMandala: React.FC<SacredMandalaProps> = ({
  variant = 'hero',
  className = '',
}) => {
  const outerRays = Array.from({ length: 24 }, (_, idx) => idx * 15);
  const innerPetals = Array.from({ length: 12 }, (_, idx) => idx * 30);

  return (
    <div
      className={`ds-mandala ds-mandala-${variant} ${className}`.trim()}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 600 600"
        className="ds-mandala-svg ds-mandala-outer"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="300" cy="300" r="286" stroke="currentColor" strokeWidth="1" strokeDasharray="4 8" />
        <circle cx="300" cy="300" r="264" stroke="currentColor" strokeWidth="0.9" opacity="0.65" />
        <circle cx="300" cy="300" r="228" stroke="currentColor" strokeWidth="0.8" opacity="0.5" />
        <polygon
          points="300,36 528,432 72,432"
          stroke="currentColor"
          strokeWidth="0.85"
          opacity="0.4"
        />
        <polygon
          points="300,564 72,168 528,168"
          stroke="currentColor"
          strokeWidth="0.85"
          opacity="0.4"
        />
        {outerRays.map((angle) => (
          <line
            key={angle}
            x1="300"
            y1="14"
            x2="300"
            y2={angle % 45 === 0 ? '42' : '30'}
            stroke="currentColor"
            strokeWidth={angle % 45 === 0 ? '1.3' : '0.8'}
            opacity={angle % 45 === 0 ? '0.85' : '0.45'}
            transform={`rotate(${angle} 300 300)`}
          />
        ))}
        {outerRays
          .filter((a) => a % 30 === 0)
          .map((angle) => (
            <circle
              key={`dot-${angle}`}
              cx="300"
              cy="36"
              r="3"
              fill="currentColor"
              opacity="0.6"
              transform={`rotate(${angle} 300 300)`}
            />
          ))}
      </svg>

      <svg
        viewBox="0 0 600 600"
        className="ds-mandala-svg ds-mandala-inner"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="300" cy="300" r="188" stroke="currentColor" strokeWidth="1" opacity="0.7" />
        <circle cx="300" cy="300" r="146" stroke="currentColor" strokeWidth="0.85" strokeDasharray="2 6" opacity="0.6" />
        <circle cx="300" cy="300" r="88" stroke="currentColor" strokeWidth="1" opacity="0.55" />
        {innerPetals.map((angle) => (
          <g key={angle} transform={`rotate(${angle} 300 300)`}>
            <path
              d="M300 112 C324 148 324 184 300 212 C276 184 276 148 300 112 Z"
              stroke="currentColor"
              strokeWidth="0.9"
              opacity="0.52"
            />
            <circle cx="300" cy="112" r="2.2" fill="currentColor" opacity="0.7" />
          </g>
        ))}
        <rect
          x="212"
          y="212"
          width="176"
          height="176"
          stroke="currentColor"
          strokeWidth="0.8"
          opacity="0.38"
        />
        <rect
          x="212"
          y="212"
          width="176"
          height="176"
          stroke="currentColor"
          strokeWidth="0.8"
          opacity="0.38"
          transform="rotate(45 300 300)"
        />
      </svg>
    </div>
  );
};
