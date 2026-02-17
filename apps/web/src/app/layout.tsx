import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'PixelPerfect - Image Optimizer for Social Media',
  description: 'Optimize your photos for Facebook, Instagram, and Threads. No more compression!',
  keywords: ['image optimizer', 'social media', 'photo resize', 'facebook', 'instagram', 'threads'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
