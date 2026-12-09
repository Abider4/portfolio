import { useEffect } from 'react';

const BASE_URL = 'https://portfolio-alpha-virid-ilntlqejre.vercel.app';

/**
 * Sets document title, meta description, and canonical URL per page.
 *
 * Usage:
 *   useSeo('HR Management System', 'A completed HRMS built for Mesob...')
 *
 * On the home page pass an empty string as title so the full default
 * title from index.html is preserved.
 */
export default function useSeo(title, description) {
  useEffect(() => {
    // Title
    document.title = title
      ? `${title} — Abider Mifta`
      : 'Abider Mifta — Software Engineer | Full-Stack Web Developer';

    // Meta description
    if (description) {
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement('meta');
        meta.name = 'description';
        document.head.appendChild(meta);
      }
      meta.content = description;
    }

    // Canonical URL — update the existing tag in index.html
    const path = window.location.pathname;
    const canonical = `${BASE_URL}${path === '/' ? '/' : path}`;

    let link = document.getElementById('canonical-url');
    if (!link) {
      link = document.createElement('link');
      link.rel = 'canonical';
      link.id = 'canonical-url';
      document.head.appendChild(link);
    }
    link.href = canonical;

    // OG URL — keep in sync
    let ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.content = canonical;
  }, [title, description]);
}
