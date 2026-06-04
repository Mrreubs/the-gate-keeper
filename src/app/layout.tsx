import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'The Gatekeeper — Build the door that decides who gets in',
  description:
    'A secure authentication system built with Next.js, Prisma, bcrypt, and iron-session. Every product that matters has a door.',
  keywords: ['authentication', 'gatekeeper', 'secure login', 'next.js auth'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <div className="bg-grid" aria-hidden="true" />
        <div className="bg-radial-glow" aria-hidden="true" />
        <div style={{ position: 'relative', zIndex: 1 }}>{children}</div>
      </body>
    </html>
  )
}
