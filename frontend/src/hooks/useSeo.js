import { useEffect } from 'react';

/**
 * Sets document title and meta description per page.
 * Usage: useSeo('Projects', 'Abider Mifta — software engineer portfolio')
 */
export default function useSeo(title, description) {
  useEffect(() => {
    document.title = title ? `${title} — Abider Mifta` : 'Abider Mifta — Software Engineer';
    if (description) {
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement('meta');
        meta.name = 'description';
        document.head.appendChild(meta);
      }
      meta.content = description;
    }
  }, [title, description]);
}
