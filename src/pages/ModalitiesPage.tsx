import React, { useMemo, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { MODALITIES_DIRECTORY, MODALITY_CATEGORIES } from '../data/siteData';
import {
  makeNavHandler,
  PageHero,
  Reveal,
  type NavigateFn,
} from '../components/SharedUI';

interface ModalitiesPageProps {
  onNavigate: NavigateFn;
  initialCategory?: string;
}

export const ModalitiesPage: React.FC<ModalitiesPageProps> = ({
  onNavigate,
  initialCategory,
}) => {
  const [selectedCategory, setSelectedCategory] = useState(
    initialCategory && MODALITY_CATEGORIES.some((c) => c.id === initialCategory)
      ? initialCategory
      : 'all',
  );
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MODALITIES_DIRECTORY.filter((entry) => {
      if (selectedCategory !== 'all' && entry.categoryId !== selectedCategory) return false;
      if (!q) return true;
      return (
        entry.name.toLowerCase().includes(q) ||
        entry.categoryName.toLowerCase().includes(q) ||
        entry.shortIntro.toLowerCase().includes(q) ||
        entry.learningDescription.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, query]);

  return (
    <div className="ds-page">
      <PageHero
        kicker="100+ Occult Modalities Ecosystem"
        title="Our Modalities"
        subtitle="Explore the foundational categories and currently documented modalities within the DivyaShakti Occult Sciences learning ecosystem."
        bgImage={SITE_CONFIG.assets.longTermWisdomArt}
      />

      {/* Category Overview Cards */}
      <section className="section-pad ds-section-alt">
        <div className="container">
          <Reveal className="section-header-center">
            <span className="section-kicker">Eight Core Domains</span>
            <h2 className="section-title">Browse by Modality Category</h2>
            <p className="section-lead">
              Select a category below to filter our documented occult modality directory.
            </p>
          </Reveal>

          <div className="ds-modality-cat-grid">
            {MODALITY_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  className={`ds-modality-cat-card ds-modality-cat-btn${active ? ' is-active' : ''}`}
                  onClick={() => setSelectedCategory(active ? 'all' : cat.id)}
                >
                  <span className="ds-modality-cat-num">{cat.index}</span>
                  <h3 className="ds-modality-cat-title">{cat.title}</h3>
                  <p className="ds-modality-cat-desc">{cat.description}</p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Searchable Modality Directory */}
      <section className="section-pad">
        <div className="container">
          <div className="ds-filter-bar" role="region" aria-label="Search and filter modalities">
            <div className="ds-search-wrap">
              <Search size={17} className="ds-search-icon" aria-hidden="true" />
              <input
                type="search"
                className="form-input ds-search-input"
                placeholder="Search modalities or categories..."
                aria-label="Search modalities"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>

            <select
              className="form-select ds-filter-select"
              aria-label="Filter by category"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              <option value="all">All Categories</option>
              {MODALITY_CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.title}
                </option>
              ))}
            </select>

            {(selectedCategory !== 'all' || query.trim() !== '') && (
              <button
                type="button"
                className="ds-reset-btn"
                onClick={() => {
                  setSelectedCategory('all');
                  setQuery('');
                }}
              >
                <X size={14} aria-hidden="true" />
                <span>Reset</span>
              </button>
            )}
          </div>

          <div className="ds-results-meta">
            <span>
              Displaying <strong className="tabular-nums">{filtered.length}</strong> documented{' '}
              {filtered.length === 1 ? 'entry' : 'entries'}
            </span>
          </div>

          {filtered.length > 0 ? (
            <div className="ds-modality-entries-grid">
              {filtered.map((entry, idx) => {
                const targetPath = entry.associatedProgramSlug
                  ? `/programs/${entry.associatedProgramSlug}`
                  : '/contact';
                return (
                  <Reveal key={entry.id} delayMs={idx * 40}>
                    <article className="ds-modality-entry-card">
                      <div className="ds-meta-line">
                        <span>{entry.categoryName}</span>
                        <span aria-hidden="true">&middot;</span>
                        <span>{entry.statusNote}</span>
                      </div>
                      <h3 className="ds-card-title">{entry.name}</h3>
                      <p className="ds-prose">{entry.shortIntro}</p>
                      <p className="ds-card-desc">{entry.learningDescription}</p>
                      <div className="ds-entry-footer">
                        <a
                          href={targetPath}
                          onClick={makeNavHandler(onNavigate, targetPath)}
                          className="ds-text-link"
                        >
                          <span>
                            {entry.associatedProgramTitle
                              ? `Explore ${entry.associatedProgramTitle}`
                              : 'Enquire About This Modality'}
                          </span>
                          <ArrowRight size={15} aria-hidden="true" />
                        </a>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          ) : (
            <div className="ds-empty-state">
              <h3>No documented entries in this selection yet.</h3>
              <p>
                Entries for this category are being added to our central directory as they are officially confirmed. Reach out to DivyaShakti if you are enquiring about a specific modality.
              </p>
              <a
                href="/contact"
                onClick={makeNavHandler(onNavigate, '/contact')}
                className="btn btn-outline-dark"
              >
                Enquire With Our Team
              </a>
            </div>
          )}

          <p className="ds-directory-footnote">
            Note: DivyaShakti Occult Sciences curates an expanding learning ecosystem of 100+ specialised modalities. Only confirmed modalities and active offerings are listed above - entries are not fabricated, and not every modality is currently open for enrollment.
          </p>
        </div>
      </section>
    </div>
  );
};
