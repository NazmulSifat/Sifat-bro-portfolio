import { useRef } from 'react';

const canHover = typeof matchMedia !== 'undefined' && matchMedia('(hover:hover)').matches;

// Link/button with the site's styles; primary ("p") buttons get a magnetic hover
export default function Btn({ variant = 'g', as: Tag = 'a', className = '', children, ...rest }) {
  const ref = useRef(null);
  const move = (e) => {
    if (variant !== 'p' || !canHover) return;
    const r = ref.current.getBoundingClientRect();
    ref.current.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.15}px,${(e.clientY - r.top - r.height / 2) * 0.25 - 2}px)`;
  };
  const leave = () => { if (ref.current) ref.current.style.transform = ''; };
  return (
    <Tag ref={ref} className={`btn ${variant} ${className}`.trim()} onMouseMove={move} onMouseLeave={leave} {...rest}>
      {children}
    </Tag>
  );
}
