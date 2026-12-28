import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  MessageSquareQuote,
  ShieldCheck,
  Star,
  UserCheck,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { PROGRAMS } from '../data/siteData';
import { normalizeIndianPhone, submitEnquiry } from '../utils/enquiry';
import {
  makeNavHandler,
  PageHero,
  Reveal,
  type NavigateFn,
} from '../components/SharedUI';

interface TestimonialsPageProps {
  onNavigate: NavigateFn;
}

const VERIFICATION_STANDARDS = [
  {
    icon: UserCheck,
    title: 'Real Learners Only',
    description:
      'Every reflection we publish comes directly from a verified participant of a live workshop, masterclass, or digital guide.',
  },
  {
    icon: ShieldCheck,
    title: 'No Fabricated Quotes',
    description:
      'We never post invented reviews, synthetic ratings, or exaggerated claims. Authentic learning deserves honest representation.',
  },
  {
    icon: MessageSquareQuote,
    title: 'Published With Consent',
    description:
      'Learner names or cities appear publicly only when explicit permission is granted during submission.',
  },
];

export const TestimonialsPage: React.FC<TestimonialsPageProps> = ({ onNavigate }) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [program, setProgram] = useState(PROGRAMS[0]?.title || 'Angel Nitika Activation Masterclass');
  const [rating, setRating] = useState(5);
  const [story, setStory] = useState('');
  const [consent, setConsent] = useState(false);
  const [botcheck, setBotcheck] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedNote, setSubmittedNote] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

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
    if (story.trim().length < 15) {
      nextErrors.story = 'Please share at least a brief reflection (15+ characters).';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const compiledMessage = [
      `Rating: ${rating}/5`,
      `Offering: ${program}`,
      city.trim() ? `City: ${city.trim()}` : '',
      `Consent to publish: ${consent ? 'Yes' : 'No (Private Feedback)'}`,
      `Reflection: ${story.trim()}`,
    ]
      .filter(Boolean)
      .join(' | ');

    setSubmitting(true);
    const result = await submitEnquiry({
      submissionType: 'contact',
      fullName: fullName.trim(),
      email: email.trim(),
      phone: normPhone,
      city: city.trim() || undefined,
      program: `Testimonial: ${program}`,
      message: compiledMessage,
      source: 'testimonials_page',
      botcheck,
    });
    setSubmitting(false);

    if (!result.ok) {
      setSubmitError(result.error || 'Unable to submit your reflection right now. Please try again.');
      return;
    }

    setFullName('');
    setEmail('');
    setPhone('');
    setCity('');
    setRating(5);
    setStory('');
    setConsent(false);
    setErrors({});
    setSubmittedNote(
      'Thank you for sharing your experience with DivyaShakti Occult Sciences. Our team reviews every submission before publishing.',
    );
  };

  return (
    <div className="ds-page">
      <PageHero
        kicker="Learner Voices"
        title="Testimonials"
        subtitle="Honest reflections from learners exploring ancient wisdom, live masterclasses, and traditional remedy guides at DivyaShakti Occult Sciences."
        bgImage={SITE_CONFIG.assets.longTermWisdomArt}
      />

      <section className="section-pad" aria-labelledby="testimonials-standards-heading">
        <div className="container">
          <Reveal>
            <div className="subpage-card ds-empty-testimonials-card">
              <div className="ds-feature-icon-wrap ds-feature-icon-center" aria-hidden="true">
                <MessageSquareQuote size={24} />
              </div>
              <span className="section-kicker">Authenticity First</span>
              <h2 className="section-title" id="testimonials-standards-heading">
                Verified Learner Reflections Coming Soon
              </h2>
              <p className="section-lead">
                We feature only verified learner experiences—never placeholder or fabricated reviews.
              </p>
              <div className="ds-hero-cta-row ds-center-row ds-inline-cta-top">
                <a href="#share-experience" className="btn btn-primary">
                  <span>Share Your Experience</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
                {SITE_CONFIG.socials.googleBusiness && (
                  <a
                    href={SITE_CONFIG.socials.googleBusiness}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline-dark"
                  >
                    <span>Google Reviews</span>
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </Reveal>

          <div className="ds-new-grid-3 ds-inline-cta-top">
            {VERIFICATION_STANDARDS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delayMs={idx * 60}>
                  <article className="ds-info-card ds-feature-card">
                    <div className="ds-feature-icon-wrap" aria-hidden="true">
                      <Icon size={20} />
                    </div>
                    <h3 className="ds-card-title">{item.title}</h3>
                    <p className="ds-prose">{item.description}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section
        className="section-pad ds-section-alt"
        id="share-experience"
        aria-labelledby="share-experience-heading"
      >
        <div className="container ds-contact-grid">
          <Reveal className="ds-contact-info-col">
            <span className="section-kicker">Been Part of a Batch?</span>
            <h2 className="section-title ds-left-title" id="share-experience-heading">
              Share Your Learning Story
            </h2>
            <p className="ds-prose">
              Your honest reflection helps future seekers know what to expect from our live workshops, courses, and digital guides.
            </p>

            <div className="ds-contact-cards">
              <div className="ds-contact-item">
                <Star size={18} aria-hidden="true" />
                <div>
                  <strong>What Helps Other Learners</strong>
                  <span className="ds-contact-muted">
                    Mention the program or guide you attended, how clearly the lessons were structured, and what you found most meaningful.
                  </span>
                </div>
              </div>

              <div className="ds-contact-item">
                <ShieldCheck size={18} aria-hidden="true" />
                <div>
                  <strong>Respectful Moderation</strong>
                  <span className="ds-contact-muted">
                    We verify participation before publishing and keep reflections framed around educational experience rather than guaranteed results.
                  </span>
                </div>
              </div>
            </div>

            <div className="ds-social-row ds-inline-cta-top">
              <a
                href="/offerings"
                onClick={makeNavHandler(onNavigate, '/offerings')}
                className="btn btn-outline-dark btn-sm"
              >
                Explore Offerings
              </a>
              <a
                href="/community-rules"
                onClick={makeNavHandler(onNavigate, '/community-rules')}
                className="btn btn-outline-dark btn-sm"
              >
                Community Rules
              </a>
            </div>
          </Reveal>

          <Reveal delayMs={80}>
            <div className="ds-contact-form-card">
              <h2 className="ds-card-title">Submit a Testimonial</h2>
              <p className="ds-prose">
                Share your genuine feedback below. Choosing consent lets our team consider your reflection for this page.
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
                  <span className="ds-label">Your Experience Rating</span>
                  <div className="ds-rating-row" role="radiogroup" aria-label="Experience rating">
                    {[1, 2, 3, 4, 5].map((value) => (
                      <button
                        key={value}
                        type="button"
                        role="radio"
                        aria-checked={rating === value}
                        aria-label={`${value} out of 5 stars`}
                        className={`ds-rating-star${value <= rating ? ' is-filled' : ''}`}
                        onClick={() => setRating(value)}
                      >
                        <Star size={20} fill={value <= rating ? 'currentColor' : 'none'} aria-hidden="true" />
                      </button>
                    ))}
                    <span className="ds-rating-label tabular-nums">{rating} / 5</span>
                  </div>
                </div>

                <div className="ds-form-row-2">
                  <div className="form-field">
                    <label htmlFor="test-name" className="ds-label">Full Name</label>
                    <input
                      id="test-name"
                      type="text"
                      className={`form-input${errors.fullName ? ' is-invalid' : ''}`}
                      placeholder="Enter your name"
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: '' }));
                      }}
                    />
                    {errors.fullName && <span className="field-error">{errors.fullName}</span>}
                  </div>

                  <div className="form-field">
                    <label htmlFor="test-city" className="ds-label">City (Optional)</label>
                    <input
                      id="test-city"
                      type="text"
                      className="form-input"
                      placeholder="e.g. Delhi"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                    />
                  </div>
                </div>

                <div className="ds-form-row-2">
                  <div className="form-field">
                    <label htmlFor="test-email" className="ds-label">Email Address</label>
                    <input
                      id="test-email"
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
                    <label htmlFor="test-phone" className="ds-label">Mobile Number</label>
                    <input
                      id="test-phone"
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
                  <label htmlFor="test-program" className="ds-label">Offering Attended or Purchased</label>
                  <select
                    id="test-program"
                    className="form-select"
                    value={program}
                    onChange={(e) => setProgram(e.target.value)}
                  >
                    {PROGRAMS.map((item) => (
                      <option key={item.slug} value={item.title}>
                        {item.title}
                      </option>
                    ))}
                    <option value="Digital Remedy Guides (₹99)">Digital Remedy Guides (₹99)</option>
                    <option value="General Learning Experience">General Learning Experience</option>
                  </select>
                </div>

                <div className="form-field">
                  <label htmlFor="test-story" className="ds-label">Your Experience</label>
                  <textarea
                    id="test-story"
                    rows={4}
                    className={`form-input ds-textarea${errors.story ? ' is-invalid' : ''}`}
                    placeholder="Share how the session, learning structure, or guide supported your spiritual study..."
                    value={story}
                    onChange={(e) => {
                      setStory(e.target.value);
                      if (errors.story) setErrors((prev) => ({ ...prev, story: '' }));
                    }}
                  />
                  {errors.story && <span className="field-error">{errors.story}</span>}
                </div>

                <label className="ds-consent-row">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                  />
                  <span>
                    I grant permission for {SITE_CONFIG.brandName} to review and optionally publish my reflection with my name and city.
                  </span>
                </label>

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
                  <span>{submitting ? 'Submitting Reflection...' : 'Submit Testimonial'}</span>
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
