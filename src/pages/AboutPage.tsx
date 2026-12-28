import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { ABOUT_SECTIONS, MODALITY_CATEGORIES } from '../data/siteData';
import {
  BrandImage,
  CredentialsBand,
  makeNavHandler,
  PageHero,
  Reveal,
  type NavigateFn,
} from '../components/SharedUI';

interface AboutPageProps {
  onNavigate: NavigateFn;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="ds-page">
      <PageHero
        kicker={SITE_CONFIG.philosophy}
        title="About DivyaShakti Occult Sciences"
        subtitle="A dedicated Occult Sciences learning platform based in Delhi, India, bringing together ancient wisdom, rare modalities and structured modern learning."
        bgImage={SITE_CONFIG.assets.finalCtaSanctuaryArt}
      />

      {/* 1. Our Introduction */}
      <section className="section-pad">
        <div className="container ds-intro-grid">
          <Reveal>
            <div className="ds-framed-media">
              <BrandImage
                src={SITE_CONFIG.assets.introAngelicArt}
                alt="Golden illumination symbolizing DivyaShakti Occult Sciences"
                className="ds-framed-img"
              />
            </div>
          </Reveal>
          <Reveal delayMs={80}>
            <span className="section-kicker">01. Our Introduction</span>
            <h2 className="section-title ds-left-title">
              Bringing Rare Occult Knowledge Into Structured Focus
            </h2>
            <p className="ds-prose">{ABOUT_SECTIONS.introduction}</p>
            <p className="ds-prose">
              Under our guiding philosophy - {SITE_CONFIG.philosophy} - we connect curious beginners, spiritual seekers and practitioners with specialised programs, live workshops and mentor-led learning experiences.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 2, 3, 4. Vision, Mission, Philosophy */}
      <section id="vision-mission" className="section-pad ds-section-alt ds-anchor-target">
        <div className="container">
          <div className="ds-three-col-grid">
            <Reveal>
              <div className="ds-info-card">
                <span className="ds-meta-line">02. Our Vision</span>
                <h2 className="ds-card-title">Our Vision</h2>
                <p className="ds-prose">{ABOUT_SECTIONS.vision}</p>
              </div>
            </Reveal>
            <Reveal delayMs={60}>
              <div className="ds-info-card">
                <span className="ds-meta-line">03. Our Mission</span>
                <h2 className="ds-card-title">Our Mission</h2>
                <p className="ds-prose">{ABOUT_SECTIONS.mission}</p>
              </div>
            </Reveal>
            <Reveal delayMs={120}>
              <div className="ds-info-card">
                <span className="ds-meta-line">04. Our Philosophy</span>
                <h2 className="ds-card-title">Our Philosophy</h2>
                <p className="ds-prose">{ABOUT_SECTIONS.philosophy}</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5. Our Approach to Learning */}
      <section className="section-pad">
        <div className="container">
          <Reveal className="section-header-center">
            <span className="section-kicker">05. Our Approach to Learning</span>
            <h2 className="section-title">How We Deliver Specialised Education</h2>
          </Reveal>
          <div className="ds-three-col-grid">
            {ABOUT_SECTIONS.approach.map((item, idx) => (
              <Reveal key={item.title} delayMs={idx * 70}>
                <div className="ds-info-card">
                  <span className="ds-meta-line">{String(idx + 1).padStart(2, '0')}</span>
                  <h3 className="ds-card-title">{item.title}</h3>
                  <p className="ds-prose">{item.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Our Specialised Learning Ecosystem */}
      <section className="section-pad ds-section-alt">
        <div className="container">
          <Reveal className="section-header-center">
            <span className="section-kicker">06. Our Specialised Learning Ecosystem</span>
            <h2 className="section-title">A World of 100+ Occult Modalities</h2>
            <p className="section-lead">
              Explore diverse spiritual traditions organised so you can discover rare modalities at your pace.
            </p>
          </Reveal>

          <div className="ds-modality-cat-grid">
            {MODALITY_CATEGORIES.map((cat) => (
              <a
                key={cat.id}
                href={`/modalities?category=${cat.id}`}
                onClick={makeNavHandler(onNavigate, `/modalities?category=${cat.id}`)}
                className="ds-modality-cat-card"
              >
                <span className="ds-modality-cat-num">{cat.index}</span>
                <h3 className="ds-modality-cat-title">{cat.title}</h3>
                <p className="ds-modality-cat-desc">{cat.description}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Institutional Credentials */}
      <div id="credentials" className="ds-anchor-target">
        <CredentialsBand />
      </div>

      {/* 8. Why DivyaShakti Exists */}
      <section className="section-pad ds-section-alt">
        <div className="container ds-narrow-center">
          <Reveal>
            <span className="section-kicker">08. Why DivyaShakti Exists</span>
            <h2 className="section-title">A Focused Home for Authentic Occult Study</h2>
            {ABOUT_SECTIONS.whyExists.map((para) => (
              <p key={para} className="ds-prose ds-lead-prose">
                {para}
              </p>
            ))}
            <div className="ds-hero-cta-row ds-center-row">
              <a
                href="/programs"
                onClick={makeNavHandler(onNavigate, '/programs')}
                className="btn btn-primary btn-lg"
              >
                <span>Explore Programs</span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a
                href="/contact"
                onClick={makeNavHandler(onNavigate, '/contact')}
                className="btn btn-outline-dark btn-lg"
              >
                <span>Connect With Us</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
