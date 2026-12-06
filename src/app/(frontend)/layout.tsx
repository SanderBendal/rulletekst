import React from 'react'
import Link from 'next/link'
import type { Metadata } from 'next'
import './styles.css'

export const metadata: Metadata = {
  description: 'Filmen er slutt. Samtalen begynner.',
  title: 'Rulletekst',
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props

  return (
    <html lang="no">
      <body>
        <header>
          <nav>
            <ul>
              <li>
                <Link href="/">Forside</Link>
              </li>
              <li>
                <Link href="/articles">Artikler</Link>
              </li>
              <li>
                <Link href="/reviews">Anmeldelser</Link>
              </li>
            </ul>
          </nav>
        </header>
        <main>{children}</main>
      </body>
    </html>
  )
}
