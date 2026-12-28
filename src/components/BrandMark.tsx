import React, { useState } from 'react';
import { SITE_CONFIG } from '../config/siteConfig';

interface BrandMarkProps {
  variant?: 'header' | 'platform' | 'footer';
}

/**
 * Renders the exact official DivyaShakti Occult Sciences logos at natural aspect ratio.
 * Never distorts, crops, or recolors the official logo artwork.
 */
export const BrandMark: React.FC<BrandMarkProps> = ({ variant = 'header' }) => {
  const [logoFailed, setLogoFailed] = useState(false);

  if (variant === 'platform') {
    if (!logoFailed) {
      return (
        <div className="ds-social-logo-frame">
          <img
            src={SITE_CONFIG.assets.socialLogoUrl}
            alt={`${SITE_CONFIG.brandName} Official Logo`}
            className="ds-social-logo-img"
            referrerPolicy="no-referrer"
            width={156}
            height={156}
            onError={() => setLogoFailed(true)}
          />
        </div>
      );
    }
    return (
      <span className="platform-logo-fallback" aria-label={SITE_CONFIG.brandName}>
        DS
      </span>
    );
  }

  if (variant === 'footer') {
    if (!logoFailed) {
      return (
        <img
          src={SITE_CONFIG.assets.logoUrl}
          alt={SITE_CONFIG.brandName}
          className="ds-web-logo ds-web-logo-footer"
          referrerPolicy="no-referrer"
          onError={() => setLogoFailed(true)}
        />
      );
    }
    return <span className="brand-wordmark">{SITE_CONFIG.brandName}</span>;
  }

  return (
    <span className="brand-lockup">
      {!logoFailed ? (
        <img
          src={SITE_CONFIG.assets.logoUrl}
          alt={SITE_CONFIG.brandName}
          className="ds-web-logo ds-web-logo-header"
          referrerPolicy="no-referrer"
          onError={() => setLogoFailed(true)}
        />
      ) : (
        <>
          <span className="brand-fallback-badge" aria-hidden="true">
            DS
          </span>
          <span className="brand-wordmark">{SITE_CONFIG.shortBrandName}</span>
        </>
      )}
    </span>
  );
};
