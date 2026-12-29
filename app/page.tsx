import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { getSiteData } from '@/lib/content'
import { Page } from '@/components/site/Page'

// Tout le contenu vient de la base (espace propriétaire) : rendu à chaque requête.
export const dynamic = 'force-dynamic'

export default async function Home() {
  const { tenant: _copie, ...d } = await getSiteData()
  const avant = existsSync(join(process.cwd(), 'public', 'images', 'sdb-avant.jpg')) ? '/images/sdb-avant.jpg' : null
  return <Page {...d} avant={avant} />
}
