import { Analytics } from '@vercel/analytics/next'
import { Figtree, Inter } from 'next/font/google'
import type { Metadata, Viewport } from 'next'
import './globals.css'

const figtree = Figtree({ subsets: ['latin'], variable: '--font-figtree' })
const inter = Inter({ subsets: ['latin'], weight: ['900'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: 'Chris Kimunya — Film Maker & 1st Assistant Director',
  description: 'Chris Kimunya is a filmmaker and 1st Assistant Director working across commercials, television series and international features.',
  generator: 'Next.js',
  icons: {
    icon: '/ck-logo-cropped.png',
    apple: '/ck-logo-cropped.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f6f4f0',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${figtree.variable} ${inter.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
