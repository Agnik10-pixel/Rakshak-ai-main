import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import './globals.css'

export const metadata: Metadata = {
  title: 'Rakshak AI | Public Safety Intelligence',
  description: 'Detect scams, expose connected fraud networks, and prevent the next victim.',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="bg-slate-950">
      <body>{children}</body>
    </html>
  )
}
