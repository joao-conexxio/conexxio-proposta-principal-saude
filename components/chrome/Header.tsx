import { CtaLink } from '@/components/ui/CtaLink'
import { PhoneIcon, WhatsAppIcon } from '@/components/ui/icons'
import { asset } from '@/lib/asset'
import { nav, site, wa } from '@/content/lp'

/**
 * O logotipo é o único ativo visual do prospect reaproveitado aqui: é o que
 * identifica a clínica. Todo o resto da página é desenhado do zero.
 *
 * No mobile o menu não vira hambúrguer, some: a página tem quatro seções e um
 * botão flutuante de WhatsApp, então um menu escondido atrás de dois toques
 * não ganharia o espaço que custa.
 */
export function Header() {
  return (
    <header className="hdr">
      <div className="wrap hdr__in">
        <a className="hdr__logo" href="#topo" aria-label="Principal Saúde, ir para o início">
          <img src={asset('/brand/logo.png')} alt="Principal Saúde" width={300} height={98} />
        </a>

        <nav className="hdr__nav" aria-label="Seções da página">
          {nav.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <a className="hdr__phone" href={site.phoneHref}>
          <PhoneIcon />
          {site.phone}
        </a>

        <CtaLink className="btn btn--wa hdr__cta" href={wa.geral} cta="header" external>
          <WhatsAppIcon size={17} />
          Agendar
        </CtaLink>
      </div>
    </header>
  )
}
