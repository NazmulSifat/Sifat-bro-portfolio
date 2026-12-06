import { profile } from '../data/profile';
import { skills } from '../data/skills';
import useFilter from '../hooks/useFilter';
import FilterChips from '../components/FilterChips';
import Pager from '../components/Pager';

export default function About() {
  const { groups, active, setActive, visible } = useFilter(skills, 'group');
  return (
    <div className="page on" id="p-about">
      <div className="inner about">
        <h2>About</h2>
        <p className="sub">Who I am</p>
        {profile.about.map((t) => <p key={t}>{t}</p>)}
        <h3 style={{ margin: '36px 0 14px' }}>Skills</h3>
        <FilterChips groups={groups} active={active} onChange={setActive} />
        <div>
          {visible.map((s) => (
            <div className="row" key={s.group}><b>{s.group}</b><span>{s.items}</span></div>
          ))}
        </div>
        <Pager page="about" />
      </div>
    </div>
  );
}
