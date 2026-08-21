/**
 * Verificação do build exportado.
 *
 * O que importa aqui não é "o canvas aparece?", e sim "o runtime do Spline foi
 * BAIXADO?". Esconder o canvas em mobile não economizaria nada — o custo está
 * no megabyte de JavaScript. Este script serve out/ e observa a rede.
 *
 *   npx tsx scripts/verify.mts
 */
import { chromium, type Page } from 'playwright'
import { createServer } from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import { join, extname } from 'node:path'

const ROOT = join(process.cwd(), 'out')
const BASE = '/lps/empresa-de-ia'
const PORT = 4321

const MIME: Record<string, string> = {
  '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css',
  '.webp': 'image/webp', '.woff2': 'font/woff2', '.json': 'application/json',
  '.txt': 'text/plain', '.svg': 'image/svg+xml',
}

const server = createServer(async (req, res) => {
  try {
    let p = decodeURIComponent((req.url ?? '/').split('?')[0])
    if (p.startsWith(BASE)) p = p.slice(BASE.length)
    let file = join(ROOT, p)
    const s = await stat(file).catch(() => null)
    if (!s || s.isDirectory()) file = join(file, 'index.html')
    const body = await readFile(file)
    res.writeHead(200, { 'content-type': MIME[extname(file)] ?? 'application/octet-stream' })
    res.end(body)
  } catch {
    res.writeHead(404).end('not found')
  }
})
await new Promise<void>((r) => server.listen(PORT, r))
const URL_ = `http://localhost:${PORT}${BASE}/`

type Result = { runtime: boolean; requests: number; failures: string[] }

async function run(
  label: string,
  opts: Parameters<Awaited<ReturnType<typeof chromium.launch>>['newPage']>[0],
  after?: (p: Page) => Promise<void>,
): Promise<Result> {
  const b = await chromium.launch({ args: ['--use-angle=metal'] })
  const page = await b.newPage(opts)
  const failures: string[] = []
  let runtime = false
  let requests = 0

  page.on('request', (r) => {
    requests++
    // O chunk do runtime carrega o three.js junto: é o que não pode aparecer.
    if (/runtime|spline/i.test(r.url())) runtime = true
  })
  page.on('response', (r) => {
    if (r.status() >= 400) failures.push(`${r.status()} ${r.url()}`)
  })
  page.on('pageerror', (e) => failures.push(`pageerror: ${e.message}`))

  await page.goto(URL_, { waitUntil: 'networkidle' })
  await after?.(page)
  await page.waitForTimeout(6000)

  await b.close()
  console.log(
    `${label.padEnd(26)} runtime baixado: ${(runtime ? 'SIM' : 'não').padEnd(4)}` +
      ` requisições: ${String(requests).padEnd(4)} falhas: ${failures.length}`,
  )
  failures.slice(0, 4).forEach((f) => console.log('    !', f))
  return { runtime, requests, failures }
}

console.log('\nPortões de carga do Spline\n' + '-'.repeat(72))

const desktop = await run('desktop (deve carregar)', {
  viewport: { width: 1440, height: 900 },
})

const mobile = await run('mobile 390px', {
  viewport: { width: 390, height: 844 },
  isMobile: true,
  hasTouch: true,
})

const reduced = await run('reduced-motion', {
  viewport: { width: 1440, height: 900 },
  reducedMotion: 'reduce',
})

console.log('-'.repeat(72))
const ok =
  desktop.runtime === true &&
  mobile.runtime === false &&
  reduced.runtime === false &&
  [desktop, mobile, reduced].every((r) => r.failures.length === 0)

console.log(ok ? '\n✓ Portões corretos e nenhuma falha de rede/JS.\n' : '\n✗ Verificação FALHOU.\n')

server.close()
process.exit(ok ? 0 : 1)
