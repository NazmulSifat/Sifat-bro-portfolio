import { useEffect, useRef } from 'react';

// Scroll progress bar + cursor glow (desktop only)
export default function Effects({ progress }) {
  const glow = useRef(null);
  useEffect(() => {
    if (!matchMedia('(hover:hover)').matches) return;
    const move = (e) => { glow.current.style.left = e.clientX + 'px'; glow.current.style.top = e.clientY + 'px'; };
    document.addEventListener('mousemove', move);
    return () => document.removeEventListener('mousemove', move);
  }, []);
  return (
    <>
      <div id="glow" ref={glow} />
      <div id="prog" style={{ width: `${progress}%` }} />
    </>
  );
}
