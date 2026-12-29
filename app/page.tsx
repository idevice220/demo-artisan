import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { getSiteData } from '@/lib/content'
import { Entete } from '@/components/site/Entete'
import { Accueil } from '@/components/site/Accueil'
import { Carte } from '@/components/site/Carte'
import { Contact } from '@/components/site/Contact'
import { Bandeau, Etapes, Paroles, Pied, Prix, Travaux } from '@/components/site/Sections'
import { TenantBar } from '@/components/TenantBar'

// Tout le contenu vient de la base (espace propriétaire) : rendu à chaque requête.
export const dynamic = 'force-dynamic'

export default async function Home() {
  const d = await getSiteData()
  const avant = existsSync(join(process.cwd(), 'public', 'images', 'sdb-avant.jpg')) ? '/images/sdb-avant.jpg' : null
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
