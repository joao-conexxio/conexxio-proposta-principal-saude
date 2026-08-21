'use client'

import { useMemo, useState } from 'react'
import { Reveal } from '@/components/ui/Reveal'
import { RichText } from '@/components/ui/RichText'
import { ArrowIcon, InfoIcon, SearchIcon } from '@/components/ui/icons'
import { trackCta } from '@/lib/track'
import { especialidades, precos, wa } from '@/content/lp'

/** Ignora acento e caixa: quem digita "cardiologia" acha "Cardiologista". */
const normalizar = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')

/**
 * A tabela de preços, e o elemento que a página inteira existe para entregar.
 *
 * Três decisões que a separam do accordion do site atual:
 *
 * 1. Todas as 21 linhas nascem abertas. Comparar preço é o motivo da visita, e
 *    comparação exige ver os valores lado a lado.
 * 2. A linha inteira é o CTA, e o link já leva a especialidade escrita na
 *    mensagem. Quem chega procurando "quanto custa cardiologista" sai com a
 *    conversa começada, sem digitar nada.
 * 3. A busca aceita sintoma, não só nome de especialidade: "coração" acha
 *    Cardiologista, "pele" acha Dermatologista. Paciente não sabe o nome da
 *    especialidade, sabe onde dói.
 *
 * O filtro roda inteiro no cliente sobre um array de 21 itens, então não há
 * estado de carregamento nem requisição nenhuma.
 */
export function Precos() {
  const [busca, setBusca] = useState('')
  const [grupo, setGrupo] = useState<string>('Todas')

  const lista = useMemo(() => {
    const termo = normalizar(busca.trim())
    return especialidades.filter((e) => {
      if (grupo !== 'Todas' && e.grupo !== grupo) return false
      if (!termo) return true
      return normalizar(`${e.nome} ${e.grupo} ${e.busca ?? ''}`).includes(termo)
    })
  }, [busca, grupo])

  return (
    <section className="section section--tint" id="precos" aria-labelledby="h2-precos">
      <div className="wrap">
        <Reveal className="section__head">
          <p className="eyebrow">{precos.eyebrow}</p>
          <h2 className="h2" id="h2-precos">
            {precos.h2}
          </h2>
          <p className="lead">
            <RichText text={precos.lead} />
          </p>
        </Reveal>

        <Reveal>
          <div className="ledger__tools">
            <div className="field">
              <SearchIcon />
              <input
                type="search"
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
                placeholder={precos.filtroPlaceholder}
                aria-label={precos.filtroLabel}
              />
            </div>

            <div className="chips" role="group" aria-label="Filtrar por área">
              {precos.grupos.map((g) => (
                <button
                  key={g}
                  type="button"
                  className="chip"
                  aria-pressed={grupo === g}
                  onClick={() => setGrupo(g)}
                >
                  {g}
                </button>
              ))}
            </div>

            <span className="ledger__count" aria-live="polite">
              {lista.length} de {especialidades.length}
            </span>
          </div>

          <div className="ledger">
            {lista.length === 0 ? (
              <p className="ledger__empty">{precos.vazio}</p>
            ) : (
              lista.map((e) => (
                <a
                  key={e.nome}
                  className="row"
                  href={wa.consulta(e.nome)}
                  target="_blank"
                  rel="noopener"
                  onClick={() => trackCta(`tabela:${e.nome}`)}
                >
                  <span className="row__name">
                    <span className="row__nome">{e.nome}</span>
                    <span className="row__grupo">{e.grupo}</span>
                  </span>
                  <span className="row__preco mono">
                    <small>R$</small>
                    {e.preco}
                  </span>
                  <span className="row__go" aria-hidden>
                    <ArrowIcon size={13} />
                  </span>
                  <span className="sr">Agendar {e.nome} pelo WhatsApp</span>
                </a>
              ))
            )}
          </div>

          <p className="ledger__nota">
            <InfoIcon />
            <span>
              <RichText text={precos.nota} />
            </span>
          </p>
        </Reveal>
      </div>
    </section>
  )
}
