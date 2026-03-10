import type { Metadata } from 'next'
import { IBM_Plex_Mono } from 'next/font/google'
import './globals.css'

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-mono',
})

export const metadata: Metadata = {
  title: 'Qwen File - Secure File Sharing',
  description: 'End-to-end encrypted file sharing with zero-knowledge architecture. Your files are encrypted before they leave your device.',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    shortcut: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    title: 'Qwen File - Secure File Sharing',
    description: 'End-to-end encrypted file sharing with zero-knowledge architecture. Your files are encrypted before they leave your device.',
    siteName: 'Qwen File',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Qwen File - Secure File Sharing',
    description: 'End-to-end encrypted file sharing with zero-knowledge architecture.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={ibmPlexMono.variable}>{children}</body>
    </html>
  )
}
