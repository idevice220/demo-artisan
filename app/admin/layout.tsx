import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Espace propriétaire — Plomberie Martin (démo)',
  robots: { index: false, follow: false },
}

/** Couleurs de l'espace propriétaire : rouge de la vanne sur bleu encre (charte du site). */
export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="admin min-h-screen" style={{ ['--a' as string]: '#D5321E', ['--a-hover' as string]: '#B42716', ['--a-ink' as string]: '#FFFFFF', ['--a-deep' as string]: '#B42716', ['--dark' as string]: '#12303B' }}>
      {children}
    </div>
  )
}
