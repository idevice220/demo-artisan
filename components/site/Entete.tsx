'use client'

import { useEffect, useState } from 'react'
import type { Site } from '@/lib/settings'

const LIENS = [['#prix', 'Prix'], ['#travaux', 'Travaux'], ['#zone', 'Zone'], ['#questions', 'Questions'], ['#contact', 'Contact']] as const

export function Entete({ site }: { site: Site }) {
  const [bas, setBas] = useState(false)
  const [menu, setMenu] = useState(false)
  useEffect(() => {
    const f = () => setBas(window.scrollY > window.innerHeight * 0.6)
    f()
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  useEffect(() => {
    if (!menu) return
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenu(false) }
    document.addEventListener('keydown', k)
    return () => document.removeEventListener('keydown', k)
  }, [menu])
  return (
    <>
      <header className={`entete ${bas ? 'pose' : ''} ${menu ? 'ouvert' : ''}`}>
        <a href="#haut" className="marque">{site.name}</a>
        <nav id="menu" aria-label="Sections">{LIENS.map(([h, l]) => <a key={h} href={h} onClick={() => setMenu(false)}>{l}</a>)}</nav>
        <a className="btn rouge ordi" href={site.tel}>{site.phone}</a>
        <button type="button" className="menu" aria-expanded={menu} aria-controls="menu" onClick={() => setMenu((m) => !m)}>{menu ? 'Fermer' : 'Menu'}</button>
      </header>
      <div className={`barre-mobile ${bas ? 'vue' : ''}`}>
        <a className="btn" href="#haut">Estimer</a>
        <a className="btn rouge" href={site.tel}>Appeler</a>
      </div>
    </>
  )
}
