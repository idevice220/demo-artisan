'use client'

import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import type { Site } from '@/lib/settings'
import type { EstimateTypeT } from '@/lib/content'

const MOMENTS = [['Urgent', 'Tout de suite'], ['Matin', 'Le matin'], ['Après-midi', 'L’après-midi']]

export function Contact({ site, types }: { site: Site; types: EstimateTypeT[] }) {
  const [photo, setPhoto] = useState<{ file: File; url: string } | null>(null)
  const [slot, setSlot] = useState('Urgent')
  const [sending, setSending] = useState(false)
  useEffect(() => () => { if (photo) URL.revokeObjectURL(photo.url) }, [photo])

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const fd = new FormData(form)
    fd.set('kind', 'contact')
    fd.set('slot', slot)
    fd.delete('photo')
    if (photo) fd.set('photo', photo.file)
    setSending(true)
    try {
      const res = await fetch('/api/leads', { method: 'POST', body: fd })
      if (!res.ok) throw new Error()
      toast.success('Demande envoyée. Elle vient d’arriver dans l’espace propriétaire de la démo.')
      form.reset(); setPhoto(null); setSlot('Urgent')
    } catch {
      toast.error('Envoi impossible, réessayez ou appelez.')
    } finally {
      setSending(false)
    }
  }

  return (
    <section id="contact" className="contact">
      <div className="large">
        <div>
          <h2>Une photo, et je vous dis le prix.</h2>
          <p className="gros">Prenez la panne en photo, même de travers. La plupart du temps, ça me suffit pour vous répondre au téléphone.</p>
          <p className="actes"><a className="btn rouge" href={site.tel}>{site.phone}</a><a className="btn" href={site.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a></p>
          <ul className="heures">{site.hoursRows.map((h) => <li key={h.d}><span>{h.d}</span><span>{h.h}{h.note ? `, ${h.note}` : ''}</span></li>)}</ul>
        </div>
        <form onSubmit={submit}>
          <label className={`photo ${photo ? 'pleine' : ''}`}>
            <input type="file" name="photo" accept="image/*" onChange={(e) => { const f = e.target.files?.[0]; setPhoto(f ? { file: f, url: URL.createObjectURL(f) } : null) }} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {photo ? <img src={photo.url} alt="Votre photo de la panne" /> : <span>Ajouter une photo de la panne</span>}
          </label>
          <label>Votre nom<input name="name" required minLength={2} autoComplete="name" /></label>
          <label>Téléphone<input name="phone" type="tel" required minLength={9} autoComplete="tel" /></label>
          <label>Commune<input name="city" autoComplete="address-level2" /></label>
          <label>Problème<select name="type" defaultValue="">{[<option key="" value="">Je ne sais pas</option>, ...types.map((t) => <option key={t.id} value={t.label}>{t.label}</option>)]}</select></label>
          <label className="tout">Ce qui se passe<textarea name="message" rows={3} /></label>
          <fieldset className="tout"><legend>Quand vous rappeler</legend>{MOMENTS.map(([m, l]) => <button key={m} type="button" aria-pressed={slot === m} onClick={() => setSlot(m)}>{l}</button>)}</fieldset>
          <button className="btn plein tout" disabled={sending}>{sending ? 'Envoi' : 'Envoyer'}</button>
        </form>
      </div>
    </section>
  )
}
