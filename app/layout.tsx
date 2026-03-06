import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Petoty - Pet Family & More',
  description: 'Your complete pet companion platform with tours, services, insurance and more.',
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
