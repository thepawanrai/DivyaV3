export interface SeoMeta {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
  jsonLd?: Record<string, unknown>;
}

function setMetaTag(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonical(url: string): void {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

export function applyPageSeo(meta: SeoMeta): void {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;
  document.title = meta.title;
  const canonicalUrl = `${window.location.origin}${meta.path === '/' ? '/' : meta.path}`;

  setMetaTag('name', 'description', meta.description);
  setMetaTag('property', 'og:title', meta.title);
  setMetaTag('property', 'og:description', meta.description);
  setMetaTag('property', 'og:url', canonicalUrl);
  setMetaTag('name', 'twitter:title', meta.title);
  setMetaTag('name', 'twitter:description', meta.description);
  setMetaTag('name', 'robots', meta.noindex ? 'noindex, nofollow' : 'index, follow');
  setCanonical(canonicalUrl);

  const scriptId = 'ds-dynamic-jsonld';
  const existing = document.getElementById(scriptId);
  if (existing) existing.remove();

  if (meta.jsonLd) {
    const script = document.createElement('script');
    script.id = scriptId;
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(meta.jsonLd);
    document.head.appendChild(script);
  }
}
