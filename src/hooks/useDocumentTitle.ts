import { useEffect } from 'react';
import {
  routeSeoMap,
  SITE_IMAGE_ALT,
  SITE_IMAGE_URL,
  SITE_URL,
  type SeoRouteKey,
} from '../data/seo';
import { profile } from '../data/profile';

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string | null) {
  const existing = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!href) {
    existing?.remove();
    return;
  }

  if (existing) {
    existing.setAttribute('href', href);
    return;
  }

  const link = document.createElement('link');
  link.setAttribute('rel', 'canonical');
  link.setAttribute('href', href);
  document.head.appendChild(link);
}

function upsertJsonLd(data: Record<string, unknown> | null) {
  const existing = document.getElementById('seo-jsonld');
  if (!data) {
    existing?.remove();
    return;
  }

  const serialized = JSON.stringify(data);
  if (existing) {
    existing.textContent = serialized;
    return;
  }

  const script = document.createElement('script');
  script.id = 'seo-jsonld';
  script.type = 'application/ld+json';
  script.textContent = serialized;
  document.head.appendChild(script);
}

export function usePageSeo(routeKey: SeoRouteKey) {
  useEffect(() => {
    const seo = routeSeoMap[routeKey];
    const ogUrl = seo.canonicalUrl ?? `${SITE_URL}${seo.path}`;

    document.title = seo.title;
    upsertMeta('name', 'description', seo.description);
    upsertMeta('name', 'robots', seo.robots);
    upsertCanonical(seo.canonicalUrl);

    upsertMeta('property', 'og:type', seo.ogType);
    upsertMeta('property', 'og:site_name', profile.name);
    upsertMeta('property', 'og:locale', 'en_IN');
    upsertMeta('property', 'og:title', seo.title);
    upsertMeta('property', 'og:description', seo.description);
    upsertMeta('property', 'og:url', ogUrl);
    upsertMeta('property', 'og:image', SITE_IMAGE_URL);
    upsertMeta('property', 'og:image:alt', SITE_IMAGE_ALT);

    upsertMeta('name', 'twitter:card', 'summary');
    upsertMeta('name', 'twitter:title', seo.title);
    upsertMeta('name', 'twitter:description', seo.description);
    upsertMeta('name', 'twitter:image', SITE_IMAGE_URL);
    upsertMeta('name', 'twitter:image:alt', SITE_IMAGE_ALT);

    upsertJsonLd(seo.jsonLd);
  }, [routeKey]);
}

export function useDocumentTitle(pageTitle?: string) {
  useEffect(() => {
    document.title = pageTitle
      ? `${pageTitle} — ${profile.name}`
      : routeSeoMap.home.title;
  }, [pageTitle]);
}
