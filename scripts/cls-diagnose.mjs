/**
 * Diagnóstico CLS: abre la URL, registra layout-shift con sources y resume.
 * Uso: node scripts/cls-diagnose.mjs http://127.0.0.1:4173/
 */
import { chromium } from 'playwright'

const url = process.argv[2] ?? 'http://127.0.0.1:4173/'

const browser = await chromium.launch({ headless: true })
const page = await browser.newPage({
  viewport: { width: 412, height: 915 },
  isMobile: true,
  hasTouch: true,
})

await page.addInitScript(() => {
  window.__clsLog = []
  try {
    const po = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (!entry.hadRecentInput) {
          const sources = (entry.sources || []).map((s) => {
            const n = s.node
            let label = '(sin nodo)'
            if (n) {
              const id = n.id ? `#${n.id}` : ''
              const cls = n.className
                ? `.${String(n.className).trim().split(/\s+/).slice(0, 3).join('.')}`
                : ''
              label = `${n.tagName?.toLowerCase() || '?'}${id}${cls}`.slice(0, 120)
            }
            return { label, previousRect: s.previousRect, currentRect: s.currentRect }
          })
          window.__clsLog.push({
            value: entry.value,
            sources,
          })
        }
      }
    })
    po.observe({ type: 'layout-shift', buffered: true })
    window.__clsPo = po
  } catch (e) {
    window.__clsError = String(e)
  }
})

await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 })
await page.waitForTimeout(1500)
await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
await page.waitForTimeout(800)
await page.evaluate(() => window.scrollTo(0, 0))
await page.waitForTimeout(500)

const result = await page.evaluate(() => {
  const log = window.__clsLog || []
  const byLabel = new Map()
  let total = 0
  for (const item of log) {
    total += item.value
    if (!item.sources.length) {
      const k = '(sin sources)'
      byLabel.set(k, (byLabel.get(k) || 0) + item.value)
      continue
    }
    for (const s of item.sources) {
      byLabel.set(s.label, (byLabel.get(s.label) || 0) + item.value)
    }
  }
  const causes = [...byLabel.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([label, value]) => ({ label, value: Number(value.toFixed(4)) }))
  return { total: Number(total.toFixed(4)), causes, events: log.length }
})

console.log(JSON.stringify({ url, ...result }, null, 2))
await browser.close()
