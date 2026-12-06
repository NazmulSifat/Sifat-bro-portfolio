import { useMemo, useState } from 'react';

// Generic filter: returns chips (groups) + the filtered list
export default function useFilter(items, groupKey) {
  const [active, setActive] = useState('All');
  const groups = useMemo(() => ['All', ...new Set(items.map((i) => i[groupKey]))], [items, groupKey]);
  const visible = active === 'All' ? items : items.filter((i) => i[groupKey] === active);
  return { groups, active, setActive, visible };
}
