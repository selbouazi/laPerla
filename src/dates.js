/** «2027-05-14» → «14 de mayo de 2027» en el idioma de la web. */
export function formatDate(value, lang, weekday = false) {
  if (!value) return '';
  const [y, mo, d] = value.split('-').map(Number);
  return new Date(y, mo - 1, d).toLocaleDateString(lang === 'ar' ? 'ar-MA' : `${lang}-ES`, {
    day: 'numeric', month: 'long', year: 'numeric', ...(weekday ? { weekday: 'long' } : {}),
  });
}

/** Séptimo día contando el del nacimiento como primero (nacimiento + 6). */
export function seventhDay(value) {
  if (!value) return '';
  const [y, mo, d] = value.split('-').map(Number);
  return new Date(Date.UTC(y, mo - 1, d + 6)).toISOString().slice(0, 10);
}
