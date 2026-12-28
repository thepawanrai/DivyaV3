import React from 'react';

const STAR_INDICES = Array.from({ length: 20 }, (_, i) => i + 1);

export const CelestialBackdrop: React.FC = () => {
  return (
    <div className="ds-celestial-backdrop" aria-hidden="true">
      <div className="ds-celestial-grid" />

      <div className="ds-celestial-rings">
        <span className="ds-celestial-ring is-outer" />
        <span className="ds-celestial-ring is-mid" />
        <span className="ds-celestial-ring is-inner" />
      </div>

      <span className="ds-celestial-orb is-one" />
      <span className="ds-celestial-orb is-two" />
      <span className="ds-celestial-orb is-three" />

      <span className="ds-celestial-sweep" />

      <div className="ds-celestial-stars">
        {STAR_INDICES.map((index) => (
          <span key={index} className={`ds-celestial-star is-s${index}`} />
        ))}
      </div>
    </div>
  );
};
