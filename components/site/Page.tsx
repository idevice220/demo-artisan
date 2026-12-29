'use client'

import type { getSiteData } from '@/lib/content'
import { Entete } from './Entete'
import { Accueil } from './Accueil'
import { Carte } from './Carte'
import { Contact } from './Contact'
import { Bandeau, Etapes, Paroles, Pied, Prix, Travaux } from './Sections'
import { TenantBar } from '../TenantBar'

type Donnees = Omit<Awaited<ReturnType<typeof getSiteData>>, 'tenant'> & { avant: string | null }

// Toute la page est rendue par ce composant client, à partir de données reçues d'un bloc.
// Avec Next 15.5, une section rendue par le serveur peut arriver après son conteneur (<div>, <main>) :
// React croit alors que la page ne correspond pas (erreur 418) et la redessine entièrement.
export function Page({ avant, ...d }: Donnees) {
  return (
    <div className="artisan">
      {d.personal ? <TenantBar /> : <Bandeau site={d.site} />}
      <Entete site={d.site} />
      <main>
        <Accueil site={d.site} types={d.types} />
        <Prix tarifs={d.tarifs} site={d.site} />
        <Etapes steps={d.steps} />
        <Travaux services={d.services} items={d.realisations} site={d.site} avant={avant} />
        <Carte zones={d.zones} adresse={d.site.address} />
        <Paroles reviews={d.reviews} faq={d.faq} />
        <Contact site={d.site} types={d.types} />
      </main>
      <Pied site={d.site} />
    </div>
  )
}
