import React from 'react';
import { ArrowRight, BookOpen, FileText, Send } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { DigitalProductsShowcase } from '../components/DigitalProductsShowcase';
import {
  makeNavHandler,
  PageHero,
  Reveal,
  type NavigateFn,
} from '../components/SharedUI';

interface DigitalProductsPageProps {
  onNavigate: NavigateFn;
  onOpenEnquiry: (itemTitle: string, source: string) => void;
}

const GUIDE_STEPS = [
  {
    num: '01',
    title: 'Choose Your Remedy Guide',
    description:
      'Browse our ₹99 digital remedy guides across everyday kitchen spices, camphor & New Year rituals, and empowering switch words and codes.',
    icon: BookOpen,
  },
  {
    num: '02',
    title: 'Place Your Request',
    description:
      'Submit your quick order enquiry or proceed via the direct checkout link once enabled to receive payment and confirmation instructions.',
    icon: Send,
  },
  {
    num: '03',
    title: 'Receive Your Digital PDF',
    description:
      'Your practical digital guide is shared electronically in a clear PDF format so you can follow the remedies mindfully at home anytime.',
    icon: FileText,
  },
];

export const DigitalProductsPage: React.FC<DigitalProductsPageProps> = ({
  onNavigate,
  onOpenEnquiry,
}) => {
  return (
    <div className="ds-page">
      <PageHero
        kicker="Digital Remedy Guides"
        title="Digital Products"
        subtitle="Practical spiritual remedy guides, sacred household rituals, and empowering switch words & codes - thoughtfully curated at ₹99 each."
        bgImage={SITE_CONFIG.assets.offerCelestialArt}
      />

      <section className="section-pad" aria-labelledby="digital-catalog-heading">
        <div className="container">
          <Reveal className="section-header-center">
            <span className="section-kicker">Explore Remedies &amp; Guides</span>
            <h2 className="section-title" id="digital-catalog-heading">
              Everyday Remedies &amp; Digital Guides
            </h2>
            <p className="section-lead">
              Click any guide to view full details and order for instant PDF delivery.
            </p>
          </Reveal>

          <DigitalProductsShowcase
            onNavigate={onNavigate}
            onOpenEnquiry={onOpenEnquiry}
            sourcePrefix="digital_products_page"
          />
        </div>
      </section>

      <section className="section-pad ds-section-alt" aria-labelledby="how-guides-work-heading">
        <div className="container">
          <Reveal className="section-header-center">
            <span className="section-kicker">Simple Process</span>
            <h2 className="section-title" id="how-guides-work-heading">
              How Digital Guides Work
            </h2>
          </Reveal>

          <div className="ds-three-col-grid">
            {GUIDE_STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <div key={step.num} className="ds-info-card ds-course-pillar">
                  <span className="ds-meta-line">
                    <span>{step.num}</span>
                  </span>
                  <div className="platform-pillar-icon" aria-hidden="true">
                    <Icon size={20} strokeWidth={2} />
                  </div>
                  <h3 className="ds-card-title">{step.title}</h3>
                  <p className="ds-prose">{step.description}</p>
                </div>
              );
            })}
          </div>

          <div className="ds-section-cta-center ds-courses-compare-cta">
            <a
              href="/live-workshops"
              onClick={makeNavHandler(onNavigate, '/live-workshops')}
              className="btn btn-outline-dark"
            >
              <span>Explore Live Workshops</span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
