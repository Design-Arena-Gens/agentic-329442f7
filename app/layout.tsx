import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Apple - Innovation That Moves You',
  description: 'Experience the future of technology with Apple',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
