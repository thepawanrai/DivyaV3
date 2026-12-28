import React, { useCallback, useEffect, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  Compass,
  Layers,
  MailCheck,
  ShieldCheck,
  Users,
  Video,
} from 'lucide-react';
import { formatINR, SITE_CONFIG } from '../config/siteConfig';
import { SacredMandala } from '../components/SacredMandala';
import {
  LEARNING_CATEGORIES,
  LIVE_BATCH_SLOTS,
  MODALITY_CATEGORIES,
  PROGRAMS,
  WHY_DIVYASHAKTI_ITEMS,
} from '../data/siteData';
import { DigitalProductsShowcase } from '../components/DigitalProductsShowcase';
import {
  BrandImage,
  CredentialsBand,
  makeNavHandler,
  ProgramCard,
  Reveal,
  type NavigateFn,
} from '../components/SharedUI';

interface HomePageProps {
  onNavigate: NavigateFn;
  onOpenEnquiry: (itemTitle: string, source: string) => void;
}

interface HeroSlide {
  id: string;
  slug: string;
  accent: 'burgundy' | 'plum' | 'amber';
  title: string;
  subtitle: string;
  priceText: string;
  formatNote: string;
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  bookImage: string;
  bookAlt: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'switch-words',
    slug: 'magical-switch-words-codes-for-success',
    accent: 'burgundy',
    title: 'Magical Switch Words & Codes',
    subtitle:
      'A focused collection of empowering switch words, healing codes, and mindful chanting practices for clarity, confidence, and everyday alignment.',
    priceText: formatINR(99),
    formatNote: 'Digital PDF Guide · Instant Reading',
    primaryCtaLabel: 'Get This Guide',
    secondaryCtaLabel: 'Know More',
    secondaryCtaHref: '/digital-products',
    bookImage: SITE_CONFIG.assets.heroBookSwitchWords,
    bookAlt: 'Switch Words and Codes 3D hardcover guide mockup embossed in antique gold foil',
  },
  {
    id: 'new-year-remedies',
    slug: 'new-year-remedies',
    accent: 'plum',
    title: 'New Year Remedies',
    subtitle:
      'Reset your space and begin a fresh chapter with grounded cleansing rituals, intention-setting practices, and simple daily mindfulness reminders.',
    priceText: formatINR(99),
    formatNote: 'Digital PDF Remedy Guide · Self-Paced',
    primaryCtaLabel: 'Get This Guide',
    secondaryCtaLabel: 'Know More',
    secondaryCtaHref: '/digital-products',
    bookImage: SITE_CONFIG.assets.heroBookNewYear,
    bookAlt: 'New Year Remedies 3D hardcover guide mockup embossed in antique gold foil',
  },
  {
    id: 'cumin-seeds-remedies',
    slug: 'cumin-seeds-remedies',
    accent: 'amber',
    title: 'Cumin Seeds Remedies',
    subtitle:
      'Simple, traditional household practices using everyday cumin seeds (jeera) curated for mindfulness, clearing stagnation, and balanced home energy.',
    priceText: formatINR(99),
    formatNote: 'Digital PDF Remedy Guide · Easy Reference',
    primaryCtaLabel: 'Get This Guide',
    secondaryCtaLabel: 'Know More',
    secondaryCtaHref: '/digital-products',
    bookImage: SITE_CONFIG.assets.heroBookCuminSeeds,
    bookAlt: 'Cumin Seeds Remedies 3D hardcover guide mockup embossed in antique gold foil',
  },
];

const HERO_TRUST_STATS = [
  { value: '100+', label: 'Modalities' },
  { value: '6', label: 'Digital Guides' },
  { value: 'ISO', label: '9001:2015 Certified' },
  { value: 'MSME', label: 'Registered' },
];

const HERO_AUTOPLAY_MS = 6500;

const ENROLLMENT_STEPS = [
  {
    step: '01',
    icon: MailCheck,
    title: 'Confirm Your Batch or Guide',
    description:
      'Choose a live masterclass, multi-day workshop, or ₹99 digital guide and receive confirmed schedule and access details from our team.',
  },
  {
    step: '02',
    icon: Users,
    title: 'Join the Learning Circle',
    description:
      'Step into a calm, moderated community space for official reminders, module updates, and focused Q&A alongside fellow seekers.',
  },
  {
    step: '03',
    icon: BookOpen,
    title: 'Learn Live or At Your Pace',
    description:
      'Attend interactive online sessions in your preferred batch slot or revisit downloadable guides whenever you wish to reflect and practice.',
  },
];

const RIBBON_LANE_ONE = MODALITY_CATEGORIES.slice(0, 4).map((cat) => ({
  id: cat.id,
  index: cat.index,
  label: cat.title,
  href: `/modalities?category=${cat.id}`,
}));

const RIBBON_LANE_TWO = [
  ...MODALITY_CATEGORIES.slice(4).map((cat) => ({
    id: cat.id,
    index: cat.index,
    label: cat.title,
    href: `/modalities?category=${cat.id}`,
  })),
  ...PROGRAMS.slice(0, 2).map((prog) => ({
    id: `prog-${prog.slug}`,
    index: prog.number,
    label: prog.shortTitle,
    href: `/programs/${prog.slug}`,
  })),
];

function renderWhyIcon(icon: (typeof WHY_DIVYASHAKTI_ITEMS)[number]['icon']) {
  const props = { size: 20, strokeWidth: 1.9, 'aria-hidden': true as const };
  switch (icon) {
    case 'compass':
      return <Compass {...props} />;
    case 'layers':
      return <Layers {...props} />;
    case 'video':
      return <Video {...props} />;
    case 'clock':
      return <Clock {...props} />;
    case 'book':
      return <BookOpen {...props} />;
    case 'shield':
      return <ShieldCheck {...props} />;
  }
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onOpenEnquiry }) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const goToSlide = useCallback((index: number) => {
    setActiveSlide((index + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  const handleNext = useCallback(() => {
    setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const handlePrev = useCallback(() => {
    setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, HERO_AUTOPLAY_MS);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  const currentSlide = HERO_SLIDES[activeSlide];

  return (
    <div className="ds-home">
      {/* SECTION 1: HERO (3-SLIDE DIGITAL PRODUCT SHOWCASE) */}
      <section
        className={`hero-section ds-hero ds-hero-carousel ds-book-hero is-accent-${currentSlide.accent}`}
        aria-roledescription="carousel"
        aria-label="Featured DivyaShakti digital guides"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocusCapture={() => setIsPaused(true)}
        onBlurCapture={() => setIsPaused(false)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') handleNext();
          if (e.key === 'ArrowLeft') handlePrev();
        }}
      >
        <div className="ds-book-hero-glow" aria-hidden="true" />
        <SacredMandala variant="hero" className="ds-hero-mandala ds-book-hero-mandala" />

        <button
          type="button"
          className="ds-book-hero-edge-arrow is-prev"
          aria-label="Previous digital guide"
          onClick={handlePrev}
        >
          <ChevronLeft size={19} strokeWidth={2.2} aria-hidden="true" />
        </button>

        <button
          type="button"
          className="ds-book-hero-edge-arrow is-next"
          aria-label="Next digital guide"
          onClick={handleNext}
        >
          <ChevronRight size={19} strokeWidth={2.2} aria-hidden="true" />
        </button>

        <div className="container">
          <div className="ds-book-hero-grid" aria-live="polite" aria-atomic="true">
            <div className="ds-book-hero-copy" key={currentSlide.id}>
              <div className="ds-hero-slide-enter">
                <h1 className="hero-headline ds-book-hero-title" id="hero-headline">
                  {currentSlide.title}
                </h1>

                <p className="ds-book-hero-subtitle">{currentSlide.subtitle}</p>

                <div className="ds-book-hero-price-row">
                  <span className="ds-book-hero-price tabular-nums">{currentSlide.priceText}</span>
                  <span className="ds-book-hero-price-sep" aria-hidden="true">|</span>
                  <span className="ds-book-hero-format">{currentSlide.formatNote}</span>
                </div>

                <div className="ds-book-hero-cta-row">
                  <button
                    type="button"
                    className="ds-book-hero-btn-primary"
                    onClick={() => onOpenEnquiry(currentSlide.title, 'home_hero_digital_product')}
                  >
                    <span>{currentSlide.primaryCtaLabel}</span>
                    <ArrowRight size={16} strokeWidth={2.2} aria-hidden="true" />
                  </button>
                  <a
                    href={currentSlide.secondaryCtaHref}
                    onClick={makeNavHandler(onNavigate, currentSlide.secondaryCtaHref)}
                    className="ds-book-hero-btn-secondary"
                  >
                    <span>{currentSlide.secondaryCtaLabel}</span>
                  </a>
                </div>

                <div className="ds-book-hero-stats" aria-label="DivyaShakti highlights">
                  {HERO_TRUST_STATS.map((stat) => (
                    <div key={stat.label} className="ds-book-hero-stat">
                      <span className="ds-book-hero-stat-value tabular-nums">{stat.value}</span>
                      <span className="ds-book-hero-stat-label">{stat.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="ds-book-hero-visual">
              <div className="ds-book-hero-stage">
                {HERO_SLIDES.map((slide, idx) => (
                  <div
                    key={slide.id}
                    className={`ds-book-hero-media${idx === activeSlide ? ' is-active' : ''}`}
                    aria-hidden={idx !== activeSlide}
                  >
                    <div className="ds-book-hero-frame">
                      <BrandImage
                        src={slide.bookImage}
                        alt={idx === activeSlide ? slide.bookAlt : ''}
                        className="ds-book-hero-img"
                        objectPosition="center center"
                        loading={idx === 0 ? 'eager' : 'lazy'}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="ds-book-hero-bottom-bar">
            <div className="ds-book-hero-dots" role="tablist" aria-label="Digital guide slides">
              {HERO_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeSlide}
                  aria-label={`Slide ${idx + 1} of ${HERO_SLIDES.length}: ${slide.title}`}
                  className={`ds-book-hero-dot${idx === activeSlide ? ' is-active' : ''}`}
                  onClick={() => goToSlide(idx)}
                />
              ))}
            </div>
            <div className={`ds-hero-progress ds-book-hero-progress${isPaused ? ' is-paused' : ''}`} aria-hidden="true">
              <span
                key={activeSlide}
                className="ds-hero-progress-bar"
                style={{ animationDuration: `${HERO_AUTOPLAY_MS}ms` }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1B: RECOGNITION MOVING LOGO LINE */}
      <section
        className="ds-recognition-strip"
        aria-label="Featured media and recognition"
      >
        <div className="ds-recognition-viewport">
          <div className="ds-recognition-track">
            {[0, 1].map((dup) => (
              <div key={dup} className="ds-recognition-seq" aria-hidden={dup === 1}>
                {[0, 1, 2].map((copy) => (
                  <img
                    key={`${dup}-${copy}`}
                    src="/assets/images/recognition_strip_filtered.png"
                    alt={dup === 0 && copy === 0 ? 'mid-day, Lokmat Times, dailyhunt, Z News, and Hindustan Times' : ''}
                    className="ds-recognition-img"
                    aria-hidden={dup === 1 || copy > 0}
                    loading="eager"
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2: INTRODUCING DIVYASHAKTI */}
      <section className="section-pad ds-section-alt" aria-labelledby="intro-heading">
        <div className="container ds-intro-grid">
          <Reveal className="ds-intro-media">
            <div className="ds-framed-media">
              <BrandImage
                src={SITE_CONFIG.assets.introAngelicArt}
                alt="Serene golden angelic illumination reflecting ancient spiritual wisdom"
                className="ds-framed-img"
              />
            </div>
          </Reveal>

          <Reveal className="ds-intro-copy" delayMs={80}>
            <span className="section-kicker">Introducing DivyaShakti</span>
            <h2 className="section-title ds-left-title" id="intro-heading">
              More Than Learning. A Journey Into the World of Occult Sciences.
            </h2>
            <p className="ds-prose">
              DivyaShakti Occult Sciences is a specialised learning platform dedicated to bringing together rare, authentic and specialised Occult Modalities.
            </p>
            <p className="ds-prose">
              We believe that the world of Occult Sciences extends far beyond conventional learning. Our platform introduces learners to specialised spiritual practices, angelic modalities, healing systems and ancient wisdom through structured online programs and mentor-led learning experiences.
            </p>
            <p className="ds-prose">
              We aim to make specialised Occult knowledge accessible to curious learners, spiritual seekers and practitioners.
            </p>
            <div className="ds-section-cta-left">
              <a
                href="/about"
                onClick={makeNavHandler(onNavigate, '/about')}
                className="btn btn-outline-dark"
              >
                <span>Know Our Story</span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 3: EXPLORE OUR LEARNING EXPERIENCES */}
      <section className="section-pad" aria-labelledby="experiences-heading">
        <div className="container">
          <Reveal className="section-header-center">
            <span className="section-kicker">Structured Learning Paths</span>
            <h2 className="section-title" id="experiences-heading">
              Learn. Explore. Discover.
            </h2>
            <p className="section-lead">
              Choose masterclasses, multi-day workshops, or extended tracks tailored to your schedule.
            </p>
          </Reveal>

          <div className="ds-category-grid">
            {LEARNING_CATEGORIES.map((cat, idx) => (
              <Reveal key={cat.id} delayMs={idx * 70}>
                <article className="ds-category-card">
                  <div className="ds-category-media">
                    <BrandImage
                      src={cat.image}
                      alt={`${cat.title} - ${cat.durationLabel}`}
                      className="ds-category-img"
                      fallbackTitle={cat.title}
                    />
                  </div>
                  <div className="ds-category-body">
                    <span className="ds-meta-line">
                      <span>{cat.index}.</span>
                      <span aria-hidden="true">&middot;</span>
                      <span>{cat.durationLabel}</span>
                    </span>
                    <h3 className="ds-card-title">{cat.title}</h3>
                    <p className="ds-card-desc">{cat.description}</p>
                    <a
                      href={`/programs?duration=${cat.filterParam}`}
                      onClick={makeNavHandler(onNavigate, `/programs?duration=${cat.filterParam}`)}
                      className="ds-text-link"
                    >
                      <span>Explore {cat.title}</span>
                      <ArrowRight size={15} aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="ds-section-cta-center">
            <a
              href="/programs"
              onClick={makeNavHandler(onNavigate, '/programs')}
              className="btn btn-primary"
            >
              <span>Explore All Programs</span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 4: FEATURED PROGRAMS */}
      <section className="section-pad ds-section-alt" aria-labelledby="featured-programs-heading">
        <div className="container">
          <Reveal className="section-header-center">
            <span className="section-kicker">Signature Offerings</span>
            <h2 className="section-title" id="featured-programs-heading">
              Explore Our Signature Programs
            </h2>
            <p className="section-lead">
              Dedicated programs spanning angelic learning, healing, and specialised modalities.
            </p>
          </Reveal>

          <div className="ds-programs-grid">
            {PROGRAMS.map((program, idx) => (
              <Reveal key={program.slug} delayMs={idx * 75}>
                <ProgramCard program={program} onNavigate={onNavigate} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4B: DIGITAL PRODUCTS & REMEDY GUIDES */}
      <section className="section-pad" aria-labelledby="digital-products-heading">
        <div className="container">
          <Reveal className="section-header-center">
            <span className="section-kicker">Digital Products</span>
            <h2 className="section-title" id="digital-products-heading">
              Everyday Remedies &amp; Digital Guides
            </h2>
            <p className="section-lead">
              Practical spiritual remedy PDFs and switch words guides at ₹99 each.
            </p>
          </Reveal>

          <DigitalProductsShowcase
            onNavigate={onNavigate}
            onOpenEnquiry={onOpenEnquiry}
            sourcePrefix="home_digital_products"
            showFilters={false}
          />

          <div className="ds-section-cta-center">
            <a
              href="/digital-products"
              onClick={makeNavHandler(onNavigate, '/digital-products')}
              className="btn btn-outline-dark"
            >
              <span>View All Digital Products</span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 5: 100+ OCCULT MODALITIES */}
      <section className="section-pad" aria-labelledby="modalities-heading">
        <div className="container">
          <Reveal className="section-header-center">
            <span className="section-kicker">A World of 100+ Occult Modalities</span>
            <h2 className="section-title" id="modalities-heading">
              Explore Beyond the Ordinary.
            </h2>
            <p className="section-lead">
              Explore a diverse ecosystem of specialised occult traditions from around the world.
            </p>
          </Reveal>

          <div className="ds-modality-cat-grid">
            {MODALITY_CATEGORIES.map((cat, idx) => (
              <Reveal key={cat.id} delayMs={idx * 45}>
                <a
                  href={`/modalities?category=${cat.id}`}
                  onClick={makeNavHandler(onNavigate, `/modalities?category=${cat.id}`)}
                  className="ds-modality-cat-card"
                >
                  <span className="ds-modality-cat-num">{cat.index}</span>
                  <h3 className="ds-modality-cat-title">{cat.title}</h3>
                  <p className="ds-modality-cat-desc">{cat.description}</p>
                </a>
              </Reveal>
            ))}
          </div>

          {/* Opposing dual-lane auto-scroll showcase ribbon */}
          <div className="ds-dual-marquee" aria-label="Browse DivyaShakti modality streams">
            <div className="ds-marquee-lane">
              <div className="ds-marquee-track-left">
                {[0, 1, 2].map((dup) => (
                  <div key={`l1-${dup}`} className="ds-marquee-seq" aria-hidden={dup > 0}>
                    {RIBBON_LANE_ONE.map((item) => (
                      <a
                        key={`${dup}-${item.id}`}
                        href={item.href}
                        onClick={makeNavHandler(onNavigate, item.href)}
                        className="ds-ribbon-card"
                        tabIndex={dup > 0 ? -1 : undefined}
                      >
                        <span className="ds-ribbon-num tabular-nums">{item.index}</span>
                        <span className="ds-ribbon-label">{item.label}</span>
                        <ArrowRight size={14} aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <div className="ds-marquee-lane">
              <div className="ds-marquee-track-right">
                {[0, 1, 2].map((dup) => (
                  <div key={`l2-${dup}`} className="ds-marquee-seq" aria-hidden={dup > 0}>
                    {RIBBON_LANE_TWO.map((item) => (
                      <a
                        key={`${dup}-${item.id}`}
                        href={item.href}
                        onClick={makeNavHandler(onNavigate, item.href)}
                        className="ds-ribbon-card"
                        tabIndex={dup > 0 ? -1 : undefined}
                      >
                        <span className="ds-ribbon-num tabular-nums">{item.index}</span>
                        <span className="ds-ribbon-label">{item.label}</span>
                        <ArrowRight size={14} aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="ds-section-cta-center">
            <a
              href="/modalities"
              onClick={makeNavHandler(onNavigate, '/modalities')}
              className="btn btn-outline-dark"
            >
              <span>Explore Our Modalities</span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 6: LIVE LEARNING EXPERIENCE */}
      <section className="section-pad ds-section-alt" aria-labelledby="live-learning-heading">
        <div className="container ds-live-grid">
          <Reveal>
            <span className="section-kicker">Live Online Format</span>
            <h2 className="section-title ds-left-title" id="live-learning-heading">
              Learn Live. Connect. Experience.
            </h2>
            <p className="ds-prose">
              DivyaShakti conducts live online learning experiences with flexible batches designed to make specialised learning accessible.
            </p>
            <p className="ds-note-line">
              <Calendar size={15} aria-hidden="true" />
              <span>Batch availability depends on the individual program.</span>
            </p>
            <div className="ds-section-cta-left">
              <a
                href="/live-workshops"
                onClick={makeNavHandler(onNavigate, '/live-workshops')}
                className="btn btn-primary"
              >
                <span>Explore Live Programs</span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
          </Reveal>

          <Reveal delayMs={80}>
            <div className="ds-schedule-panel">
              {LIVE_BATCH_SLOTS.map((slot, index) => (
                <div key={slot.label} className="ds-schedule-row">
                  <span className="ds-schedule-idx">{String(index + 1).padStart(2, '0')}</span>
                  <div>
                    <h3 className="ds-schedule-title">{slot.label}</h3>
                    <p className="ds-schedule-desc">{slot.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 7: WHY DIVYASHAKTI? */}
      <section className="section-pad" aria-labelledby="why-ds-heading">
        <div className="container">
          <Reveal className="section-header-center">
            <span className="section-kicker">The DivyaShakti Difference</span>
            <h2 className="section-title" id="why-ds-heading">
              Why Explore Occult Sciences With DivyaShakti?
            </h2>
          </Reveal>

          <div className="why-grid-6">
            {WHY_DIVYASHAKTI_ITEMS.map((item, idx) => (
              <Reveal key={item.num} delayMs={idx * 50}>
                <div className="pain-card ds-why-card">
                  <div className="ds-why-top">
                    <span className="pain-icon-box">{renderWhyIcon(item.icon)}</span>
                    <span className="ds-why-num">{item.num}</span>
                  </div>
                  <h3 className="ds-card-title">{item.title}</h3>
                  <p className="pain-desc ds-card-desc">{item.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9: INSTITUTIONAL CREDENTIALS */}
      <CredentialsBand />

      {/* SECTION 9B: WHAT HAPPENS AFTER YOU ENROLL? */}
      <section className="section-pad" aria-labelledby="journey-steps-heading">
        <div className="container">
          <Reveal className="section-header-center">
            <span className="section-kicker">Your Learning Journey</span>
            <h2 className="section-title" id="journey-steps-heading">
              What Happens After You Enroll?
            </h2>
            <p className="section-lead">
              A clear three-step path from enquiry to focused spiritual learning.
            </p>
          </Reveal>

          <div className="ds-journey-grid">
            {ENROLLMENT_STEPS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.step} delayMs={idx * 90}>
                  <article className="ds-journey-card">
                    <div className="ds-journey-top">
                      <span className="ds-journey-icon" aria-hidden="true">
                        <Icon size={20} strokeWidth={1.9} />
                      </span>
                      <span className="ds-journey-num tabular-nums">{item.step}</span>
                    </div>
                    <h3 className="ds-card-title">{item.title}</h3>
                    <p className="ds-card-desc">{item.description}</p>
                    {idx < ENROLLMENT_STEPS.length - 1 && (
                      <span className="ds-journey-connector" aria-hidden="true" />
                    )}
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 10: FINAL CALL TO ACTION */}
      <section className="section-pad final-cta-bg-wrap ds-final-cta" aria-labelledby="final-cta-heading">
        <BrandImage
          src={SITE_CONFIG.assets.finalCtaSanctuaryArt}
          alt=""
          className="final-cta-bg-img"
        />
        <SacredMandala variant="cta" className="ds-final-mandala" />
        <div className="container ds-final-cta-inner">
          <img
            src={SITE_CONFIG.assets.faviconUrl}
            alt=""
            className="ds-emblem-crest ds-final-crest ds-crest-flip"
            aria-hidden="true"
          />
          <h2 className="ds-final-title" id="final-cta-heading">
            Your Journey Into the World of Occult Sciences Begins Here.
          </h2>
          <p className="ds-final-sub">
            Explore specialised learning experiences, discover rare modalities and take the next step in your journey of spiritual learning with DivyaShakti.
          </p>
          <div className="ds-hero-cta-row ds-center-row">
            <a
              href="/programs"
              onClick={makeNavHandler(onNavigate, '/programs')}
              className="btn btn-primary btn-lg"
            >
              <span>Explore Programs</span>
              <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a
              href="/contact"
              onClick={makeNavHandler(onNavigate, '/contact')}
              className="btn btn-outline-dark btn-lg"
            >
              <span>Connect With Us</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
