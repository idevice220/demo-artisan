import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import { Toaster } from 'react-hot-toast'
import './globals.css'

// police dans le dépôt : la compilation ne dépend pas de Google Fonts
const archivo = localFont({ src: './fonts/archivo.woff2', weight: '100 900', declarations: [{ prop: 'font-stretch', value: '62% 125%' }], variable: '--font-sans', display: 'swap' })

export const metadata: Metadata = {
  title: 'Plomberie Martin — Plombier chauffagiste à Lyon · Où est-ce que ça fuit ?',
  description:
    'Touchez la panne sur l’immeuble en coupe, le prix s’affiche. Fuite, débouchage, chauffe-eau, chauffage, salle de bain à Lyon et alentour. Site de démonstration NEX-WEB.',
  metadataBase: new URL('https://demo-artisan.nex-web.fr'),
  openGraph: {
    title: 'Plomberie Martin — Plombier chauffagiste à Lyon',
    description: 'Touchez la panne sur l’immeuble en coupe, le prix s’affiche. Site de démonstration NEX-WEB.',
    type: 'website',
    locale: 'fr_FR',
    url: 'https://demo-artisan.nex-web.fr',
  },
  twitter: { card: 'summary_large_image' },
  robots: { index: false, follow: false }, // démo : pas d'indexation
}

export const viewport: Viewport = { themeColor: '#cfe8ee' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={archivo.variable}>
      <body className="font-sans antialiased">
        {children}
        <Toaster
          position="bottom-center"
          toastOptions={{
            style: { background: '#12303b', color: '#fff', borderRadius: 6, fontSize: 16, maxWidth: 440 },
            success: { iconTheme: { primary: '#6cc48a', secondary: '#12303b' } },
          }}
        />
      </body>
    </html>
  )
}
