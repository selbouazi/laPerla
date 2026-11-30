import { business, mapsDirections, mapsEmbed } from '../content.js';
import { Eyebrow, Icon, Logo, Reveal, Stars, WhatsAppIcon } from './ui.jsx';
import { SocialIcon, activeSocial } from './Social.jsx';
import { useConsent } from '../consent.jsx';

export function Reviews({ lang, tx }) {
  const r = tx.reviews;
  return (
    <section aria-labelledby="opiniones-titulo" className="border-y border-line bg-peach-soft">
      <div className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 lg:py-24">
        <Reveal>
          <Eyebrow>{r.eyebrow}</Eyebrow>
          <h2 id="opiniones-titulo" className="sr-only">{r.title}</h2>
          <div className="mt-6 flex flex-col items-center gap-2">
            <span className="font-display text-7xl font-semibold leading-none">{lang === 'ar' ? business.rating.valueAr : business.rating.value}</span>
            <Stars />
            <span className="text-sm text-cocoa">{business.rating.count} {r.count}</span>
          </div>
          <figure className="mt-10">
            <blockquote lang="es" dir="ltr" className="font-display text-3xl italic leading-snug text-espresso sm:text-4xl">
              «{business.review}»
            </blockquote>
            <figcaption className="mt-4 text-sm text-cocoa">{r.source}</figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}

function Place({ title, address, hours, phone, phoneLabel, everyDay, wa }) {
  return (
    <div className="rounded-[1.5rem] border border-line bg-cream p-6">
      <h3 className="font-display text-2xl font-medium">{title}</h3>
      <ul className="mt-4 space-y-3 text-cocoa">
        <li className="flex gap-3"><Icon name="pin" className="mt-0.5 h-5 w-5 text-terracotta" /><span><span dir="ltr">{address}</span><br /><span dir="ltr">{business.city}</span></span></li>
        <li className="flex gap-3"><Icon name="clock" className="mt-0.5 h-5 w-5 text-terracotta" /><span>{everyDay} · <span dir="ltr" className="tabular">{hours}</span></span></li>
        <li className="flex gap-3">
          {wa ? <WhatsAppIcon className="mt-0.5 h-5 w-5 text-terracotta" /> : <Icon name="phone" className="mt-0.5 h-5 w-5 text-terracotta" />}
          <span>
            <a href={`tel:${phone.tel}`} className="font-medium text-espresso underline underline-offset-4" dir="ltr">{phone.display}</a>
            {phoneLabel && <span className="block text-sm">{phoneLabel}</span>}
          </span>
        </li>
      </ul>
    </div>
  );
}

const pad = (h) => `${String(h).padStart(2, '0')}:00`;

export function Visit({ tx }) {
  const v = tx.visit;
  const { consent, setConsent } = useConsent();
  const showMap = consent === 'accepted';
  return (
    <section id="visitanos" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <Reveal>
        <Eyebrow>{v.eyebrow}</Eyebrow>
        <h2 className="mt-4 font-display text-4xl font-medium sm:text-5xl">{v.title}</h2>
      </Reveal>
      <div className="mt-10 grid gap-6 lg:grid-cols-12">
        <div className="grid gap-5 lg:col-span-5">
          <Place title={v.bakery} address={business.addressBakery} everyDay={v.everyDay}
            hours={`${pad(business.hoursBakery.open)}–${pad(business.hoursBakery.close)}`} phone={business.phoneMain} />
          <Place title={v.cafe} address={business.addressCafe} everyDay={v.everyDay}
            hours={`${pad(business.hoursCafe.open)}–${pad(business.hoursCafe.close)}`} phone={business.whatsapp} phoneLabel={v.orders} wa />
          <a href={mapsDirections} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-espresso px-6 py-3.5 font-medium text-cream transition-colors hover:bg-terracotta">
            <Icon name="pin" className="h-4 w-4" />{v.directions}
          </a>
        </div>
        <div className="relative min-h-80 overflow-hidden rounded-[1.5rem] border border-line bg-paper lg:col-span-7">
          {showMap ? (
            <iframe title={v.mapTitle} src={mapsEmbed} className="absolute inset-0 h-full w-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center">
              <svg viewBox="0 0 200 120" className="w-56 text-line" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M0 80 C 50 60, 80 100, 200 70" /><path d="M20 0 L 70 120" /><path d="M140 0 C 130 40, 150 80, 120 120" />
                <circle cx="104" cy="66" r="9" fill="var(--color-terracotta)" stroke="none" />
              </svg>
              <button type="button" onClick={() => setConsent('accepted')}
                className="rounded-full border border-espresso/30 bg-cream px-6 py-3 font-medium text-espresso transition-colors hover:border-espresso">
                {v.showMap}
              </button>
              <p className="max-w-xs text-xs text-cocoa">{v.mapNote}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export function Footer({ tx }) {
  const { openSettings } = useConsent();
  return (
    <footer className="bg-espresso pb-28 pt-14 text-cream/80 md:pb-14">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-6 md:flex-row md:items-start md:justify-between lg:px-8">
        <div>
          <span className="[&_*]:!text-cream"><Logo /></span>
          <p className="mt-4 max-w-xs text-sm">{tx.hero.title}</p>
        </div>
        <ul className="grid grid-cols-2 gap-x-10 gap-y-2 text-sm">
          {tx.nav.map(([id, label]) => <li key={id}><a href={`/#${id}`} className="hover:text-cream">{label}</a></li>)}
        </ul>
        <div className="text-sm">
          <p dir="ltr" className="tabular">{business.phoneMain.display} · {business.whatsapp.display}</p>
          <ul className="mt-4 flex gap-2">
            {activeSocial().map((it) => (
              <li key={it.key}>
                <a href={it.url} target="_blank" rel="noopener noreferrer" title={it.handle}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/20 text-cream transition-colors hover:border-peach hover:text-peach">
                  <SocialIcon network={it.network} />
                  <span className="sr-only">{`${it.network === 'tiktok' ? 'TikTok' : 'Instagram'} ${tx.social.labels[it.key]} ${it.handle}`}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-10 flex max-w-7xl flex-col gap-4 border-t border-cream/15 px-4 pt-6 text-xs text-cream/70 sm:px-6 lg:px-8">
        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-cream/85">
          <li><a href="/aviso-legal" className="underline-offset-4 hover:text-cream hover:underline">{tx.legal.notice}</a></li>
          <li><a href="/privacidad" className="underline-offset-4 hover:text-cream hover:underline">{tx.legal.privacy}</a></li>
          <li><a href="/cookies" className="underline-offset-4 hover:text-cream hover:underline">{tx.legal.cookies}</a></li>
          <li><button type="button" onClick={openSettings} className="underline-offset-4 hover:text-cream hover:underline">{tx.legal.settings}</button></li>
        </ul>
        <div className="flex flex-col gap-2 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} La Perla · El Vendrell</p>
          <p>{tx.footer.privacy}</p>
        </div>
      </div>
    </footer>
  );
}

/** Barra fija en móvil: lo más usado a un toque. */
export function MobileBar({ tx }) {
  return (
    <aside aria-label={tx.hero.ctaQuote} className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-cream/95 p-3 backdrop-blur md:hidden">
      <div className="flex gap-3">
        <a href={`tel:${business.phoneMain.tel}`} className="flex flex-1 items-center justify-center gap-2 rounded-full border border-espresso/25 py-3 font-medium text-espresso">
          <Icon name="phone" className="h-4 w-4" />{tx.call}
        </a>
        <a href="/#presupuesto" className="flex flex-[1.4] items-center justify-center gap-2 rounded-full bg-espresso py-3 font-medium text-cream">
          {tx.hero.ctaQuote}
        </a>
      </div>
    </aside>
  );
}
