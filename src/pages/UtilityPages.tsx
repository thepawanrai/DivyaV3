import React from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink } from 'lucide-react';
import { getWhatsAppEnquiryUrl, SITE_CONFIG } from '../config/siteConfig';
import type { SubmissionSummary } from '../utils/enquiry';
import { makeNavHandler, type NavigateFn } from '../components/SharedUI';

interface ThankYouViewProps {
  summary: SubmissionSummary | null;
  onNavigate: NavigateFn;
}

export const ThankYouView: React.FC<ThankYouViewProps> = ({ summary, onNavigate }) => {
  const whatsappUrl =
    SITE_CONFIG.integrations.whatsappCommunityUrl.trim() || getWhatsAppEnquiryUrl();

  return (
    <section className="section-pad">
      <div className="container ds-narrow-container">
        <div className="subpage-card thankyou-card">
          <div className="thankyou-icon-wrap" aria-hidden="true">
            <CheckCircle2 size={38} strokeWidth={2} />
          </div>
          <span className="section-kicker">Enquiry Received</span>
          <h1 className="subpage-title">
            Thank You{summary?.fullName ? `, ${summary.fullName}` : ''}!
          </h1>
          <p className="subpage-lead">
            {summary?.program
              ? `We have received your enquiry regarding ${summary.program}. Our team at ${SITE_CONFIG.brandName} will follow up with confirmed details.`
              : `We have received your enquiry. Our team at ${SITE_CONFIG.brandName} will follow up with you shortly.`}
          </p>

          {whatsappUrl && (
            <div className="thankyou-community-card">
              <h2 className="thankyou-community-title">Connect on WhatsApp</h2>
              <p className="thankyou-community-sub">
                Receive spiritual updates, upcoming live session announcements and reminders from {SITE_CONFIG.brandName}.
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn thankyou-wa-btn"
              >
                <span>Open WhatsApp</span>
                <ExternalLink size={16} aria-hidden="true" />
              </a>
            </div>
          )}

          <div className="subpage-actions">
            <a
              href="/programs"
              onClick={makeNavHandler(onNavigate, '/programs')}
              className="btn btn-primary"
            >
              <span>Explore Programs</span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a
              href="/"
              onClick={makeNavHandler(onNavigate, '/')}
              className="btn btn-outline-dark"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Back to Home</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export const NotFoundView: React.FC<{ onNavigate: NavigateFn }> = ({ onNavigate }) => (
  <section className="section-pad">
    <div className="container ds-narrow-center">
      <span className="section-kicker">Page Not Found</span>
      <h1 className="section-title">We Could Not Find That Page</h1>
      <p className="ds-prose">
        The link you followed may have moved or no longer exists. Explore our programs or return to the homepage.
      </p>
      <div className="ds-hero-cta-row ds-center-row">
        <a href="/" onClick={makeNavHandler(onNavigate, '/')} className="btn btn-primary">
          Return Home
        </a>
        <a href="/programs" onClick={makeNavHandler(onNavigate, '/programs')} className="btn btn-outline-dark">
          Explore Programs
        </a>
      </div>
    </div>
  </section>
);
