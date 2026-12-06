import { useEffect, useState } from 'react';

export default function useScrollProgress() {
  const [st, setSt] = useState({ progress: 0, scrolled: false });
  useEffect(() => {
    const on = () => {
      const h = document.documentElement.scrollHeight - innerHeight;
      setSt({ progress: h > 0 ? (scrollY / h) * 100 : 0, scrolled: scrollY > 10 });
    };
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return st;
}
