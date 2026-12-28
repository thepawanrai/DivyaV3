import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, ExternalLink, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { getWhatsAppEnquiryUrl, SITE_CONFIG } from '../config/siteConfig';
import { PROGRAMS } from '../data/siteData';
import {
  normalizeIndianPhone,
  SUBMISSION_STORAGE_KEY,
  submitEnquiry,
  type SubmissionSummary,
} from '../utils/enquiry';
import { trackLeadSubmission } from '../utils/tracking';
import { PageHero, Reveal, type NavigateFn } from '../components/SharedUI';

interface ContactPageProps {
  onNavigate: NavigateFn;
  onSuccess: (summary: SubmissionSummary) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onSuccess }) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [program, setProgram] = useState(PROGRAMS[1]?.title || 'General Enquiry');
  const [message, setMessage] = useState('');
  const [botcheck, setBotcheck] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedNote, setSubmittedNote] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const whatsappUrl = getWhatsAppEnquiryUrl(program);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitError(null);
    setSubmittedNote(null);

    const nextErrors: Record<string, string> = {};
    if (fullName.trim().length < 2) nextErrors.fullName = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const normPhone = normalizeIndianPhone(phone);
    if (!/^[6-9]\d{9}$/.test(normPhone)) {
      nextErrors.phone = 'Please enter a valid 10-digit Indian mobile number.';
    }
    if (message.trim().length < 5) {
      nextErrors.message = 'Please share a brief message about your enquiry.';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    const result = await submitEnquiry({
      submissionType: 'contact',
      fullName: fullName.trim(),
      email: email.trim(),
      phone: normPhone,
      program,
      message: message.trim(),
      source: 'contact_page',
      botcheck,
    });
    setSubmitting(false);

    if (!result.ok) {
      setSubmitError(result.error || 'Unable to submit your message right now. Please try again.');
      return;
    }

    const summary: SubmissionSummary = {
      submissionType: 'contact',
      fullName: fullName.trim(),
      email: email.trim(),
      phone: normPhone,
      program,
      submittedAt: new Date().toISOString(),
      mode: result.mode,
    };

    try {
      window.sessionStorage.setItem(SUBMISSION_STORAGE_KEY, JSON.stringify(summary));
    } catch {
      // Ignore storage quota errors
    }

    trackLeadSubmission('contact_page', program);
    setFullName('');
    setEmail('');
    setPhone('');
    setMessage('');
    setErrors({});
    setSubmittedNote('Your enquiry has been received by DivyaShakti Occult Sciences.');
    onSuccess(summary);
  };

  return (
    <div className="ds-page">
      <PageHero
        kicker="Get in Touch"
        title="Contact DivyaShakti Occult Sciences"
        subtitle="Have questions about our programs, modalities or upcoming live batches? Send us an enquiry and our team will respond."
        bgImage={SITE_CONFIG.assets.finalCtaSanctuaryArt}
      />

      <section className="section-pad">
        <div className="container ds-contact-grid">
          <Reveal className="ds-contact-info-col">
            <span className="section-kicker">Official Details</span>
            <h2 className="section-title ds-left-title">{SITE_CONFIG.brandName}</h2>
            <p className="ds-prose">
              {SITE_CONFIG.tagline} Reach out regarding program curriculum, live online batch schedules, or general spiritual learning enquiries.
            </p>

            <div className="ds-contact-cards">
              <div className="ds-contact-item">
                <MapPin size={18} aria-hidden="true" />
                <div>
                  <strong>Location</strong>
                  <span>{SITE_CONFIG.location}</span>
                  {SITE_CONFIG.integrations.businessAddress && (
                    <span className="ds-contact-muted">{SITE_CONFIG.integrations.businessAddress}</span>
                  )}
                </div>
              </div>

              <div className="ds-contact-item">
                <Mail size={18} aria-hidden="true" />
                <div>
                  <strong>Email</strong>
                  {SITE_CONFIG.integrations.supportEmail ? (
                    <a href={`mailto:${SITE_CONFIG.integrations.supportEmail}`}>
                      {SITE_CONFIG.integrations.supportEmail}
                    </a>
                  ) : (
                    <span className="ds-contact-muted">
                      Configurable via VITE_SUPPORT_EMAIL - use the form to send an enquiry.
                    </span>
                  )}
                </div>
              </div>

              <div className="ds-contact-item">
                <Phone size={18} aria-hidden="true" />
                <div>
                  <strong>Telephone</strong>
                  {SITE_CONFIG.integrations.businessPhone ? (
                    <a href={`tel:${SITE_CONFIG.integrations.businessPhone.replace(/\s+/g, '')}`}>
                      {SITE_CONFIG.integrations.businessPhone}
                    </a>
                  ) : (
                    <span className="ds-contact-muted">
                      Configurable via VITE_BUSINESS_PHONE once confirmed.
                    </span>
                  )}
                </div>
              </div>

              <div className="ds-contact-item">
                <MessageCircle size={18} aria-hidden="true" />
                <div>
                  <strong>WhatsApp Enquiry</strong>
                  {whatsappUrl ? (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ds-text-link"
                    >
                      <span>Start WhatsApp Enquiry</span>
                      <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="ds-contact-muted">
                      Official WhatsApp number can be configured via VITE_WHATSAPP_NUMBER.
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="ds-contact-socials">
              <span className="ds-meta-line">Follow DivyaShakti</span>
              <div className="ds-social-row">
                <a href={SITE_CONFIG.socials.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-outline-dark btn-sm">
                  Instagram <ExternalLink size={13} aria-hidden="true" />
                </a>
                <a href={SITE_CONFIG.socials.facebook} target="_blank" rel="noopener noreferrer" className="btn btn-outline-dark btn-sm">
                  Facebook <ExternalLink size={13} aria-hidden="true" />
                </a>
                <a href={SITE_CONFIG.socials.youtube} target="_blank" rel="noopener noreferrer" className="btn btn-outline-dark btn-sm">
                  YouTube <ExternalLink size={13} aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={80}>
            <div className="ds-contact-form-card">
              <h2 className="ds-card-title">Send an Enquiry</h2>
              <p className="ds-prose">
                Fill in your details below and select the program you are interested in.
              </p>

              <form onSubmit={handleSubmit} noValidate className="ds-form-grid">
                <input
                  type="checkbox"
                  name="botcheck"
                  className="hp-field"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  checked={botcheck}
                  onChange={(e) => setBotcheck(e.target.checked)}
                />

                <div className="form-field">
                  <label htmlFor="contact-name" className="ds-label">Full Name</label>
                  <input
                    id="contact-name"
                    type="text"
                    className={`form-input${errors.fullName ? ' is-invalid' : ''}`}
                    placeholder="Enter your full name"
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: '' }));
                    }}
                  />
                  {errors.fullName && <span className="field-error">{errors.fullName}</span>}
                </div>

                <div className="ds-form-row-2">
                  <div className="form-field">
                    <label htmlFor="contact-email" className="ds-label">Email Address</label>
                    <input
                      id="contact-email"
                      type="email"
                      className={`form-input${errors.email ? ' is-invalid' : ''}`}
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                      }}
                    />
                    {errors.email && <span className="field-error">{errors.email}</span>}
                  </div>

                  <div className="form-field">
                    <label htmlFor="contact-phone" className="ds-label">Mobile Number</label>
                    <input
                      id="contact-phone"
                      type="tel"
                      className={`form-input${errors.phone ? ' is-invalid' : ''}`}
                      placeholder="10-digit mobile number"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: '' }));
                      }}
                    />
                    {errors.phone && <span className="field-error">{errors.phone}</span>}
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="contact-program" className="ds-label">Program of Interest</label>
                  <select
                    id="contact-program"
                    className="form-select"
                    value={program}
                    onChange={(e) => setProgram(e.target.value)}
                  >
                    {PROGRAMS.map((item) => (
                      <option key={item.slug} value={item.title}>
                        {item.title}
                      </option>
                    ))}
                    <option value="Live Workshops & Batch Schedules">Live Workshops &amp; Batch Schedules</option>
                    <option value="Our Modalities Enquiry">Our Modalities Enquiry</option>
                    <option value="General Enquiry">General Enquiry</option>
                  </select>
                </div>

                <div className="form-field">
                  <label htmlFor="contact-message" className="ds-label">Message</label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    className={`form-input ds-textarea${errors.message ? ' is-invalid' : ''}`}
                    placeholder="Share your question or preferred batch timing (morning, afternoon, or evening)..."
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) setErrors((prev) => ({ ...prev, message: '' }));
                    }}
                  />
                  {errors.message && <span className="field-error">{errors.message}</span>}
                </div>

                {submitError && (
                  <div className="form-alert form-alert-error" role="alert">
                    {submitError}
                  </div>
                )}

                {submittedNote && (
                  <div className="form-alert form-alert-success" role="status">
                    <CheckCircle2 size={16} aria-hidden="true" />
                    <span>{submittedNote}</span>
                  </div>
                )}

                <button
                  type="submit"
                  className="btn btn-primary btn-lg btn-block"
                  disabled={submitting}
                >
                  <span>{submitting ? 'Sending Enquiry...' : 'Submit Enquiry'}</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </button>
              </form>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
