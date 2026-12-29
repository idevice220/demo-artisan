/* eslint-disable @next/next/no-img-element */
import type { Site } from '@/lib/settings'
import { typo } from '@/lib/typo'
import { AvantApres } from './AvantApres'

type Tarif = { id: number; label: string; price: string; note: string | null }
export function Prix({ tarifs, site }: { tarifs: Tarif[]; site: Site }) {
  return (
    <section id="prix" className="prix-ferme">
      <div className="large">
        <div>
          <h2>Le prix d’abord. Les outils ensuite.</h2>
          <ul>{site.tarifs.points.map((p) => <li key={p}>{typo(p)}</li>)}</ul>
        </div>
        <div className="feuille">
          <p className="haut"><strong>{site.name}</strong><span>{site.tarifs.title}</span></p>
          <dl>{tarifs.map((t) => <div key={t.id}><dt>{t.label}{t.note && <small>{t.note}</small>}</dt><dd>{t.price}</dd></div>)}</dl>
          <p className="signe"><span>Bon pour accord</span><svg viewBox="0 0 190 60" aria-hidden="true"><path d="M8 44C20 10 30 6 32 22s-8 26-2 24S44 18 52 20s-6 24 2 24 12-22 18-20-6 20 2 20 10-14 16-14 0 14 8 13 30-30 82-24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" /></svg></p>
        </div>
      </div>
    </section>
  )
}

export function Etapes({ steps }: { steps: { id: number; title: string; text: string; time: string }[] }) {
  if (!steps.length) return null
  return (
    <section className="etapes">
      <div className="large">
        <h2>De votre appel au dernier coup de clé.</h2>
        <ol style={{ ['--n' as string]: steps.length }}>
          {steps.map((s) => <li key={s.id}><span className="cadran" aria-hidden /><h3>{s.title}</h3><p className="temps">{s.time}</p><p>{typo(s.text)}</p></li>)}
        </ol>
      </div>
    </section>
  )
}

type Service = { id: number; title: string; from: string; text: string; image: string | null; big: boolean }
type Real = { id: number; title: string; place: string; cat: string; duration: string; image: string }
export function Travaux({ services, items, site, avant }: { services: Service[]; items: Real[]; site: Site; avant: string | null }) {
  const s = site.spotlight
  const grands = services.filter((x) => x.big && x.image)
  const petits = services.filter((x) => !(x.big && x.image))
  return (
    <section id="travaux" className="travaux">
      <div className="large">
        <h2>Des petites fuites aux grandes salles de bain.</h2>
        <div className="services">
          {grands.map((x) => <article key={x.id} className="grand"><img src={x.image!} alt="" loading="lazy" /><h3>{x.title}</h3><p className="des">{x.from}</p><p>{typo(x.text)}</p></article>)}
          {petits.length > 0 && <ul>{petits.map((x) => <li key={x.id}><h3>{x.title}</h3><p className="des">{x.from}</p><p>{typo(x.text)}</p></li>)}</ul>}
        </div>
      </div>
      <div className="chantier">
        {avant ? <AvantApres avant={avant} apres={s.after} legende={s.caption} /> : <img className="seule" src={s.after} alt={s.caption} loading="lazy" />}
        <div className="large">
          <h3>{s.title}</h3>
          <p>{typo(s.text)}</p>
          <dl><div><dt>Surface</dt><dd>{s.surface}</dd></div><div><dt>Durée</dt><dd>{s.days}</dd></div><div><dt>Budget</dt><dd>{s.budget}</dd></div></dl>
        </div>
      </div>
      {items.length > 0 && (
        <div className="releves" tabIndex={0} role="group" aria-label="Autres chantiers">
          <ul>{items.map((r) => <li key={r.id}><img src={r.image} alt={r.title} loading="lazy" /><p><strong>{r.title}</strong><br />{r.place}, {r.duration}</p></li>)}</ul>
        </div>
      )}
    </section>
  )
}

export function Paroles({ reviews, faq }: { reviews: { id: number; name: string; place: string; date: string; text: string }[]; faq: { id: number; q: string; a: string }[] }) {
  return (
    <section id="questions" className="paroles">
      <div className="large">
        {reviews.length > 0 && (
          <div className="avis">
            <h2>Ce qu’on dit sur le palier</h2>
            <p className="mention">Avis d’exemple&nbsp;: l’entreprise est fictive.</p>
            <div>{reviews.map((r) => <figure key={r.id}><blockquote>{typo(r.text)}</blockquote><figcaption>{r.name}, {r.place}<span>{r.date}</span></figcaption></figure>)}</div>
          </div>
        )}
        {faq.length > 0 && (
          <div className="faq">
            <h2>Avant d’appeler</h2>
            <div>{faq.map((f) => <details key={f.id}><summary>{typo(f.q)}</summary><p>{typo(f.a)}</p></details>)}</div>
          </div>
        )}
      </div>
    </section>
  )
}

export function Pied({ site }: { site: Site }) {
  return (
    <footer className="pied">
      <div className="large">
        <p className="marque">{site.name}</p>
        <p>{site.tagline}<br />{site.footerText}</p>
        <p>{site.owner}, {site.address}<br /><a href={site.tel}>{site.phone}</a>, <a href={`mailto:${site.email}`}>{site.email}</a></p>
        <p>Entreprise, avis et coordonnées fictifs. Photos d’illustration&nbsp;: Unsplash. Ce site est une démonstration de <a href="https://nex-web.fr">NEX-WEB</a>, création de sites pour artisans. <a href="/admin">Entrer dans l’espace propriétaire</a></p>
      </div>
    </footer>
  )
}

export function Bandeau({ site }: { site: Site }) {
  return (
    <p className="bandeau"><span>Artisan fictif, site de démonstration <a href="https://nex-web.fr">NEX-WEB</a>{site.urgentBar.on && <span className="urgence">{site.urgentBar.text} {site.urgentBar.strong}</span>}</span><a href="/admin">Voir l’espace propriétaire</a></p>
  )
}
