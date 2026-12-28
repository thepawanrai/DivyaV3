import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  Clock,
  PlayCircle,
  Search,
  X,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { SELF_PACED_COURSES, type SelfPacedCourse } from '../data/siteData';
import {
  BrandImage,
  makeNavHandler,
  PageHero,
  Reveal,
  type NavigateFn,
} from '../components/SharedUI';

interface CoursesPageProps {
  onNavigate: NavigateFn;
  onOpenEnquiry: (programTitle: string, source: string) => void;
}

const SELF_PACED_PILLARS = [
  {
    icon: 'clock' as const,
    title: 'Learn at Your Own Pace',
    description:
      'Designed for learners who prefer flexible study schedules - move through concepts calmly without fixed live batch timings.',
  },
  {
    icon: 'play' as const,
    title: 'Structured Study Flow',
    description:
      'Each self-paced track organises traditional occult concepts into clear, sequential modules for focused personal study.',
  },
  {
    icon: 'book' as const,
    title: 'Revisit & Reflect Anytime',
    description:
      'Take notes, pause for reflection and revisit key spiritual lessons whenever you wish during your enrollment access period.',
  },
];

function renderPillarIcon(icon: (typeof SELF_PACED_PILLARS)[number]['icon']) {
  const props = { size: 20, strokeWidth: 1.9, 'aria-hidden': true as const };
  switch (icon) {
    case 'clock':
      return <Clock {...props} />;
    case 'play':
      return <PlayCircle {...props} />;
    case 'book':
      return <BookOpen {...props} />;
  }
}

export const CoursesPage: React.FC<CoursesPageProps> = ({
  onNavigate,
  onOpenEnquiry,
}) => {
  const [query, setQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [levelFilter, setLevelFilter] = useState<'all' | SelfPacedCourse['level']>('all');

  const categories = useMemo(
    () => Array.from(new Set(SELF_PACED_COURSES.map((c) => c.category))),
    [],
  );

  const filteredCourses = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SELF_PACED_COURSES.filter((course) => {
      if (categoryFilter !== 'all' && course.category !== categoryFilter) return false;
      if (levelFilter !== 'all' && course.level !== levelFilter) return false;
      if (!q) return true;
      return (
        course.title.toLowerCase().includes(q) ||
        course.shortDescription.toLowerCase().includes(q) ||
        course.category.toLowerCase().includes(q) ||
        course.modality.toLowerCase().includes(q)
      );
    });
  }, [query, categoryFilter, levelFilter]);

  const hasActiveFilters =
    query.trim() !== '' || categoryFilter !== 'all' || levelFilter !== 'all';

  const resetFilters = () => {
    setQuery('');
    setCategoryFilter('all');
    setLevelFilter('all');
  };

  return (
    <div className="ds-page">
      <PageHero
        kicker="Self-Paced Learning Library"
        title="Self-Paced Courses"
        subtitle="Explore recorded, self-guided spiritual learning tracks from DivyaShakti Occult Sciences - created for thoughtful study on your own schedule."
        bgImage={SITE_CONFIG.assets.longTermWisdomArt}
      />

      {/* Pillars */}
      <section className="section-pad-sm ds-section-alt" aria-label="Benefits of self-paced learning">
        <div className="container">
          <div className="ds-three-col-grid">
            {SELF_PACED_PILLARS.map((pillar, idx) => (
              <Reveal key={pillar.title} delayMs={idx * 60}>
                <div className="ds-info-card ds-course-pillar">
                  <span className="pain-icon-box">{renderPillarIcon(pillar.icon)}</span>
                  <h2 className="ds-card-title">{pillar.title}</h2>
                  <p className="ds-prose">{pillar.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Course Directory */}
      <section className="section-pad" aria-labelledby="courses-catalog-heading">
        <div className="container">
          <Reveal className="section-header-center">
            <span className="section-kicker">Upcoming Recorded Tracks</span>
            <h2 className="section-title" id="courses-catalog-heading">
              Browse Self-Paced Courses
            </h2>
            <p className="section-lead">
              Our self-paced library is launching soon—register below for official release updates.
            </p>
          </Reveal>

          <div className="ds-filter-bar" role="region" aria-label="Filter self-paced courses">
            <div className="ds-search-wrap">
              <Search size={17} className="ds-search-icon" aria-hidden="true" />
              <input
                type="search"
                className="form-input ds-search-input"
                placeholder="Search self-paced courses..."
                aria-label="Search self-paced courses"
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
                <option value="all">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>

              <select
                className="form-select ds-filter-select"
                aria-label="Filter by level"
                value={levelFilter}
                onChange={(e) =>
                  setLevelFilter(e.target.value as 'all' | SelfPacedCourse['level'])
                }
              >
                <option value="all">All Levels</option>
                <option value="Beginner Friendly">Beginner Friendly</option>
                <option value="All Levels">All Levels</option>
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
              Showing <strong className="tabular-nums">{filteredCourses.length}</strong> of{' '}
              <strong className="tabular-nums">{SELF_PACED_COURSES.length}</strong> self-paced courses
            </span>
          </div>

          {filteredCourses.length > 0 ? (
            <div className="ds-programs-grid ds-courses-grid">
              {filteredCourses.map((course, idx) => (
                <Reveal key={course.slug} delayMs={idx * 65}>
                  <article className="ds-program-card ds-course-card">
                    <div className="ds-program-media">
                      <BrandImage
                        src={course.image}
                        alt={course.imageAlt}
                        className="ds-program-img"
                        objectPosition="center 22%"
                        fallbackTitle={course.title}
                      />
                    </div>
                    <div className="ds-program-body">
                      <div className="ds-meta-line">
                        <span>{course.number}.</span>
                        <span aria-hidden="true">&middot;</span>
                        <span>Self-Paced</span>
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
                          onClick={() => onOpenEnquiry(course.title, 'courses-page')}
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
          ) : (
            <div className="ds-empty-state">
              <h3>No self-paced courses match your filters.</h3>
              <p>Try adjusting your search or clearing active filters to view all upcoming courses.</p>
              <button type="button" className="btn btn-outline-dark" onClick={resetFilters}>
                Show All Courses
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Live vs Self-Paced CTA */}
      <section className="section-pad ds-section-alt" aria-labelledby="live-alt-heading">
        <div className="container">
          <Reveal className="section-header-center">
            <span className="section-kicker">Prefer Live Interaction?</span>
            <h2 className="section-title" id="live-alt-heading">
              Explore Our Live Programs &amp; Workshops
            </h2>
            <p className="section-lead">
              Start immediately with guided live online sessions and scheduled workshops.
            </p>
          </Reveal>

          <div className="ds-compare-grid">
            <div className="ds-info-card">
              <h3 className="ds-card-title">Self-Paced Courses</h3>
              <p className="ds-prose">
                Study recorded lessons independently at your own convenience, pause whenever needed and reflect on each topic without fixed batch dates.
              </p>
            </div>
            <div className="ds-info-card">
              <h3 className="ds-card-title">Live Online Programs</h3>
              <p className="ds-prose">
                Join real-time online masterclasses and multi-day cohorts with structured progression, guided sessions and live interaction.
              </p>
            </div>
          </div>

          <div className="ds-hero-cta-row ds-center-row ds-courses-compare-cta">
            <a
              href="/programs"
              onClick={makeNavHandler(onNavigate, '/programs')}
              className="btn btn-primary"
            >
              <span>Explore Live Programs</span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a
              href="/live-workshops"
              onClick={makeNavHandler(onNavigate, '/live-workshops')}
              className="btn btn-outline-dark"
            >
              <span>View Live Workshops</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
