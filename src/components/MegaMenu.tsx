import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  ChevronRight,
  Compass,
  Crown,
  Feather,
  Flame,
  Layers,
  Leaf,
} from 'lucide-react';
import { formatINR } from '../config/siteConfig';
import { DIGITAL_PRODUCTS, PROGRAMS, SELF_PACED_COURSES } from '../data/siteData';
import { makeNavHandler, type NavigateFn } from './SharedUI';

export type MegaMenuMode = 'live' | 'recorded';
export type MegaSubjectId =
  | 'upcoming-live'
  | 'angelic'
  | 'reiki'
  | 'abundance'
  | 'guides'
  | 'symbols'
  | 'traditions';

interface MegaMenuLinkItem {
  label: string;
  href: string;
}

interface SubjectConfig {
  id: MegaSubjectId;
  label: string;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; 'aria-hidden'?: boolean }>;
  livePrimary: {
    foundation: MegaMenuLinkItem[];
    advanced: MegaMenuLinkItem[];
  };
  recordedPrimary: {
    foundation: MegaMenuLinkItem[];
    advanced: MegaMenuLinkItem[];
  };
  secondaryHeading: string;
  secondaryLeftLabel: string;
  secondaryRightLabel: string;
  secondaryLeft: MegaMenuLinkItem[];
  secondaryRight: MegaMenuLinkItem[];
  featured: {
    kicker: string;
    title: string;
    description: string;
    priceText: string;
    ctaLabel: string;
    ctaHref: string;
    metaLine: string;
    bullets: string[];
  };
}

const GUIDE_LINKS_LEFT: MegaMenuLinkItem[] = DIGITAL_PRODUCTS.slice(0, 3).map((d) => ({
  label: d.title,
  href: `/digital-products/${d.slug}`,
}));

const GUIDE_LINKS_RIGHT: MegaMenuLinkItem[] = DIGITAL_PRODUCTS.slice(3, 6).map((d) => ({
  label: d.title,
  href: `/digital-products/${d.slug}`,
}));

const SELF_PACED_LINKS_LEFT: MegaMenuLinkItem[] = SELF_PACED_COURSES.slice(0, 2).map((c) => ({
  label: c.title,
  href: '/courses',
}));

const SELF_PACED_LINKS_RIGHT: MegaMenuLinkItem[] = SELF_PACED_COURSES.slice(2, 4).map((c) => ({
  label: c.title,
  href: '/courses',
}));

const NITIKA_PRICE =
  typeof PROGRAMS[0]?.price === 'number' ? formatINR(PROGRAMS[0].price) : '₹888';

const FEATURED_NITIKA = {
  kicker: 'Signature Live',
  title: 'Angel Nitika Activation',
  description:
    'One-day live online masterclass exploring angelic abundance and mindful intention-setting.',
  priceText: NITIKA_PRICE,
  ctaLabel: 'View Masterclass',
  ctaHref: '/programs/angel-nitika-activation',
  metaLine: '1-Day Live Online · Beginner Friendly',
  bullets: [
    'Structured live session with guided study',
    'Traditional invocations & gratitude focus',
    'MSME Registered & ISO 9001:2015',
    'Batch dates shared upon enquiry',
  ],
};

const FEATURED_ANGEL_REIKI = {
  kicker: 'Most Popular Track',
  title: 'Angel Reiki Healing',
  description:
    'Three-day live group program spanning 8 modules, symbols, attunement, and 15 Archangels.',
  priceText: 'Fee on Enquiry',
  ctaLabel: 'Explore Program',
  ctaHref: '/programs/angel-reiki-healing',
  metaLine: '3-Day Live Group · 8 Modules',
  bullets: [
    'Self, distance & in-person foundations',
    'Archangel Michael Cord-Cutting bonus',
    'Angel numbers, switchwords & mantras',
    'Certificate of completion included',
  ],
};

const FEATURED_GUIDES = {
  kicker: 'Everyday Guides',
  title: 'Digital Remedy Library',
  description:
    'Practical PDF guides featuring camphor, cinnamon, cumin, coriander, and switch words.',
  priceText: '₹99 each',
  ctaLabel: 'Browse All Guides',
  ctaHref: '/digital-products',
  metaLine: '6 Digital PDFs · Self-Paced Reading',
  bullets: [
    'Simple step-by-step household rituals',
    'Mindful preparation & cultural context',
    'Switch Words & Codes for clarity',
    'Read anytime at your own pace',
  ],
};

const SUBJECTS: SubjectConfig[] = [
  {
    id: 'upcoming-live',
    label: 'Upcoming Live',
    icon: BookOpen,
    livePrimary: {
      foundation: [
        { label: 'Angel Nitika Activation', href: '/programs/angel-nitika-activation' },
        { label: 'Short-Term (1-Day)', href: '/programs?duration=short-term' },
      ],
      advanced: [
        { label: 'Angel Reiki Healing Program', href: '/programs/angel-reiki-healing' },
        { label: 'Pendulum Dowsing (3-Day)', href: '/programs/pendulum-dowsing' },
        { label: 'Mid-Term (3-7 Days)', href: '/programs?duration=mid-term' },
      ],
    },
    recordedPrimary: {
      foundation: SELF_PACED_LINKS_LEFT,
      advanced: SELF_PACED_LINKS_RIGHT,
    },
    secondaryHeading: 'Everyday Remedy Guides & Modalities',
    secondaryLeftLabel: 'Kitchen & Ritual PDFs',
    secondaryRightLabel: 'Explore More',
    secondaryLeft: GUIDE_LINKS_LEFT,
    secondaryRight: [
      { label: 'Swar Vigyan (1-Day)', href: '/programs/swar-vigyan' },
      { label: 'Live Workshops Schedule', href: '/live-workshops' },
      { label: 'Money Reiki (Register Interest)', href: '/programs/money-reiki' },
      { label: '100+ Modalities Directory', href: '/modalities' },
    ],
    featured: FEATURED_NITIKA,
  },
  {
    id: 'angelic',
    label: 'Angelic Studies',
    icon: Feather,
    livePrimary: {
      foundation: [
        { label: 'Angel Nitika Activation', href: '/programs/angel-nitika-activation' },
      ],
      advanced: [
        { label: 'Angel Reiki Healing (8 Modules)', href: '/programs/angel-reiki-healing' },
      ],
    },
    recordedPrimary: {
      foundation: [
        { label: 'Angel Reiki Foundations', href: '/courses' },
        { label: 'Angel Nitika Study Track', href: '/courses' },
      ],
      advanced: [{ label: 'Understanding 15 Archangels', href: '/courses' }],
    },
    secondaryHeading: 'Related Streams & Reading',
    secondaryLeftLabel: 'Modalities',
    secondaryRightLabel: 'Resources',
    secondaryLeft: [
      { label: 'Angelic Modalities', href: '/modalities?category=angelic-modalities' },
      { label: 'Guardian Angels Study', href: '/programs/angel-reiki-healing' },
    ],
    secondaryRight: [
      { label: 'Blog: Angel Reiki Foundations', href: '/blog' },
      { label: 'All Self-Paced Courses', href: '/courses' },
    ],
    featured: FEATURED_ANGEL_REIKI,
  },
  {
    id: 'reiki',
    label: 'Reiki & Healing',
    icon: Flame,
    livePrimary: {
      foundation: [
        { label: 'Angel Reiki Healing Program', href: '/programs/angel-reiki-healing' },
      ],
      advanced: [
        { label: 'Money Reiki', href: '/programs/money-reiki' },
        { label: 'Long-Term Programs', href: '/programs?duration=long-term' },
      ],
    },
    recordedPrimary: {
      foundation: [{ label: 'Angel Reiki Foundations', href: '/courses' }],
      advanced: [{ label: 'Money Reiki Concepts', href: '/courses' }],
    },
    secondaryHeading: 'Healing Ecosystem',
    secondaryLeftLabel: 'Streams',
    secondaryRightLabel: 'Quick Links',
    secondaryLeft: [
      { label: 'Reiki & Healing', href: '/modalities?category=reiki-and-healing' },
      { label: 'Specialised Energy Practices', href: '/modalities?category=specialised-energy-practices' },
    ],
    secondaryRight: [
      { label: 'Compare All Offerings', href: '/offerings' },
      { label: 'Enquire About Batches', href: '/contact' },
    ],
    featured: FEATURED_ANGEL_REIKI,
  },
  {
    id: 'abundance',
    label: 'Abundance & Prosperity',
    icon: Crown,
    livePrimary: {
      foundation: [
        { label: 'Angel Nitika Activation', href: '/programs/angel-nitika-activation' },
      ],
      advanced: [
        { label: 'Money Reiki', href: '/programs/money-reiki' },
      ],
    },
    recordedPrimary: {
      foundation: [{ label: 'Angel Nitika Study Track', href: '/courses' }],
      advanced: [{ label: 'Money Reiki Reflection', href: '/courses' }],
    },
    secondaryHeading: 'Supporting Remedy Guides (₹99)',
    secondaryLeftLabel: 'Popular Guides',
    secondaryRightLabel: 'Modalities',
    secondaryLeft: GUIDE_LINKS_RIGHT,
    secondaryRight: [
      { label: 'Abundance Modalities', href: '/modalities?category=abundance-and-prosperity' },
      { label: 'All Digital Products', href: '/digital-products' },
    ],
    featured: FEATURED_NITIKA,
  },
  {
    id: 'guides',
    label: 'Remedy Guides (₹99)',
    icon: Leaf,
    livePrimary: {
      foundation: GUIDE_LINKS_LEFT,
      advanced: GUIDE_LINKS_RIGHT,
    },
    recordedPrimary: {
      foundation: GUIDE_LINKS_LEFT,
      advanced: GUIDE_LINKS_RIGHT,
    },
    secondaryHeading: 'Explore Guided Programs',
    secondaryLeftLabel: 'Live Programs',
    secondaryRightLabel: 'Reading',
    secondaryLeft: [
      { label: 'Angel Nitika Activation', href: '/programs/angel-nitika-activation' },
      { label: 'Angel Reiki Healing Program', href: '/programs/angel-reiki-healing' },
    ],
    secondaryRight: [
      { label: 'Browse All Guides', href: '/digital-products' },
      { label: 'Traditional Remedies Blog', href: '/blog' },
    ],
    featured: FEATURED_GUIDES,
  },
  {
    id: 'symbols',
    label: 'Sacred Symbols & Words',
    icon: Compass,
    livePrimary: {
      foundation: [
        { label: 'Switch Words & Codes Guide', href: '/digital-products' },
        { label: 'Angel Reiki Symbols Module', href: '/programs/angel-reiki-healing' },
      ],
      advanced: [
        { label: 'Sacred Symbols & Practices', href: '/modalities?category=sacred-symbols-and-practices' },
      ],
    },
    recordedPrimary: {
      foundation: [{ label: 'Switch Words & Codes (₹99)', href: '/digital-products' }],
      advanced: [{ label: 'Understanding 15 Archangels', href: '/courses' }],
    },
    secondaryHeading: 'Related Study Tracks',
    secondaryLeftLabel: 'Directories',
    secondaryRightLabel: 'Community',
    secondaryLeft: [
      { label: 'Spiritual Development', href: '/modalities?category=spiritual-development' },
      { label: 'All Modalities', href: '/modalities' },
    ],
    secondaryRight: [
      { label: 'Blog & Learning Journal', href: '/blog' },
      { label: 'Refer a Friend', href: '/refer-a-friend' },
    ],
    featured: FEATURED_GUIDES,
  },
  {
    id: 'traditions',
    label: 'Ancient Traditions',
    icon: Layers,
    livePrimary: {
      foundation: [
        { label: 'Ancient Occult Traditions', href: '/modalities?category=ancient-occult-traditions' },
      ],
      advanced: [
        { label: 'Advanced Occult Learning', href: '/modalities?category=advanced-occult-learning' },
      ],
    },
    recordedPrimary: {
      foundation: SELF_PACED_LINKS_LEFT,
      advanced: SELF_PACED_LINKS_RIGHT,
    },
    secondaryHeading: 'Explore DivyaShakti',
    secondaryLeftLabel: 'Learning Tiers',
    secondaryRightLabel: 'About',
    secondaryLeft: [
      { label: 'Short-Term Programs', href: '/programs?duration=short-term' },
      { label: 'Mid-Term Workshops', href: '/programs?duration=mid-term' },
      { label: 'Long-Term Programs', href: '/programs?duration=long-term' },
    ],
    secondaryRight: [
      { label: 'About DivyaShakti', href: '/about' },
      { label: 'Testimonials', href: '/testimonials' },
    ],
    featured: FEATURED_ANGEL_REIKI,
  },
];

interface MegaMenuProps {
  initialSubject?: MegaSubjectId;
  initialMode?: MegaMenuMode;
  onNavigate: NavigateFn;
  onClose: () => void;
}

export const MegaMenu: React.FC<MegaMenuProps> = ({
  initialSubject = 'upcoming-live',
  initialMode = 'live',
  onNavigate,
  onClose,
}) => {
  const [activeSubjectId, setActiveSubjectId] = useState<MegaSubjectId>(initialSubject);
  const [mode, setMode] = useState<MegaMenuMode>(initialMode);

  const subject = useMemo(
    () => SUBJECTS.find((s) => s.id === activeSubjectId) || SUBJECTS[0],
    [activeSubjectId],
  );

  const primaryGroup = mode === 'live' ? subject.livePrimary : subject.recordedPrimary;
  const featured = mode === 'recorded' && subject.id !== 'angelic' && subject.id !== 'reiki'
    ? FEATURED_GUIDES
    : subject.featured;

  const go = (path: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    onClose();
    makeNavHandler(onNavigate, path)(e);
  };

  return (
    <div className="ds-megamenu-panel" role="region" aria-label="Browse DivyaShakti offerings">
      <div className="container ds-megamenu-grid">
        {/* LEFT COLUMN: Browse by Subject */}
        <aside className="ds-megamenu-subjects" aria-label="Browse by subject">
          <div className="ds-megamenu-kicker">Browse by Subject</div>
          <ul className="ds-megamenu-subject-list">
            {SUBJECTS.map((item) => {
              const Icon = item.icon;
              const isActive = item.id === activeSubjectId;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    className={`ds-megamenu-subject-btn${isActive ? ' is-active' : ''}`}
                    onMouseEnter={() => setActiveSubjectId(item.id)}
                    onFocus={() => setActiveSubjectId(item.id)}
                    onClick={() => setActiveSubjectId(item.id)}
                    aria-pressed={isActive}
                  >
                    <span className="ds-megamenu-subject-left">
                      <Icon size={16} strokeWidth={1.9} aria-hidden={true} />
                      <span>{item.label}</span>
                    </span>
                    <ChevronRight size={15} aria-hidden="true" />
                  </button>
                </li>
              );
            })}
          </ul>
        </aside>

        {/* CENTER COLUMN: Live/Self-Paced toggle + 2 grouped sections */}
        <div className="ds-megamenu-center">
          <div className="ds-megamenu-toggle-wrap" role="tablist" aria-label="Learning format">
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'live'}
              className={`ds-megamenu-toggle-btn${mode === 'live' ? ' is-active' : ''}`}
              onClick={() => setMode('live')}
            >
              Live
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'recorded'}
              className={`ds-megamenu-toggle-btn${mode === 'recorded' ? ' is-active' : ''}`}
              onClick={() => setMode('recorded')}
            >
              Self-Paced
            </button>
          </div>

          <div className="ds-megamenu-group">
            <div className="ds-megamenu-group-head">
              <span>{mode === 'live' ? 'DivyaShakti Signature Programs' : 'Self-Paced & Study Tracks'}</span>
              <Crown size={14} aria-hidden="true" />
            </div>

            <div className="ds-megamenu-cols-2">
              <div>
                <div className="ds-megamenu-sublabel">Foundation</div>
                {primaryGroup.foundation.length > 0 ? (
                  <ul className="ds-megamenu-link-list">
                    {primaryGroup.foundation.map((link) => (
                      <li key={`${link.href}-${link.label}`}>
                        <a href={link.href} onClick={go(link.href)} className="ds-megamenu-item-link">
                          <BookOpen size={15} strokeWidth={1.8} aria-hidden="true" />
                          <span>{link.label}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <span className="ds-megamenu-dash">-</span>
                )}
              </div>

              <div>
                <div className="ds-megamenu-sublabel">Advanced</div>
                {primaryGroup.advanced.length > 0 ? (
                  <ul className="ds-megamenu-link-list">
                    {primaryGroup.advanced.map((link) => (
                      <li key={`${link.href}-${link.label}`}>
                        <a href={link.href} onClick={go(link.href)} className="ds-megamenu-item-link">
                          <BookOpen size={15} strokeWidth={1.8} aria-hidden="true" />
                          <span>{link.label}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <span className="ds-megamenu-dash">-</span>
                )}
              </div>
            </div>
          </div>

          <div className="ds-megamenu-divider" />

          <div className="ds-megamenu-group">
            <div className="ds-megamenu-group-head is-muted">
              <span>{subject.secondaryHeading}</span>
            </div>

            <div className="ds-megamenu-cols-2">
              <div>
                <div className="ds-megamenu-sublabel">{subject.secondaryLeftLabel}</div>
                <ul className="ds-megamenu-link-list">
                  {subject.secondaryLeft.map((link) => (
                    <li key={`${link.href}-${link.label}`}>
                      <a href={link.href} onClick={go(link.href)} className="ds-megamenu-item-link is-subtle">
                        <BookOpen size={15} strokeWidth={1.8} aria-hidden="true" />
                        <span>{link.label}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="ds-megamenu-sublabel">{subject.secondaryRightLabel}</div>
                <ul className="ds-megamenu-link-list">
                  {subject.secondaryRight.map((link) => (
                    <li key={`${link.href}-${link.label}`}>
                      <a href={link.href} onClick={go(link.href)} className="ds-megamenu-item-link is-subtle">
                        <BookOpen size={15} strokeWidth={1.8} aria-hidden="true" />
                        <span>{link.label}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Highlight Featured Card */}
        <aside className="ds-megamenu-featured" aria-label={featured.title}>
          <span className="ds-megamenu-featured-kicker">{featured.kicker}</span>
          <h3 className="ds-megamenu-featured-title">{featured.title}</h3>
          <p className="ds-megamenu-featured-desc">{featured.description}</p>
          <div className="ds-megamenu-featured-price tabular-nums">{featured.priceText}</div>

          <a
            href={featured.ctaHref}
            onClick={go(featured.ctaHref)}
            className="ds-megamenu-featured-cta"
          >
            <span>{featured.ctaLabel}</span>
            <ArrowRight size={15} aria-hidden="true" />
          </a>

          <p className="ds-megamenu-featured-meta">{featured.metaLine}</p>

          <ul className="ds-megamenu-featured-list">
            {featured.bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        </aside>
      </div>
    </div>
  );
};
