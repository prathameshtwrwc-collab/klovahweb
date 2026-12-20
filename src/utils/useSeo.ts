import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ROUTE_SEO } from '../data/seo';
import { SITE } from '../data/site';

/** Keeps title, description, canonical and robots tags correct during client-side navigation. */
export function useSeo() {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname.replace(/(.)\/+$/, '$1');
    const seo = ROUTE_SEO.find(r => r.path === path);
    document.title = seo?.title ?? `Page Not Found | ${SITE.seoSuffix}`;
    document.querySelector('meta[name="description"]')?.setAttribute('content', seo?.description ?? SITE.seoDescription);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', SITE.url + (seo?.path ?? '/'));

    let robots = document.querySelector('meta[name="robots"]');
    if (seo) robots?.remove();
    else {
      if (!robots) {
        robots = document.head.appendChild(document.createElement('meta'));
        robots.setAttribute('name', 'robots');
      }
      robots.setAttribute('content', 'noindex');
    }
  }, [pathname]);
}
