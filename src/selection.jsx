import { createContext, useCallback, useContext, useMemo, useState } from 'react';

// Lo que el visitante elige en «Monta tu Sabe3». Se guarda por id de foto
// (no por texto) para que funcione igual al cambiar de idioma, y se añade
// al mensaje de WhatsApp del formulario de presupuesto.
const SelectionContext = createContext(null);
const KEY = 'laperla-sabe3';

function readStored() {
  try {
    const v = JSON.parse(sessionStorage.getItem(KEY) || '[]');
    return Array.isArray(v) ? v.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function SelectionProvider({ children }) {
  const [picks, setPicks] = useState(readStored);
  const [day, setDay] = useState(''); // fecha que sale de la calculadora del séptimo día

  const save = (next) => {
    try { sessionStorage.setItem(KEY, JSON.stringify(next)); } catch { /* sin almacenamiento */ }
    return next;
  };

  const toggle = useCallback((id) => setPicks((p) => save(p.includes(id) ? p.filter((x) => x !== id) : [...p, id])), []);
  const remove = useCallback((id) => setPicks((p) => save(p.filter((x) => x !== id))), []);

  const value = useMemo(() => ({ picks, toggle, remove, has: (id) => picks.includes(id), day, setDay }), [picks, toggle, remove, day]);
  return <SelectionContext.Provider value={value}>{children}</SelectionContext.Provider>;
}

export const useSelection = () => useContext(SelectionContext);

/** Nombre de cada foto en el idioma actual, a partir de los textos de «Monta tu Sabe3». */
export function pickNames(tx) {
  const map = {};
  tx.monta.categories.forEach(([, , items]) => items.forEach(([id, name]) => { map[id] = name; }));
  return map;
}
