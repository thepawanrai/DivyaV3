import React, { useMemo, useState } from 'react';
import { ArrowRight, Calendar, Clock, Video } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import {
  LIVE_BATCH_SLOTS,
  LIVE_WORKSHOPS,
  type AvailabilityStatus,
} from '../data/siteData';
import {
  makeNavHandler,
  PageHero,
  Reveal,
  type NavigateFn,
} from '../components/SharedUI';

interface LiveWorkshopsPageProps {
  onNavigate: NavigateFn;
  onOpenEnquiry: (programTitle: string, source: string) => void;
}

const STATUS_TABS: ('All' | AvailabilityStatus)[] = [
  'All',
  'Registration Open',
  'Coming Soon',
  'Registration Closed',
  'Completed',
];

export const LiveWorkshopsPage: React.FC<LiveWorkshopsPageProps> = ({
  onNavigate,
  onOpenEnquiry,
}) => {
  const [statusFilter, setStatusFilter] = useState<'All' | AvailabilityStatus>('All');

  const filtered = useMemo(() => {
    if (statusFilter === 'All') return LIVE_WORKSHOPS;
    return LIVE_WORKSHOPS.filter((ws) => ws.status === statusFilter);
  }, [statusFilter]);

  return (
    <div className="ds-page">
      <PageHero
        kicker="Live Online Learning"
        title="Live Workshops & Learning Events"
        subtitle="Explore upcoming live masterclasses, multi-day group programs and special learning events conducted online with flexible batch availability."
        bgImage={SITE_CONFIG.assets.heroMainArt}
      />

      <section className="section-pad">
        <div className="container">
          <div className="ds-segmented-tabs" role="tablist" aria-label="Filter workshops by status">
            {STATUS_TABS.map((status) => (
              <button
                key={status}
                type="button"
                role="tab"
                aria-selected={statusFilter === status}
                className={`ds-tab-btn${statusFilter === status ? ' is-active' : ''}`}
                onClick={() => setStatusFilter(status)}
              >
                {status}
              </button>
            ))}
          </div>

          {filtered.length > 0 ? (
            <div className="ds-workshops-list">
              {filtered.map((ws, idx) => (
                <Reveal key={ws.id} delayMs={idx * 60}>
                  <article className="ds-workshop-card">
                    <div className="ds-workshop-main">
                      <div className="ds-meta-line">
                        <span>{ws.category}</span>
                        <span aria-hidden="true">&middot;</span>
                        <span className="ds-gold-text">{ws.status}</span>
                      </div>
                      <h2 className="ds-workshop-title">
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
                      </h2>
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
                        onClick={() => onOpenEnquiry(ws.title, `workshop_${ws.id}`)}
                      >
                        Request Schedule
                      </button>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="ds-empty-state">
              <h3>No workshops listed under &ldquo;{statusFilter}&rdquo;.</h3>
              <p>
                Official schedules are updated directly in our centralised workshop listing without publishing unconfirmed dates.
              </p>
              <button
                type="button"
                className="btn btn-outline-dark"
                onClick={() => setStatusFilter('All')}
              >
                View All Workshops
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="section-pad ds-section-alt">
        <div className="container">
          <Reveal className="section-header-center">
            <span className="section-kicker">Batch Flexibility</span>
            <h2 className="section-title">How Live Batches Are Organised</h2>
            <p className="section-lead">
              Live cohorts run across morning, afternoon, or evening slots per program.
            </p>
          </Reveal>

          <div className="ds-three-col-grid">
            {LIVE_BATCH_SLOTS.map((slot) => (
              <div key={slot.label} className="ds-info-card">
                <h3 className="ds-card-title">{slot.label}</h3>
                <p className="ds-prose">{slot.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
