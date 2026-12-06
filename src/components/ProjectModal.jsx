import { useEffect, useRef } from 'react';

// Project details popup. Esc or backdrop click closes it.
export default function ProjectModal({ project, onClose }) {
  const closeBtn = useRef(null);
  useEffect(() => {
    if (!project) return;
    closeBtn.current?.focus();
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  return (
    <div className={`modal${project ? ' on' : ''}`} role="dialog" aria-modal="true" aria-labelledby="modal-title"
         onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="mbox">
        <button id="mx" ref={closeBtn} aria-label="Close" onClick={onClose}>✕</button>
        {project && (
          <>
            <h3 id="modal-title">{project.fullName}</h3>
            <ul>{project.details.map((d) => <li key={d}>{d}</li>)}</ul>
            <p className="meta" style={{ marginTop: 16 }}>{project.stack}</p>
          </>
        )}
      </div>
    </div>
  );
}
