import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { makeNavHandler, type NavigateFn } from './SharedUI';

interface AboutMegaMenuProps {
  onNavigate: NavigateFn;
  onClose: () => void;
}

interface AboutMenuColumn {
  heading: string;
  links: Array<{ label: string; href: string }>;
}

const ABOUT_COLUMNS: AboutMenuColumn[] = [
  {
    heading: 'DivyaShakti',
    links: [
      { label: 'Our Story', href: '/about' },
      { label: 'Vision & Mission', href: '/about#vision-mission' },
      { label: 'Credentials & Recognition', href: '/about#credentials' },
      { label: 'In the Media & Journal', href: '/blog' },
    ],
  },
  {
    heading: 'For Learners',
    links: [
      { label: 'Testimonials', href: '/testimonials' },
      { label: 'Refer a Friend', href: '/refer-a-friend' },
      { label: 'Contact & Support', href: '/contact' },
    ],
  },
  {
    heading: 'Community & Trust',
    links: [
      { label: 'Community Rules', href: '/community-rules' },
      { label: 'Grievances', href: '/grievances' },
      { label: 'Privacy Policy', href: '/privacy-policy' },
      { label: 'Refund Policy', href: '/refund-policy' },
    ],
  },
];

export const AboutMegaMenu: React.FC<AboutMegaMenuProps> = ({ onNavigate, onClose }) => {
  const go = (path: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    onClose();
    makeNavHandler(onNavigate, path)(e);
  };

  return (
    <div className="ds-megamenu-panel ds-about-mega-panel" role="region" aria-label="About DivyaShakti menu">
      <div className="container ds-about-mega-grid">
        {ABOUT_COLUMNS.map((column) => (
          <div key={column.heading} className="ds-about-mega-col">
            <div className="ds-about-mega-heading">{column.heading}</div>
            <ul className="ds-about-mega-list">
              {column.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={go(link.href)}
                    className="ds-about-mega-link"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <aside className="ds-megamenu-featured ds-about-mega-featured" aria-label={`About ${SITE_CONFIG.brandName}`}>
          <span className="ds-megamenu-featured-kicker">Brand Platform</span>
          <h3 className="ds-megamenu-featured-title">{SITE_CONFIG.brandName}</h3>
          <p className="ds-megamenu-featured-desc">
            {SITE_CONFIG.philosophy} A dedicated platform for rare, structured and authentic occult education.
          </p>

          <a
            href="/about"
            onClick={go('/about')}
            className="ds-megamenu-featured-cta"
          >
            <span>Explore Our Story</span>
            <ArrowRight size={15} aria-hidden="true" />
          </a>

          <p className="ds-megamenu-featured-meta">
            MSME Registered &middot; ISO 9001:2015 &middot; Delhi, India
          </p>
        </aside>
      </div>
    </div>
  );
};
