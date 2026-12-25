import { useEffect } from 'react';
import Manifesto from './Manifesto.jsx';
import Configurator from './Configurator.jsx';
import { SelectionProvider } from '../selection.jsx';
import Plates from './Plates.jsx';
import Ribbon from './Ribbon.jsx';
import Film from './Film.jsx';
import Gallery from './Gallery.jsx';
import Process from './Process.jsx';
import Shop from './Shop.jsx';
import Social from './Social.jsx';
import { Reviews, Visit } from './Visit.jsx';

/** Secciones por debajo de la portada (se cargan en un archivo aparte). */
export default function Below(ctx) {
  // Si se llega con un ancla (#presupuesto…), saltar a ella cuando ya existe
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);
  return (
    <SelectionProvider>
      <Manifesto {...ctx} />
      <Configurator {...ctx} />
      <Plates {...ctx} />
      <Film {...ctx} />
      <Gallery {...ctx} />
      <Ribbon {...ctx} />
      <Process {...ctx} />
      <Reviews {...ctx} />
      <Shop {...ctx} />
      <Social {...ctx} />
      <Visit {...ctx} />
    </SelectionProvider>
  );
}
