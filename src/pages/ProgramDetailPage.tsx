import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  Check,
  ChevronDown,
  Compass,
  ExternalLink,
  Eye,
  Feather,
  Headphones,
  Heart,
  Layers,
  Users,
  Video,
} from 'lucide-react';
import { formatINR, getWhatsAppEnquiryUrl, SITE_CONFIG } from '../config/siteConfig';
import { BrandMark } from '../components/BrandMark';
import { ARCHANGEL_GALLERY, type ProgramEntry } from '../data/siteData';
import {
  BrandImage,
  makeNavHandler,
  Reveal,
  type NavigateFn,
} from '../components/SharedUI';

interface ProgramDetailPageProps {
  program: ProgramEntry;
  onNavigate: NavigateFn;
  onOpenEnquiry: (programTitle: string, source: string) => void;
}

function renderWhyIcon(
  icon: 'feather' | 'heart' | 'compass' | 'book' | 'eye' | 'layers',
) {
  const props = { size: 22, strokeWidth: 1.8, 'aria-hidden': true as const };
  switch (icon) {
    case 'feather':
      return <Feather {...props} />;
    case 'heart':
      return <Heart {...props} />;
    case 'compass':
      return <Compass {...props} />;
    case 'book':
      return <BookOpen {...props} />;
    case 'eye':
      return <Eye {...props} />;
    case 'layers':
      return <Layers {...props} />;
  }
}

function renderPillarIcon(id: 'recordings' | 'certification' | 'support') {
  const props = { size: 20, strokeWidth: 2, 'aria-hidden': true as const };
  switch (id) {
    case 'recordings':
      return <Video {...props} />;
    case 'certification':
      return <Award {...props} />;
    case 'support':
      return <Headphones {...props} />;
  }
}

export const ProgramDetailPage: React.FC<ProgramDetailPageProps> = ({
  program,
  onNavigate,
  onOpenEnquiry,
}) => {
  const [openModules, setOpenModules] = useState<string[]>(() => {
    if (program.curriculum.length === 0) return [];
    const initial = [program.curriculum[0].number];
    const archangelMod = program.curriculum.find((m) => m.isArchangelModule);
    if (archangelMod && !initial.includes(archangelMod.number)) {
      initial.push(archangelMod.number);
    }
    return initial;
  });
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const gatewayUrl = SITE_CONFIG.integrations.paymentGatewayUrls[program.slug]?.trim() || '';
  const whatsappUrl = getWhatsAppEnquiryUrl(program.title);
  const hasPrice = typeof program.price === 'number';
  const isComingSoon = program.availability === 'Coming Soon';

  const primaryCtaText = isComingSoon
    ? 'REGISTER YOUR INTEREST'
    : hasPrice
      ? `SECURE YOUR ENROLLMENT – ${formatINR(program.price as number)}`
      : 'ENQUIRE FOR ENROLLMENT';

  const toggleModule = (modNum: string) => {
    setOpenModules((prev) =>
      prev.includes(modNum) ? prev.filter((id) => id !== modNum) : [...prev, modNum],
    );
  };

  const renderPrimaryAction = (source: string, labelOverride?: string) => {
    if (gatewayUrl && !isComingSoon) {
      return (
        <a
          href={gatewayUrl}
          target="_top"
          rel="noopener noreferrer"
          className="btn btn-primary btn-lg tabular-nums"
        >
          <span>{labelOverride || primaryCtaText}</span>
          <ArrowRight size={17} aria-hidden="true" />
        </a>
      );
    }
    return (
      <button
        type="button"
        className="btn btn-primary btn-lg tabular-nums"
        onClick={() => onOpenEnquiry(program.title, source)}
      >
        <span>{labelOverride || primaryCtaText}</span>
        <ArrowRight size={17} aria-hidden="true" />
      </button>
    );
  };

  return (
    <div className="ds-page ds-workshop-lp">
      {/* 1. SPLIT HERO SECTION */}
      <section className="hero-section ds-lp-hero" id="home">
        <img
          src={SITE_CONFIG.assets.faviconUrl}
          alt=""
          aria-hidden="true"
          className="ds-emblem-crest hero-emblem-watermark"
        />
        <div className="container">
          <div className="ds-lp-back-row">
            <a
              href="/live-workshops"
              onClick={makeNavHandler(onNavigate, '/live-workshops')}
              className="ds-back-link"
            >
              <ArrowLeft size={15} aria-hidden="true" />
              <span>Live Workshops</span>
            </a>
          </div>

          <div className="hero-split-grid">
            <div className="hero-head-block">
              <h1 className="hero-headline">
                {program.heroHeadlinePrefix ? (
                  <>
                    {program.heroHeadlinePrefix}{' '}
                    <span className="hero-headline-accent">
                      {program.heroHeadlineAccent || program.shortTitle}
                    </span>
                  </>
                ) : (
                  program.title
                )}
              </h1>
              <p className="hero-subheadline">
                {program.heroSubheadline || program.subtitle}
              </p>
            </div>

            <div className="hero-details-block">
              <ul className="hero-checklist">
                {(program.heroChecklist && program.heroChecklist.length > 0
                  ? program.heroChecklist
                  : program.highlights
                ).map((item) => (
                  <li key={item}>
                    <Check size={16} strokeWidth={2.4} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="hero-cta-group">
                <div className="hero-cta-row">
                  {renderPrimaryAction(
                    `lp_hero_${program.slug}`,
                    isComingSoon ? 'REGISTER YOUR INTEREST' : 'SECURE YOUR ENROLLMENT NOW',
                  )}
                  {whatsappUrl && (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline-dark btn-lg"
                    >
                      <span>WhatsApp Enquiry</span>
                      <ExternalLink size={15} aria-hidden="true" />
                    </a>
                  )}
                </div>
                <p className="hero-cta-note">
                  {program.heroCtaNote ||
                    `Join the DivyaShakti ${program.shortTitle} Learning Experience.`}
                </p>
              </div>
            </div>

            <div className="hero-art-col">
              <div className="hero-vsl-card">
                <div className="hero-art-frame">
                  <BrandImage
                    src={program.image}
                    alt={program.imageAlt}
                    className="hero-art-img"
                    fallbackTitle={program.shortTitle}
                    objectPosition={
                      program.slug === 'angel-reiki-healing' ? 'center 18%' : 'center center'
                    }
                    loading="eager"
                  />
                </div>
              </div>

              <div className="hero-offer-meta">
                <div className="hero-highlight-box tabular-nums">
                  <div className="hero-vsl-caption">
                    <span>{program.title}</span>
                    <span className="ds-lp-accent-text">{program.durationLabel}</span>
                  </div>
                  <div className="hero-highlight-copy">
                    <p className="hero-highlight-title">
                      {program.heroHighlightTitle ||
                        (hasPrice ? `Enrollment Fee: ${formatINR(program.price as number)}` : program.availability)}
                      {program.heroHighlightStrike && (
                        <>
                          {' '}
                          <span className="strike-price ds-lp-strike-inline">
                            {program.heroHighlightStrike}
                          </span>
                        </>
                      )}
                    </p>
                    <p className="hero-highlight-sub">
                      {program.heroHighlightSub || `${SITE_CONFIG.brandName} · ${SITE_CONFIG.tagline}`}
                    </p>
                  </div>
                </div>

                <div className="hero-meta-inline tabular-nums">
                  <span className="hero-meta-item">
                    <Calendar size={16} aria-hidden="true" />
                    <span>{program.durationLabel}</span>
                  </span>
                  <span className="hero-meta-item">
                    <Users size={16} aria-hidden="true" />
                    <span>{program.format}</span>
                  </span>
                  <span className="hero-meta-item">
                    <Feather size={16} aria-hidden="true" />
                    <span>{program.availability}</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PROGRAM INTRODUCTION */}
      <section className="section" id="about-program">
        <div className="container">
          <Reveal className="section-header">
            <span className="section-kicker">Program Introduction</span>
            <h2 className="section-title">
              {program.introHeading || `About ${program.shortTitle}`}
            </h2>
            {program.introLead && <p className="section-lead">{program.introLead}</p>}
          </Reveal>

          <Reveal delayMs={60}>
            <div className="intro-card">
              <div className="intro-prose">
                {program.overview.map((para) => (
                  <p key={para}>{para}</p>
                ))}
                {program.introPillars && program.introPillars.length > 0 && (
                  <div className="intro-pillars ds-lp-intro-pillars">
                    {program.introPillars.map((pillar) => (
                      <div key={pillar.num} className="intro-pillar-item">
                        <span className="intro-pillar-num tabular-nums">{pillar.num}</span>
                        <span>{pillar.text}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <div className="intro-art-wrap">
                  <BrandImage
                    src={program.introImage || program.image}
                    alt={program.introImageAlt || program.imageAlt}
                    className="intro-art-img"
                    fallbackTitle={program.shortTitle}
                  />
                </div>
                <p className="ds-lp-intro-caption">
                  {program.introCaption ||
                    'A calm, structured spiritual education approach focused on understanding, reflection, and disciplined practice.'}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. WHY LEARN / 6-PILLAR SECTION */}
      {program.whyLearnCards && program.whyLearnCards.length > 0 && (
        <section className="section section-dark" id="program-benefits">
          <div className="container">
            <Reveal className="section-header">
              <span className="section-kicker">
                {program.whyLearnKicker || `Why Learn ${program.shortTitle}`}
              </span>
              <h2 className="section-title">
                {program.whyLearnHeading || 'Discover a New Dimension of Spiritual Learning'}
              </h2>
              {program.whyLearnLead && <p className="section-lead">{program.whyLearnLead}</p>}
            </Reveal>

            <div className="why-grid-6">
              {program.whyLearnCards.map((card, idx) => (
                <Reveal key={card.num} delayMs={idx * 45}>
                  <article className="pain-card">
                    <span className="pain-icon-box" aria-hidden="true">
                      {renderWhyIcon(card.icon)}
                    </span>
                    <div>
                      <h3 className="pain-title">{card.title}</h3>
                      <p className="pain-desc">{card.description}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>

            {program.whyLearnTransition && (
              <p className="pain-transition">{program.whyLearnTransition}</p>
            )}

            <div className="section-cta-wrap ds-lp-cta-tight">
              {renderPrimaryAction(`lp_benefits_${program.slug}`)}
            </div>
          </div>
        </section>
      )}

      {/* 4. TIMELINE & CURRICULUM */}
      <section className="section section-alt" id="curriculum">
        <div className="container">
          <Reveal className="section-header">
            <span className="section-kicker">
              {program.curriculum.length > 0
                ? `Complete ${program.curriculum.length}-Module Syllabus`
                : 'Program Roadmap'}
            </span>
            <h2 className="section-title">
              {program.curriculum.length > 0
                ? `What Will You Learn in ${program.shortTitle}?`
                : `How the ${program.shortTitle} Launch Is Structured`}
            </h2>
            <p className="section-lead">
              A Structured Learning Experience With {SITE_CONFIG.brandName}.
            </p>
          </Reveal>

          {program.timeline && program.timeline.length > 0 && (
            <div className="timeline-list">
              {program.timeline.map((phase) => (
                <div key={phase.step} className="timeline-step">
                  <span className="timeline-node tabular-nums">{phase.step}</span>
                  <div className="timeline-body">
                    <h3 className="timeline-title">{phase.title}</h3>
                    <p className="timeline-desc">{phase.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {program.curriculum.length > 0 ? (
            <>
              {program.curriculum.length > 1 && (
                <div className="curriculum-toggle-row">
                  <button
                    type="button"
                    className="btn btn-outline-dark btn-sm"
                    onClick={() =>
                      setOpenModules(
                        openModules.length === program.curriculum.length
                          ? []
                          : program.curriculum.map((m) => m.number),
                      )
                    }
                  >
                    {openModules.length === program.curriculum.length
                      ? 'Collapse All Modules'
                      : 'Expand All Modules'}
                  </button>
                </div>
              )}

              <div className="curriculum-grid">
                {program.curriculum.map((mod, mIdx) => {
                  const isOpen = openModules.includes(mod.number);
                  return (
                    <article key={mod.number} className="curriculum-card">
                      <div
                        className={`curriculum-card-head ${
                          isOpen
                            ? 'curriculum-card-head-open'
                            : 'curriculum-card-head-collapsible'
                        }`}
                      >
                        <button
                          type="button"
                          className="curriculum-card-btn"
                          aria-expanded={isOpen}
                          onClick={() => toggleModule(mod.number)}
                        >
                          <span className="ds-lp-mod-head">
                            <span className="curriculum-badge tabular-nums">{mIdx + 1}</span>
                            <span>
                              <span className="ds-lp-mod-eyebrow">{mod.number}</span>
                              <h3 className="curriculum-card-title">{mod.title}</h3>
                            </span>
                          </span>
                          <span
                            className={`curriculum-card-chevron${isOpen ? ' is-open' : ''}`}
                            aria-hidden="true"
                          >
                            <ChevronDown size={16} strokeWidth={2.2} />
                          </span>
                        </button>
                      </div>

                      {isOpen && (
                        <div>
                          <ol className="curriculum-list">
                            {mod.points.map((pt, pIdx) => (
                              <li key={pt} className="curriculum-item">
                                <span className="curriculum-num tabular-nums">
                                  {String(pIdx + 1).padStart(2, '0')}.
                                </span>
                                <span className="curriculum-name">{pt}</span>
                              </li>
                            ))}
                          </ol>

                          {mod.isArchangelModule && (
                            <div className="archangel-showcase">
                              <div className="archangel-showcase-head">
                                <h4 className="archangel-showcase-title">
                                  15 Archangels – Complete Guided Introduction
                                </h4>
                                <p className="archangel-showcase-note">
                                  Traditional roles &amp; associations explored in depth during live class
                                </p>
                              </div>
                              <div className="archangel-grid">
                                {ARCHANGEL_GALLERY.map((aa) => (
                                  <div key={aa.index} className="archangel-card">
                                    <div className="archangel-thumb-wrap">
                                      <BrandImage
                                        src={aa.image}
                                        alt={`${aa.label} classical portrait`}
                                        className="archangel-thumb"
                                        fallbackTitle={aa.label}
                                        objectPosition="center top"
                                      />
                                    </div>
                                    <span className="archangel-num tabular-nums">{aa.index}</span>
                                    <p className="archangel-label">{aa.label}</p>
                                    <p className="archangel-meta">{aa.topics}</p>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </>
          ) : (
            <div className="ds-empty-state">
              <h3>Detailed Syllabus Coming Soon</h3>
              <p>
                Curriculum modules for {program.title} are not yet published. Register your interest to be notified as soon as the confirmed syllabus is released.
              </p>
              <button
                type="button"
                className="btn btn-outline-dark"
                onClick={() => onOpenEnquiry(program.title, `lp_curriculum_${program.slug}`)}
              >
                Request Updates
              </button>
            </div>
          )}

          <div className="section-cta-wrap">
            {renderPrimaryAction(
              `lp_curriculum_cta_${program.slug}`,
              isComingSoon
                ? 'NOTIFY ME AT LAUNCH'
                : hasPrice
                  ? `ENROLL NOW – ${formatINR(program.price as number)}`
                  : 'ENQUIRE NOW',
            )}
          </div>
        </div>
      </section>

      {/* 5. EXCLUSIVE PROGRAM BONUS */}
      {program.bonuses.length > 0 && (
        <section className="section section-booster" id="exclusive-bonus">
          <div className="container">
            <Reveal className="section-header">
              <span className="section-kicker">Exclusive Program Bonus</span>
              <h2 className="section-title">Your Enrollment Comes With an Exclusive Bonus</h2>
              <p className="section-lead">Included with your {program.title} enrollment.</p>
            </Reveal>

            {program.bonuses.map((bonus) => (
              <Reveal key={bonus.title} delayMs={60}>
                <div className="bonus-split-card">
                  {bonus.image && (
                    <div className="bonus-art-wrap">
                      <BrandImage
                        src={bonus.image}
                        alt={bonus.title}
                        className="bonus-art-img"
                        objectPosition="center top"
                      />
                    </div>
                  )}
                  <div className="bonus-content">
                    <span className="bonus-label">EXCLUSIVE PROGRAM BONUS</span>
                    <h3 className="bonus-title">{bonus.title}</h3>
                    <p className="bonus-desc">{bonus.description}</p>
                    <ul className="bonus-highlights">
                      {bonus.highlights.map((hl) => (
                        <li key={hl}>
                          <Check size={16} strokeWidth={2.4} aria-hidden="true" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* 6. EARLY ENROLLMENT OFFER */}
      {program.earlyOffer && (
        <section className="section section-dark offer-bg-section" id="early-offer">
          <BrandImage
            src={SITE_CONFIG.assets.offerCelestialArt}
            alt=""
            className="offer-bg-art"
          />
          <div className="container offer-bg-content">
            <Reveal className="section-header">
              <span className="section-kicker">{program.earlyOffer.kicker}</span>
              <h2 className="section-title">{program.earlyOffer.title}</h2>
              <p className="section-lead">{program.earlyOffer.subtitle}</p>
            </Reveal>

            <div className="offer-grid-2">
              <article className="offer-dark-card">
                <span className="section-kicker ds-lp-tight-kicker">Main Program</span>
                <h3 className="pain-title ds-lp-offer-title">{program.title}</h3>
                <p className="pain-desc">
                  {program.durationLabel} · {program.format}
                </p>

                <div className="offer-price-rows tabular-nums">
                  <div className="offer-price-row">
                    <span>Market Price</span>
                    <span className="strike-price">{formatINR(program.earlyOffer.marketPrice)}</span>
                  </div>
                  <div className="offer-price-row">
                    <span>Regular Enrollment Price</span>
                    <span className="strike-price">{formatINR(program.earlyOffer.regularPrice)}</span>
                  </div>
                  <div className="offer-price-row offer-price-row-main">
                    <span>Early Enrollment Price</span>
                    <span className="offer-price-big">
                      {formatINR(program.earlyOffer.earlyPrice)}
                    </span>
                  </div>
                </div>
              </article>

              <article className="offer-dark-card offer-dark-card-gift">
                <span className="section-kicker ds-lp-tight-kicker">
                  Complimentary With Qualifying Early Enrollment
                </span>
                <h3 className="pain-title ds-lp-offer-title ds-lp-amber-title">
                  {program.earlyOffer.bonusTitle}
                </h3>
                <p className="pain-desc tabular-nums ds-lp-white-text">
                  Standalone value: <strong>{formatINR(program.earlyOffer.bonusValue)}</strong>
                </p>
                <p className="pain-desc">{program.earlyOffer.bonusDescription}</p>
              </article>
            </div>

            <div className="section-cta-wrap">
              {renderPrimaryAction(
                `lp_early_offer_${program.slug}`,
                program.earlyOffer.ctaLabel.toUpperCase(),
              )}
            </div>
          </div>
        </section>
      )}

      {/* 7. ABOUT THE PLATFORM & PILLARS */}
      <section className="section section-alt" id="about-platform">
        <div className="container">
          <div className="platform-card ds-lp-platform-solo">
            <div>
              <BrandMark variant="platform" />
            </div>
            <div>
              <span className="section-kicker">About The Platform</span>
              <h2 className="section-title ds-lp-platform-title">{SITE_CONFIG.brandName}</h2>
              <p className="section-lead ds-lp-platform-lead">
                <strong>{SITE_CONFIG.tagline}</strong> {SITE_CONFIG.description}
              </p>
            </div>
          </div>

          {program.platformPillars && program.platformPillars.length > 0 && (
            <div className="platform-pillars-grid" aria-label="DivyaShakti Platform Features">
              {program.platformPillars.map((pillar) => (
                <article key={pillar.id} className="platform-pillar-card">
                  <div className="platform-pillar-icon" aria-hidden="true">
                    {renderPillarIcon(pillar.id)}
                  </div>
                  <h3 className="platform-pillar-title">{pillar.title}</h3>
                  <p className="platform-pillar-desc">{pillar.description}</p>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 8. WHO SHOULD JOIN */}
      <section className="section" id="who-should-join">
        <div className="container">
          <Reveal className="section-header">
            <span className="section-kicker">Who Should Join</span>
            <h2 className="section-title">
              {program.audienceHeading || 'Is This Program Right for You?'}
            </h2>
          </Reveal>

          <div className="booster-grid">
            {program.whoShouldJoin.map((card, idx) => (
              <Reveal key={card.title} delayMs={idx * 50}>
                <article className="booster-card">
                  <div className="booster-head">
                    <span className="booster-num tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <h3 className="booster-title">{card.title}</h3>
                  </div>
                  <p className="booster-desc">{card.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9. WHAT YOU RECEIVE */}
      {program.includedChecklist && program.includedChecklist.length > 0 && (
        <section className="section section-alt" id="what-you-receive">
          <div className="container">
            <Reveal className="section-header">
              <span className="section-kicker">
                {isComingSoon ? 'What to Expect' : 'Included With Enrollment'}
              </span>
              <h2 className="section-title">
                {isComingSoon ? 'What Registered Learners Receive' : 'What You Receive'}
              </h2>
            </Reveal>

            <div className="checklist-box">
              <ul className="checklist-items">
                {program.includedChecklist.map((item) => (
                  <li
                    key={item.text}
                    className={`checklist-item${item.isBonus ? ' checklist-item-bonus' : ''}`}
                  >
                    <Check size={18} strokeWidth={2.4} aria-hidden="true" />
                    <div>
                      <span>{item.text}</span>
                      {item.note && <p className="checklist-item-note tabular-nums">{item.note}</p>}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* 10. PROGRAM INVESTMENT & ENROLLMENT */}
      <section className="section section-alt" id="enrollment">
        <div className="container">
          <Reveal className="section-header">
            <span className="section-kicker">Program Investment &amp; Enrollment</span>
            <h2 className="section-title">
              {isComingSoon
                ? `Register Interest in ${program.title}`
                : `Begin Your ${program.shortTitle} Learning Journey`}
            </h2>
          </Reveal>

          <div className="schedule-grid">
            <div className="schedule-box">
              <span className="schedule-label">Duration</span>
              <strong className="schedule-value">{program.durationLabel}</strong>
            </div>
            <div className="schedule-box">
              <span className="schedule-label">Format</span>
              <strong className="schedule-value">{program.format}</strong>
            </div>
            <div className="schedule-box">
              <span className="schedule-label">
                {program.valueBreakdown ? 'Market Value' : 'Status'}
              </span>
              <strong
                className={`schedule-value tabular-nums${program.valueBreakdown ? ' strike-price' : ''}`}
              >
                {program.valueBreakdown
                  ? formatINR(program.valueBreakdown.grandTotal)
                  : program.availability}
              </strong>
            </div>
            <div className="schedule-box">
              <span className="schedule-label">
                {program.earlyOffer ? 'Early Offer Price' : 'Program Fee'}
              </span>
              <strong className="schedule-value schedule-value-highlight tabular-nums">
                {hasPrice ? formatINR(program.price as number) : 'To Be Announced'}
              </strong>
            </div>
          </div>

          {program.valueBreakdown && (
            <div className="value-compare-card tabular-nums" aria-label="Program Value Comparison">
              <div className="value-compare-head">
                <span className="section-kicker ds-lp-tight-kicker">
                  Complete Value Comparison
                </span>
                <h3 className="value-compare-title">Everything Included With Your Enrollment</h3>
              </div>

              <div className="value-compare-list">
                {program.valueBreakdown.items.map((item) => (
                  <div
                    key={item.name}
                    className={`value-compare-row${item.isBonus ? ' value-compare-row-bonus' : ''}`}
                  >
                    <div className="value-compare-item">
                      <span className="value-compare-num">{item.num}</span>
                      <div>
                        <p className="value-compare-name">{item.name}</p>
                        <p className="value-compare-sub">{item.sub}</p>
                      </div>
                    </div>
                    <div className="value-compare-price-col">
                      <span className="value-compare-amount strike-price">
                        {formatINR(item.amount)}
                      </span>
                      <span
                        className={`value-compare-tag${item.isBonus ? ' value-compare-tag-free' : ''}`}
                      >
                        {item.tag}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="value-compare-summary">
                <div className="value-compare-total-row">
                  <span>Core Program &amp; Healing Value</span>
                  <span className="strike-price">
                    {formatINR(program.valueBreakdown.coreTotal)}
                  </span>
                </div>
                <div className="value-compare-total-row">
                  <span>Total Combined Real Value</span>
                  <span className="strike-price value-compare-grand">
                    {formatINR(program.valueBreakdown.grandTotal)}
                  </span>
                </div>
                <div className="value-compare-final-row">
                  <span>{program.valueBreakdown.finalLabel}</span>
                  <strong>{formatINR(program.valueBreakdown.finalPrice)} Only</strong>
                </div>
              </div>
            </div>
          )}

          <div className="enrol-summary-banner">
            <div className="ds-lp-summary-copy">
              <span className="section-kicker ds-lp-tight-kicker">
                {isComingSoon
                  ? 'Priority Notification'
                  : program.earlyOffer
                    ? 'Special Early Enrollment'
                    : 'Program Enrollment'}
              </span>
              <div className="enrol-summary-price tabular-nums">
                {hasPrice ? `${formatINR(program.price as number)} Only` : 'Coming Soon'}
              </div>
              <p className="enrol-summary-note">
                {program.valueBreakdown?.summaryNote || program.batchNote}
              </p>
              <p className="enrol-summary-note ds-lp-summary-sub">
                Secure your enquiry and receive official program instructions from {SITE_CONFIG.brandName}.
              </p>
            </div>

            {renderPrimaryAction(
              `lp_pricing_${program.slug}`,
              isComingSoon
                ? 'NOTIFY ME WHEN OPEN'
                : hasPrice
                  ? `ENROLL NOW – ${formatINR(program.price as number)}`
                  : 'ENQUIRE NOW',
            )}
          </div>
        </div>
      </section>

      {/* 11. FAQs */}
      {program.faqs.length > 0 && (
        <section className="section" id="faqs">
          <div className="container">
            <Reveal className="section-header">
              <span className="section-kicker">Program Questions</span>
              <h2 className="section-title">Frequently Asked Questions</h2>
            </Reveal>

            <div className="faq-list">
              {program.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.question} className="faq-item">
                    <button
                      type="button"
                      className="faq-question"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                    >
                      <span>
                        {idx + 1}. {faq.question}
                      </span>
                      <span className="faq-icon" aria-hidden="true">
                        <ChevronDown size={16} strokeWidth={2.2} />
                      </span>
                    </button>
                    {isOpen && (
                      <div className="faq-answer">
                        <p>{faq.answer}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 12. FINAL SANCTUARY CTA */}
      <section className="final-cta-section final-cta-bg-wrap" id="final-cta">
        <BrandImage
          src={SITE_CONFIG.assets.finalCtaSanctuaryArt}
          alt=""
          className="final-cta-bg-img"
        />
        <div className="container">
          <div className="final-cta-inner">
            <img
              src={SITE_CONFIG.assets.faviconUrl}
              alt=""
              aria-hidden="true"
              className="ds-emblem-crest final-cta-emblem"
            />
            <span className="section-kicker ds-lp-final-kicker">{SITE_CONFIG.brandName}</span>
            <h2 className="section-title">
              {program.finalCtaTitle || 'Ready to Take the Next Step?'}
            </h2>
            <p className="section-lead">
              {program.finalCtaSubtitle ||
                'Connect with DivyaShakti Occult Sciences for confirmed schedules, batch availability and program guidance.'}
            </p>

            {program.finalCtaMeta && program.finalCtaMeta.length > 0 && (
              <div className="final-cta-meta tabular-nums">
                {program.finalCtaMeta.map((item, idx) => (
                  <React.Fragment key={item}>
                    {idx > 0 && <span aria-hidden="true">&middot;</span>}
                    <span>{item}</span>
                  </React.Fragment>
                ))}
              </div>
            )}

            {renderPrimaryAction(
              `lp_final_${program.slug}`,
              isComingSoon ? 'REGISTER YOUR INTEREST' : 'SECURE YOUR SEAT NOW',
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
