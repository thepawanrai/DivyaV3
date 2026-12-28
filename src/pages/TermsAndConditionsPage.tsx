import React from 'react';
import { SITE_CONFIG } from '../config/siteConfig';
import {
  makeNavHandler,
  PageHero,
  Reveal,
  type NavigateFn,
} from '../components/SharedUI';

interface TermsAndConditionsPageProps {
  onNavigate: NavigateFn;
}

export const TermsAndConditionsPage: React.FC<TermsAndConditionsPageProps> = ({
  onNavigate,
}) => {
  const supportEmail = SITE_CONFIG.integrations.supportEmail;

  return (
    <div className="ds-page">
      <PageHero
        kicker=""
        title="Terms and Conditions"
        subtitle={`Governing terms for using the ${SITE_CONFIG.brandName} website, live workshops, courses, and digital guides.`}
        bgImage={SITE_CONFIG.assets.offerCelestialArt}
      />

      <section className="section-pad" aria-labelledby="terms-heading">
        <div className="container ds-narrow-container">
          <Reveal>
            <article className="subpage-card legal-prose">
              <h2 className="subpage-title" id="terms-heading">
                Terms and Conditions
              </h2>
              <p className="legal-org-line">
                <strong>Organization:</strong> {SITE_CONFIG.brandName} &middot; {SITE_CONFIG.location}
              </p>

              <h2>1. Acceptance of Terms</h2>
              <p>
                By accessing this website, submitting an enquiry, or enrolling in any program or digital offering provided by {SITE_CONFIG.brandName}, you agree to be bound by these Terms and Conditions. If you do not agree with any part of these terms, please refrain from using our services.
              </p>

              <h2>2. Enquiries &amp; Enrollment Confirmation</h2>
              <p>
                Submitting a form on this website records an enquiry or expression of interest only. Enrollment in any live masterclass, workshop, or course is confirmed solely after official fee verification and written batch confirmation from our team.
              </p>

              <h2>3. Educational &amp; Spiritual Nature</h2>
              <p>
                All occult sciences courses, workshops, modalities, and digital guides offered by {SITE_CONFIG.brandName} are strictly educational and contemplative in nature. They do not replace medical, psychological, financial, or legal advice, and no specific external outcomes are guaranteed.
              </p>

              <h2>4. Intellectual Property</h2>
              <p>
                All course curricula, slides, study notes, PDF guides, recordings (where provided), branding assets, and website content remain the exclusive intellectual property of {SITE_CONFIG.brandName}. Content is provided strictly for personal study and may not be copied, redistributed, recorded without permission, or resold.
              </p>

              <h2>5. Changes to Programs &amp; Terms</h2>
              <p>
                {SITE_CONFIG.brandName} reserves the right to update session schedules, curriculum details, website content, or these Terms and Conditions from time to time. Continued use of our website and services constitutes acceptance of any updated terms.
              </p>

              <h2>6. Contact Information</h2>
              <p>
                {supportEmail ? (
                  <>
                    If you have questions about these Terms and Conditions, please email{' '}
                    <a href={`mailto:${supportEmail}`}>{supportEmail}</a> or reach us via our{' '}
                    <a href="/contact" onClick={makeNavHandler(onNavigate, '/contact')}>
                      Contact page
                    </a>
                    .
                  </>
                ) : (
                  <>
                    If you have questions about these Terms and Conditions, please reach out via our{' '}
                    <a href="/contact" onClick={makeNavHandler(onNavigate, '/contact')}>
                      Contact page
                    </a>
                    .
                  </>
                )}
              </p>
            </article>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
