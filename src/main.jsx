import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/cormorant/wght.css';
import '@fontsource-variable/cormorant/wght-italic.css';
import '@fontsource-variable/jost/wght.css';
import '@fontsource-variable/noto-naskh-arabic/wght.css';
import './index.css';
import App from './App.jsx';

// Tras publicar una versión nueva, los archivos antiguos ya no existen: recarga una vez
window.addEventListener('vite:preloadError', (e) => {
  try {
    if (Date.now() - Number(sessionStorage.getItem('laperla-reload') || 0) < 10000) return;
    sessionStorage.setItem('laperla-reload', Date.now());
  } catch { return; }
  e.preventDefault();
  window.location.reload();
});

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
