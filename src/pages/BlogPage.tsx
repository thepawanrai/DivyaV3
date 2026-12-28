import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, BookOpen, Clock, Search, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import {
  BrandImage,
  makeNavHandler,
  PageHero,
  Reveal,
  type NavigateFn,
} from '../components/SharedUI';

interface BlogPageProps {
  onNavigate: NavigateFn;
}

interface BlogArticle {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  paragraphs: string[];
  relatedPath: string;
  relatedLabel: string;
}

const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'understanding-angel-reiki-foundations',
    title: 'Understanding the Foundations of Angel Reiki Healing',
    category: 'Angelic Studies',
    readTime: '4 min read',
    excerpt:
      'An educational introduction to how Angel Reiki traditions combine prayers, symbolic study, and reflective meditation practices.',
    image: SITE_CONFIG.assets.introAngelicArt,
    imageAlt: 'Soft celestial light representing angelic study and reflection',
    paragraphs: [
      'Angel Reiki is explored across contemporary spiritual learning circles as a structured practice that pairs traditional energy concepts with invocations, symbolic contemplation, and mindful intention-setting.',
      'Rather than approaching angelic modalities casually, structured programs typically guide learners step by step - starting with foundational principles, moving through prayers and invocations, studying sacred symbols, and learning self-practice and reflective meditation.',
      'Within the DivyaShakti ecosystem, our 3-day live online Angel Reiki Healing Program brings together eight cohesive modules, including studies of the 15 Archangels, Guardian Angels, angel numbers, switchwords, and mantras.',
    ],
    relatedPath: '/programs/angel-reiki-healing',
    relatedLabel: 'Explore Angel Reiki Program',
  },
  {
    slug: 'angel-nitika-tradition-and-intention',
    title: 'Angel Nitika: Exploring Traditional Perspectives on Abundance & Focus',
    category: 'Angelic Studies',
    readTime: '3 min read',
    excerpt:
      'How learners approach the one-day Angel Nitika Activation tradition through disciplined intention-setting and devotional focus.',
    image: SITE_CONFIG.assets.angelNitikaArt,
    imageAlt: 'Golden celestial artwork representing Angel Nitika traditions',
    paragraphs: [
      'Across historical angelology and modern esoteric study, Angel Nitika is traditionally associated with themes of clarity, perseverance, and constructive abundance.',
      'Beginners often find it helpful to frame this study around personal discipline: clarifying goals, practicing calm daily reflection, and cultivating gratitude alongside traditional invocations.',
      'The Angel Nitika Activation Masterclass at DivyaShakti is structured as a concise one-day live online session designed to introduce these practices in a grounded, respectful learning setting.',
    ],
    relatedPath: '/programs/angel-nitika-activation',
    relatedLabel: 'View Angel Nitika Masterclass',
  },
  {
    slug: 'choosing-the-right-occult-learning-tier',
    title: 'Short-Term, Mid-Term or Long-Term: Choosing Your Learning Path',
    category: 'Learning Guides',
    readTime: '4 min read',
    excerpt:
      'A practical guide to selecting between 1-day masterclasses, 3–7 day workshops, and deeper multi-week occult studies.',
    image: SITE_CONFIG.assets.longTermWisdomArt,
    imageAlt: 'Warm golden lantern and sacred study ambience',
    paragraphs: [
      'With more than 100 specialised modalities across diverse traditions, the most common question for new seekers is simply where to begin.',
      'One-day masterclasses work well when you want a focused introduction to a specific modality without a multi-day schedule commitment. Mid-term 3–7 day workshops provide room for multi-module practice, Q&A, and guided exercises.',
      'Long-term programs (14+ days) suit dedicated learners who want to immerse deeply in a discipline over several weeks. You can compare every format side by side on our Offerings page before registering for a batch.',
    ],
    relatedPath: '/offerings',
    relatedLabel: 'Compare All Offerings',
  },
  {
    slug: 'traditional-kitchen-remedies-everyday-mindfulness',
    title: 'Everyday Traditional Remedies: Camphor, Cinnamon, Coriander & Cumin',
    category: 'Traditional Remedies',
    readTime: '5 min read',
    excerpt:
      'Why humble household spices and aromatics hold a longstanding place in cultural rituals, mindfulness, and seasonal resets.',
    image: SITE_CONFIG.assets.remedyCamphor,
    imageAlt: 'Traditional camphor and brass ritual dish in warm light',
    paragraphs: [
      'For generations, everyday kitchen ingredients such as camphor, cinnamon, cumin seeds, and coriander have featured in cultural practices surrounding home harmony, seasonal transitions, and mindful intention.',
      'Viewed from an educational and cultural perspective, simple home rituals encourage us to slow down, refresh our surroundings, and bring deliberate focus to the start of a new day, week, or year.',
      'DivyaShakti gathers concise, practical PDF guides exploring these traditions - including Camphor Remedies, Cinnamon Wonders, Cumin Seeds Remedies, Coriander Remedies, and New Year Remedies - available in our Digital Products library.',
    ],
    relatedPath: '/digital-products',
    relatedLabel: 'Browse Digital Guides',
  },
  {
    slug: 'switch-words-and-intentional-language',
    title: 'Switch Words & Mindful Codes: The Power of Intentional Language',
    category: 'Traditional Remedies',
    readTime: '3 min read',
    excerpt:
      'An overview of how short affirmations, switch words, and focused phrasing are used to support mental clarity and reflection.',
    image: SITE_CONFIG.assets.remedySwitchWords,
    imageAlt: 'Golden journal and calligraphic light symbolizing intentional words',
    paragraphs: [
      'Switch words are concise, memorable terms drawn from modern affirmation traditions and esoteric study. Practitioners repeat or write them to gently shift attention toward steadiness, gratitude, or constructive focus.',
      'In combination with journaling or quiet breathing, intentional language serves as a simple reflective habit that fits comfortably into busy daily routines.',
      'Curious learners can explore traditional groupings and structured daily usage ideas in our Magical Switch Words & Codes for Success digital guide.',
    ],
    relatedPath: '/digital-products',
    relatedLabel: 'Explore Switch Words Guide',
  },
  {
    slug: 'preparing-for-a-live-online-workshop',
    title: 'How to Prepare for a Live Online Spiritual Workshop',
    category: 'Learning Guides',
    readTime: '3 min read',
    excerpt:
      'Simple tips to create a quiet study space, take meaningful notes, and make the most of live interactive sessions.',
    image: SITE_CONFIG.assets.finalCtaSanctuaryArt,
    imageAlt: 'Calm illuminated sanctuary room prepared for online learning',
    paragraphs: [
      'Attending a live online workshop from home lets you learn alongside fellow seekers from anywhere. A few simple preparations can make the session far more rewarding.',
      'Set aside a quiet corner with reliable internet, keep a dedicated notebook and pen nearby for key invocations or symbols, and silence non-essential notifications for the duration of the session.',
      'If you prefer real-time interaction, check our Live Workshops page for current masterclasses and multi-day group programs, and reach out via our Contact page for upcoming batch schedules.',
    ],
    relatedPath: '/live-workshops',
    relatedLabel: 'View Live Workshops',
  },
];

export const BlogPage: React.FC<BlogPageProps> = ({ onNavigate }) => {
  const [query, setQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [activeArticle, setActiveArticle] = useState<BlogArticle | null>(null);

  const categories = useMemo(
    () => Array.from(new Set(BLOG_ARTICLES.map((a) => a.category))),
    [],
  );

  const filteredArticles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BLOG_ARTICLES.filter((article) => {
      if (categoryFilter !== 'all' && article.category !== categoryFilter) return false;
      if (!q) return true;
      return (
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q)
      );
    });
  }, [query, categoryFilter]);

  useEffect(() => {
    if (!activeArticle) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveArticle(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeArticle]);

  const hasActiveFilters = query.trim() !== '' || categoryFilter !== 'all';

  const resetFilters = () => {
    setQuery('');
    setCategoryFilter('all');
  };

  return (
    <div className="ds-page">
      <PageHero
        kicker="Learning Journal"
        title="DivyaShakti Blog"
        subtitle="Educational reflections, study guides, and traditional perspectives on angelic studies, occult learning paths, and mindful everyday practices."
        bgImage={SITE_CONFIG.assets.offerCelestialArt}
      />

      <section className="section-pad" aria-labelledby="blog-catalog-heading">
        <div className="container">
          <Reveal className="section-header-center">
            <span className="section-kicker">Featured Reads</span>
            <h2 className="section-title" id="blog-catalog-heading">
              Explore Articles &amp; Guides
            </h2>
            <p className="section-lead">
              Thoughtful introductions exploring ancient wisdom in a modern, structured way.
            </p>
          </Reveal>

          <div className="ds-filter-bar" role="region" aria-label="Filter blog articles">
            <div className="ds-search-wrap">
              <Search size={17} className="ds-search-icon" aria-hidden="true" />
              <input
                type="search"
                className="form-input ds-search-input"
                placeholder="Search articles..."
                aria-label="Search blog articles"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>

            <div className="ds-filter-selects">
              <select
                className="form-select ds-filter-select"
                aria-label="Filter by category"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
              >
                <option value="all">All Topics</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            {hasActiveFilters && (
              <button type="button" className="ds-reset-btn" onClick={resetFilters}>
                <X size={14} aria-hidden="true" />
                <span>Clear filters</span>
              </button>
            )}
          </div>

          <div className="ds-results-meta">
            <span>
              Showing <strong className="tabular-nums">{filteredArticles.length}</strong> of{' '}
              <strong className="tabular-nums">{BLOG_ARTICLES.length}</strong> articles
            </span>
          </div>

          {filteredArticles.length > 0 ? (
            <div className="ds-blog-grid">
              {filteredArticles.map((article, idx) => (
                <Reveal key={article.slug} delayMs={idx * 60}>
                  <article className="ds-program-card">
                    <div className="ds-program-media">
                      <BrandImage
                        src={article.image}
                        alt={article.imageAlt}
                        className="ds-program-img"
                        fallbackTitle={article.title}
                      />
                    </div>
                    <div className="ds-program-body">
                      <div className="ds-meta-line">
                        <span>{article.category}</span>
                        <span aria-hidden="true">&middot;</span>
                        <span className="ds-blog-read-time">
                          <Clock size={12} aria-hidden="true" />
                          <span>{article.readTime}</span>
                        </span>
                      </div>
                      <h3 className="ds-program-title">{article.title}</h3>
                      <p className="ds-program-desc">{article.excerpt}</p>
                      <div className="ds-program-footer">
                        <button
                          type="button"
                          className="btn btn-primary btn-block"
                          onClick={() => setActiveArticle(article)}
                        >
                          <BookOpen size={15} aria-hidden="true" />
                          <span>Read Article</span>
                        </button>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="ds-empty-state">
              <h3>No articles match your search.</h3>
              <p>Try another keyword or clear your active topic filter.</p>
              <button type="button" className="btn btn-outline-dark" onClick={resetFilters}>
                Show All Articles
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="section-pad ds-section-alt" aria-labelledby="blog-cta-heading">
        <div className="container">
          <Reveal className="section-header-center">
            <span className="section-kicker">Continue Learning</span>
            <h2 className="section-title" id="blog-cta-heading">
              Ready to Explore Guided Programs?
            </h2>
            <p className="section-lead">
              Explore live workshops, self-paced tracks, and practical remedy guides.
            </p>
            <div className="ds-hero-cta-row ds-center-row ds-courses-compare-cta">
              <a
                href="/offerings"
                onClick={makeNavHandler(onNavigate, '/offerings')}
                className="btn btn-primary"
              >
                <span>Explore Offerings</span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a
                href="/contact"
                onClick={makeNavHandler(onNavigate, '/contact')}
                className="btn btn-outline-dark"
              >
                <span>Contact Us</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {activeArticle && (
        <div
          className="enrol-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="blog-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveArticle(null);
          }}
        >
          <div className="enrol-modal-dialog ds-blog-modal">
            <button
              type="button"
              className="enrol-modal-close"
              aria-label="Close article"
              onClick={() => setActiveArticle(null)}
            >
              <X size={18} aria-hidden="true" />
            </button>

            <div className="ds-blog-modal-media">
              <BrandImage
                src={activeArticle.image}
                alt={activeArticle.imageAlt}
                className="ds-blog-modal-img"
                fallbackTitle={activeArticle.title}
                loading="eager"
              />
            </div>

            <div className="ds-blog-modal-body">
              <div className="ds-meta-line">
                <span>{activeArticle.category}</span>
                <span aria-hidden="true">&middot;</span>
                <span>{activeArticle.readTime}</span>
              </div>
              <h2 className="ds-blog-modal-title" id="blog-modal-title">
                {activeArticle.title}
              </h2>
              <div className="ds-blog-modal-content">
                {activeArticle.paragraphs.map((para, index) => (
                  <p key={index}>{para}</p>
                ))}
              </div>
              <p className="ds-blog-modal-note">
                Educational note: Articles published by {SITE_CONFIG.brandName} explore spiritual and traditional subjects for personal learning and reflection, without medical, financial, or legal guarantees.
              </p>
              <div className="ds-blog-modal-actions">
                <a
                  href={activeArticle.relatedPath}
                  onClick={(e) => {
                    setActiveArticle(null);
                    makeNavHandler(onNavigate, activeArticle.relatedPath)(e);
                  }}
                  className="btn btn-primary"
                >
                  <span>{activeArticle.relatedLabel}</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </a>
                <button
                  type="button"
                  className="btn btn-outline-dark"
                  onClick={() => setActiveArticle(null)}
                >
                  Close Article
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
