import { CtaLink } from '@/components/ui/CtaLink'
import { RichText } from '@/components/ui/RichText'
import { ArrowIcon, CheckIcon, WhatsAppIcon } from '@/components/ui/icons'
import { especialidades, hero, wa } from '@/content/lp'

/**
 * A tese da página está na coluna da direita, não na esquerda.
 *
 * O que a clínica tem e a concorrência esconde é o preço. O site atual publica
 * os 21 valores, mas cada um dentro de um accordion fechado: ler a tabela
 * inteira custa 21 cliques. Aqui os mais baratos aparecem antes da dobra, com
 * o preço já visível, e a tabela completa fica a um clique.
 *
 * Por isso não há foto de médico sorrindo no hero. A foto não responde a
 * pergunta que trouxe a pessoa até aqui.
 */
export function Hero() {
  const menorPreco = Math.min(...especialidades.map((e) => e.preco))
  // As quatro mais baratas: é o número que decide quem chegou pelo preço.
  const amostra = [...especialidades].sort((a, b) => a.preco - b.preco).slice(0, 5)

  return (
    <section className="hero" id="topo">
      <div className="wrap hero__grid">
        <div>
          <p className="eyebrow">{hero.eyebrow}</p>

          <h1 className="h1 hero__h1">
            {hero.h1[0]}
            <em>{hero.h1[1]}</em>
            {hero.h1[2]}
          </h1>

          {/* Traço de ECG, tirado do coração do logotipo. Desenha uma vez. */}
          <svg className="ecg" viewBox="0 0 300 36" aria-hidden>
            <path d="M0 18h96l7-13 9 26 8-19 7 6h20l6-9 8 18 7-9h122" />
          </svg>

          <p className="lead hero__lead">
            <RichText text={hero.lead} />
          </p>

          <div className="hero__cta">
            <CtaLink className="btn btn--wa" href={wa.geral} cta="hero" external>
              <WhatsAppIcon />
              {hero.ctaPrimary}
            </CtaLink>
            <a className="btn btn--ghost" href="#precos">
              {hero.ctaSecondary}
              <ArrowIcon />
            </a>
          </div>

          <p className="hero__reforco">
            <CheckIcon />
            {hero.reforco}
          </p>
        </div>

        <div className="card">
          <div className="peek__head">
            <span className="peek__title">Consultas a partir de</span>
            <span className="peek__meta mono">R$ {menorPreco}</span>
          </div>

          <ul className="peek__list">
            {amostra.map((e) => (
              <li key={e.nome}>
                <a className="peek__row" href={wa.consulta(e.nome)} target="_blank" rel="noopener">
                  <span className="peek__name">{e.nome}</span>
                  <span className="peek__price mono">
                    <small>R$</small>
                    {e.preco}
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="peek__foot">
            <span>São {especialidades.length} especialidades.</span>
            <a href="#precos">Ver todas</a>
          </div>
        </div>
      </div>
    </section>
  )
}
