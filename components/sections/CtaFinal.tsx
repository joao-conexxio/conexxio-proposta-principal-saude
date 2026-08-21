import { CtaLink } from '@/components/ui/CtaLink'
import { Reveal } from '@/components/ui/Reveal'
import { RichText } from '@/components/ui/RichText'
import { PhoneIcon, WhatsAppIcon } from '@/components/ui/icons'
import { ctaFinal, site, wa } from '@/content/lp'

export function CtaFinal() {
  return (
    <section className="section close" id="contato" aria-labelledby="h2-cta">
      <div className="wrap wrap--narrow">
        <Reveal>
          <h2 className="h2" id="h2-cta">
            {ctaFinal.h2}
          </h2>
          <p className="close__lead">
            <RichText text={ctaFinal.lead} />
          </p>

          <div className="close__cta">
            <CtaLink className="btn btn--wa" href={wa.geral} cta="final" external>
              <WhatsAppIcon />
              {ctaFinal.primary}
            </CtaLink>
            <CtaLink className="btn btn--ghostDark" href={site.phoneHref} cta="telefone">
              <PhoneIcon />
              {ctaFinal.secondary}
            </CtaLink>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
