export interface SiteConfig {
  brandName: string;
  shortBrandName: string;
  tagline: string;
  philosophy: string;
  location: string;
  description: string;
  credentials: {
    label: string;
    detail: string;
  }[];
  assets: {
    logoUrl: string;
    socialLogoUrl: string;
    faviconUrl: string;
    heroMainArt: string;
    heroSecondaryArt: string;
    introAngelicArt: string;
    angelNitikaArt: string;
    moneyReikiArt: string;
    longTermWisdomArt: string;
    archangelMichaelArt: string;
    offerCelestialArt: string;
    finalCtaSanctuaryArt: string;
    remedyCuminSeeds: string;
    remedyNewYear: string;
    remedySwitchWords: string;
    remedyCamphor: string;
    remedyCoriander: string;
    remedyCinnamon: string;
    heroBookSwitchWords: string;
    heroBookNewYear: string;
    heroBookCuminSeeds: string;
  };
  integrations: {
    whatsappNumber: string;
    whatsappCommunityUrl: string;
    supportEmail: string;
    businessPhone: string;
    businessAddress: string;
    metaPixelId: string;
    gaMeasurementId: string;
    gtmContainerId: string;
    paymentGatewayUrls: Record<string, string>;
  };
  socials: {
    facebook: string;
    instagram: string;
    youtube: string;
    googleBusiness: string;
  };
}

export const SITE_CONFIG: SiteConfig = {
  brandName: 'DivyaShakti Occult Sciences',
  shortBrandName: 'DivyaShakti',
  tagline: 'Discover the Divine Power.',
  philosophy: 'Ancient Wisdom. Rare Modalities. Modern Learning.',
  location: 'Delhi, India',
  description:
    'A dedicated Occult Sciences learning platform bringing together rare, specialised and authentic Occult Modalities from different traditions.',
  credentials: [
    {
      label: 'MSME Registered',
      detail: 'Recognised under Micro, Small and Medium Enterprises, India.',
    },
    {
      label: 'ISO 9001:2015 Certified',
      detail: 'Committed to structured educational delivery and quality standards.',
    },
    {
      label: 'Based in Delhi, India',
      detail: 'Serving curious learners, spiritual seekers and practitioners online.',
    },
  ],
  assets: {
    logoUrl: import.meta.env.VITE_DIVYASHAKTI_LOGO_URL || '/assets/images/divyashakti-logo.png',
    socialLogoUrl: '/assets/images/divyashakti-social-logo.png',
    faviconUrl: '/assets/images/divyashakti-favicon.png',
    heroMainArt: '/src/assets/images/hero_three_angels_1798342683781.jpg',
    heroSecondaryArt: '/src/assets/images/hero_classical_angel_1798339626943.jpg',
    introAngelicArt: '/src/assets/images/intro_angelic_light_1798339625257.jpg',
    angelNitikaArt: '/src/assets/images/program_angel_nitika_1798359030378.jpg',
    moneyReikiArt: '/src/assets/images/program_money_reiki_1798359030558.jpg',
    longTermWisdomArt: '/src/assets/images/category_longterm_wisdom_1798359031126.jpg',
    archangelMichaelArt: '/src/assets/images/bonus_archangel_michael_1798339629037.jpg',
    offerCelestialArt: '/src/assets/images/offer_celestial_gold_1798339627661.jpg',
    finalCtaSanctuaryArt: '/src/assets/images/final_cta_sanctuary_1798339627700.jpg',
    remedyCuminSeeds: '/src/assets/images/remedy_cumin_seeds_1798366073013.jpg',
    remedyNewYear: '/src/assets/images/remedy_new_year_1798366072567.jpg',
    remedySwitchWords: '/src/assets/images/remedy_switch_words_1798366074299.jpg',
    remedyCamphor: '/src/assets/images/remedy_camphor_1798366073255.jpg',
    remedyCoriander: '/src/assets/images/remedy_coriander_1798366074058.jpg',
    remedyCinnamon: '/src/assets/images/remedy_cinnamon_1798366074986.jpg',
    heroBookSwitchWords: '/src/assets/images/hero_book_switch_words_1798429183697.jpg',
    heroBookNewYear: '/src/assets/images/hero_book_new_year_1798429184338.jpg',
    heroBookCuminSeeds: '/src/assets/images/hero_book_cumin_seeds_v2_1798429209202.jpg',
  },
  integrations: {
    whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER || '',
    whatsappCommunityUrl: import.meta.env.VITE_WHATSAPP_COMMUNITY_URL || '',
    supportEmail: import.meta.env.VITE_SUPPORT_EMAIL || '',
    businessPhone: import.meta.env.VITE_BUSINESS_PHONE || '',
    businessAddress: '',
    metaPixelId: import.meta.env.VITE_META_PIXEL_ID || '',
    gaMeasurementId: import.meta.env.VITE_GA_MEASUREMENT_ID || '',
    gtmContainerId: import.meta.env.VITE_GTM_CONTAINER_ID || '',
    paymentGatewayUrls: {
      'angel-nitika-activation': import.meta.env.VITE_ANGEL_NITIKA_PAYMENT_URL || '',
      'angel-reiki-healing':
        import.meta.env.VITE_ANGEL_REIKI_PAYMENT_URL || import.meta.env.VITE_PAYMENT_GATEWAY_URL || '',
      'money-reiki': import.meta.env.VITE_MONEY_REIKI_PAYMENT_URL || '',
      'swar-vigyan': import.meta.env.VITE_SWAR_VIGYAN_PAYMENT_URL || '',
      'pendulum-dowsing': import.meta.env.VITE_PENDULUM_DOWSING_PAYMENT_URL || '',
      'cumin-seeds-remedies': import.meta.env.VITE_CUMIN_REMEDIES_PAYMENT_URL || '',
      'new-year-remedies': import.meta.env.VITE_NEW_YEAR_REMEDIES_PAYMENT_URL || '',
      'magical-switch-words-codes-for-success': import.meta.env.VITE_SWITCH_WORDS_PAYMENT_URL || '',
      'camphor-remedies': import.meta.env.VITE_CAMPHOR_REMEDIES_PAYMENT_URL || '',
      'coriander-remedies': import.meta.env.VITE_CORIANDER_REMEDIES_PAYMENT_URL || '',
      'cinnamon-wonders-remedies': import.meta.env.VITE_CINNAMON_REMEDIES_PAYMENT_URL || '',
    },
  },
  socials: {
    facebook: 'https://www.facebook.com/discoverdivyashakti/',
    instagram: 'https://www.instagram.com/discoverdivyashakti/',
    youtube: 'https://www.youtube.com/@DiscoverDivyaShakti',
    googleBusiness: import.meta.env.VITE_GOOGLE_BUSINESS_URL || '',
  },
};

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function getWhatsAppEnquiryUrl(subject?: string): string | null {
  const digits = SITE_CONFIG.integrations.whatsappNumber.replace(/\D+/g, '');
  if (digits.length < 10) return null;
  const fullNumber = digits.length === 10 ? `91${digits}` : digits;
  const topic = subject ? ` regarding ${subject}` : '';
  const message = encodeURIComponent(
    `Hello ${SITE_CONFIG.brandName}, I would like to enquire${topic}.`,
  );
  return `https://wa.me/${fullNumber}?text=${message}`;
}
