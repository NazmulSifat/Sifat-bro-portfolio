export default function FilterChips({ groups, active, onChange }) {
  return (
    <div className="chips">
      {groups.map((g) => (
        <button key={g} className={g === active ? 'on' : ''} onClick={() => onChange(g)}>{g}</button>
      ))}
    </div>
  );
}
