import { useEffect, useState } from 'react';

// Hora actual en El Vendrell (Europe/Madrid), sea cual sea el huso de quien visita la web.
function madridMinutes(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Madrid', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(date);
  const h = Number(parts.find((p) => p.type === 'hour').value);
  const m = Number(parts.find((p) => p.type === 'minute').value);
  return h * 60 + m;
}

const pad = (h) => `${String(h).padStart(2, '0')}:00`;

/** Estado de apertura según un horario diario { open, close } en horas. */
export function openStatus({ open, close }, date) {
  const now = madridMinutes(date);
  const isOpen = now >= open * 60 && now < close * 60;
  return { isOpen, opens: pad(open), closes: pad(close) };
}

/** Igual que openStatus, pero se actualiza cada minuto. */
export function useOpenStatus(hours) {
  const [status, setStatus] = useState(() => openStatus(hours));
  useEffect(() => {
    const tick = () => setStatus(openStatus(hours));
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, [hours.open, hours.close]); // eslint-disable-line react-hooks/exhaustive-deps
  return status;
}
