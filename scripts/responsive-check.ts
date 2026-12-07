/**
 * QA responsive: captura full-page y detecta scroll horizontal
 * en rutas públicas a varios anchos.
 *
 * Uso:
 *   npm run qa:responsive
 *   BASE_URL=http://127.0.0.1:5173 npm run qa:responsive
 *
 * Si BASE_URL no responde, arranca `vite` en 5173.
 */
import { spawn, type ChildProcess } from 'node:child_process'
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { chromium, type Page } from 'playwright'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const QA_DIR = path.join(ROOT, '.qa')

const WIDTHS = [
  360, 375, 390, 430, 768, 820, 900, 1000, 1023, 1024, 1180, 1440,
] as const

const ROUTES = [
  '/',
  '/quienes-somos',
  '/servicios',
  '/servicios/prevencion-de-lavado-de-dinero',
  '/servicios/precios-de-transferencia',
  '/servicios/legal-corporativo',
  '/actividades-vulnerables',
  '/actividades-vulnerables/comercializacion-de-vehiculos',
  '/blog',
  '/blog/reforma-lfpriorpi-que-cambia',
  '/contacto',
  '/aviso-de-privacidad',
  '/terminos-de-uso',
  '/politica-de-cookies',
  '/descargo-de-responsabilidad',
] as const

const CONSENT_KEY = 'imppat-consent'
const CONSENT_VERSION = 1
const DEFAULT_BASE = 'http://127.0.0.1:5173'
const VIEWPORT_HEIGHT = 900

type OverflowHit = {
  route: string
  width: number
  scrollWidth: number
  clientWidth: number
  culprit: string
}

function routeToFile(route: string): string {
  if (route === '/') return 'index.png'
  const cleaned = route.replace(/^\//, '').replace(/\//g, '__')
  return `${cleaned}.png`
}

function describeElement(el: {
  tag: string
  id: string
  className: string
  text: string
}): string {
  const id = el.id ? `#${el.id}` : ''
  const cls = el.className
    ? `.${el.className.trim().split(/\s+/).slice(0, 4).join('.')}`
    : ''
  const text = el.text ? ` "${el.text.slice(0, 60)}"` : ''
  return `<${el.tag}${id}${cls}>${text}`.trim()
}

async function dismissCookies(page: Page) {
  await page.addInitScript(
    ({ key, version }) => {
      try {
        localStorage.setItem(
          key,
          JSON.stringify({
            version,
            date: new Date().toISOString(),
            analytics: false,
          }),
        )
      } catch {
        // ignore
      }
    },
    { key: CONSENT_KEY, version: CONSENT_VERSION },
  )
}

async function measureOverflow(page: Page) {
  return page.evaluate(() => {
    const doc = document.documentElement
    const scrollWidth = doc.scrollWidth
    const clientWidth = doc.clientWidth
    if (scrollWidth <= clientWidth + 1) {
      return { overflow: false as const, scrollWidth, clientWidth }
    }

    const clips = (el: Element | null): boolean => {
      let cur: Element | null = el
      while (cur && cur !== document.documentElement) {
        const style = window.getComputedStyle(cur)
        const ox = style.overflowX
        if (ox === 'hidden' || ox === 'auto' || ox === 'scroll' || ox === 'clip') {
          return true
        }
        cur = cur.parentElement
      }
      return false
    }

    let best: {
      tag: string
      id: string
      className: string
      text: string
      right: number
    } | null = null

    const nodes = document.body.querySelectorAll('*')
    for (const el of nodes) {
      if (!(el instanceof HTMLElement)) continue
      if (clips(el.parentElement)) continue
      const rect = el.getBoundingClientRect()
      if (rect.width <= 0 || rect.height <= 0) continue
      if (rect.right <= clientWidth + 1) continue
      if (!best || rect.right > best.right) {
        best = {
          tag: el.tagName.toLowerCase(),
          id: el.id,
          className: typeof el.className === 'string' ? el.className : '',
          text: (el.innerText || el.textContent || '').replace(/\s+/g, ' ').trim(),
          right: rect.right,
        }
      }
    }

    return {
      overflow: true as const,
      scrollWidth,
      clientWidth,
      culprit: best,
    }
  })
}

async function waitForServer(url: string, timeoutMs = 60_000) {
  const start = Date.now()
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url, { method: 'GET' })
      if (res.ok || res.status === 404) return
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 400))
  }
  throw new Error(`El servidor no respondió a tiempo: ${url}`)
}

async function ensureServer(baseUrl: string): Promise<ChildProcess | null> {
  try {
    const res = await fetch(baseUrl, { method: 'GET' })
    if (res.ok || res.status === 404) return null
  } catch {
    // start vite
  }

  console.log(`Arrancando Vite en ${baseUrl}…`)
  const child = spawn(
    'npm',
    ['exec', '--', 'vite', '--host', '127.0.0.1', '--port', '5173', '--strictPort'],
    {
      cwd: ROOT,
      stdio: 'ignore',
      shell: true,
    },
  )
  await waitForServer(baseUrl)
  return child
}

async function main() {
  const baseUrl = (process.env.BASE_URL || DEFAULT_BASE).replace(/\/$/, '')
  const failures: OverflowHit[] = []
  let server: ChildProcess | null = null

  try {
    server = await ensureServer(baseUrl)

    const browser = await chromium.launch({ headless: true })
    const context = await browser.newContext({
      deviceScaleFactor: 1,
    })
    const page = await context.newPage()
    await dismissCookies(page)

    for (const width of WIDTHS) {
      const widthDir = path.join(QA_DIR, String(width))
      await mkdir(widthDir, { recursive: true })
      await page.setViewportSize({ width, height: VIEWPORT_HEIGHT })

      for (const route of ROUTES) {
        const url = `${baseUrl}${route}`
        process.stdout.write(`  ${width}px  ${route} … `)

        await page.goto(url, { waitUntil: 'networkidle', timeout: 60_000 })
        // Deja asentar tipografías / lazy images
        await page.waitForTimeout(350)

        const measure = await measureOverflow(page)
        const outFile = path.join(widthDir, routeToFile(route))
        await page.screenshot({ path: outFile, fullPage: true })

        if (measure.overflow) {
          const culprit = measure.culprit
            ? describeElement(measure.culprit)
            : '(elemento no identificado)'
          failures.push({
            route,
            width,
            scrollWidth: measure.scrollWidth,
            clientWidth: measure.clientWidth,
            culprit,
          })
          console.log(`FAIL overflow (${measure.scrollWidth}>${measure.clientWidth}) → ${culprit}`)
        } else {
          console.log('ok')
        }
      }
    }

    await browser.close()

    const report = {
      baseUrl,
      widths: WIDTHS,
      routes: ROUTES,
      failures,
      generatedAt: new Date().toISOString(),
    }
    await writeFile(
      path.join(QA_DIR, 'report.json'),
      `${JSON.stringify(report, null, 2)}\n`,
      'utf8',
    )

    if (failures.length > 0) {
      console.error('\nDesbordes detectados:')
      for (const f of failures) {
        console.error(
          `  · ${f.route} @ ${f.width}px — scrollWidth ${f.scrollWidth} > clientWidth ${f.clientWidth} — ${f.culprit}`,
        )
      }
      process.exitCode = 1
      return
    }

    console.log(`\nQA responsive OK · capturas en ${path.relative(ROOT, QA_DIR)}`)
  } finally {
    if (server) {
      server.kill('SIGTERM')
    }
  }
}

main().catch((err) => {
  console.error(err)
  process.exitCode = 1
})
