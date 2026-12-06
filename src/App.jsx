import { useEffect } from 'react';
import { profile } from './data/profile';
import useHashRoute from './hooks/useHashRoute';
import useTheme from './hooks/useTheme';
import useScrollProgress from './hooks/useScrollProgress';
import { ToastProvider } from './context/ToastContext';
import Header from './components/Header';
import Effects from './components/Effects';
import Home from './pages/Home';
import About from './pages/About';
import Experience from './pages/Experience';
import Projects from './pages/Projects';
import Contact from './pages/Contact';

const PAGES = { home: Home, about: About, experience: Experience, projects: Projects, contact: Contact };

export default function App() {
  const page = useHashRoute();
  const [theme, toggleTheme] = useTheme();
  const { progress, scrolled } = useScrollProgress();
  const Page = PAGES[page];

  useEffect(() => { document.title = `${profile.labels[page]} – ${profile.name}`; }, [page]);

  return (
    <ToastProvider>
      <Effects progress={progress} />
      <Header page={page} theme={theme} onToggleTheme={toggleTheme} scrolled={scrolled} />
      <main className="wrap" id="app"><Page /></main>
      <footer>© 2026 {profile.name}</footer>
    </ToastProvider>
  );
}
