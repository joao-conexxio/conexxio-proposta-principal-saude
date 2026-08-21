'use client'

import { useEffect, useState } from 'react'
import { FacebookIcon, InstagramIcon } from '@/components/ui/icons'
import { footer, site } from '@/content/lp'

export function Footer() {
  // O export é estático: o ano nasce com o do build e se corrige no cliente.
  const [ano, setAno] = useState(new Date().getFullYear())
  useEffect(() => setAno(new Date().getFullYear()), [])

  return (
    <footer className="ft">
      <div className="wrap ft__in">
        <div className="ft__brand">
          <span className="ft__name">{footer.nome}</span>
          <span className="ft__tag">{footer.tagline}</span>
        </div>

        <div className="ft__social">
          <a href={site.instagram} target="_blank" rel="noopener" aria-label="Instagram da Principal Saúde">
            <InstagramIcon />
          </a>
          <a href={site.facebook} target="_blank" rel="noopener" aria-label="Facebook da Principal Saúde">
            <FacebookIcon />
          </a>
        </div>

        <div className="ft__legal">
          <span suppressHydrationWarning>
            © {ano} {footer.nome}. {footer.direitos} {site.crm}
          </span>
          {/* Assinatura de autoria da proposta. */}
          <span className="ft__proposta">{footer.proposta}</span>
        </div>
      </div>
    </footer>
  )
}
