import { experience } from '../data/experience';
import Pager from '../components/Pager';

export default function Experience() {
  return (
    <div className="page on" id="p-experience">
      <div className="inner">
        <h2>Experience</h2>
        <p className="sub">Work, study and recognition</p>
        <div className="tl">
          {experience.map((e) => (
            <div className="item" key={e.title}>
              <p className="meta">{e.meta}</p>
              <h3>{e.title}</h3>
              <div>{e.org}</div>
              {e.points.length > 0 && <ul>{e.points.map((p) => <li key={p}>{p}</li>)}</ul>}
            </div>
          ))}
        </div>
        <Pager page="experience" />
      </div>
    </div>
  );
}
