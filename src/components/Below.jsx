import { useEffect } from 'react';
import Manifesto from './Manifesto.jsx';
import Offer from './Offer.jsx';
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
    <>
      <Manifesto {...ctx} />
      <Offer {...ctx} />
      <Film {...ctx} />
      <Gallery {...ctx} />
      <Process {...ctx} />
      <Reviews {...ctx} />
      <Shop {...ctx} />
      <Social {...ctx} />
      <Visit {...ctx} />
    </>
  );
}
