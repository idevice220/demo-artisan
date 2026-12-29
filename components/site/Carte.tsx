'use client'

import { useState } from 'react'

type Z = { id: number; name: string; x: number; y: number; min: number }
/** Repère : kilomètres depuis la Part-Dieu, le nord en haut. 1 km = 40 unités. */
const K = 40
const [X0, Y0, X1, Y1] = [-9, 9, 13, -9.5]
const px = (x: number) => (x - X0) * K
const py = (y: number) => (Y0 - y) * K
const trace = (p: number[][]) => p.map(([x, y], i) => {
  if (i === 0) return `M${px(x)} ${py(y)}`
  const suiv = p[i + 1]
  return suiv ? `Q${px(x)} ${py(y)} ${px((x + suiv[0]) / 2)} ${py((y + suiv[1]) / 2)}` : `L${px(x)} ${py(y)}`
}).join('')
const RHONE = trace([[26, 9.4], [14, 7.2], [9.3, 6.1], [4.7, 4.5], [1.9, 3.9], [0.2, 3.4], [-0.7, 2.7], [-1.2, 1.8], [-1.7, 0.9], [-1.55, -0.3], [-2.25, -1.3], [-3.3, -3.4], [-2.9, -5], [-2.4, -6.4], [-1.6, -8.9], [-1.4, -12], [-1.8, -20]])
const SAONE = trace([[0.4, 20], [-0.8, 10], [-1.4, 7.6], [-1.9, 5.6], [-2.2, 4.1], [-3.6, 3.1], [-4.1, 2.2], [-3.5, 1.2], [-2.5, 0.8], [-2.65, -0.2], [-3.1, -1.4], [-3.3, -3.4]])
const ATELIER = [-1.1, -0.6]

/** La zone d'intervention : on dit où l'on habite, le tuyau arrive chez soi. */
export function Carte({ zones, adresse }: { zones: Z[]; adresse: string }) {
  const [id, setId] = useState(zones.find((z) => z.name === 'Villeurbanne')?.id ?? zones[0]?.id)
  const z = zones.find((q) => q.id === id) ?? zones[0]
  if (!z) return null
  const [hx, hy] = [px(ATELIER[0]), py(ATELIER[1])]
  const d = `M${hx} ${hy}V${py(z.y)}H${px(z.x)}`
  return (
    <section id="zone" className="zone">
      <div className="large">
        <div className="ou">
          <h2><label htmlFor="commune">J’habite</label> <span className="choix"><select id="commune" value={z.id} onChange={(e) => setId(Number(e.target.value))}>{[...zones].sort((a, b) => a.name.localeCompare(b.name, 'fr', { numeric: true })).map((q) => <option key={q.id} value={q.id}>{q.name}</option>)}</select></span></h2>
          <p className="delai" aria-live="polite"><strong>{z.min}&nbsp;min</strong> de route depuis l’atelier.</p>
          <p>{adresse}. Votre commune n’est pas dans la liste&nbsp;? Appelez, on trouve presque toujours une solution.</p>
        </div>
        <svg viewBox={`0 0 ${(X1 - X0) * K} ${(Y0 - Y1) * K}`} role="img" aria-label={`Carte de la métropole de Lyon : ${z.name} est à ${z.min} minutes de l’atelier`}>
          <g fill="none" strokeLinecap="round" className="fleuves"><path d={RHONE} strokeWidth="30" /><path d={SAONE} strokeWidth="19" /></g>
          <text className="fleuve" x={px(6.2)} y={py(5.75)} transform={`rotate(-13 ${px(6.2)} ${py(5.75)})`}>Rhône</text><text className="fleuve" x={px(-1.1)} y={py(7.4)}>Saône</text>
          <g fill="none" strokeLinejoin="round" strokeLinecap="round" className="conduite" key={z.id}><path d={d} pathLength={1} stroke="#7d3f1f" strokeWidth="15" /><path d={d} pathLength={1} stroke="#c47743" strokeWidth="11" /><path d={d} pathLength={1} stroke="#f0bd93" strokeWidth="3" transform="translate(-2 -2)" /></g>
          {zones.map((q) => {
            const on = q.id === z.id
            return (
              <g key={q.id} className={`commune ${on ? 'on' : ''}`} onClick={() => setId(q.id)}>
                <circle cx={px(q.x)} cy={py(q.y)} r="30" fill="transparent" /><circle className="point" cx={px(q.x)} cy={py(q.y)} r={on ? 13 : 8} />
                <text x={px(q.x)} y={py(q.y) + (on ? 36 : 28)} textAnchor="middle">{q.name}</text>
              </g>
            )
          })}
          <g transform={`translate(${hx} ${hy})`}><circle r="17" fill="#f7faf9" /><circle r="13" fill="none" stroke="#d5321e" strokeWidth="6" /><path d="M0-13V13M-13 0H13" stroke="#d5321e" strokeWidth="4" /></g>
        </svg>
      </div>
    </section>
  )
}
