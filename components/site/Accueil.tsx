'use client'

import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import toast from 'react-hot-toast'
import type { EstimateTypeT } from '@/lib/content'
import type { Site } from '@/lib/settings'
import { typo } from '@/lib/typo'
import { Immeuble, LIEUX } from './Immeuble'
import { Statut } from './Statut'

const MOMENTS = [
  { id: 'vite', label: 'Au plus vite', mult: 1, delai: '' },
  { id: 'jour', label: 'Un jour choisi', mult: 1, delai: 'Le jour qui vous arrange' },
  { id: 'soir', label: 'Soir ou dimanche', mult: 1.3, delai: 'Heure à convenir, majoration de 30 % incluse' },
]
const rond = (n: number) => Math.round(n / 5) * 5
const nb = (n: number) => n.toLocaleString('fr-FR')
const pc = ([x, y, w, h]: readonly number[]): CSSProperties => ({ left: `${(x / 1200) * 100}%`, top: `${(y / 920) * 100}%`, width: `${(w / 1200) * 100}%`, height: `${(h / 920) * 100}%` })
const VANNE = [516, 712, 100, 100] as const

export function Accueil({ site, types }: { site: Site; types: EstimateTypeT[] }) {
  const [id, setId] = useState<number | null>(null)
  const [optionId, setOptionId] = useState<number | null>(null)
  const [moment, setMoment] = useState('vite')
  const [surface, setSurface] = useState(6)
  const [ouverte, setOuverte] = useState(true)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [sending, setSending] = useState(false)
  const [envoye, setEnvoye] = useState<string | null>(null)
  const fiche = useRef<HTMLDivElement>(null)
  const touche = useRef(false)

  // un type d'estimation par endroit de l'immeuble ; les autres restent dans la liste
  const places = useMemo(() => {
    const m = new Map<string, EstimateTypeT>()
    for (const t of types) if (LIEUX[t.icon] && !m.has(t.icon)) m.set(t.icon, t)
    return [...m.values()]
  }, [types])
  const sansPlace = types.filter((t) => !places.includes(t))
  const type = types.find((t) => t.id === id) ?? null
  const option = type ? type.options.find((o) => o.id === optionId) ?? type.options[0] : null

  const [min, max] = useMemo(() => {
    if (!type || !option) return [0, 0]
    if (type.surface) return [rond(option.addMin * surface), rond(option.addMax * surface)]
    const k = MOMENTS.find((m) => m.id === moment)!.mult
    const a = (type.baseMin + option.addMin) * k
    const b = (type.baseMax + option.addMax) * k
    const r = k === 1 ? Math.round : rond // un forfait affiché reste exact
    return [r(Math.min(a, b)), r(Math.max(a, b))]
  }, [type, option, moment, surface])

  function choisir(t: EstimateTypeT) {
    touche.current = true
    setId(t.id); setOptionId(t.options[0]?.id ?? null); setEnvoye(null); setOuverte(true)
  }
  // sur téléphone, la fiche est sous l'immeuble : on y descend
  useEffect(() => {
    if (!touche.current || id === null) return
    fiche.current?.focus({ preventScroll: true })
    if (window.innerWidth <= 980) fiche.current?.scrollIntoView({ block: 'start', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }, [id])

  async function send(e: React.FormEvent) {
    e.preventDefault()
    if (!type || !option) return
    setSending(true)
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kind: 'estimation', name, phone, type: type.label, slot: type.surface ? 'Je planifie' : MOMENTS.find((m) => m.id === moment)!.label, message: `${option.label}${type.surface ? ` · ${surface} m²` : ''}`, estimateMin: min, estimateMax: max }),
      })
      if (!res.ok) throw new Error()
      setEnvoye(name.trim().split(' ')[0])
      setName(''); setPhone('')
      toast.success('Demande envoyée. Elle vient d’arriver dans l’espace propriétaire de la démo.')
    } catch {
      toast.error('Envoi impossible, réessayez ou appelez.')
    } finally {
      setSending(false)
    }
  }

  const panne = type ? (LIEUX[type.icon] ? type.icon : 'aucune') : 'Droplets'
  return (
    <section id="haut" className="accueil" data-panne={panne} data-choisi={type ? 'oui' : 'non'} data-vanne={ouverte ? 'ouverte' : 'fermee'} data-camion={envoye ? 'la' : 'loin'}>
      <div className="dire" ref={fiche} tabIndex={-1}>
        {!type || !option ? (
          <>
            <h1>{typo(site.hero.title)} <span>{site.hero.accent}</span></h1>
            <p className="aide">{typo(site.hero.text)}</p>
            {sansPlace.length > 0 && <div className="autres">{sansPlace.map((t) => <button key={t.id} type="button" onClick={() => choisir(t)}>{t.label}</button>)}</div>}
          </>
        ) : envoye ? (
          <div className="fiche recu" role="status">
            <h1>C’est noté{envoye ? `, ${envoye}` : ''}.</h1>
            <p>Je vous rappelle avant de prendre la route, avec le prix définitif.</p>
            <p className="prix">{nb(min)} à {nb(max)}&nbsp;€</p>
            <p>{type.label}, {option.label.charAt(0).toLowerCase() + option.label.slice(1)}.</p>
            {['Droplets', 'Wrench', 'Thermometer'].includes(type.icon) && <p>Si ça coule, coupez l’arrivée d’eau en attendant.</p>}
            <button type="button" className="btn" onClick={() => { setId(null); setEnvoye(null) }}>Revenir à l’immeuble</button>
          </div>
        ) : (
          <form className="fiche" onSubmit={send}>
            <div className="titre"><h1>{typo(type.label)}</h1><button type="button" onClick={() => setId(null)}>Autre chose</button></div>
            <fieldset className="options">
              <legend className="sr-only">Précisez</legend>
              {type.options.map((o) => (
                <label key={o.id}><input type="radio" name="option" checked={o.id === option.id} onChange={() => setOptionId(o.id)} /><span>{o.label}{o.note && <small>{o.note}</small>}</span></label>
              ))}
            </fieldset>
            {type.surface ? (
              <label className="surface">Surface <output>{surface}&nbsp;m²</output><input type="range" min={3} max={15} value={surface} onChange={(e) => setSurface(Number(e.target.value))} aria-valuetext={`${surface} mètres carrés`} /></label>
            ) : (
              <fieldset className="moments">
                <legend className="sr-only">Quand</legend>
                {MOMENTS.map((m) => <label key={m.id}><input type="radio" name="moment" checked={m.id === moment} onChange={() => setMoment(m.id)} /><span>{m.label}</span></label>)}
              </fieldset>
            )}
            <p className="prix" aria-live="polite">{nb(min)} à {nb(max)}&nbsp;€</p>
            <p className="compris">{type.surface ? type.delay : MOMENTS.find((m) => m.id === moment)!.delai || type.delay}. Compris&nbsp;: {type.includes.map((x) => x.charAt(0).toLowerCase() + x.slice(1)).join(', ')}.</p>
            <div className="qui">
              <input required minLength={2} autoComplete="given-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Votre prénom" aria-label="Votre prénom" />
              <input required type="tel" minLength={9} autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Votre téléphone" aria-label="Votre téléphone" />
              <button className="btn rouge" disabled={sending}>{sending ? 'Envoi' : 'Être rappelé'}</button>
            </div>
          </form>
        )}
      </div>

      <div className="scene">
        <Immeuble nom={site.name} />
        {places.map((t) => (
          <button key={t.id} type="button" className="lieu" data-lieu={t.icon} style={pc(LIEUX[t.icon])} aria-pressed={t.id === id} onClick={() => choisir(t)}><span>{typo(t.label)}</span></button>
        ))}
        <button type="button" className="vanne" style={pc(VANNE)} aria-pressed={!ouverte} onClick={() => setOuverte((o) => !o)}><span>{ouverte ? 'Couper l’eau' : 'Rouvrir l’eau'}</span></button>
      </div>

      <div className="souterrain">
        <a className="tel" href={site.tel}>{site.phone}</a>
        <Statut hours={site.hours} suffix={site.hoursSuffix} />
        <ul>{site.hero.points.map((p) => <li key={p}>{p}</li>)}</ul>
      </div>
    </section>
  )
}
