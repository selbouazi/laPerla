import { useRef } from 'react';
import { m, useReducedMotion, useScroll, useTransform } from 'motion/react';

// Foto recortada en círculo y color que inunda la pantalla con cada plato
const PLATES = [
  { img: 'plato-pollo', bg: '#7a2f17' },
  { img: 'plato-pastela', bg: '#22305f' },
  { img: 'plato-fideos', bg: '#8a5410' },
  { img: 'plato-gambas', bg: '#28492f' },
];

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
/** Avanza por pasos: se queda quieto en cada plato y rueda deprisa hasta el siguiente. */
const step = (v) => {
  const i = Math.floor(v);
  const t = clamp((v - i - 0.3) / 0.4);
  return i + t * t * (3 - 2 * t);
};

function PlateImg({ img, name }) {
  return (
    <img src={`/img/${img}-900.webp`} srcSet={[600, 900, 1200].map((w) => `/img/${img}-${w}.webp ${w}w`).join(', ')} sizes="(min-width: 1024px) 52vw, 96vw"
      alt={name} width="900" height="900" loading="lazy" decoding="async" className="aspect-square w-full" draggable="false" />
  );
}

function Backdrop({ pos, i, bg }) {
  const opacity = useTransform(pos, (v) => clamp(step(v) - i + 1));
  return <m.div aria-hidden="true" className="absolute inset-0" style={{ opacity, background: bg }} />;
}

function Plate({ pos, i, img, name, dir }) {
  // Rueda de lado: el giro acompaña al desplazamiento, y además gira despacio mientras está quieto
  const x = useTransform(pos, (v) => `${-(step(v) - i) * 130 * dir}vw`);
  const rotate = useTransform(pos, (v) => (-(step(v) - i) * 200 - (v - i) * 40) * dir);
  return (
    <m.div className="plate" style={{ x }}>
      <m.div style={{ rotate }} className="h-full w-full"><PlateImg img={img} name={name} /></m.div>
    </m.div>
  );
}

function Caption({ pos, i, n, name, text }) {
  const opacity = useTransform(pos, (v) => clamp(1 - Math.abs(step(v) - i) * 2.6));
  const y = useTransform(pos, (v) => -(step(v) - i) * 90);
  const visibility = useTransform(opacity, (o) => (o > 0.01 ? 'visible' : 'hidden'));
  return (
    <m.li className="absolute inset-x-0 top-0" style={{ opacity, y, visibility }}>
      <p className="tabular text-sm font-medium tracking-[0.2em] text-cream/90"><span dir="ltr">0{i + 1} / 0{n}</span></p>
      <h3 className="mt-2 font-display text-[2.9rem] font-medium leading-[0.95] tracking-[-0.02em] sm:text-7xl lg:mt-4 lg:text-[6.2rem]">{name}</h3>
      <p className="mt-3 max-w-sm text-lg leading-relaxed text-cream/90 lg:mt-6 lg:text-xl">{text}</p>
    </m.li>
  );
}

/** Platos gigantes que ruedan por la pantalla al hacer scroll. */
export default function Plates({ lang, tx }) {
  const t = tx.plates;
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const n = PLATES.length;
  const dir = lang === 'ar' ? -1 : 1;
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const pos = useTransform(scrollYProgress, (v) => v * (n - 0.4) - 0.1);

  if (reduce) {
    return (
      <section id="platos" ref={ref} className="on-dark sheet bg-[#7a2f17] px-5 py-24 text-cream sm:px-8">
        <h2 className="mx-auto max-w-7xl font-display text-5xl font-medium">{t.title}</h2>
        <ul className="mx-auto mt-12 grid max-w-7xl gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {t.items.map(([name, text], i) => (
            <li key={name}><PlateImg img={PLATES[i].img} name={name} /><h3 className="mt-4 font-display text-3xl">{name}</h3><p className="mt-1 text-cream/90">{text}</p></li>
          ))}
        </ul>
      </section>
    );
  }

  return (
    <section id="platos" ref={ref} aria-labelledby="platos-titulo" className="on-dark relative z-10 text-cream" style={{ height: `${n * 95 + 60}svh`, background: PLATES[n - 1].bg }}>
      <div className="sticky top-0 h-svh overflow-hidden" style={{ background: PLATES[0].bg }}>
        {PLATES.map((p, i) => i > 0 && <Backdrop key={p.img} pos={pos} i={i} bg={p.bg} />)}
        <div aria-hidden="true" className="zellige absolute inset-0 text-cream/[0.09]" />
        {PLATES.map((p, i) => <Plate key={p.img} pos={pos} i={i} img={p.img} name={t.items[i][0]} dir={dir} />)}
        <div className="relative mx-auto flex h-full max-w-7xl flex-col px-5 pt-24 sm:px-8 lg:justify-center lg:pt-16">
          <h2 id="platos-titulo" className="tracking-eyebrow text-xs font-medium uppercase text-cream">{t.title}</h2>
          <ul className="relative mt-4 h-64 lg:mt-6 lg:h-[26rem] lg:w-[46%]">
            {t.items.map(([name, text], i) => <Caption key={name} pos={pos} i={i} n={n} name={name} text={text} />)}
          </ul>
        </div>
      </div>
    </section>
  );
}
