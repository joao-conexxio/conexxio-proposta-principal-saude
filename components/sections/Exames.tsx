import { CtaLink } from '@/components/ui/CtaLink'
import { Reveal } from '@/components/ui/Reveal'
import { RichText } from '@/components/ui/RichText'
import { WhatsAppIcon } from '@/components/ui/icons'
import { exames, wa } from '@/content/lp'

/**
 * Oito grupos, todos abertos. O contador ao lado do título dá a escala sem
 * obrigar ninguém a contar item por item.
 *
 * Nenhum preço aparece aqui: a clínica não publica valor de exame em lugar
 * nenhum, e inventar faixa de preço numa proposta seria mentir em nome dela.
 */
export function Exames() {
  return (
    <section className="section" id="exames" aria-labelledby="h2-exames">
      <div className="wrap">
        <Reveal className="section__head">
          <p className="eyebrow">{exames.eyebrow}</p>
          <h2 className="h2" id="h2-exames">
            {exames.h2}
          </h2>
          <p className="lead">
            <RichText text={exames.lead} />
          </p>
        </Reveal>

        <div className="exams">
          {exames.grupos.map((g, i) => (
            <Reveal key={g.titulo} className="exam" delay={i * 60}>
              <h3 className="exam__title">
                {g.titulo}
                <span className="mono">{g.itens.length}</span>
              </h3>
              <ul>
                {g.itens.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              {'nota' in g && g.nota ? <p className="exam__nota">{g.nota}</p> : null}
            </Reveal>
          ))}
        </div>

        <Reveal className="exams__cta">
          <CtaLink className="btn btn--wa" href={wa.exames} cta="exames" external>
            <WhatsAppIcon />
            {exames.cta}
          </CtaLink>
        </Reveal>
      </div>
    </section>
  )
}
