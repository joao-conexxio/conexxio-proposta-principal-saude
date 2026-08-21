# Proposta de site · Principal Saúde

Proposta de site para a **Principal Saúde**, clínica médica popular no Centro de
Campinas-SP ([site atual](https://principalsaude.com.br/)).

**Publicada em:** https://joao-conexxio.github.io/conexxio-proposta-principal-saude/

> Esta página é uma **proposta**, não o site oficial da clínica. Ela leva
> `noindex, nofollow` e um `robots.txt` com `Disallow: /` justamente para nunca
> disputar busca com o site real nem ser confundida com ele.

## A ideia

O maior diferencial da clínica é publicar o preço da consulta, coisa que a
concorrência não faz. No site atual os 21 valores existem, mas cada um está
fechado dentro de um accordion: ler a tabela inteira custa 21 cliques.

Aqui a tabela de preços **é** a página. Ela aparece antes da dobra, abre com as
21 linhas visíveis, filtra por sintoma ("coração" acha Cardiologista) e cada
linha é o próprio botão de WhatsApp, com a especialidade já escrita na mensagem.

## Conteúdo

Todo dado veio do site atual e está anotado com a origem em
[`content/brief.md`](content/brief.md). Nada foi estimado: a clínica não publica
preço de exame, então a página não mostra nenhum.

## Stack

Next.js 15 com `output: 'export'`, React 19, sem dependência de runtime além do
React. Sem imagens além do logotipo: fundos, ícones e o traço de ECG do hero são
CSS e SVG inline.

## Rodar

```bash
npm install
npm run dev
```

## Publicar

```bash
NEXT_PUBLIC_BASE_PATH=/conexxio-proposta-principal-saude npm run build
touch out/.nojekyll   # sem isso o Jekyll ignora _next/ e o site vem sem CSS
```

O conteúdo de `out/` vai para a branch `gh-pages`.
