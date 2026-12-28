import React, { useEffect, useState } from 'react';
import { ArrowRight, Mail, MapPin, Phone, User, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { SITE_CONFIG } from '../config/siteConfig';
import { DIGITAL_PRODUCTS, PROGRAMS } from '../data/siteData';
import {
  normalizeIndianPhone,
  SUBMISSION_STORAGE_KEY,
  submitEnquiry,
  type SubmissionSummary,
} from '../utils/enquiry';
import { trackLeadSubmission } from '../utils/tracking';

interface EnquiryModalProps {
  open: boolean;
  initialProgram?: string;
  source?: string;
  onClose: () => void;
  onSuccess: (summary: SubmissionSummary) => void;
}

export const EnquiryModal: React.FC<EnquiryModalProps> = ({
  open,
  initialProgram,
  source = 'program_modal',
  onClose,
  onSuccess,
}) => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');
  const [program, setProgram] = useState(initialProgram || PROGRAMS[1]?.title || 'General Enquiry');
  const [botcheck, setBotcheck] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (initialProgram) setProgram(initialProgram);
  }, [initialProgram]);

  useEffect(() => {
    if (!open) return;
    document.body.classList.add('modal-open');
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('modal-open');
      document.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitError(null);

    const nextErrors: Record<string, string> = {};
    if (fullName.trim().length < 2) nextErrors.fullName = 'Please enter your full name.';
    const normPhone = normalizeIndianPhone(phone);
    if (!/^[6-9]\d{9}$/.test(normPhone)) {
      nextErrors.phone = 'Enter a valid 10-digit Indian mobile number.';
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address or leave blank.';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    const result = await submitEnquiry({
      submissionType: 'enrollment',
      fullName: fullName.trim(),
      phone: normPhone,
      email: email.trim() || undefined,
      city: city.trim() || undefined,
      program,
      source,
      botcheck,
    });
    setSubmitting(false);

    if (!result.ok) {
      setSubmitError(result.error || 'Unable to submit your enquiry right now.');
      return;
    }

    const summary: SubmissionSummary = {
      submissionType: 'enrollment',
      fullName: fullName.trim(),
      phone: normPhone,
      email: email.trim() || undefined,
      program,
      submittedAt: new Date().toISOString(),
      mode: result.mode,
    };

    try {
      window.sessionStorage.setItem(SUBMISSION_STORAGE_KEY, JSON.stringify(summary));
    } catch {
      // Ignore storage quota errors
    }

    trackLeadSubmission(source, program);
    setFullName('');
    setPhone('');
    setEmail('');
    setCity('');
    setErrors({});
    onSuccess(summary);
  };

  return (
    <div
      className="enrol-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ds-enquiry-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="enrol-modal-dialog split-modal-dialog">
        <div className="split-modal-media" aria-hidden="true">
          <img
            src={SITE_CONFIG.assets.heroMainArt}
            alt="Classical angelic artwork for DivyaShakti Occult Sciences"
            className="split-modal-img"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="split-modal-content">
          <button
            type="button"
            className="enrol-modal-close"
            aria-label="Close enquiry form"
            onClick={onClose}
          >
            <X size={16} strokeWidth={2.2} aria-hidden="true" />
          </button>

          <div className="modal-logo-wrap">
            <BrandMark variant="header" />
          </div>

          <h3 className="split-modal-title" id="ds-enquiry-modal-title">
            Enquire About This Program
          </h3>
          <p className="split-modal-sub">
            Share your details to receive upcoming batch schedules, fee confirmation and enrollment guidance.
          </p>

          <form onSubmit={handleSubmit} noValidate>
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

            <div className="split-form-stack">
              <div className="form-field">
                <div className={`split-input-wrap${errors.fullName ? ' is-invalid' : ''}`}>
                  <User size={17} strokeWidth={1.9} className="split-input-icon" aria-hidden="true" />
                  <input
                    type="text"
                    className="split-input"
                    placeholder="Full Name"
                    aria-label="Full Name"
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: '' }));
                    }}
                  />
                </div>
                {errors.fullName && <span className="field-error">{errors.fullName}</span>}
              </div>

              <div className="form-field">
                <div className={`split-input-wrap split-phone-wrap${errors.phone ? ' is-invalid' : ''}`}>
                  <span className="split-phone-prefix">
                    <Phone size={16} strokeWidth={1.9} aria-hidden="true" />
                    <span>+91</span>
                  </span>
                  <input
                    type="tel"
                    className="split-input"
                    placeholder="Mobile / WhatsApp Number"
                    aria-label="Mobile / WhatsApp Number"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone) setErrors((prev) => ({ ...prev, phone: '' }));
                    }}
                  />
                </div>
                {errors.phone && <span className="field-error">{errors.phone}</span>}
              </div>

              <div className="form-field">
                <div className={`split-input-wrap${errors.email ? ' is-invalid' : ''}`}>
                  <Mail size={17} strokeWidth={1.9} className="split-input-icon" aria-hidden="true" />
                  <input
                    type="email"
                    className="split-input"
                    placeholder="Email Address (optional)"
                    aria-label="Email Address"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                    }}
                  />
                </div>
                {errors.email && <span className="field-error">{errors.email}</span>}
              </div>

              <div className="form-field">
                <div className="split-input-wrap">
                  <MapPin size={17} strokeWidth={1.9} className="split-input-icon" aria-hidden="true" />
                  <input
                    type="text"
                    className="split-input"
                    placeholder="City (optional)"
                    aria-label="City"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-field">
                <select
                  className="form-select split-select"
                  aria-label="Program or Report of Interest"
                  value={program}
                  onChange={(e) => setProgram(e.target.value)}
                >
                  <optgroup label="Programs & Live Workshops">
                    {PROGRAMS.map((item) => (
                      <option key={item.slug} value={item.title}>
                        {item.title}
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="Digital Products & Remedy Guides">
                    {DIGITAL_PRODUCTS.map((item) => (
                      <option key={item.slug} value={item.title}>
                        {item.title}
                      </option>
                    ))}
                  </optgroup>
                  <option value="General Occult Learning Enquiry">General Occult Learning Enquiry</option>
                </select>
              </div>

              {submitError && (
                <div className="form-alert form-alert-error" role="alert">
                  {submitError}
                </div>
              )}

              <button
                type="submit"
                className="btn btn-primary btn-lg btn-block split-modal-cta"
                disabled={submitting}
              >
                <span>{submitting ? 'Submitting...' : 'Submit Enquiry'}</span>
                <ArrowRight size={17} strokeWidth={2.2} aria-hidden="true" />
              </button>
            </div>
          </form>

          <p className="ds-modal-note">
            {SITE_CONFIG.brandName} · {SITE_CONFIG.location}
          </p>
        </div>
      </div>
    </div>
  );
};
