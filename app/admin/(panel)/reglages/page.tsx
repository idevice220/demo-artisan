import { getSettings } from '@/lib/settings'
import { requireSession } from '@/lib/auth'
import { SettingsForm, type SettingsGroup } from '@/components/admin/SettingsForm'
import { PageHeader } from '@/components/admin/ui'

export const dynamic = 'force-dynamic'

const GROUPS: SettingsGroup[] = [
  {
    title: 'Identité & contact',
    description: 'Ces informations apparaissent dans l’en-tête, le pied de page, la section contact et les boutons d’appel.',
    fields: [
      { key: 'name', label: 'Nom de l’entreprise', type: 'text', required: true, half: true },
      { key: 'owner', label: 'Votre nom', type: 'text', required: true, half: true },
      { key: 'tagline', label: 'Sous-titre (pied de page)', type: 'text', placeholder: 'Plombier chauffagiste · Lyon' },
      { key: 'phone', label: 'Téléphone', type: 'text', required: true, half: true },
      { key: 'whatsapp', label: 'Numéro WhatsApp', type: 'text', half: true, help: 'Le bouton WhatsApp ouvre une conversation pré-remplie.' },
      { key: 'email', label: 'E-mail', type: 'text', half: true },
      { key: 'address', label: 'Adresse', type: 'text', half: true },
    ],
  },
  {
    title: 'Bandeau d’urgence',
    description: 'Le message tout en haut du site. Pratique pour annoncer une fermeture ou une disponibilité.',
    fields: [
      { key: 'urgent_bar_on', label: 'Afficher le bandeau', type: 'toggle' },
      { key: 'urgent_bar', label: 'Texte', type: 'text', half: true },
      { key: 'urgent_bar_strong', label: 'Texte en gras', type: 'text', half: true },
    ],
  },
  {
    title: 'Page d’accueil',
    description: 'Le titre à côté de l’immeuble. Les pannes à toucher et leurs prix se règlent dans « Estimateur ».',
    fields: [
      { key: 'hero_title', label: 'Titre', type: 'text', half: true, placeholder: 'Où est-ce que ça fuit ?' },
      { key: 'hero_accent', label: 'Suite du titre (en rouge)', type: 'text', half: true, placeholder: 'Touchez l’endroit.' },
      { key: 'hero_text', label: 'Texte d’accroche', type: 'textarea', rows: 3 },
      { key: 'hero_points', label: 'Trois arguments sous le téléphone (une ligne chacun)', type: 'lines', rows: 3 },
    ],
  },
  {
    title: 'Chantier du mois',
    description: 'Le comparateur avant/après et l’encart qui l’accompagne dans la section Réalisations.',
    fields: [
      { key: 'spotlight_title', label: 'Titre', type: 'text' },
      { key: 'spotlight_text', label: 'Description', type: 'textarea', rows: 3 },
      { key: 'spotlight_surface', label: 'Surface', type: 'text', half: true, placeholder: '6 m²' },
      { key: 'spotlight_days', label: 'Durée', type: 'text', half: true, placeholder: '9 jours' },
      { key: 'spotlight_budget', label: 'Budget TTC', type: 'text', half: true, placeholder: '8 900 €' },
      { key: 'spotlight_caption', label: 'Nom du chantier (sous la photo)', type: 'text' },
      { key: 'spotlight_after', label: 'Photo « après »', type: 'image' },
    ],
  },
  {
    title: 'Tarifs & pied de page',
    fields: [
      { key: 'tarifs_title', label: 'Titre de la grille tarifaire', type: 'text', placeholder: 'Prix TTC' },
      { key: 'tarifs_points', label: 'Engagements (une ligne chacun)', type: 'lines', rows: 4 },
      { key: 'hours_suffix', label: 'Mention après « Fermé »', type: 'text', placeholder: 'urgences 24h/24' },
      { key: 'footer_text', label: 'Texte du pied de page', type: 'textarea', rows: 2 },
    ],
  },
]

export default async function ReglagesPage() {
  const { tenant } = await requireSession()
  const settings = await getSettings(tenant)
  return (
    <div>
      <PageHeader title="Réglages & textes" description="Coordonnées, titres, chantier du mois : tout ce qui n’est pas une liste se modifie ici." />
      <SettingsForm groups={GROUPS} initial={settings} />
    </div>
  )
}
