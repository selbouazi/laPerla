import { Reveal, Sprig } from './ui.jsx';
import SeventhDay from './SeventhDay.jsx';

/** Qué es el Sabe3, en dos líneas, y la calculadora de la fecha. */
export default function Manifesto({ lang, tx }) {
  const s = tx.manifesto;
  return (
    <section id="sabe3" className="on-dark sheet overflow-hidden bg-[#87391b] px-5 py-28 text-cream sm:px-8 lg:py-36">
      <div aria-hidden="true" className="zellige absolute inset-0 text-cream/[0.1] [mask-composite:intersect]" />
      <div className="relative mx-auto max-w-5xl text-center">
        <Reveal>
          <p className="tracking-eyebrow inline-flex items-center gap-3 text-xs font-medium uppercase text-cream">
            <Sprig className="h-3 w-10 text-peach/80" />
            {s.eyebrow}
            <Sprig className="h-3 w-10 -scale-x-100 text-peach/80" />
          </p>
          <h2 className="mt-6 font-display text-5xl font-medium leading-[1.05] tracking-[-0.02em] sm:text-6xl lg:text-8xl">{s.title}</h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-cream">{s.text}</p>
        </Reveal>
        <SeventhDay lang={lang} tx={tx} />
      </div>
    </section>
  );
}
