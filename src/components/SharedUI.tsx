import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Award, BookOpen, MapPin, ShieldCheck } from 'lucide-react';
import { formatINR, SITE_CONFIG } from '../config/siteConfig';
import type { ProgramEntry } from '../data/siteData';
import { SacredMandala } from './SacredMandala';

export type NavigateFn = (path: string) => void;

export function makeNavHandler(onNavigate: NavigateFn, path: string) {
  return (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(path);
  };
}

interface BrandImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  objectPosition?: string;
  loading?: 'lazy' | 'eager';
}

export const BrandImage: React.FC<BrandImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
  objectPosition,
  loading = 'lazy',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div className={`ds-img-fallback ${className}`} role="img" aria-label={alt}>
        <BookOpen size={24} strokeWidth={1.6} aria-hidden="true" />
        <span>{fallbackTitle || SITE_CONFIG.shortBrandName}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      style={objectPosition ? { objectPosition } : undefined}
    />
  );
};

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}

export const Reveal: React.FC<RevealProps> = ({ children, className = '', delayMs = 0 }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      setVisible(true);
      return;
    }
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`ds-reveal${visible ? ' is-visible' : ''} ${className}`.trim()}
      style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
    >
      {children}
    </div>
  );
};

interface PageHeroProps {
  kicker: string;
  title: string;
  subtitle: string;
  bgImage?: string;
  children?: React.ReactNode;
}

export const PageHero: React.FC<PageHeroProps> = ({
  kicker,
  title,
  subtitle,
  bgImage,
  children,
}) => (
  <section className="ds-page-hero">
    {bgImage && (
      <BrandImage
        src={bgImage}
        alt=""
        className="ds-page-hero-bg"
        loading="eager"
      />
    )}
    <div className="ds-page-hero-scrim" aria-hidden="true" />
    <SacredMandala variant="compact" className="ds-page-hero-mandala" />
    <div className="container ds-page-hero-inner">
      <span className="section-kicker">{kicker}</span>
      <h1 className="ds-page-hero-title">{title}</h1>
      <p className="ds-page-hero-sub">{subtitle}</p>
      {children && <div className="ds-page-hero-actions">{children}</div>}
    </div>
  </section>
);

interface ProgramCardProps {
  program: ProgramEntry;
  onNavigate: NavigateFn;
}

export const ProgramCard: React.FC<ProgramCardProps> = ({ program, onNavigate }) => {
  const detailPath = `/programs/${program.slug}`;
  const priceDisplay =
    typeof program.price === 'number' ? formatINR(program.price) : program.priceNote;

  return (
    <article className="ds-program-card">
      <a
        href={detailPath}
        onClick={makeNavHandler(onNavigate, detailPath)}
        className="ds-program-media"
        aria-label={`View ${program.title}`}
      >
        <BrandImage
          src={program.image}
          alt={program.imageAlt}
          className="ds-program-img"
          fallbackTitle={program.shortTitle}
          objectPosition={program.slug === 'angel-reiki-healing' ? 'center 22%' : 'center center'}
        />
      </a>

      <div className="ds-program-body">
        <div className="ds-meta-line">
          <span>Program {program.number}</span>
          <span aria-hidden="true">&middot;</span>
          <span>{program.durationLabel}</span>
        </div>

        <h3 className="ds-program-title">
          <a href={detailPath} onClick={makeNavHandler(onNavigate, detailPath)}>
            {program.title}
          </a>
        </h3>

        <p className="ds-program-desc">{program.shortDescription}</p>

        <dl className="ds-program-facts">
          <div>
            <dt>Format</dt>
            <dd>{program.format}</dd>
          </div>
          <div>
            <dt>Availability</dt>
            <dd>{program.availability}</dd>
          </div>
          <div>
            <dt>Program Fee</dt>
            <dd className={typeof program.price === 'number' ? 'ds-gold-text tabular-nums' : undefined}>
              {priceDisplay}
            </dd>
          </div>
        </dl>

        <div className="ds-program-footer">
          <a
            href={detailPath}
            onClick={makeNavHandler(onNavigate, detailPath)}
            className="btn btn-primary btn-block"
          >
            <span>{program.ctaLabel}</span>
            <ArrowRight size={16} strokeWidth={2.2} aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
};

export const CredentialsBand: React.FC = () => {
  const icons = [ShieldCheck, Award, MapPin];
  return (
    <section className="section-pad ds-credentials-section" aria-labelledby="credentials-heading">
      <div className="container">
        <Reveal className="section-header-center">
          <span className="section-kicker">Institutional Credentials</span>
          <h2 className="section-title" id="credentials-heading">
            A Platform Built on Professional Standards.
          </h2>
          <p className="section-lead">
            Committed to structured standards, transparent information, and respectful learning.
          </p>
        </Reveal>

        <div className="ds-credentials-grid">
          {SITE_CONFIG.credentials.map((cred, index) => {
            const Icon = icons[index] || ShieldCheck;
            return (
              <Reveal key={cred.label} delayMs={index * 70}>
                <div className="ds-credential-card">
                  <span className="ds-credential-icon" aria-hidden="true">
                    <Icon size={22} strokeWidth={1.85} />
                  </span>
                  <h3 className="ds-credential-title">{cred.label}</h3>
                  <p className="ds-credential-detail">{cred.detail}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
