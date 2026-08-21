import type { Metadata, Viewport } from 'next'
import { Bricolage_Grotesque, Instrument_Sans, JetBrains_Mono } from 'next/font/google'
import { buildJsonLd } from '@/content/schema'
import { site } from '@/content/lp'
import './globals.css'

/**
 * Auto-hospedadas pelo next/font: nenhuma requisição a fonts.gstatic.com
 * bloqueando o LCP, que nesta página é o H1.
 *
 * Bricolage Grotesque no display, Instrument Sans no corpo, JetBrains Mono nos
 * preços. A justificativa das três está no topo de globals.css.
 */
const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--f-bricolage',
  display: 'swap',
})
const instrument = Instrument_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--f-instrument',
  display: 'swap',
})
const mono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['500', '600'],
  variable: '--f-mono-jb',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(site.origin),
  title: site.title,
  description: site.description,
  /**
   * ESTA PÁGINA É UMA PROPOSTA, não o site da clínica.
   *
   * `noindex, nofollow` existe para ela nunca disputar busca com
   * principalsaude.com.br nem ser confundida com o site oficial. Junto com o
   * robots.txt em public/, é o que impede a proposta de vazar para o Google.
   * Não remover sem que a clínica tenha aprovado a publicação de verdade.
   */
  robots: { index: false, follow: false, nocache: true },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    siteName: 'Principal Saúde',
    url: site.url,
    title: site.title,
    description: site.ogDescription,
  },
  icons: {
    // Coração do logotipo, inline: zero requisições.
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='7' fill='%23FFFFFF'/%3E%3Cpath d='M16 26S5.5 19.4 5.5 12.6A5.6 5.6 0 0 1 16 9.8a5.6 5.6 0 0 1 10.5 2.8C26.5 19.4 16 26 16 26Z' fill='%23D81B33'/%3E%3C/svg%3E",
  },
}

export const viewport: Viewport = {
  themeColor: '#06405F',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning: o script inline abaixo põe a classe `js` no
    // <html> antes da hidratação, então o className do cliente diverge do do
    // servidor. É a divergência esperada.
    <html
      lang="pt-BR"
      className={`${bricolage.variable} ${instrument.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Marca o documento como "tem JS" antes da primeira pintura. Todo o
            CSS de reveal está atrás de `.js`, então sem JavaScript a página
            nasce visível em vez de ficar em branco. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd()) }}
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
