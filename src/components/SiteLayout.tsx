import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  ChevronRight,
  Menu,
  X,
} from 'lucide-react';
import { BrandMark } from './BrandMark';
import { CelestialBackdrop } from './CelestialBackdrop';
import { AboutMegaMenu } from './AboutMegaMenu';
import { MegaMenu, type MegaMenuMode, type MegaSubjectId } from './MegaMenu';
import { getWhatsAppEnquiryUrl, SITE_CONFIG } from '../config/siteConfig';
import { PROGRAMS } from '../data/siteData';
import { makeNavHandler, type NavigateFn } from './SharedUI';

interface SiteLayoutProps {
  currentPath: string;
  onNavigate: NavigateFn;
  children: React.ReactNode;
}

const NAV_ITEMS = [
  { label: 'Home', shortLabel: 'Home', path: '/' },
  { label: 'Offerings', shortLabel: 'Offerings', path: '/offerings', menu: 'mega' as const },
  { label: 'Courses', shortLabel: 'Courses', path: '/courses', menu: 'mega' as const },
  { label: 'Live Workshops', shortLabel: 'Live Workshops', path: '/live-workshops', menu: 'mega' as const },
  { label: 'Blog', shortLabel: 'Blog', path: '/blog' },
  { label: 'About', shortLabel: 'About', path: '/about', menu: 'about' as const },
  { label: 'Contact', shortLabel: 'Contact', path: '/contact' },
];

const ABOUT_DROPDOWN_ITEMS = [
  { label: 'About DivyaShakti', path: '/about' },
  { label: 'Testimonials', path: '/testimonials' },
  { label: 'Refer a Friend', path: '/refer-a-friend' },
  { label: 'Community Rules', path: '/community-rules' },
  { label: 'Grievances', path: '/grievances' },
];

const FLAGSHIP_LINKS = [
  { label: 'Angel Reiki', path: '/programs/angel-reiki-healing' },
  { label: 'Money Reiki', path: '/programs/money-reiki' },
  { label: 'Angel Nitika', path: '/programs/angel-nitika-activation' },
  { label: 'Swar Vigyan', path: '/programs/swar-vigyan' },
  { label: 'Pendulum Dowsing', path: '/programs/pendulum-dowsing' },
];

function InstagramIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M13.5 22v-8.2h2.75l.41-3.2H13.5V8.56c0-.93.26-1.56 1.59-1.56h1.7V4.14c-.3-.04-1.3-.14-2.48-.14-2.45 0-4.13 1.5-4.13 4.24v2.36H7.4v3.2h2.78V22h3.32z" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.46A2.75 2.75 0 0 0 2.42 7.2 28.7 28.7 0 0 0 2 12a28.7 28.7 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.95c1.71.46 7.64.46 7.64.46s5.93 0 7.64-.46a2.75 2.75 0 0 0 1.94-1.95A28.7 28.7 0 0 0 22 12a28.7 28.7 0 0 0-.42-4.81zM10 15.1V8.9l5.2 3.1L10 15.1z" />
    </svg>
  );
}

function GoogleBusinessIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.26 8.26 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.23 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07s.89 2.4 1.01 2.57c.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.11-.23-.17-.48-.29z" />
    </svg>
  );
}

export const SiteLoader: React.FC = () => {
  const [phase, setPhase] = useState<'visible' | 'fading' | 'done'>('visible');

  useEffect(() => {
    const fadeTimer = window.setTimeout(() => setPhase('fading'), 3000);
    const doneTimer = window.setTimeout(() => setPhase('done'), 3450);
    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  if (phase === 'done') return null;

  return (
    <div
      className={`ds-loader${phase === 'fading' ? ' is-fading' : ''}`}
      role="status"
      aria-live="polite"
      aria-label={`Loading ${SITE_CONFIG.brandName}`}
    >
      <div className="ds-loader-inner">
        <img
          src={SITE_CONFIG.assets.faviconUrl}
          alt=""
          className="ds-loader-crest"
          width={118}
          height={118}
        />
        <img
          src={SITE_CONFIG.assets.logoUrl}
          alt={SITE_CONFIG.brandName}
          className="ds-loader-logo"
        />
      </div>
    </div>
  );
};

export const SiteLayout: React.FC<SiteLayoutProps> = ({
  currentPath,
  onNavigate,
  children,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const closeTimerRef = useRef<number | null>(null);
  const subStripRef = useRef<HTMLDivElement>(null);

  const cancelCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const scheduleCloseMenu = () => {
    cancelCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setOpenMenu(null);
    }, 170);
  };

  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
  }, [currentPath]);

  useEffect(() => {
    if (!openMenu) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenMenu(null);
    };
    const onPointerDown = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onPointerDown);
    };
  }, [openMenu]);

  useEffect(() => {
    return () => cancelCloseTimer();
  }, []);

  useEffect(() => {
    let rafId = 0;
    const updateScroll = () => {
      rafId = 0;
      const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      setIsScrolled(scrollTop > 18);
      setScrollProgress(Math.min(1, Math.max(0, scrollTop / maxScroll)));
    };
    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateScroll);
    };
    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [currentPath]);

  const isNavActive = (itemPath: string) => {
    if (itemPath === '/') return currentPath === '/';
    return currentPath === itemPath || currentPath.startsWith(`${itemPath}/`);
  };

  const scrollSubStrip = () => {
    subStripRef.current?.scrollBy({ left: 180, behavior: 'smooth' });
  };

  const whatsappUrl =
    SITE_CONFIG.integrations.whatsappCommunityUrl.trim() || getWhatsAppEnquiryUrl();

  return (
    <div className="ds-site-shell">
      <CelestialBackdrop />
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* TWO-TIER HEADER (Main Header Row + Flagship Sub-Header Bar + Mega Menu) */}
      <header
        ref={headerRef}
        className={`site-header ds-header${isScrolled ? ' is-scrolled' : ''}`}
        onMouseLeave={scheduleCloseMenu}
      >
        <div className="container ds-header-inner">
          <a
            href="/"
            onClick={makeNavHandler(onNavigate, '/')}
            className="ds-header-brand"
            aria-label={`${SITE_CONFIG.brandName} Home`}
          >
            <BrandMark variant="header" />
          </a>

          <nav className="ds-desktop-nav" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => {
              const hasMenu = Boolean(item.menu);
              const isOpen = openMenu === item.path;
              return (
                <div
                  key={item.path}
                  className="ds-nav-item-wrap"
                  onMouseEnter={() => {
                    cancelCloseTimer();
                    setOpenMenu(hasMenu ? item.path : null);
                  }}
                >
                  <a
                    href={item.path}
                    onClick={makeNavHandler(onNavigate, item.path)}
                    className={`ds-nav-link${isNavActive(item.path) ? ' is-active' : ''}${isOpen ? ' is-menu-open' : ''}`}
                    aria-current={isNavActive(item.path) ? 'page' : undefined}
                    aria-expanded={hasMenu ? isOpen : undefined}
                    aria-haspopup={hasMenu ? 'true' : undefined}
                  >
                    <span>{item.shortLabel}</span>
                    {hasMenu && (
                      <ChevronDown
                        size={13}
                        strokeWidth={2.2}
                        className={`ds-nav-chevron${isOpen ? ' is-rotated' : ''}`}
                        aria-hidden="true"
                      />
                    )}
                  </a>
                </div>
              );
            })}
          </nav>

          <div className="ds-header-actions">
            <a
              href="/programs"
              onClick={makeNavHandler(onNavigate, '/programs')}
              className="btn btn-primary ds-header-cta ds-header-primary-btn"
            >
              <span>Explore Programs</span>
            </a>

            <button
              type="button"
              className="ds-mobile-toggle"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </div>

        {currentPath === '/' && (
          <>
            {/* Sub-Header Flagship Strip - Desktop */}
            <div className="ds-subheader-desktop" role="navigation" aria-label="Flagship offerings">
              <div className="container ds-subheader-inner">
                <a
                  href="/offerings"
                  onClick={makeNavHandler(onNavigate, '/offerings')}
                  className="ds-subheader-badge"
                >
                  <span>Flagship Offerings</span>
                </a>

                <div className="ds-subheader-links">
                  {FLAGSHIP_LINKS.map((link) => (
                    <a
                      key={link.path}
                      href={link.path}
                      onClick={makeNavHandler(onNavigate, link.path)}
                      className="ds-subheader-link"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>

                <a
                  href="/live-workshops"
                  onClick={makeNavHandler(onNavigate, '/live-workshops')}
                  className="ds-subheader-cta"
                >
                  Join Live Batch
                </a>
              </div>
            </div>

            {/* Sub-Header Flagship Strip - Tablet & Mobile scrollable */}
            <div className="ds-subheader-mobile" role="navigation" aria-label="Quick flagship offerings">
              <div className="ds-subheader-scroll" ref={subStripRef}>
                <div className="ds-subheader-scroll-inner">
                  <a
                    href="/offerings"
                    onClick={makeNavHandler(onNavigate, '/offerings')}
                    className="ds-subheader-badge ds-subheader-badge-sm"
                  >
                    <span>Flagship</span>
                  </a>
                  {FLAGSHIP_LINKS.map((link) => (
                    <a
                      key={link.path}
                      href={link.path}
                      onClick={makeNavHandler(onNavigate, link.path)}
                      className="ds-subheader-link-sm"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
              <button
                type="button"
                className="ds-subheader-nudge"
                aria-label="Scroll for more offerings"
                onClick={scrollSubStrip}
              >
                <ChevronRight size={16} aria-hidden="true" />
              </button>
            </div>
          </>
        )}

        {mobileOpen && (
          <nav className="mobile-nav-drawer ds-mobile-drawer" aria-label="Mobile navigation">
            <div className="container ds-mobile-drawer-inner">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={makeNavHandler(onNavigate, item.path)}
                  className={`mobile-nav-link${isNavActive(item.path) ? ' is-active' : ''}`}
                  aria-current={isNavActive(item.path) ? 'page' : undefined}
                >
                  {item.label}
                </a>
              ))}
              <div className="ds-mobile-extra-links">
                {ABOUT_DROPDOWN_ITEMS.slice(1).map((sub) => (
                  <a
                    key={sub.path}
                    href={sub.path}
                    onClick={makeNavHandler(onNavigate, sub.path)}
                    className="ds-mobile-sub-link"
                  >
                    {sub.label}
                  </a>
                ))}
              </div>
              <a
                href="/programs"
                onClick={makeNavHandler(onNavigate, '/programs')}
                className="btn btn-primary btn-block ds-mobile-cta"
              >
                <span>Explore Programs</span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
          </nav>
        )}

        {openMenu === '/about' && (
          <div
            className="ds-megamenu-shell"
            onMouseEnter={cancelCloseTimer}
            onMouseLeave={scheduleCloseMenu}
          >
            <AboutMegaMenu
              onNavigate={onNavigate}
              onClose={() => setOpenMenu(null)}
            />
          </div>
        )}

        {(openMenu === '/offerings' || openMenu === '/courses' || openMenu === '/live-workshops') && (
          <div
            className="ds-megamenu-shell"
            onMouseEnter={cancelCloseTimer}
            onMouseLeave={scheduleCloseMenu}
          >
            <MegaMenu
              key={openMenu}
              initialMode={(openMenu === '/courses' ? 'recorded' : 'live') as MegaMenuMode}
              initialSubject={(openMenu === '/courses' ? 'angelic' : 'upcoming-live') as MegaSubjectId}
              onNavigate={onNavigate}
              onClose={() => setOpenMenu(null)}
            />
          </div>
        )}

        <div className="ds-scroll-rail" aria-hidden="true">
          <div
            className="ds-scroll-rail-fill"
            style={{ transform: `scaleX(${scrollProgress.toFixed(4)})` }}
          />
        </div>
      </header>

      <main id="main-content" className="ds-main">
        {children}
      </main>

      <footer className="site-footer ds-footer">
        <div className="container">
          <div className="ds-footer-grid">
            <div className="ds-footer-brand-col">
              <a
                href="/"
                onClick={makeNavHandler(onNavigate, '/')}
                aria-label={`${SITE_CONFIG.brandName} Home`}
              >
                <BrandMark variant="footer" />
              </a>
              <p className="ds-footer-desc">{SITE_CONFIG.description}</p>
              <div className="ds-footer-socials" aria-label="Social media handles">
                <a
                  href={SITE_CONFIG.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ds-footer-social-btn"
                  aria-label="Facebook"
                  title="Facebook"
                >
                  <FacebookIcon />
                </a>
                <a
                  href={SITE_CONFIG.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ds-footer-social-btn"
                  aria-label="Instagram"
                  title="Instagram"
                >
                  <InstagramIcon />
                </a>
                <a
                  href={SITE_CONFIG.socials.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ds-footer-social-btn"
                  aria-label="YouTube"
                  title="YouTube"
                >
                  <YouTubeIcon />
                </a>
                {SITE_CONFIG.socials.googleBusiness ? (
                  <a
                    href={SITE_CONFIG.socials.googleBusiness}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ds-footer-social-btn"
                    aria-label="Google My Business"
                    title="Google My Business"
                  >
                    <GoogleBusinessIcon />
                  </a>
                ) : (
                  <a
                    href="/contact"
                    onClick={makeNavHandler(onNavigate, '/contact')}
                    className="ds-footer-social-btn"
                    aria-label="Google My Business"
                    title="Google My Business"
                  >
                    <GoogleBusinessIcon />
                  </a>
                )}
                {whatsappUrl ? (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ds-footer-social-btn ds-footer-social-wa"
                    aria-label="WhatsApp"
                    title="WhatsApp"
                  >
                    <WhatsAppIcon />
                  </a>
                ) : (
                  <a
                    href="/contact"
                    onClick={makeNavHandler(onNavigate, '/contact')}
                    className="ds-footer-social-btn ds-footer-social-wa"
                    aria-label="WhatsApp Enquiry"
                    title="WhatsApp Enquiry"
                  >
                    <WhatsAppIcon />
                  </a>
                )}
              </div>
            </div>

            <div className="ds-footer-col">
              <h3 className="ds-footer-heading">Quick Links</h3>
              <ul className="ds-footer-list">
                <li>
                  <a href="/" onClick={makeNavHandler(onNavigate, '/')}>Home</a>
                </li>
                <li>
                  <a href="/about" onClick={makeNavHandler(onNavigate, '/about')}>About Us</a>
                </li>
                <li>
                  <a href="/offerings" onClick={makeNavHandler(onNavigate, '/offerings')}>Our Offerings</a>
                </li>
                <li>
                  <a href="/live-workshops" onClick={makeNavHandler(onNavigate, '/live-workshops')}>Live Workshops</a>
                </li>
                <li>
                  <a href="/blog" onClick={makeNavHandler(onNavigate, '/blog')}>Blog</a>
                </li>
                <li>
                  <a href="/testimonials" onClick={makeNavHandler(onNavigate, '/testimonials')}>Testimonials</a>
                </li>
                <li>
                  <a href="/refer-a-friend" onClick={makeNavHandler(onNavigate, '/refer-a-friend')}>Refer a Friend</a>
                </li>
                <li>
                  <a href="/contact" onClick={makeNavHandler(onNavigate, '/contact')}>Contact Us</a>
                </li>
              </ul>
            </div>

            <div className="ds-footer-col">
              <h3 className="ds-footer-heading">Explore Programs</h3>
              <ul className="ds-footer-list">
                <li>
                  <a href="/programs" onClick={makeNavHandler(onNavigate, '/programs')}>All Programs</a>
                </li>
                {PROGRAMS.map((prog) => (
                  <li key={prog.slug}>
                    <a
                      href={`/programs/${prog.slug}`}
                      onClick={makeNavHandler(onNavigate, `/programs/${prog.slug}`)}
                    >
                      {prog.shortTitle}
                    </a>
                  </li>
                ))}
                <li>
                  <a href="/courses" onClick={makeNavHandler(onNavigate, '/courses')}>Self-Paced Courses</a>
                </li>
                <li>
                  <a href="/digital-products" onClick={makeNavHandler(onNavigate, '/digital-products')}>Digital Products</a>
                </li>
                <li>
                  <a href="/modalities" onClick={makeNavHandler(onNavigate, '/modalities')}>Our Modalities</a>
                </li>
              </ul>
            </div>

            <div className="ds-footer-col">
              <h3 className="ds-footer-heading">Other</h3>
              <ul className="ds-footer-list">
                <li>
                  <a
                    href="/privacy-policy"
                    onClick={makeNavHandler(onNavigate, '/privacy-policy')}
                  >
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a
                    href="/terms-and-conditions"
                    onClick={makeNavHandler(onNavigate, '/terms-and-conditions')}
                  >
                    Terms and Conditions
                  </a>
                </li>
                <li>
                  <a
                    href="/refund-policy"
                    onClick={makeNavHandler(onNavigate, '/refund-policy')}
                  >
                    Refund Policy
                  </a>
                </li>
                <li>
                  <a
                    href="/community-rules"
                    onClick={makeNavHandler(onNavigate, '/community-rules')}
                  >
                    Community Rules
                  </a>
                </li>
                <li>
                  <a
                    href="/grievances"
                    onClick={makeNavHandler(onNavigate, '/grievances')}
                  >
                    Grievances
                  </a>
                </li>
              </ul>
              {SITE_CONFIG.integrations.supportEmail && (
                <p className="ds-footer-contact-line">
                  <a href={`mailto:${SITE_CONFIG.integrations.supportEmail}`}>
                    {SITE_CONFIG.integrations.supportEmail}
                  </a>
                </p>
              )}
              {SITE_CONFIG.integrations.businessPhone && (
                <p className="ds-footer-contact-line">
                  <a href={`tel:${SITE_CONFIG.integrations.businessPhone.replace(/\s+/g, '')}`}>
                    {SITE_CONFIG.integrations.businessPhone}
                  </a>
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="ds-footer-bottom-band">
          <svg
            className="ds-footer-watermark-svg"
            viewBox="0 0 1440 190"
            preserveAspectRatio="xMidYMax meet"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="dsFooterWatermarkGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F3D77B" stopOpacity="0.22" />
                <stop offset="58%" stopColor="#D9AF45" stopOpacity="0.1" />
                <stop offset="100%" stopColor="#B58A28" stopOpacity="0.015" />
              </linearGradient>
            </defs>
            <text
              x="720"
              y="162"
              textAnchor="middle"
              fontFamily="Inter, -apple-system, BlinkMacSystemFont, sans-serif"
              fontSize="152"
              fontWeight="800"
              letterSpacing="10"
              fill="url(#dsFooterWatermarkGrad)"
              className="ds-footer-watermark-text"
            >
              DIVYASHAKTI
            </text>
          </svg>
          <div className="container footer-bottom ds-footer-bottom">
            <p className="footer-copyright">
              &copy; {new Date().getFullYear()} {SITE_CONFIG.brandName}. All Rights Reserved.
            </p>
            <p className="ds-footer-credit">
              Developed by{' '}
              <a
                href="https://www.astroexperts.online"
                target="_blank"
                rel="noopener noreferrer"
              >
                Astro Experts
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};
