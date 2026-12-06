import { profile } from '../data/profile';

// "← Previous | Next →" links at the bottom of inner pages
export default function Pager({ page }) {
  const { pages, labels } = profile;
  const i = pages.indexOf(page);
  const prev = pages[i - 1], next = pages[i + 1];
  return (
    <div className="pn">
      <a href={`#${prev}`}>← {labels[prev]}</a>
      {next ? <a href={`#${next}`}>{labels[next]} →</a> : <a href="#home">Back home ↑</a>}
    </div>
  );
}
