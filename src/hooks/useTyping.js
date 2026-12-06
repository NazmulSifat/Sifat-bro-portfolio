import { useEffect, useState } from 'react';

// Typewriter effect: returns the text currently "typed"
export default function useTyping(words) {
  const [s, setS] = useState({ wi: 0, ci: 0, del: false });
  useEffect(() => {
    const w = words[s.wi];
    let d = s.del ? 45 : 90;
    if (!s.del && s.ci === w.length) d = 1400;
    if (s.del && s.ci === 0) d = 300;
    const id = setTimeout(() => {
      setS((p) => {
        if (!p.del && p.ci === w.length) return { ...p, del: true };
        if (p.del && p.ci === 0) return { wi: (p.wi + 1) % words.length, ci: 0, del: false };
        return { ...p, ci: p.ci + (p.del ? -1 : 1) };
      });
    }, d);
    return () => clearTimeout(id);
  }, [s, words]);
  return words[s.wi].slice(0, s.ci);
}
