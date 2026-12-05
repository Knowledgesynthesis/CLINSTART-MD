import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/** Scrolls to the element named by the URL hash once the (lazy) page has rendered. */
export function useHashScroll(ready = true) {
  const { hash } = useLocation();
  useEffect(() => {
    if (!ready || !hash) return;
    const el = document.getElementById(decodeURIComponent(hash.slice(1)));
    if (el) {
      el.scrollIntoView({ block: 'start' });
      el.classList.add('ring-2', 'ring-primary');
      const t = setTimeout(() => el.classList.remove('ring-2', 'ring-primary'), 1600);
      return () => clearTimeout(t);
    }
  }, [hash, ready]);
}
