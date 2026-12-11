import { Analytics } from '@vercel/analytics/next'
import { Noto_Sans_Ethiopic, Noto_Sans_SC } from 'next/font/google'
import type { Metadata, Viewport } from 'next'
import './globals.css'

const notoEthiopic = Noto_Sans_Ethiopic({ subsets: ['ethiopic', 'latin'], variable: '--font-ethiopic' })
const notoChinese = Noto_Sans_SC({ weight: ['400', '500', '600', '700'], variable: '--font-chinese', preload: false })

export const metadata: Metadata = {
  title: 'ESTIMEX TRADING | Import & Export, Merkato Addis Ababa',
  description: 'ESTIMEX TRADING is a permanent importer of general goods, focused on salon appliances, hairdressing tools and materials in Merkato, Addis Ababa.',
  generator: 'v0.app',
  openGraph: {
    title: 'ESTIMEX TRADING | Import & Export',
    description: 'General import and export, with a focus on salon appliances and hairdressing supplies. Based in Merkato, Addis Ababa.',
    type: 'website',
  },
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

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f5f4ef',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${notoEthiopic.variable} ${notoChinese.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
