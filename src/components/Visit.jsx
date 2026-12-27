import { business, googleReviewsUrl, googleWriteReviewUrl, mapsDirections, mapsEmbed } from '../content.js';
import { Eyebrow, Icon, Reveal, Stars, WhatsAppIcon } from './ui.jsx';
import { SocialIcon, activeSocial } from './Social.jsx';
import { useConsent } from '../consent.jsx';
import { useMusic, SpeakerIcon } from '../music.jsx';
import { useOpenStatus } from '../hours.js';

function GoogleG({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path fill="#4285F4" d="M22.6 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.76h3.56c2.08-1.92 3.32-4.74 3.32-8.09z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.56-2.76c-.98.66-2.24 1.06-3.72 1.06-2.86 0-5.29-1.93-6.15-4.53H2.18v2.84A11 11 0 0 0 12 23z" />
      <path fill="#FBBC05" d="M5.85 14.11A6.6 6.6 0 0 1 5.5 12c0-.73.13-1.44.35-2.11V7.05H2.18A11 11 0 0 0 1 12c0 1.78.43 3.45 1.18 4.95l3.67-2.84z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15A10.6 10.6 0 0 0 12 1 11 11 0 0 0 2.18 7.05l3.67 2.84C6.71 7.31 9.14 5.38 12 5.38z" />
    </svg>
  );
}

export function Reviews({ lang, tx }) {
  const r = tx.reviews;
  const value = lang === 'ar' ? business.rating.valueAr : business.rating.value;
  return (
    <section id="opiniones" aria-labelledby="opiniones-titulo" className="sheet overflow-hidden bg-[#f0c08f] text-ink">
      <div aria-hidden="true" className="zellige absolute inset-0 text-terracotta/15" />
      <div className="relative mx-auto max-w-7xl px-5 py-24 text-center sm:px-8 lg:py-32">
        <Reveal>
          <h2 id="opiniones-titulo" className="tracking-eyebrow text-xs font-medium uppercase">{r.title}</h2>
          <a href={googleReviewsUrl} target="_blank" rel="noopener noreferrer" className="group mt-4 inline-flex flex-col items-center">
            <span className="font-display text-[11rem] font-semibold leading-[0.85] tracking-[-0.04em] transition-transform duration-500 motion-safe:group-hover:scale-105 sm:text-[17rem] lg:text-[22rem]" dir="ltr">{value}</span>
            <Stars className="mt-10 lg:mt-16 !text-ink [&_svg]:h-7 [&_svg]:w-7" />
            <span className="mt-3 inline-flex items-center gap-2 text-lg font-medium underline decoration-ink/30 underline-offset-8 group-hover:decoration-ink">
              <GoogleG /> {business.rating.count} {r.count}
            </span>
          </a>
        </Reveal>
        {business.reviews.map((rv, i) => (
          <Reveal key={rv.text} delay={i * 0.06}>
            <figure className="mx-auto mt-14 max-w-4xl">
              <blockquote lang="es" dir="ltr" className="font-display text-4xl font-medium italic leading-[1.1] sm:text-6xl">«{rv.text}»</blockquote>
              <figcaption className="mt-5">{rv.author ? `${rv.author} · ` : ''}{rv.url ? <a href={rv.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{r.source}</a> : r.source}</figcaption>
            </figure>
          </Reveal>
        ))}
        <Reveal className="mt-12 flex flex-col items-center gap-8" delay={0.1}>
          <a href={googleWriteReviewUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-ink px-7 py-4 font-medium text-cream transition-colors hover:bg-terracotta">
            <Icon name="star" className="h-4 w-4" />{r.write}
          </a>
          <div>
            <p className="font-medium">{r.topics}</p>
            <ul className="mt-3 flex flex-wrap justify-center gap-2">
              {business.google.topics.map((tp) => <li key={tp} className="rounded-full bg-cream px-5 py-2 text-espresso">{r.topicNames[tp]}</li>)}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/** «Abierto ahora · cierra a las 23:00» o «Cerrado · abre a las 8:00», en directo. */
export function OpenBadge({ hours, status: s, className = '' }) {
  const st = useOpenStatus(hours);
  return (
    <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium ${st.isOpen ? 'bg-[#e3efe6] text-[#1f5a3b]' : 'bg-paper text-cocoa'} ${className}`}>
      <span className="relative flex h-2 w-2" aria-hidden="true">
        {st.isOpen && <span className="absolute inline-flex h-full w-full rounded-full bg-[#2f8a57] opacity-60 motion-safe:animate-ping" />}
        <span className={`relative inline-flex h-2 w-2 rounded-full ${st.isOpen ? 'bg-[#2f8a57]' : 'bg-cocoa/50'}`} />
      </span>
      {st.isOpen ? `${s.open} · ${s.closesAt} ` : `${s.closed} · ${s.opensAt} `}
      <span dir="ltr" className="tabular">{st.isOpen ? st.closes : st.opens}</span>
    </span>
  );
}

function Place({ title, address, hours, hoursData, status, phone, phoneLabel, everyDay, wa }) {
  return (
    <div className="rounded-[1.5rem] border border-line bg-cream p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-display text-2xl font-medium">{title}</h3>
        <OpenBadge hours={hoursData} status={status} />
      </div>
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
        <h2 className="mt-4 font-display text-4xl font-medium sm:text-6xl lg:text-7xl">{v.title}</h2>
      </Reveal>
      <div className="mt-10 grid gap-6 lg:grid-cols-12">
        <div className="grid gap-5 lg:col-span-5">
          <Place title={v.bakery} address={business.addressBakery} everyDay={v.everyDay} hoursData={business.hoursBakery} status={v.status}
            hours={`${pad(business.hoursBakery.open)}–${pad(business.hoursBakery.close)}`} phone={business.phoneMain} />
          <Place title={v.cafe} address={business.addressCafe} everyDay={v.everyDay} hoursData={business.hoursCafe} status={v.status}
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
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-[#22305f] p-6 text-center text-cream">
              <div aria-hidden="true" className="zellige absolute inset-0 text-cream/15" />
              <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-gold text-ink"><Icon name="pin" className="h-8 w-8" /></span>
              <button type="button" onClick={() => setConsent('accepted')}
                className="relative rounded-full border border-espresso/30 bg-cream px-6 py-3 font-medium text-espresso transition-colors hover:border-espresso">
                {v.showMap}
              </button>
              <p className="relative max-w-xs text-sm text-cream">{v.mapNote}</p>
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
    <footer className="on-dark sheet overflow-hidden bg-ink pb-28 pt-20 text-cream/85">
      <div aria-hidden="true" className="zellige absolute inset-0 text-gold/[0.1]" />
      <p aria-hidden="true" dir="ltr" lang="es" className="relative mb-14 whitespace-nowrap bg-gradient-to-b from-[#fffaf2] to-[#d9a555] bg-clip-text text-center font-display text-[19vw] font-semibold leading-[0.85] tracking-[-0.02em] text-transparent">LA PERLA</p>
      <div className="relative mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-6 md:flex-row md:items-start md:justify-between lg:px-8">
        <div>
          <p className="max-w-xs font-display text-2xl leading-tight text-cream">{tx.hero.claim}</p>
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
      <div className="relative mx-auto mt-10 flex max-w-7xl flex-col gap-4 border-t border-cream/15 px-4 pt-6 text-xs text-cream/80 sm:px-6 lg:px-8">
        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-cream/85">
          <li><a href="/aviso-legal" className="underline-offset-4 hover:text-cream hover:underline">{tx.legal.notice}</a></li>
          <li><a href="/privacidad" className="underline-offset-4 hover:text-cream hover:underline">{tx.legal.privacy}</a></li>
          <li><a href="/cookies" className="underline-offset-4 hover:text-cream hover:underline">{tx.legal.cookies}</a></li>
          <li><button type="button" onClick={openSettings} className="underline-offset-4 hover:text-cream hover:underline">{tx.legal.settings}</button></li>
        </ul>
        <div className="flex flex-col gap-2 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} La Perla · El Vendrell</p>
          <p>{tx.footer.privacy}</p>
          {business.music?.credit && <p>{tx.footer.music}: {business.music.credit}</p>}
        </div>
      </div>
    </footer>
  );
}

/** Barra fija en móvil: lo más usado a un toque. */
export function MobileBar({ tx }) {
  const music = useMusic();
  return (
    <aside aria-label={tx.hero.ctaQuote} className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-cream/95 p-3 backdrop-blur md:hidden">
      <div className="flex gap-3">
        <a href={`tel:${business.phoneMain.tel}`} className="flex flex-1 items-center justify-center gap-2 rounded-full border border-espresso/25 py-3 font-medium text-espresso">
          <Icon name="phone" className="h-4 w-4" />{tx.call}
        </a>
        <a href="/#presupuesto" className="flex flex-[1.4] items-center justify-center gap-2 rounded-full bg-espresso py-3 font-medium text-cream">
          {tx.hero.ctaQuote}
        </a>
        {music.available && (
          <button type="button" onClick={music.toggle} aria-pressed={music.playing} aria-label={music.playing ? tx.music.off : tx.music.on}
            className="flex w-12 shrink-0 items-center justify-center rounded-full border border-espresso/25 text-espresso">
            <SpeakerIcon on={music.playing} />
          </button>
        )}
      </div>
    </aside>
  );
}
