import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Compass,
  Copy,
  Feather,
  Gift,
  Mail,
  Share2,
  Users,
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

interface ReferAFriendPageProps {
  onNavigate: NavigateFn;
}

const REFERRAL_STEPS = [
  {
    icon: Share2,
    step: 'Step 1',
    title: 'Share With a Friend',
    description:
      'Copy our official website link or share a quick WhatsApp message with friends or family curious about structured occult learning.',
  },
  {
    icon: Users,
    step: 'Step 2',
    title: 'Submit a Referral Note',
    description:
      'Optionally introduce your friend through the form below so our team can share confirmed batch schedules and relevant study options.',
  },
  {
    icon: Gift,
    step: 'Step 3',
    title: 'Grow the Learning Circle',
    description:
      'Help fellow seekers begin with authentic, organized learning. Any applicable referral benefits are confirmed directly by our team.',
  },
];

export const ReferAFriendPage: React.FC<ReferAFriendPageProps> = ({ onNavigate }) => {
  const [copied, setCopied] = useState(false);
  const [yourName, setYourName] = useState('');
  const [yourEmail, setYourEmail] = useState('');
  const [yourPhone, setYourPhone] = useState('');
  const [friendName, setFriendName] = useState('');
  const [program, setProgram] = useState(PROGRAMS[0]?.title || 'Angel Nitika Activation Masterclass');
  const [note, setNote] = useState('');
  const [botcheck, setBotcheck] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedNote, setSubmittedNote] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const shareUrl = useMemo(() => {
    if (typeof window !== 'undefined' && window.location?.origin) {
      return `${window.location.origin}/offerings`;
    }
    return '/offerings';
  }, []);

  const shareMessage = `Explore ancient wisdom, live masterclasses, and structured spiritual learning at ${SITE_CONFIG.brandName}: ${shareUrl}`;
  const whatsappShareHref = `https://wa.me/?text=${encodeURIComponent(shareMessage)}`;
  const emailShareHref = `mailto:?subject=${encodeURIComponent(
    `Recommended: ${SITE_CONFIG.brandName}`,
  )}&body=${encodeURIComponent(shareMessage)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitError(null);
    setSubmittedNote(null);

    const nextErrors: Record<string, string> = {};
    if (yourName.trim().length < 2) nextErrors.yourName = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(yourEmail.trim())) {
      nextErrors.yourEmail = 'Please enter a valid email address.';
    }
    const normPhone = normalizeIndianPhone(yourPhone);
    if (!/^[6-9]\d{9}$/.test(normPhone)) {
      nextErrors.yourPhone = 'Please enter a valid 10-digit Indian mobile number.';
    }
    if (friendName.trim().length < 2) {
      nextErrors.friendName = "Please enter your friend's name.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const compiledMessage = [
      `Referral submitted by: ${yourName.trim()}`,
      `Friend's Name: ${friendName.trim()}`,
      `Recommended Program: ${program}`,
      note.trim() ? `Note: ${note.trim()}` : '',
    ]
      .filter(Boolean)
      .join(' | ');

    setSubmitting(true);
    const result = await submitEnquiry({
      submissionType: 'contact',
      fullName: yourName.trim(),
      email: yourEmail.trim(),
      phone: normPhone,
      program: `Referral: ${program}`,
      message: compiledMessage,
      source: 'refer_a_friend_page',
      botcheck,
    });
    setSubmitting(false);

    if (!result.ok) {
      setSubmitError(result.error || 'Unable to submit your referral right now. Please try again.');
      return;
    }

    setYourName('');
    setYourEmail('');
    setYourPhone('');
    setFriendName('');
    setNote('');
    setErrors({});
    setSubmittedNote(
      `Thank you for introducing ${friendName.trim()} to ${SITE_CONFIG.brandName}. Our team has noted your referral.`,
    );
  };

  return (
    <div className="ds-page">
      <PageHero
        kicker="Share the Wisdom"
        title="Refer a Friend"
        subtitle="Invite someone you care about to discover rare occult modalities, live masterclasses, and structured spiritual learning with DivyaShakti Occult Sciences."
        bgImage={SITE_CONFIG.assets.introAngelicArt}
      />

      <section className="section-pad" aria-labelledby="referral-steps-heading">
        <div className="container">
          <Reveal className="section-header-center">
            <span className="section-kicker">Simple &amp; Meaningful</span>
            <h2 className="section-title" id="referral-steps-heading">
              How Referrals Work
            </h2>
            <p className="section-lead">
              Introduce friends and family interested in authentic, guided spiritual education.
            </p>
          </Reveal>

          <div className="ds-new-grid-3">
            {REFERRAL_STEPS.map((item, idx) => {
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

          <Reveal delayMs={120}>
            <div className="subpage-card ds-share-card">
              <div className="ds-share-card-copy">
                <h3 className="ds-card-title">Quick Share Link</h3>
                <p className="ds-prose">
                  Share our offerings page directly with someone ready to explore live workshops, courses, or digital guides.
                </p>
              </div>
              <div className="ds-share-bar">
                <input
                  type="text"
                  className="form-input ds-share-input"
                  value={shareUrl}
                  readOnly
                  aria-label="Official offerings link to share"
                />
                <button type="button" className="btn btn-primary" onClick={handleCopy}>
                  {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                  <span>{copied ? 'Link Copied' : 'Copy Link'}</span>
                </button>
              </div>
              <div className="ds-social-row">
                <a
                  href={whatsappShareHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline-dark btn-sm"
                >
                  <Share2 size={14} aria-hidden="true" />
                  <span>Share on WhatsApp</span>
                </a>
                <a href={emailShareHref} className="btn btn-outline-dark btn-sm">
                  <Mail size={14} aria-hidden="true" />
                  <span>Share via Email</span>
                </a>
              </div>
              <p className="ds-blog-modal-note ds-share-note">
                Transparency note: Referral appreciation or group-batch eligibility (when available) is confirmed directly by the {SITE_CONFIG.brandName} team upon enquiry.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad ds-section-alt" aria-labelledby="referral-form-heading">
        <div className="container ds-contact-grid">
          <Reveal className="ds-contact-info-col">
            <span className="section-kicker">Recommended Starts</span>
            <h2 className="section-title ds-left-title">Popular Offerings to Share</h2>
            <p className="ds-prose">
              Not sure which link to send first? These beginner-friendly learning paths are a great introduction to {SITE_CONFIG.brandName}.
            </p>

            <div className="ds-contact-cards">
              <div className="ds-contact-item">
                <Feather size={18} aria-hidden="true" />
                <div>
                  <strong>Angel Nitika Activation Masterclass</strong>
                  <span className="ds-contact-muted">
                    1-day live online session exploring traditional abundance and intention practices.
                  </span>
                  <a
                    href="/programs/angel-nitika-activation"
                    onClick={makeNavHandler(onNavigate, '/programs/angel-nitika-activation')}
                    className="ds-text-link"
                  >
                    <span>View Masterclass</span>
                    <ArrowRight size={13} aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="ds-contact-item">
                <Compass size={18} aria-hidden="true" />
                <div>
                  <strong>Angel Reiki Healing Program</strong>
                  <span className="ds-contact-muted">
                    3-day live online group program covering 8 structured learning modules.
                  </span>
                  <a
                    href="/programs/angel-reiki-healing"
                    onClick={makeNavHandler(onNavigate, '/programs/angel-reiki-healing')}
                    className="ds-text-link"
                  >
                    <span>View Program</span>
                    <ArrowRight size={13} aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="ds-contact-item">
                <Gift size={18} aria-hidden="true" />
                <div>
                  <strong>₹99 Digital Remedy Guides</strong>
                  <span className="ds-contact-muted">
                    Practical PDF guides on household remedies, switch words, and mindful traditions.
                  </span>
                  <a
                    href="/digital-products"
                    onClick={makeNavHandler(onNavigate, '/digital-products')}
                    className="ds-text-link"
                  >
                    <span>Browse Guides</span>
                    <ArrowRight size={13} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={80}>
            <div className="ds-contact-form-card">
              <h2 className="ds-card-title" id="referral-form-heading">
                Introduce a Friend
              </h2>
              <p className="ds-prose">
                Only share details with your friend's permission. Our team will reach out only if they ask to connect.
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
                  <label htmlFor="ref-your-name" className="ds-label">Your Full Name</label>
                  <input
                    id="ref-your-name"
                    type="text"
                    className={`form-input${errors.yourName ? ' is-invalid' : ''}`}
                    placeholder="Enter your full name"
                    value={yourName}
                    onChange={(e) => {
                      setYourName(e.target.value);
                      if (errors.yourName) setErrors((prev) => ({ ...prev, yourName: '' }));
                    }}
                  />
                  {errors.yourName && <span className="field-error">{errors.yourName}</span>}
                </div>

                <div className="ds-form-row-2">
                  <div className="form-field">
                    <label htmlFor="ref-your-email" className="ds-label">Your Email</label>
                    <input
                      id="ref-your-email"
                      type="email"
                      className={`form-input${errors.yourEmail ? ' is-invalid' : ''}`}
                      placeholder="you@example.com"
                      value={yourEmail}
                      onChange={(e) => {
                        setYourEmail(e.target.value);
                        if (errors.yourEmail) setErrors((prev) => ({ ...prev, yourEmail: '' }));
                      }}
                    />
                    {errors.yourEmail && <span className="field-error">{errors.yourEmail}</span>}
                  </div>

                  <div className="form-field">
                    <label htmlFor="ref-your-phone" className="ds-label">Your Mobile Number</label>
                    <input
                      id="ref-your-phone"
                      type="tel"
                      className={`form-input${errors.yourPhone ? ' is-invalid' : ''}`}
                      placeholder="10-digit mobile number"
                      value={yourPhone}
                      onChange={(e) => {
                        setYourPhone(e.target.value);
                        if (errors.yourPhone) setErrors((prev) => ({ ...prev, yourPhone: '' }));
                      }}
                    />
                    {errors.yourPhone && <span className="field-error">{errors.yourPhone}</span>}
                  </div>
                </div>

                <div className="ds-form-row-2">
                  <div className="form-field">
                    <label htmlFor="ref-friend-name" className="ds-label">Friend's Name</label>
                    <input
                      id="ref-friend-name"
                      type="text"
                      className={`form-input${errors.friendName ? ' is-invalid' : ''}`}
                      placeholder="Enter your friend's name"
                      value={friendName}
                      onChange={(e) => {
                        setFriendName(e.target.value);
                        if (errors.friendName) setErrors((prev) => ({ ...prev, friendName: '' }));
                      }}
                    />
                    {errors.friendName && <span className="field-error">{errors.friendName}</span>}
                  </div>

                  <div className="form-field">
                    <label htmlFor="ref-program" className="ds-label">Recommended Offering</label>
                    <select
                      id="ref-program"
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
                      <option value="General Learning Offerings">General Learning Offerings</option>
                    </select>
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="ref-note" className="ds-label">Optional Note</label>
                  <textarea
                    id="ref-note"
                    rows={3}
                    className="form-input ds-textarea"
                    placeholder="Preferred batch timing or how your friend would like to connect..."
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                  />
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
                  <span>{submitting ? 'Sending Referral...' : 'Submit Referral'}</span>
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
