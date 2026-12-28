import React, { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import {
  LEARNING_CATEGORIES,
  LIVE_BATCH_SLOTS,
  PROGRAMS,
  type AvailabilityStatus,
  type DurationTier,
} from '../data/siteData';
import {
  makeNavHandler,
  PageHero,
  ProgramCard,
  Reveal,
  type NavigateFn,
} from '../components/SharedUI';

interface ProgramsPageProps {
  onNavigate: NavigateFn;
  initialDuration?: string;
}

const DURATION_OPTIONS: { value: 'all' | DurationTier; label: string }[] = [
  { value: 'all', label: 'All Durations' },
  { value: 'short-term', label: '1-Day Masterclasses' },
  { value: 'mid-term', label: '3–7 Day Programs' },
  { value: 'long-term', label: '14+ Day Programs' },
  { value: 'unconfirmed', label: 'Upcoming / TBA' },
];

export const ProgramsPage: React.FC<ProgramsPageProps> = ({
  onNavigate,
  initialDuration,
}) => {
  const validInitial: 'all' | DurationTier =
    initialDuration === 'short-term' ||
    initialDuration === 'mid-term' ||
    initialDuration === 'long-term' ||
    initialDuration === 'unconfirmed'
      ? initialDuration
      : 'all';

  const [query, setQuery] = useState('');
  const [durationFilter, setDurationFilter] = useState<'all' | DurationTier>(validInitial);
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [modalityFilter, setModalityFilter] = useState('all');
  const [availabilityFilter, setAvailabilityFilter] = useState<'all' | AvailabilityStatus>('all');

  const categories = useMemo(
    () => Array.from(new Set(PROGRAMS.map((p) => p.category))),
    [],
  );
  const modalities = useMemo(
    () => Array.from(new Set(PROGRAMS.map((p) => p.modality))),
    [],
  );

  const filteredPrograms = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROGRAMS.filter((prog) => {
      if (durationFilter !== 'all' && prog.durationTier !== durationFilter) return false;
      if (categoryFilter !== 'all' && prog.category !== categoryFilter) return false;
      if (modalityFilter !== 'all' && prog.modality !== modalityFilter) return false;
      if (availabilityFilter !== 'all' && prog.availability !== availabilityFilter) return false;
      if (!q) return true;
      return (
        prog.title.toLowerCase().includes(q) ||
        prog.shortDescription.toLowerCase().includes(q) ||
        prog.category.toLowerCase().includes(q) ||
        prog.modality.toLowerCase().includes(q)
      );
    });
  }, [query, durationFilter, categoryFilter, modalityFilter, availabilityFilter]);

  const hasActiveFilters =
    query.trim() !== '' ||
    durationFilter !== 'all' ||
    categoryFilter !== 'all' ||
    modalityFilter !== 'all' ||
    availabilityFilter !== 'all';

  const resetFilters = () => {
    setQuery('');
    setDurationFilter('all');
    setCategoryFilter('all');
    setModalityFilter('all');
    setAvailabilityFilter('all');
  };

  return (
    <div className="ds-page">
      <PageHero
        kicker="Program Directory"
        title="Explore DivyaShakti Programs"
        subtitle="Discover focused one-day masterclasses, structured multi-day workshops and specialised Occult Sciences learning tracks."
        bgImage={SITE_CONFIG.assets.heroSecondaryArt}
      />

      {/* Duration Overview Strip */}
      <section className="section-pad-sm ds-section-alt">
        <div className="container">
          <div className="ds-tier-strip">
            {LEARNING_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`ds-tier-btn${durationFilter === cat.id ? ' is-active' : ''}`}
                onClick={() =>
                  setDurationFilter((prev) => (prev === cat.id ? 'all' : cat.id))
                }
              >
                <span className="ds-tier-num">{cat.durationLabel}</span>
                <strong>{cat.title}</strong>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Filter Toolbar & Directory */}
      <section className="section-pad">
        <div className="container">
          <div className="ds-filter-bar" role="region" aria-label="Filter programs">
            <div className="ds-search-wrap">
              <Search size={17} className="ds-search-icon" aria-hidden="true" />
              <input
                type="search"
                className="form-input ds-search-input"
                placeholder="Search programs or modalities..."
                aria-label="Search programs"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>

            <div className="ds-filter-selects">
              <select
                className="form-select ds-filter-select"
                aria-label="Filter by duration"
                value={durationFilter}
                onChange={(e) => setDurationFilter(e.target.value as 'all' | DurationTier)}
              >
                {DURATION_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>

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
                aria-label="Filter by modality"
                value={modalityFilter}
                onChange={(e) => setModalityFilter(e.target.value)}
              >
                <option value="all">All Modalities</option>
                {modalities.map((mod) => (
                  <option key={mod} value={mod}>
                    {mod}
                  </option>
                ))}
              </select>

              <select
                className="form-select ds-filter-select"
                aria-label="Filter by availability"
                value={availabilityFilter}
                onChange={(e) =>
                  setAvailabilityFilter(e.target.value as 'all' | AvailabilityStatus)
                }
              >
                <option value="all">All Availability</option>
                <option value="Registration Open">Registration Open</option>
                <option value="Coming Soon">Coming Soon</option>
                <option value="Registration Closed">Registration Closed</option>
                <option value="Completed">Completed</option>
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
              Showing <strong className="tabular-nums">{filteredPrograms.length}</strong> of{' '}
              <strong className="tabular-nums">{PROGRAMS.length}</strong> programs
            </span>
          </div>

          {filteredPrograms.length > 0 ? (
            <div className="ds-programs-grid">
              {filteredPrograms.map((program, idx) => (
                <Reveal key={program.slug} delayMs={idx * 60}>
                  <ProgramCard program={program} onNavigate={onNavigate} />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="ds-empty-state">
              <h3>No programs match your current filters.</h3>
              <p>
                {durationFilter === 'long-term'
                  ? '14+ day advanced learning programs will be listed here as they are officially announced by DivyaShakti.'
                  : 'Try adjusting your search or clearing the active filters to browse all programs.'}
              </p>
              <button type="button" className="btn btn-outline-dark" onClick={resetFilters}>
                Show All Programs
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Available Batches Overview */}
      <section className="section-pad ds-section-alt">
        <div className="container">
          <Reveal className="section-header-center">
            <span className="section-kicker">Upcoming Live &amp; Batch Options</span>
            <h2 className="section-title">Flexible Live Batch Availability</h2>
            <p className="section-lead">
              Morning, afternoon, and evening batches depend on the program—enquire for upcoming cohorts.
            </p>
          </Reveal>

          <div className="ds-three-col-grid">
            {LIVE_BATCH_SLOTS.slice(0, 3).map((slot) => (
              <div key={slot.label} className="ds-info-card">
                <h3 className="ds-card-title">{slot.label}</h3>
                <p className="ds-prose">{slot.detail}</p>
              </div>
            ))}
          </div>

          <div className="ds-section-cta-center">
            <a
              href="/live-workshops"
              onClick={makeNavHandler(onNavigate, '/live-workshops')}
              className="btn btn-outline-dark"
            >
              View Live Workshops Schedule
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
