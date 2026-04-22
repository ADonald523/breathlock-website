import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: 'BreathLock — La moto qui refuse de démarrer si tu as bu',
  description: 'BreathLock est une solution innovante d&apos;éthylotest anti-démarrage intégrée aux motos électriques. Sécurité · Confiance · Innovation. Inscrit dans l&apos;Objectif 4 de France 2030.',
  generator: 'v0.app',
  keywords: ['BreathLock', 'éthylotest', 'moto électrique', 'sécurité routière', 'France 2030', 'anti-démarrage', 'alcool'],
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" className="bg-[#0D1B2A]">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
