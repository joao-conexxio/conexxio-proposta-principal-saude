import { Reveal } from '@/components/ui/Reveal'
import { RichText } from '@/components/ui/RichText'
import { faq } from '@/content/lp'

/**
 * `<details>` nativo: acessível por teclado, sem uma linha de JS. As mesmas
 * perguntas alimentam o FAQPage do JSON-LD (ver content/schema.ts).
 */
export function Faq() {
  return (
    <section className="section" id="duvidas" aria-labelledby="h2-faq">
      <div className="wrap wrap--narrow">
        <Reveal className="section__head">
          <p className="eyebrow">{faq.eyebrow}</p>
          <h2 className="h2" id="h2-faq">
            {faq.h2}
          </h2>
        </Reveal>

        <Reveal className="faq">
          {faq.items.map((item) => (
            <details key={item.q}>
              <summary>
                {item.q}
                <i aria-hidden />
              </summary>
              <div className="faq__a">
                {item.resposta.map((p, i) => (
                  <p key={i}>
                    <RichText text={p} />
                  </p>
                ))}
              </div>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
