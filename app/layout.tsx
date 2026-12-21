import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { DM_Sans, Fredoka } from 'next/font/google'
import { SmoothScroll } from '@/components/smooth-scroll'
import './globals.css'

const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-dm-sans' })
const fredoka = Fredoka({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-fredoka',
})

export const metadata: Metadata = {
  title: 'Potatopia — Keripik Kentang Asli yang Dipanggang, Bukan Digoreng',
  description:
    'Potatopia adalah keripik kentang dari kentang asli yang dipanggang, bukan digoreng. Didirikan oleh Isnaini Hasanah & Kisela Setiani. Pesan langsung lewat WhatsApp.',
  generator: 'v0.app',
  openGraph: {
    title: 'Potatopia — Baked, Not Fried',
    description: 'Keripik kentang asli yang dipanggang. Pesan langsung via WhatsApp.',
    images: ['/images/potatopia-product.jpg'],
  },
}

export const viewport: Viewport = {
  themeColor: '#d50918',
  colorScheme: 'light',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="id" className={`${dmSans.variable} ${fredoka.variable} bg-background`}>
      <body className="antialiased">
        <SmoothScroll>{children}</SmoothScroll>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
