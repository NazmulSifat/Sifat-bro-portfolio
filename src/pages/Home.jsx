import { useEffect, useRef } from 'react';
import { profile } from '../data/profile';
import useTyping from '../hooks/useTyping';
import Btn from '../components/Btn';
import { useToast } from '../context/ToastContext';

export default function Home() {
  const typed = useTyping(profile.titles);
  const photo = useRef(null);
  const toast = useToast();

  // Download the CV
  const downloadCv = () => {
    const a = document.createElement('a');
    a.href = profile.cv;
    a.download = 'Nazmul-Islam-Sifat-CV.pdf';
    document.body.appendChild(a); a.click(); a.remove();
    toast('Downloading CV…');
  };

  // 3D tilt of the photo following the cursor (desktop only)
  useEffect(() => {
    if (!matchMedia('(hover:hover)').matches) return;
    const el = photo.current;
    const move = (e) => {
      const b = el.getBoundingClientRect();
      const x = (e.clientX - b.left - b.width / 2) / b.width, y = (e.clientY - b.top - b.height / 2) / b.height;
      el.style.transform = `perspective(800px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
    };
    const reset = () => { el.style.transform = ''; };
    document.addEventListener('mousemove', move);
    el.addEventListener('mouseleave', reset);
    return () => { document.removeEventListener('mousemove', move); el.removeEventListener('mouseleave', reset); };
  }, []);

  return (
    <div className="page on" id="p-home">
      <div className="hero">
        <div>
          <p className="hi">{profile.greeting}</p>
          <h1>{profile.name}</h1>
          <div className="bar" />
          <p className="role"><span className="type">{typed}</span></p>
          <p className="d">{profile.intro}</p>
          <Btn variant="p" href="#contact">Reach Me</Btn>
          <Btn variant="g" href="#home" onClick={downloadCv}>Download CV</Btn>
          <div className="social">
            {profile.social.map((s) => (
              <a key={s.label} href={s.url} aria-label={s.label} {...(s.external ? { target: '_blank', rel: 'noopener' } : {})}>{s.short}</a>
            ))}
          </div>
        </div>
        <div className="photo" ref={photo}>
          {profile.photo ? <img src={profile.photo} alt={profile.name} /> : profile.initials}
        </div>
      </div>
    </div>
  );
}
