import { useEffect, useState } from 'react';
import { profile } from '../data/profile';

const { pages } = profile;
const read = () => {
  const h = (location.hash || '#home').slice(1);
  return pages.includes(h) ? h : 'home';
};

// Tiny hash router (#about, #projects ...) + ← → keyboard navigation
export default function useHashRoute() {
  const [page, setPage] = useState(read);

  useEffect(() => {
    const onHash = () => { setPage(read()); window.scrollTo(0, 0); };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.target.closest('input,textarea') || document.querySelector('.modal.on') || e.metaKey || e.ctrlKey || e.altKey) return;
      const i = pages.indexOf(read());
      if (e.key === 'ArrowRight' && i < pages.length - 1) location.hash = pages[i + 1];
      if (e.key === 'ArrowLeft' && i > 0) location.hash = pages[i - 1];
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  return page;
}
