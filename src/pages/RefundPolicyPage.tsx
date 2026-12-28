import React from 'react';
import { SITE_CONFIG } from '../config/siteConfig';
import {
  makeNavHandler,
  PageHero,
  Reveal,
  type NavigateFn,
} from '../components/SharedUI';

interface RefundPolicyPageProps {
  onNavigate: NavigateFn;
}

export const RefundPolicyPage: React.FC<RefundPolicyPageProps> = ({ onNavigate }) => {
  const supportEmail = SITE_CONFIG.integrations.supportEmail;

  return (
    <div className="ds-page">
      <PageHero
        kicker=""
        title="Refund Policy"
        subtitle={`Enrollment and payment terms for live online courses, workshops, and digital guides offered by ${SITE_CONFIG.brandName}.`}
        bgImage={SITE_CONFIG.assets.offerCelestialArt}
      />

      <section className="section-pad" aria-labelledby="refund-policy-heading">
        <div className="container ds-narrow-container">
          <Reveal>
            <article className="subpage-card legal-prose">
              <h2 className="subpage-title" id="refund-policy-heading">
                Refund Policy
              </h2>
              <p className="legal-org-line">
                <strong>Organization:</strong> {SITE_CONFIG.brandName} &middot; {SITE_CONFIG.location}
              </p>

              <h2>1. Digital Educational Offerings</h2>
              <p>
                Live online masterclasses, multi-day workshops, structured courses, and downloadable PDF remedy guides offered by {SITE_CONFIG.brandName} are digital educational products. Because of the nature of digital content and reserved live seats, fees paid for confirmed enrollments or delivered digital guides are generally non-refundable once access or confirmation is issued.
              </p>

              <h2>2. Review Before Payment</h2>
              <p>
                Prospective learners are encouraged to read all program details, duration notes, and schedules carefully and clarify any questions with our team before completing payment.
              </p>

              <h2>3. Duplicate or Failed Transactions</h2>
              <p>
                If a payment is debited more than once for the same enrollment or fails during checkout due to a technical or banking issue, please share the transaction reference details, date, and registered email address with our team so we can verify and reconcile the charge promptly.
              </p>

              <h2>4. Rescheduled Sessions</h2>
              <p>
                In the rare event that {SITE_CONFIG.brandName} reschedules a confirmed live session, enrolled learners will be notified promptly with the revised batch schedule or equivalent session access.
              </p>

              <h2>5. Billing Support</h2>
              <p>
                {supportEmail ? (
                  <>
                    For any payment verification or reconciliation queries, please email{' '}
                    <a href={`mailto:${supportEmail}`}>{supportEmail}</a> or reach us via our{' '}
                    <a href="/contact" onClick={makeNavHandler(onNavigate, '/contact')}>
                      Contact page
                    </a>
                    .
                  </>
                ) : (
                  <>
                    For any payment verification or reconciliation queries, please reach out through our{' '}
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
