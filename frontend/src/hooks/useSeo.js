import { useEffect } from 'react';
import { getHomeSeo, getProjectSeo } from '../data/seo.js';

function setMetaTag(attrName, attrValue, content) {
  if (!content) return;
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

/**
 * Keeps document title, meta tags, canonical link, Open Graph / Twitter tags,
 * and JSON-LD structured data synchronized across client-side route transitions.
 */
export default function useSeo(project = null) {
  useEffect(() => {
    const seo = project ? getProjectSeo(project) : getHomeSeo();

    document.title = seo.title;
    setMetaTag('name', 'description', seo.description);

    let canonical = document.getElementById('canonical-url');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      canonical.id = 'canonical-url';
      document.head.appendChild(canonical);
    }
    canonical.href = seo.canonical;

    setMetaTag('property', 'og:type', seo.ogType);
    setMetaTag('property', 'og:title', seo.title);
    setMetaTag('property', 'og:description', seo.description);
    setMetaTag('property', 'og:url', seo.canonical);
    setMetaTag('property', 'og:image', seo.image);
    setMetaTag('property', 'og:image:alt', seo.imageAlt);

    setMetaTag('name', 'twitter:title', seo.title);
    setMetaTag('name', 'twitter:description', seo.description);
    setMetaTag('name', 'twitter:image', seo.image);

    let ld = document.getElementById('structured-data');
    if (seo.schemas && seo.schemas.length > 0) {
      if (!ld) {
        ld = document.createElement('script');
        ld.type = 'application/ld+json';
        ld.id = 'structured-data';
        document.head.appendChild(ld);
      }
      ld.textContent = JSON.stringify(seo.schemas);
    } else if (ld) {
      ld.remove();
    }
  }, [project]);
}
