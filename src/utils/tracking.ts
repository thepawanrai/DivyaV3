import { SITE_CONFIG } from '../config/siteConfig';

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export interface AttributionData {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  fbclid?: string;
}

const STORAGE_KEY = 'divyashakti_attribution';
const ATTRIBUTION_KEYS: (keyof AttributionData)[] = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
  'fbclid',
];

let initialized = false;

/**
 * Dynamically initializes GTM, GA4, and Meta Pixel strictly when
 * official tracking IDs are configured via environment variables.
 * Never inserts fabricated tracking IDs.
 */
export function initOptionalTracking(): void {
  if (typeof window === 'undefined' || initialized) return;
  initialized = true;

  const { gtmContainerId, gaMeasurementId, metaPixelId } = SITE_CONFIG.integrations;

  if (gtmContainerId && /^GTM-[A-Z0-9]+$/i.test(gtmContainerId)) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmContainerId)}`;
    document.head.appendChild(script);
  }

  if (gaMeasurementId && /^G-[A-Z0-9]+$/i.test(gaMeasurementId)) {
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaMeasurementId)}`;
    document.head.appendChild(script);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args);
    };
    window.gtag('js', new Date());
    window.gtag('config', gaMeasurementId);
  }

  if (metaPixelId && /^\d{8,20}$/.test(metaPixelId)) {
    const fbqFn: (...args: unknown[]) => void = (...args: unknown[]) => {
      (fbqFn as unknown as { queue?: unknown[] }).queue?.push(args);
    };
    (fbqFn as unknown as { queue?: unknown[] }).queue = [];
    window.fbq = fbqFn;
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://connect.facebook.net/en_US/fbevents.js';
    document.head.appendChild(script);
    window.fbq('init', metaPixelId);
    window.fbq('track', 'PageView');
  }
}

export function captureAttribution(): AttributionData {
  if (typeof window === 'undefined') return {};
  let saved: AttributionData = {};
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (raw) saved = JSON.parse(raw) as AttributionData;
  } catch {
    saved = {};
  }

  const params = new URLSearchParams(window.location.search);
  ATTRIBUTION_KEYS.forEach((key) => {
    const value = params.get(key);
    if (value) saved[key] = value.slice(0, 250);
  });

  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
  } catch {
    // Ignore storage quota errors
  }

  return saved;
}

export function trackPageView(path: string, title: string): void {
  if (typeof window === 'undefined') return;
  if (typeof window.fbq === 'function') {
    window.fbq('track', 'PageView');
  }
  if (typeof window.gtag === 'function') {
    window.gtag('event', 'page_view', { page_path: path, page_title: title });
  }
}

export function trackLeadSubmission(source: string, programName: string, value?: number | null): void {
  if (typeof window === 'undefined') return;
  const eventId = `ds_lead_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
  if (typeof window.fbq === 'function') {
    window.fbq(
      'track',
      'Lead',
      {
        content_name: programName,
        content_category: 'Occult Sciences Learning Program',
        currency: 'INR',
        ...(typeof value === 'number' ? { value } : {}),
        source,
      },
      { eventID: eventId },
    );
  }
  if (typeof window.gtag === 'function') {
    window.gtag('event', 'generate_lead', {
      currency: 'INR',
      item_name: programName,
      ...(typeof value === 'number' ? { value } : {}),
    });
  }
}
