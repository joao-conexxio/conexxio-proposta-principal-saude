import { Footer } from '@/components/chrome/Footer'
import { Header } from '@/components/chrome/Header'
import { Clinica } from '@/components/sections/Clinica'
import { CtaFinal } from '@/components/sections/CtaFinal'
import { Exames } from '@/components/sections/Exames'
import { Faq } from '@/components/sections/Faq'
import { Hero } from '@/components/sections/Hero'
import { Precos } from '@/components/sections/Precos'

/**
 * A ordem persegue a decisão de quem chega procurando consulta particular:
 *
 *   quanto custa  →  faz exame também?  →  dá para eu ir até lá?  →  dúvidas
 *   →  o pedido.
 *
 * O preço vem primeiro de propósito. É a pergunta que traz a pessoa e a única
 * coisa que a clínica publica e a concorrência não. No site atual ela é a
 * quarta seção e está fechada dentro de accordions.
 *
 * Não há botão flutuante de WhatsApp: o header é sticky e já carrega o botão
 * "Agendar" em todas as larguras, então o flutuante seria o mesmo CTA duas
 * vezes na tela, cobrindo conteúdo no celular para não oferecer nada novo.
 *
 * A seção de blog do site atual não foi reproduzida: são quatro posts
 * genéricos que não ajudam a agendar, e numa página cujo objetivo é uma
 * mensagem no WhatsApp cada link que sai daqui é uma conversa perdida.
 */
export default function Page() {
  return (
    <>
      <Header />

      <main>
        <Hero />
        <Precos />
        <Exames />
        <Clinica />
        <Faq />
        <CtaFinal />
      </main>

      <Footer />
    </>
  )
}
