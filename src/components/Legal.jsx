import { legalPages, legalUpdated } from '../legal.js';
import { Icon } from './ui.jsx';

export const LEGAL_PATHS = Object.keys(legalPages);

export default function Legal({ page, tx }) {
  const doc = legalPages[page];
  return (
    <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:py-20">
      <a href="/" className="inline-flex items-center gap-2 text-sm font-medium text-terracotta underline-offset-4 hover:underline">
        <Icon name="arrow" className="h-4 w-4 -scale-x-100 rtl:scale-x-100" />
        {tx.legal.back}
      </a>
      {tx.legal.onlyEs && <p className="mt-6 rounded-xl bg-paper px-4 py-3 text-sm text-cocoa">{tx.legal.onlyEs}</p>}
      <article lang="es" dir="ltr" className="mt-8">
        <h1 className="font-display text-5xl font-medium leading-tight">{doc.title}</h1>
        <p className="mt-3 text-sm text-cocoa">Última actualización: {legalUpdated}</p>
        {doc.sections.map(([heading, paragraphs]) => (
          <div key={heading} className="mt-10">
            <h2 className="font-display text-2xl font-medium">{heading}</h2>
            {paragraphs.map((p) => (
              <p key={p.slice(0, 40)} className="mt-3 leading-relaxed text-cocoa">{p}</p>
            ))}
          </div>
        ))}
      </article>
    </section>
  );
}
