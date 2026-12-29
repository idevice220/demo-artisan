'use client'

import { useEffect, useState } from 'react'
import { getStatus, type HoursMap } from '@/lib/hours'

/** « Ouvert, ferme à 19h30 », à l'heure de Paris. */
export function Statut({ hours, suffix }: { hours: HoursMap; suffix?: string }) {
  const [s, setS] = useState<{ open: boolean; label: string } | null>(null)
  useEffect(() => {
    const f = () => setS(getStatus(hours, new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Paris' })), { closedSuffix: suffix }))
    f()
    const id = setInterval(f, 60_000)
    return () => clearInterval(id)
  }, [hours, suffix])
  return <p className="statut" data-ouvert={s?.open ?? false}>{s ? s.label.replaceAll(' · ', ', ') : '\u00a0'}</p>
}
