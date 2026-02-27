// app/layout.tsx
import type { Metadata } from 'next'
import '../styles/globals.css'

export const metadata: Metadata = {
  title: 'Anthony Charts — Ad Index',
  description: 'The only ad index that measures both performance and goodness. All media, all brands, all channels.',
  openGraph: {
    title: 'Anthony Charts Ad Index',
    description: 'Performance Score + Goodness Index. The first composite ranking of U.S. advertising.',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
