import { useEffect } from 'react';

// Adds the `in` class to every [data-reveal] element when it scrolls into view.
export const useScrollReveal = (enabled) => {
  useEffect(() => {
    if (!enabled) return;
    const els = () => document.querySelectorAll('[data-reveal]:not(.in)');
    if (!('IntersectionObserver' in window)) {
      els().forEach((el) => el.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    );
    const observeAll = () => els().forEach((el) => io.observe(el));
    observeAll();
    // pick up elements added later (e.g. "View all projects")
    const mo = new MutationObserver(observeAll);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); };
  }, [enabled]);
};
