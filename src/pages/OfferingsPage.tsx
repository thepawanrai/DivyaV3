import React, { useState } from 'react';
import {
  ArrowRight,
  Calendar,
  Check,
  Clock,
  Video,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import {
  LEARNING_CATEGORIES,
  LIVE_WORKSHOPS,
  PROGRAMS,
  SELF_PACED_COURSES,
  type DurationTier,
} from '../data/siteData';
import { DigitalProductsShowcase } from '../components/DigitalProductsShowcase';
import {
  BrandImage,
  makeNavHandler,
  PageHero,
  ProgramCard,
  Reveal,
  type NavigateFn,
} from '../components/SharedUI';

interface OfferingsPageProps {
  onNavigate: NavigateFn;
  onOpenEnquiry: (programTitle: string, source: string) => void;
}

type OfferingFilter =
  | 'all'
  | 'live-workshops'
  | 'courses'
  | 'digital-products'
  | 'short-term'
  | 'mid-term'
  | 'long-term';

const OFFERING_TABS: { id: OfferingFilter; label: string }[] = [
  { id: 'all', label: 'All Offerings' },
  { id: 'live-workshops', label: 'Live Workshops' },
  { id: 'courses', label: 'Courses' },
  { id: 'digital-products', label: 'Digital Products' },
  { id: 'short-term', label: 'Short-Term' },
  { id: 'mid-term', label: 'Mid-Term' },
  { id: 'long-term', label: 'Long-Term' },
];

export const OfferingsPage: React.FC<OfferingsPageProps> = ({
  onNavigate,
  onOpenEnquiry,
}) => {
  const [activeFilter, setActiveFilter] = useState<OfferingFilter>('all');

  const showSection = (key: Exclude<OfferingFilter, 'all'>) =>
    activeFilter === 'all' || activeFilter === key;

  const showDurationOverview =
    activeFilter === 'all' ||
    activeFilter === 'short-term' ||
    activeFilter === 'mid-term' ||
    activeFilter === 'long-term';

  const getProgramsForTier = (tier: DurationTier) =>
    PROGRAMS.filter((p) => p.durationTier === tier);

  const visibleTiers =
    activeFilter === 'short-term' ||
    activeFilter === 'mid-term' ||
    activeFilter === 'long-term'
      ? LEARNING_CATEGORIES.filter((cat) => cat.id === activeFilter)
      : LEARNING_CATEGORIES;

  return (
    <div className="ds-page">
      <PageHero
        kicker="Complete Learning Ecosystem"
        title="Our Offerings"
        subtitle="Explore live workshops, self-paced courses, ₹99 digital remedy guides, and structured short-term, mid-term, and long-term programs under one roof."
        bgImage={SITE_CONFIG.assets.heroMainArt}
      />

      {/* INTERACTIVE FILTER BAR */}
      <section className="ds-offerings-filter-band" aria-label="Filter offerings">
        <div className="container">
          <div className="ds-offerings-tabs" role="tablist" aria-label="Offering categories">
            {OFFERING_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`ds-dp-filter-btn${isActive ? ' is-active' : ''}`}
                  onClick={() => setActiveFilter(tab.id)}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 1. LIVE WORKSHOPS */}
      {showSection('live-workshops') && (
        <section
          className="section-pad"
          id="offerings-live-workshops"
          aria-labelledby="offerings-live-heading"
        >
          <div className="container">
            <Reveal className="section-header-center">
              <span className="section-kicker">Interactive Cohorts</span>
              <h2 className="section-title" id="offerings-live-heading">
                Live Workshops
              </h2>
              <p className="section-lead">
                Interactive live online masterclasses and workshops with flexible batch timings.
              </p>
            </Reveal>

            <div className="ds-workshops-list">
              {LIVE_WORKSHOPS.map((ws, idx) => (
                <Reveal key={ws.id} delayMs={idx * 55}>
                  <article className="ds-workshop-card">
                    <div className="ds-workshop-main">
                      <div className="ds-meta-line">
                        <span>{ws.category}</span>
                        <span aria-hidden="true">&middot;</span>
                        <span className="ds-gold-text">{ws.status}</span>
                      </div>
                      <h3 className="ds-workshop-title">
                        {ws.programSlug ? (
                          <a
                            href={`/programs/${ws.programSlug}`}
                            onClick={makeNavHandler(onNavigate, `/programs/${ws.programSlug}`)}
                          >
                            {ws.title}
                          </a>
                        ) : (
                          ws.title
                        )}
                      </h3>
                      <p className="ds-prose">{ws.description}</p>

                      <dl className="ds-workshop-meta-grid">
                        <div>
                          <dt>
                            <Calendar size={14} aria-hidden="true" />
                            <span>Date</span>
                          </dt>
                          <dd>{ws.dateLabel}</dd>
                        </div>
                        <div>
                          <dt>
                            <Clock size={14} aria-hidden="true" />
                            <span>Time</span>
                          </dt>
                          <dd>{ws.timeLabel}</dd>
                        </div>
                        <div>
                          <dt>
                            <Video size={14} aria-hidden="true" />
                            <span>Format</span>
                          </dt>
                          <dd>{ws.format}</dd>
                        </div>
                      </dl>
                    </div>

                    <div className="ds-workshop-actions">
                      {ws.programSlug && (
                        <a
                          href={`/programs/${ws.programSlug}`}
                          onClick={makeNavHandler(onNavigate, `/programs/${ws.programSlug}`)}
                          className="btn btn-primary btn-block"
                        >
                          <span>{ws.ctaLabel}</span>
                          <ArrowRight size={15} aria-hidden="true" />
                        </a>
                      )}
                      <button
                        type="button"
                        className="btn btn-outline-dark btn-block"
                        onClick={() => onOpenEnquiry(ws.title, `offerings_workshop_${ws.id}`)}
                      >
                        Request Schedule
                      </button>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>

            <div className="ds-section-cta-center">
              <a
                href="/live-workshops"
                onClick={makeNavHandler(onNavigate, '/live-workshops')}
                className="btn btn-outline-dark"
              >
                <span>Open Live Workshops Page</span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      )}

      {/* 2. SELF-PACED COURSES */}
      {showSection('courses') && (
        <section
          className={`section-pad${activeFilter === 'all' ? ' ds-section-alt' : ''}`}
          id="offerings-courses"
          aria-labelledby="offerings-courses-heading"
        >
          <div className="container">
            <Reveal className="section-header-center">
              <span className="section-kicker">Learn at Your Own Pace</span>
              <h2 className="section-title" id="offerings-courses-heading">
                Self-Paced Courses
              </h2>
              <p className="section-lead">
                Recorded study tracks across angelic and energy modalities—register for updates.
              </p>
            </Reveal>

            <div className="ds-programs-grid ds-courses-grid">
              {SELF_PACED_COURSES.map((course, idx) => (
                <Reveal key={course.slug} delayMs={idx * 60}>
                  <article className="ds-program-card ds-course-card">
                    <div className="ds-program-media">
                      <BrandImage
                        src={course.image}
                        alt={course.imageAlt}
                        className="ds-program-img"
                        fallbackTitle={course.title}
                      />
                    </div>
                    <div className="ds-program-body">
                      <div className="ds-meta-line">
                        <span>{course.number}</span>
                        <span aria-hidden="true">&middot;</span>
                        <span>{course.category}</span>
                        <span aria-hidden="true">&middot;</span>
                        <span>{course.level}</span>
                      </div>

                      <h3 className="ds-program-title">{course.title}</h3>
                      <p className="ds-program-desc">{course.shortDescription}</p>

                      <ul className="ds-course-topics">
                        {course.topics.map((topic) => (
                          <li key={topic}>
                            <Check size={14} strokeWidth={2.4} aria-hidden="true" />
                            <span>{topic}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="ds-course-status-row">
                        <span className="ds-course-status-label">{course.availability}</span>
                        <span className="ds-course-release-note">{course.releaseNote}</span>
                      </div>

                      <div className="ds-course-actions">
                        <button
                          type="button"
                          className="btn btn-primary btn-block"
                          onClick={() => onOpenEnquiry(course.title, `offerings_course_${course.slug}`)}
                        >
                          <span>Register Interest</span>
                          <ArrowRight size={15} aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>

            <div className="ds-section-cta-center">
              <a
                href="/courses"
                onClick={makeNavHandler(onNavigate, '/courses')}
                className="btn btn-outline-dark"
              >
                <span>Open Courses Page</span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      )}

      {/* 3. DIGITAL PRODUCTS */}
      {showSection('digital-products') && (
        <section
          className="section-pad"
          id="offerings-digital-products"
          aria-labelledby="offerings-dp-heading"
        >
          <div className="container">
            <Reveal className="section-header-center">
              <span className="section-kicker">Instant Digital Guides</span>
              <h2 className="section-title" id="offerings-dp-heading">
                Digital Products
              </h2>
              <p className="section-lead">
                Practical remedy guides and switch word PDFs at ₹99 each—instant delivery.
              </p>
            </Reveal>

            <DigitalProductsShowcase
              onNavigate={onNavigate}
              onOpenEnquiry={onOpenEnquiry}
              sourcePrefix="offerings_digital_products"
            />

            <div className="ds-section-cta-center">
              <a
                href="/digital-products"
                onClick={makeNavHandler(onNavigate, '/digital-products')}
                className="btn btn-outline-dark"
              >
                <span>Open Digital Products Page</span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      )}

      {/* 4. SHORT-TERM, MID-TERM & LONG-TERM PROGRAMS */}
      {showDurationOverview && (
        <section
          className={`section-pad${activeFilter === 'all' ? ' ds-section-alt' : ''}`}
          id="offerings-duration-programs"
          aria-labelledby="offerings-duration-heading"
        >
          <div className="container">
            <Reveal className="section-header-center">
              <span className="section-kicker">Structured Learning Paths</span>
              <h2 className="section-title" id="offerings-duration-heading">
                {activeFilter === 'short-term'
                  ? 'Short-Term Programs'
                  : activeFilter === 'mid-term'
                    ? 'Mid-Term Programs'
                    : activeFilter === 'long-term'
                      ? 'Long-Term Programs'
                      : 'Short-Term, Mid-Term & Long-Term Programs'}
              </h2>
              <p className="section-lead">
                Choose from 1-day masterclasses, multi-day workshops, or extended advanced tracks.
              </p>
            </Reveal>

            <div className="ds-offerings-tier-stack">
              {visibleTiers.map((tier, idx) => {
                const tierPrograms = getProgramsForTier(tier.id as DurationTier);
                return (
                  <Reveal key={tier.id} delayMs={idx * 60}>
                    <div className="ds-offerings-tier-block">
                      <div className="ds-offerings-tier-card">
                        <div className="ds-offerings-tier-media">
                          <BrandImage
                            src={tier.image}
                            alt={`${tier.title} - ${tier.durationLabel}`}
                            className="ds-category-img"
                            fallbackTitle={tier.title}
                          />
                        </div>
                        <div className="ds-offerings-tier-body">
                          <span className="ds-meta-line">
                            <span>{tier.index}.</span>
                            <span aria-hidden="true">&middot;</span>
                            <span className="ds-gold-text">{tier.durationLabel}</span>
                          </span>
                          <h3 className="ds-offerings-tier-title">{tier.title}</h3>
                          <p className="ds-prose">{tier.description}</p>
                          <div className="ds-offerings-tier-actions">
                            <a
                              href={`/programs?duration=${tier.filterParam}`}
                              onClick={makeNavHandler(
                                onNavigate,
                                `/programs?duration=${tier.filterParam}`,
                              )}
                              className="btn btn-outline-dark"
                            >
                              <span>Explore {tier.title}</span>
                              <ArrowRight size={15} aria-hidden="true" />
                            </a>
                          </div>
                        </div>
                      </div>

                      {tierPrograms.length > 0 ? (
                        <div className="ds-offerings-tier-programs">
                          {tierPrograms.map((program) => (
                            <ProgramCard
                              key={program.slug}
                              program={program}
                              onNavigate={onNavigate}
                            />
                          ))}
                        </div>
                      ) : (
                        <div className="ds-offerings-tier-note">
                          <p className="ds-prose">
                            Upcoming {tier.title.toLowerCase()} ({tier.durationLabel.toLowerCase()}) are announced as each cohort is finalised.
                          </p>
                          <button
                            type="button"
                            className="btn btn-outline-dark btn-sm"
                            onClick={() =>
                              onOpenEnquiry(
                                `${tier.title} (${tier.durationLabel})`,
                                `offerings_tier_${tier.id}`,
                              )
                            }
                          >
                            Register Interest
                          </button>
                        </div>
                      )}
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* CLOSING CTA */}
      <section className="section-pad final-cta-bg-wrap ds-final-cta">
        <BrandImage
          src={SITE_CONFIG.assets.finalCtaSanctuaryArt}
          alt=""
          className="final-cta-bg-img"
        />
        <div className="container ds-final-cta-inner">
          <img
            src={SITE_CONFIG.assets.faviconUrl}
            alt=""
            className="ds-emblem-crest ds-final-crest"
            aria-hidden="true"
          />
          <h2 className="ds-final-title">Not Sure Where to Begin?</h2>
          <p className="ds-final-sub">
            Reach out to our team for guidance on choosing between live workshops, upcoming courses, digital remedy guides, or structured learning tracks.
          </p>
          <div className="ds-hero-cta-row ds-center-row">
            <button
              type="button"
              className="btn btn-primary btn-lg"
              onClick={() => onOpenEnquiry('General Occult Learning Enquiry', 'offerings_final_cta')}
            >
              <span>Request Guidance</span>
              <ArrowRight size={17} aria-hidden="true" />
            </button>
            <a
              href="/contact"
              onClick={makeNavHandler(onNavigate, '/contact')}
              className="btn btn-outline-dark btn-lg"
            >
              <span>Contact Us</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
