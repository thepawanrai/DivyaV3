import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  FileWarning,
  Mail,
  MapPin,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { normalizeIndianPhone, submitEnquiry } from '../utils/enquiry';
import {
  PageHero,
  Reveal,
} from '../components/SharedUI';

const GRIEVANCE_STEPS = [
  {
    icon: FileWarning,
    step: 'Step 1',
    title: 'Submit Your Concern',
    description:
      'Share the category, relevant program or payment reference (if any), and a clear summary using the official form below.',
  },
  {
    icon: Clock,
    title: 'Review & Acknowledgement',
    step: 'Step 2',
    description:
      'Our support and redressal team logs your concern and reviews all relevant batch, communication, or transaction details carefully.',
  },
  {
    icon: ClipboardCheck,
    title: 'Fair Resolution',
    step: 'Step 3',
    description:
      'We follow up through your registered email or phone number with verified findings and appropriate next steps.',
  },
];

const GRIEVANCE_CATEGORIES = [
  'Billing & Duplicate Payment',
  'Program / Workshop Access Issue',
  'Digital Guide Delivery Issue',
  'Session Experience or Conduct',
  'Community Rule Violation',
  'Privacy or Data Concern',
  'General Service Feedback',
];

export const GrievancesPage: React.FC = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [category, setCategory] = useState(GRIEVANCE_CATEGORIES[0]);
  const [referenceId, setReferenceId] = useState('');
  const [details, setDetails] = useState('');
  const [botcheck, setBotcheck] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitError(null);
    setSubmittedRef(null);

    const nextErrors: Record<string, string> = {};
    if (fullName.trim().length < 2) nextErrors.fullName = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const normPhone = normalizeIndianPhone(phone);
    if (!/^[6-9]\d{9}$/.test(normPhone)) {
      nextErrors.phone = 'Please enter a valid 10-digit Indian mobile number.';
    }
    if (details.trim().length < 15) {
      nextErrors.details = 'Please describe your concern with at least 15 characters so we can review it properly.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const generatedRef = `GRV-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    const compiledMessage = [
      `Grievance Ref: ${generatedRef}`,
      `Category: ${category}`,
      referenceId.trim() ? `Order / Batch Ref: ${referenceId.trim()}` : '',
      `Details: ${details.trim()}`,
    ]
      .filter(Boolean)
      .join(' | ');

    setSubmitting(true);
    const result = await submitEnquiry({
      submissionType: 'contact',
      fullName: fullName.trim(),
      email: email.trim(),
      phone: normPhone,
      program: `Grievance: ${category}`,
      message: compiledMessage,
      source: 'grievances_page',
      botcheck,
    });
    setSubmitting(false);

    if (!result.ok) {
      setSubmitError(result.error || 'Unable to submit your grievance right now. Please try again.');
      return;
    }

    setFullName('');
    setEmail('');
    setPhone('');
    setReferenceId('');
    setDetails('');
    setErrors({});
    setSubmittedRef(generatedRef);
  };

  return (
    <div className="ds-page">
      <PageHero
        kicker="Redressal & Support"
        title="Grievances & Concerns"
        subtitle="We are committed to fair, respectful, and transparent resolution of any concern relating to our programs, digital guides, payments, or community spaces."
        bgImage={SITE_CONFIG.assets.finalCtaSanctuaryArt}
      />

      <section className="section-pad" aria-labelledby="grievance-steps-heading">
        <div className="container">
          <Reveal className="section-header-center">
            <span className="section-kicker">How Redressal Works</span>
            <h2 className="section-title" id="grievance-steps-heading">
              Our Three-Step Resolution Process
            </h2>
            <p className="section-lead">
              Every grievance is handled with care, confidentiality, and respect.
            </p>
          </Reveal>

          <div className="ds-new-grid-3">
            {GRIEVANCE_STEPS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delayMs={idx * 60}>
                  <article className="ds-info-card ds-feature-card">
                    <div className="ds-feature-icon-wrap" aria-hidden="true">
                      <Icon size={20} />
                    </div>
                    <span className="ds-step-label">{item.step}</span>
                    <h3 className="ds-card-title">{item.title}</h3>
                    <p className="ds-prose">{item.description}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-pad ds-section-alt" aria-labelledby="grievance-form-heading">
        <div className="container ds-contact-grid">
          <Reveal className="ds-contact-info-col">
            <span className="section-kicker">Before You Submit</span>
            <h2 className="section-title ds-left-title">Grievance Desk Details</h2>
            <p className="ds-prose">
              Please include accurate contact details and any relevant transaction or batch reference so our team can investigate without unnecessary delay.
            </p>

            <div className="ds-contact-cards">
              <div className="ds-contact-item">
                <MapPin size={18} aria-hidden="true" />
                <div>
                  <strong>Organization &amp; Location</strong>
                  <span>{SITE_CONFIG.brandName}</span>
                  <span className="ds-contact-muted">{SITE_CONFIG.location}</span>
                </div>
              </div>

              <div className="ds-contact-item">
                <Mail size={18} aria-hidden="true" />
                <div>
                  <strong>Grievance Support Email</strong>
                  {SITE_CONFIG.integrations.supportEmail ? (
                    <a href={`mailto:${SITE_CONFIG.integrations.supportEmail}`}>
                      {SITE_CONFIG.integrations.supportEmail}
                    </a>
                  ) : (
                    <span className="ds-contact-muted">
                      Use the official grievance submission form on this page to reach our support desk directly.
                    </span>
                  )}
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={80}>
            <div className="ds-contact-form-card">
              <h2 className="ds-card-title" id="grievance-form-heading">
                Submit a Grievance
              </h2>
              <p className="ds-prose">
                Fill out the form below. You will receive a reference number immediately after submission.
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
                  <label htmlFor="grievance-name" className="ds-label">Full Name</label>
                  <input
                    id="grievance-name"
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
                    <label htmlFor="grievance-email" className="ds-label">Email Address</label>
                    <input
                      id="grievance-email"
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
                    <label htmlFor="grievance-phone" className="ds-label">Mobile Number</label>
                    <input
                      id="grievance-phone"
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

                <div className="ds-form-row-2">
                  <div className="form-field">
                    <label htmlFor="grievance-category" className="ds-label">Concern Category</label>
                    <select
                      id="grievance-category"
                      className="form-select"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                    >
                      {GRIEVANCE_CATEGORIES.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-field">
                    <label htmlFor="grievance-ref" className="ds-label">
                      Order / Batch Ref (Optional)
                    </label>
                    <input
                      id="grievance-ref"
                      type="text"
                      className="form-input"
                      placeholder="e.g. Payment ID or batch name"
                      value={referenceId}
                      onChange={(e) => setReferenceId(e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="grievance-details" className="ds-label">Describe Your Concern</label>
                  <textarea
                    id="grievance-details"
                    rows={5}
                    className={`form-input ds-textarea${errors.details ? ' is-invalid' : ''}`}
                    placeholder="Share dates, program name, and what happened so our team can assist effectively..."
                    value={details}
                    onChange={(e) => {
                      setDetails(e.target.value);
                      if (errors.details) setErrors((prev) => ({ ...prev, details: '' }));
                    }}
                  />
                  {errors.details && <span className="field-error">{errors.details}</span>}
                </div>

                {submitError && (
                  <div className="form-alert form-alert-error" role="alert">
                    {submitError}
                  </div>
                )}

                {submittedRef && (
                  <div className="form-alert form-alert-success" role="status">
                    <CheckCircle2 size={16} aria-hidden="true" />
                    <span>
                      Your grievance has been recorded. Reference ID: <strong>{submittedRef}</strong>. Our team will review it and follow up shortly.
                    </span>
                  </div>
                )}

                <button
                  type="submit"
                  className="btn btn-primary btn-lg btn-block"
                  disabled={submitting}
                >
                  <span>{submitting ? 'Submitting Concern...' : 'Submit Grievance'}</span>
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
