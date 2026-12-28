import React from 'react';
import { SITE_CONFIG } from '../config/siteConfig';
import {
  makeNavHandler,
  PageHero,
  Reveal,
  type NavigateFn,
} from '../components/SharedUI';

interface PrivacyPolicyPageProps {
  onNavigate: NavigateFn;
}

export const PrivacyPolicyPage: React.FC<PrivacyPolicyPageProps> = ({ onNavigate }) => {
  const supportEmail = SITE_CONFIG.integrations.supportEmail;

  return (
    <div className="ds-page">
      <PageHero
        kicker=""
        title="Privacy Policy"
        subtitle={`How ${SITE_CONFIG.brandName} collects, uses, and safeguards the personal information you share with us.`}
        bgImage={SITE_CONFIG.assets.offerCelestialArt}
      />

      <section className="section-pad" aria-labelledby="privacy-policy-heading">
        <div className="container ds-narrow-container">
          <Reveal>
            <article className="subpage-card legal-prose">
              <h2 className="subpage-title" id="privacy-policy-heading">
                Privacy Policy
              </h2>
              <p className="legal-org-line">
                <strong>Organization:</strong> {SITE_CONFIG.brandName} &middot; {SITE_CONFIG.location}
              </p>

              <h2>1. Information We Collect</h2>
              <p>
                When you submit an enquiry, register interest in a program, or contact {SITE_CONFIG.brandName}, we collect the information you voluntarily provide—such as your full name, email address, mobile number, city, and the course or digital guide you are enquiring about.
              </p>

              <h2>2. How We Use Your Information</h2>
              <p>
                Your details are used solely to respond to your enquiries, share confirmed batch schedules and enrollment instructions, deliver requested digital materials, and support your participation in live online sessions. We do not sell, rent, or trade your personal contact details to third parties.
              </p>

              <h2>3. Cookies &amp; Basic Analytics</h2>
              <p>
                Our website may use standard browser storage (such as theme preferences) and optional analytics tools to understand general site performance and improve your browsing experience. You may adjust cookie or storage settings in your browser at any time.
              </p>

              <h2>4. Data Storage &amp; Security</h2>
              <p>
                We apply reasonable administrative and technical safeguards to protect personal information submitted through our website against unauthorized access, misuse, or accidental disclosure.
              </p>

              <h2>5. Your Choices &amp; Updates</h2>
              <p>
                You may request updates or removal of your submitted enquiry details by contacting our support team directly. We may periodically revise this Privacy Policy to reflect operational or legal updates, with the latest version published on this page.
              </p>

              <h2>6. Contact for Privacy Questions</h2>
              <p>
                {supportEmail ? (
                  <>
                    For any privacy-related questions, please email{' '}
                    <a href={`mailto:${supportEmail}`}>{supportEmail}</a> or visit our{' '}
                    <a href="/contact" onClick={makeNavHandler(onNavigate, '/contact')}>
                      Contact page
                    </a>
                    .
                  </>
                ) : (
                  <>
                    For any privacy-related questions, please reach out through our{' '}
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
