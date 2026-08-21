# LP Conexxio em React + cenas Spline

**Data:** 2026-08-03
**Origem:** `site-ia/index.html` (2.466 linhas, HTML/CSS/JS vanilla)
**Destino:** `site-ia-2/` (Next.js 15, App Router, static export)

## Objetivo

Portar a landing page "Empresa de IA em Brasília" para React, integrando duas
cenas 3D do Spline:

1. **Esfera** — no hero, à direita do texto, atrás do painel Raio-X.
2. **Radar** — numa seção nova, dedicada a explicar o diagnóstico.

A LP disputa busca orgânica ("empresa de IA em Brasília"). Nenhuma decisão pode
regredir SEO ou Core Web Vitals.

## Decisões

| Decisão | Escolha | Motivo |
|---|---|---|
| Stack | Next.js 15 App Router, `output: 'export'` | HTML estático com SEO no source; sobe em WordPress ou Vercel sem servidor Node |
| CSS | Tokens existentes preservados + CSS Modules | O CSS atual é um sistema coerente; reescrever em Tailwind é risco sem ganho |
| Fontes | `next/font/google` | Elimina requisição bloqueante externa; H1 é o LCP |
| Painel Raio-X | Mantido, sobreposto à esfera | Os números sustentam a promessa do H1 |
| Canvas do hero | `canvas#field` e `.mesh` removidos | Três animações disputando o mesmo espaço |
| `canvas#spine` | ~~Mantido~~ → **removido** | Revisado depois da primeira entrega, a pedido: a linha na margem esquerda competia com a esfera pela atenção |
| Seção do radar | Nova, entre `#a-conta` e `#solucoes` | Escalada: dor → custo → método → solução |
| Radar embed | `.splinecode` exportado pelo usuário | Sem marca d'água, fundo transparente, lazy-load controlável |

## Arquitetura

```
site-ia-2/
├─ app/
│  ├─ layout.tsx        metadata, fontes, JSON-LD, chrome global
│  ├─ page.tsx          composição das seções
│  └─ globals.css       tokens + reset + primitivas (.wrap .btn .section .h2 .lead .eyebrow)
├─ components/
│  ├─ chrome/           Header · ScrollProgress · SpineCanvas · Footer
│  ├─ sections/         Hero · TrustBar · Problema · AConta · RaioX(nova)
│  │                    Solucoes · ComoFunciona · Diferenciais
│  │                    Resultados · Faq · CtaFinal
│  └─ ui/               SplineScene · XrayPanel · Counter · Reveal · Button
├─ hooks/               useReveal · useCountUp · useReducedMotion · useScrollProgress
├─ content/lp.ts        textos, números, listas — fonte única
└─ scripts/capture-posters.ts
```

### Porte do JavaScript

As ~590 linhas de JS imperativo viram hooks:

| Original | Destino |
|---|---|
| `IntersectionObserver` de reveal | `useReveal` |
| Contadores animados (`[data-count]`) | `useCountUp` |
| Header shrink + barra de progresso (rAF) | `useScrollProgress` |
| Sequência de varredura do Raio-X | estado interno de `XrayPanel` |
| Tilt 3D dos cards | `useTilt`, só em ponteiro fino |
| Linha das 4 etapas se desenhando | `useReveal` + CSS |
| `canvas#spine` | `useEffect` com cleanup, canvas imperativo |
| Menu mobile, ano do rodapé | estado de componente |

## Integração Spline

### Componente único

```ts
type SplineSceneProps = {
  scene: string                            // URL .splinecode
  poster: string                           // WebP estático
  alt: string
  strategy: 'after-lcp' | 'in-view'
  className?: string
}
```

Regras:

1. **SSR renderiza apenas o poster.** O HTML exportado tem zero WebGL.
2. Cliente carrega via `next/dynamic` com `ssr: false`.
3. **Portões de carga** — o runtime não baixa quando:
   - `prefers-reduced-motion: reduce`
   - viewport < 768px
4. `strategy: 'after-lcp'` (hero) → carrega em `requestIdleCallback` após o mount.
   `strategy: 'in-view'` (radar) → `IntersectionObserver` com `rootMargin`.
5. Cross-fade poster → canvas no `onLoad`.

As duas cenas compartilham o chunk do `@splinetool/runtime`; a segunda custa só
o arquivo de cena.

### Cenas

| Cena | URL | Estado |
|---|---|---|
| Esfera (hero) | `https://prod.spline.design/VeKf-53rLnULAafL/scene.splinecode` | Verificada: HTTP 200, 76 KB |
| Radar | *a exportar* | `my.spline.design/radarmaskcopycopy-xv36IEVxM4OnTI1a45YwLvCx-9X8` não expõe `.splinecode`; 4 formatos de ID testados, todos 403 |

**Pendência:** o usuário exporta o radar no editor Spline (Export → Code → React)
e fornece a URL. Até lá a seção fica pronta exibindo o poster; falta só a prop.

### Fundo preto

Ambas as cenas são autoradas sobre preto sólido (confirmado no CSS da página
publicada do radar: `background: rgba(0,0,0,1)`). O fundo da LP é navy `#070D1B`.

Solução: `mix-blend-mode: screen` — o preto vira transparente, o glow sobrevive.
Efeito colateral conhecido: deslocamento leve de cor sobre o navy, ajustado na
implementação. Se as cenas forem exportadas com fundo transparente, o blend sai.

### Posters

`scripts/capture-posters.ts` abre cada cena em navegador headless e salva WebP em
`public/posters/`. Roda uma vez; o resultado é versionado.

## Hero

Coluna direita em duas camadas:

- **Fundo:** `SplineScene` da esfera, ancorada no topo-direito, `mix-blend-mode: screen`
- **Frente:** `XrayPanel`, `position: relative`, acima no z-index

O painel ganha fundo mais opaco e borda mais definida — texto em vidro sobre cena
animada perde legibilidade.

## Seção nova: "O diagnóstico" (`#raio-x`)

Posição: entre `#a-conta` e `#solucoes`.

**Tratamento visual:** terceiro fundo, mais escuro que o padrão (quase preto-navy).
Resolve o ritmo — `#problema` e `#a-conta` já são fundo padrão e `#solucoes` é tint —
e dá ao radar um fundo onde o preto dele se dissolve.

**Layout:** duas colunas, radar à esquerda, texto à direita (invertendo o hero).

**Copy:**

> **O diagnóstico**
> ## Antes de automatizar qualquer coisa, a gente varre a operação inteira.
> O Raio-X é uma varredura nos seus processos: onde o tempo escapa, quanto isso
> custa por mês, e quais desses pontos a IA resolve de verdade. Você sai com o
> mapa na mão — mesmo que não feche nada com a gente.
>
> **01 · Onde o tempo escapa** — Tarefa por tarefa: quem faz, quantas vezes por
> dia, quanto tempo leva. Quase sempre o gargalo não está onde o dono acha que está.
>
> **02 · Quanto isso custa** — Cada hora repetitiva vira número: custo por mês,
> receita que não entra, cliente que não é respondido a tempo.
>
> **03 · Onde a IA se paga** — Nem todo gargalo compensa automatizar. A gente marca
> os que devolvem mais do que custam — e diz quais é melhor deixar quietos.
>
> *Sem custo · ~45 min · conduzido pelos sócios*

**Navegação:** adicionar "O diagnóstico" → `#raio-x`. Nav vai de 4 para 5 itens.

## SEO

- Meta, OG, Twitter, canonical e robots → Metadata API do Next em `layout.tsx`.
- JSON-LD como `<script type="application/ld+json">` no layout. Tipos preservados:
  `ProfessionalService`, `Organization`, `WebPage`, `FAQPage` (6 Q&A),
  `BreadcrumbList`, `OfferCatalog` (5 `Service`/`Offer`), 2 `Person`.
- **`FAQPage` e `OfferCatalog` passam a ser gerados a partir de `content/lp.ts`.**
  Hoje as perguntas e os serviços existem duplicados (HTML visível + JSON-LD), o
  que permite divergência silenciosa. Com fonte única, a divergência é impossível.

### Deploy

Assumido: subdiretório `conexxio.com.br/lps/empresa-de-ia/`, conforme o canonical
atual. Exige `basePath: '/lps/empresa-de-ia'` e `assetPrefix` no `next.config`.
Se o destino for outro (raiz, subdomínio, Vercel), é uma linha de config.

## Verificação

1. **Paridade visual** — HTML antigo e build novo lado a lado, seção a seção, em
   360 / 768 / 1440 px.
2. **Paridade de SEO** — no HTML *exportado* (não no dev server): H1, metas,
   canonical e JSON-LD presentes no source; schema validado.
3. **Lighthouse** no export, com o `index.html` original como linha de base. Meta:
   não regredir LCP nem CLS.
4. **Portões do Spline** — DevTools confirma que em mobile e com
   `prefers-reduced-motion` o runtime **não é baixado** (não basta ocultar o canvas).
5. **A11y** — `aria-label` longo do painel Raio-X e `aria-labelledby` das seções
   preservados; navegação por teclado no menu mobile e no FAQ.

## Fora de escopo

- Redesenho de outras seções. Só o hero muda e a seção nova nasce.
- Mudança de copy fora da seção nova.
- Preenchimento das 8 marcações `[SUBSTITUIR]` (logos, nomes de clientes, stats,
  números do diagnóstico). Elas migram para `content/lp.ts` sinalizadas, mas os
  valores reais são do usuário.

## Riscos

| Risco | Mitigação |
|---|---|
| Legibilidade do painel sobre cena animada | Painel mais opaco, borda definida; pode exigir ajuste ao ver no ar |
| `mix-blend-mode: screen` desloca cor | Some se as cenas forem exportadas com fundo transparente |
| Radar sem `.splinecode` | Componente já aceita a prop; seção entregue com poster |
| Peso do runtime Spline (~1 MB gzip) | Fora do SSR, lazy-load, ausente em mobile e reduced-motion |
| `output: 'export'` não suporta API routes | A LP não usa nenhuma; restringe evolução futura |
