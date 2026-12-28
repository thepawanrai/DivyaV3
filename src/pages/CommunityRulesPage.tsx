import React from 'react';
import {
  ArrowRight,
  BookOpen,
  HeartHandshake,
  Lock,
  MessageSquareHeart,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import {
  makeNavHandler,
  PageHero,
  Reveal,
  type NavigateFn,
} from '../components/SharedUI';

interface CommunityRulesPageProps {
  onNavigate: NavigateFn;
}

const COMMUNITY_PILLARS = [
  {
    icon: HeartHandshake,
    title: 'Respect & Inclusivity',
    description:
      'Treat every fellow seeker, educator, and team member with courtesy, dignity, and empathy regardless of background, belief, or experience level.',
  },
  {
    icon: Lock,
    title: 'Confidentiality & Trust',
    description:
      'Personal reflections and experiences shared during live online sessions or community discussions remain strictly inside the learning circle.',
  },
  {
    icon: MessageSquareHeart,
    title: 'No Spam or Solicitation',
    description:
      'Avoid unsolicited promotions, external referral links, chain messages, or commercial advertising inside community chats and live sessions.',
  },
  {
    icon: Scale,
    title: 'Grounded Expectations',
    description:
      'Approach every modality educationally and mindfully. Do not offer medical, psychological, financial, or legal advice inside community spaces.',
  },
  {
    icon: BookOpen,
    title: 'Intellectual Property',
    description:
      'Course notes, PDF remedy guides, invocations, and live workshop materials are for personal study only and may not be redistributed or resold.',
  },
  {
    icon: ShieldCheck,
    title: 'Constructive Participation',
    description:
      'Ask thoughtful questions, stay on topic during sessions, and support a calm, focused atmosphere where everyone can learn comfortably.',
  },
];

export const CommunityRulesPage: React.FC<CommunityRulesPageProps> = ({ onNavigate }) => {
  return (
    <div className="ds-page">
      <PageHero
        kicker="Community Standards"
        title="Community Rules"
        subtitle="Guidelines that protect a respectful, supportive, and focused learning environment across every DivyaShakti live workshop, batch, and community group."
        bgImage={SITE_CONFIG.assets.offerCelestialArt}
      />

      <section className="section-pad" aria-labelledby="community-pillars-heading">
        <div className="container">
          <Reveal className="section-header-center">
            <span className="section-kicker">Core Principles</span>
            <h2 className="section-title" id="community-pillars-heading">
              Six Pillars of Our Learning Circle
            </h2>
            <p className="section-lead">
              Joining any {SITE_CONFIG.brandName} program or group implies agreement with these standards.
            </p>
          </Reveal>

          <div className="ds-new-grid-3">
            {COMMUNITY_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.title} delayMs={idx * 55}>
                  <article className="ds-info-card ds-feature-card">
                    <div className="ds-feature-icon-wrap" aria-hidden="true">
                      <Icon size={20} />
                    </div>
                    <h3 className="ds-card-title">{pillar.title}</h3>
                    <p className="ds-prose">{pillar.description}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-pad ds-section-alt" aria-labelledby="community-guidelines-heading">
        <div className="container ds-narrow-container">
          <Reveal>
            <article className="subpage-card legal-prose">
              <span className="section-kicker">Detailed Guidelines</span>
              <h2 className="subpage-title" id="community-guidelines-heading">
                Code of Conduct &amp; Participation
              </h2>
              <p className="legal-org-line">
                <strong>Applies to:</strong> Live online masterclasses, multi-day workshops, official WhatsApp groups, comments, and learner forums hosted by {SITE_CONFIG.brandName}.
              </p>

              <h2>1. Conduct During Live Online Sessions</h2>
              <p>
                Join sessions on time whenever possible, keep your microphone muted while instructors are speaking, and use the chat or designated Q&amp;A segments for questions. Disruptive behavior, abusive language, or harassment of any kind will result in immediate removal from the session.
              </p>

              <h2>2. Group &amp; WhatsApp Etiquette</h2>
              <p>
                Keep group messages relevant to spiritual learning, scheduled batch updates, and module discussions. Do not post political debates, unrelated forwards, promotional flyers, third-party group links, or repeated direct messages to fellow learners without their consent.
              </p>

              <h2>3. Privacy &amp; Personal Boundaries</h2>
              <p>
                Never take screenshots, record participant conversations, or share another learner's phone number, photo, or personal story outside the group. If you wish to share your own feedback publicly, you can submit it through our Testimonials page.
              </p>

              <h2>4. Recordings &amp; Learning Material Usage</h2>
              <p>
                All study guides, slides, recorded content (where provided), and ₹99 digital remedy PDFs remain the intellectual property of {SITE_CONFIG.brandName}. Copying, re-uploading, forwarding, or conducting unauthorized resales of our materials is strictly prohibited.
              </p>

              <h2>5. Educational &amp; Safety Responsibility</h2>
              <p>
                Spiritual and occult sciences studies are shared strictly for personal reflection, cultural understanding, and structured learning. Learners must not claim guaranteed outcomes or substitute spiritual practices for qualified medical, psychological, legal, or financial care.
              </p>

              <h2>6. Moderation &amp; Reporting Violations</h2>
              <p>
                Our moderation team reserves the right to remove posts, issue warnings, or revoke community and batch access when rules are breached. If you witness behavior that compromises safety or respect, please reach out promptly to our support team.
              </p>

              <div className="ds-hero-cta-row ds-inline-cta-top">
                <a
                  href="/contact"
                  onClick={makeNavHandler(onNavigate, '/contact')}
                  className="btn btn-primary"
                >
                  <span>Contact Support</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
              </div>
            </article>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
