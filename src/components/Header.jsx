import { profile } from '../data/profile';
import Btn from './Btn';

export default function Header({ page, theme, onToggleTheme, scrolled }) {
  return (
    <header className={`top${scrolled ? ' sc' : ''}`}>
      <div className="wrap">
        <nav>
          <a className="brand" href="#home" aria-label={`${profile.brand} – Home`}>
            <span className="wm">{profile.brand}</span>
          </a>
          <div className="links">
            {profile.pages.filter((id) => id !== 'home').map((id) => (
              <a key={id} className={`l${page === id ? ' on' : ''}`} href={`#${id}`}>{profile.labels[id]}</a>
            ))}
          </div>
          <div className="right">
            <button id="tg" aria-label="Toggle theme" onClick={onToggleTheme}>{theme === 'dark' ? '🌙' : '☀️'}</button>
            <Btn variant="p" className="hire" href="#contact">Hire me</Btn>
          </div>
        </nav>
      </div>
    </header>
  );
}
