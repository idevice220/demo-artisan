'use client'
/* eslint-disable @next/next/no-img-element */

import { useState, type CSSProperties } from 'react'

export function AvantApres({ avant, apres, legende }: { avant: string; apres: string; legende: string }) {
  const [v, setV] = useState(42)
  return (
    <div className="avant-apres" style={{ '--v': `${v}%` } as CSSProperties}>
      <img src={apres} alt={`Après : ${legende}`} loading="lazy" />
      <img className="dessus" src={avant} alt="Avant les travaux" loading="lazy" />
      <span className="trait" aria-hidden><i /></span>
      <span className="mot g" aria-hidden>Avant</span><span className="mot d" aria-hidden>Après</span>
      <input type="range" min={2} max={98} value={v} onChange={(e) => setV(Number(e.target.value))} aria-label="Comparer avant et après" />
    </div>
  )
}
