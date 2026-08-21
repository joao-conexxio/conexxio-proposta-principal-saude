import { Reveal } from '@/components/ui/Reveal'
import { RichText } from '@/components/ui/RichText'
import { ArrowIcon, FACT_ICONS } from '@/components/ui/icons'
import { clinica, site } from '@/content/lp'

/**
 * Endereço, horário e estacionamento. Três informações que decidem se a pessoa
 * consegue vir, e que no site atual estão diluídas num parágrafo corrido.
 *
 * O quadro de horários é sticky no desktop: enquanto se lê sobre o local, o
 * "abre 7h30" fica na tela, porque é o argumento mais forte da seção.
 */
export function Clinica() {
  const { endereco } = site

  return (
    <section className="section section--tint" id="clinica" aria-labelledby="h2-clinica">
      <div className="wrap clinic">
        <div>
          <Reveal>
            <p className="eyebrow">{clinica.eyebrow}</p>
            <h2 className="h2" id="h2-clinica" style={{ marginTop: '.7rem' }}>
              {clinica.h2}
            </h2>
            <p className="lead" style={{ marginTop: '1rem' }}>
              <RichText text={clinica.lead} />
            </p>
          </Reveal>

          <div className="facts">
            {clinica.fatos.map((f, i) => {
              const Icone = FACT_ICONS[f.icone]
              return (
                <Reveal key={f.titulo} className="fact" delay={i * 80}>
                  <span className="fact__icon">
                    <Icone />
                  </span>
                  <span>
                    <h3>{f.titulo}</h3>
                    <p>{f.texto}</p>
                  </span>
                </Reveal>
              )
            })}
          </div>
        </div>

        <Reveal className="hours" delay={120}>
          <p className="hours__label">Horário</p>
          <p className="hours__title">Abre às 7h30</p>

          <div className="hours__list">
            {clinica.horarios.map((h) => (
              <div className="hours__row" key={h.dias} data-fechado={'fechado' in h && h.fechado}>
                <span className="hours__dias">{h.dias}</span>
                <span className="hours__horas mono">{h.horas}</span>
              </div>
            ))}
          </div>

          <p className="hours__addr">
            <strong>{endereco.rua}</strong>
            {endereco.bairro}, {endereco.cidade}-{endereco.uf}
            <br />
            CEP {endereco.cep}
          </p>

          <a className="btn btn--onDark" href={site.mapa} target="_blank" rel="noopener">
            {clinica.ctaMapa}
            <ArrowIcon />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
