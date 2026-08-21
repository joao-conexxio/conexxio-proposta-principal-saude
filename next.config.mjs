/**
 * A página é publicada como HTML estático. `output: 'export'` gera uma pasta
 * `out/` pronta para qualquer host estático.
 *
 * BASE_PATH controla o subdiretório. O GitHub Pages serve o projeto em
 * /<nome-do-repo>/, e é aí que quase todo deploy quebra: sem o prefixo, todos
 * os assets de _next/ dão 404 e a página vem sem CSS.
 *
 *   NEXT_PUBLIC_BASE_PATH=/conexxio-proposta-principal-saude npm run build
 *   npm run dev                                    → raiz, sem prefixo
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? ''

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath,
  assetPrefix: basePath || undefined,
  trailingSlash: true,
  reactStrictMode: true,
  // `output: 'export'` não tem servidor para otimizar imagens sob demanda.
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
}

export default nextConfig
