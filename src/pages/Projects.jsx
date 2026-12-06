import { useCallback, useRef, useState } from 'react';
import { projects } from '../data/projects';
import useFilter from '../hooks/useFilter';
import FilterChips from '../components/FilterChips';
import ProjectModal from '../components/ProjectModal';
import Pager from '../components/Pager';

export default function Projects() {
  const { groups, active, setActive, visible } = useFilter(projects, 'category');
  const [selected, setSelected] = useState(null);
  const opener = useRef(null);

  const open = (p, el) => { opener.current = el; setSelected(p); };
  const close = useCallback(() => { setSelected(null); opener.current?.focus(); }, []);

  // spotlight that follows the cursor inside a card
  const spot = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  return (
    <div className="page on" id="p-projects">
      <div className="inner">
        <h2>Projects</h2>
        <p className="sub">Selected work</p>
        <FilterChips groups={groups} active={active} onChange={setActive} />
        <div className="grid">
          {visible.map((p) => (
            <article key={p.id} className="card" tabIndex={0} role="button" onMouseMove={spot}
                     onClick={(e) => open(p, e.currentTarget)}
                     onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(p, e.currentTarget); } }}>
              <span className="n">0{projects.indexOf(p) + 1}</span>
              <h3>{p.name}</h3>
              <p>{p.summary}</p>
              <small>{p.stack.split(' · ').slice(0, 3).join(' · ')}</small>
              <span className="more">View details →</span>
            </article>
          ))}
        </div>
        <Pager page="projects" />
      </div>
      <ProjectModal project={selected} onClose={close} />
    </div>
  );
}
