import { useEffect } from 'react';

/**
 * Adds the .in class to .reveal elements as they enter the viewport.
 * Re-runs when the route changes so newly mounted views animate reliably.
 */
export default function useReveal(key) {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.reveal'));
    if (els.length === 0) return;

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      els.forEach((el) => el.classList.add('in'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
    );

    els.forEach((el) => {
      if (!el.classList.contains('in')) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [key]);
}
