/**
 * Genera public/sitemap.xml en prebuild.
 * Rutas estáticas + slugs publicados de blog y actividades (Supabase anon).
 * Si Supabase no responde o faltan credenciales, escribe solo estáticas y sale 0.
 */
import { createClient } from '@supabase/supabase-js'
import { writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { loadEnv } from 'vite'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const OUT = path.join(ROOT, 'public', 'sitemap.xml')

const STATIC_PATHS = [
  '/',
  '/quienes-somos',
  '/servicios',
  '/servicios/prevencion-de-lavado-de-dinero',
  '/servicios/precios-de-transferencia',
  '/servicios/legal-corporativo',
  '/actividades-vulnerables',
  '/blog',
  '/contacto',
  '/aviso-de-privacidad',
  '/terminos-de-uso',
  '/politica-de-cookies',
  '/descargo-de-responsabilidad',
] as const

type SitemapEntry = {
  loc: string
  lastmod?: string
}

type DynamicPath = {
  path: string
  lastmod?: string
}

function loadViteEnv(): Record<string, string> {
  return {
    ...loadEnv('production', ROOT, 'VITE_'),
    ...loadEnv('development', ROOT, 'VITE_'),
  }
}

function normalizeBase(raw: string | undefined): string {
  const fromEnv = (raw ?? '').trim().replace(/\/$/, '')
  if (fromEnv) return fromEnv
  const vercel =
    process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL || ''
  if (vercel) {
    return `https://${vercel.replace(/^https?:\/\//, '').replace(/\/$/, '')}`
  }
  return 'https://impulsapatrimonial.com'
}

function toLastmod(value: string | null | undefined): string | undefined {
  if (!value) return undefined
  const d = new Date(value)
  if (Number.isNaN(d.getTime())) return undefined
  return d.toISOString().slice(0, 10)
}

function escapeXml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;')
}

function renderSitemap(entries: SitemapEntry[]): string {
  const urls = entries
    .map((entry) => {
      const lastmod = entry.lastmod
        ? `\n    <lastmod>${entry.lastmod}</lastmod>`
        : ''
      return `  <url>\n    <loc>${escapeXml(entry.loc)}</loc>${lastmod}\n  </url>`
    })
    .join('\n')

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
}

function staticEntries(base: string, today: string): SitemapEntry[] {
  return STATIC_PATHS.map((p) => ({
    loc: `${base}${p === '/' ? '/' : p}`,
    lastmod: today,
  }))
}

async function fetchPublishedPaths(
  supabaseUrl: string,
  anonKey: string,
): Promise<{ blog: DynamicPath[]; activities: DynamicPath[] }> {
  const supabase = createClient(supabaseUrl, anonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  })

  const nowIso = new Date().toISOString()

  const [postsRes, activitiesRes] = await Promise.all([
    supabase
      .from('blog_posts')
      .select('slug, updated_at, published_at')
      .eq('status', 'published')
      .lte('published_at', nowIso),
    supabase
      .from('vulnerable_activities')
      .select('slug, updated_at')
      .eq('status', 'published'),
  ])

  if (postsRes.error) {
    throw new Error(`blog_posts: ${postsRes.error.message}`)
  }
  if (activitiesRes.error) {
    throw new Error(`vulnerable_activities: ${activitiesRes.error.message}`)
  }

  const blog: DynamicPath[] = (postsRes.data ?? [])
    .filter((row) => typeof row.slug === 'string' && row.slug.length > 0)
    .map((row) => ({
      path: `/blog/${row.slug}`,
      lastmod: toLastmod(row.updated_at ?? row.published_at),
    }))

  const activities: DynamicPath[] = (activitiesRes.data ?? [])
    .filter((row) => typeof row.slug === 'string' && row.slug.length > 0)
    .map((row) => ({
      path: `/actividades-vulnerables/${row.slug}`,
      lastmod: toLastmod(row.updated_at),
    }))

  return { blog, activities }
}

function dedupeEntries(entries: SitemapEntry[]): SitemapEntry[] {
  const seen = new Set<string>()
  const out: SitemapEntry[] = []
  for (const entry of entries) {
    if (seen.has(entry.loc)) continue
    if (entry.loc.includes('/admin')) continue
    seen.add(entry.loc)
    out.push(entry)
  }
  return out
}

async function writeSitemap(entries: SitemapEntry[]): Promise<void> {
  await writeFile(OUT, renderSitemap(entries), 'utf8')
  console.log(`[sitemap] Escrito ${OUT} (${entries.length} URLs).`)
}

async function main(): Promise<void> {
  const env = loadViteEnv()
  const base = normalizeBase(
    env.VITE_PUBLIC_SITE_URL ??
      process.env.VITE_PUBLIC_SITE_URL ??
      env.VITE_SITE_URL ??
      process.env.VITE_SITE_URL,
  )
  const supabaseUrl =
    env.VITE_SUPABASE_URL?.trim() || process.env.VITE_SUPABASE_URL?.trim() || ''
  const anonKey =
    env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim() ||
    process.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim() ||
    env.VITE_SUPABASE_ANON_KEY?.trim() ||
    process.env.VITE_SUPABASE_ANON_KEY?.trim() ||
    ''

  const today = new Date().toISOString().slice(0, 10)
  let dynamic: DynamicPath[] = []

  if (!supabaseUrl || !anonKey) {
    console.warn(
      '[sitemap] Sin VITE_SUPABASE_URL / VITE_SUPABASE_PUBLISHABLE_KEY: solo rutas estáticas.',
    )
  } else {
    try {
      const { blog, activities } = await fetchPublishedPaths(
        supabaseUrl,
        anonKey,
      )
      dynamic = [...blog, ...activities]
      console.log(
        `[sitemap] Supabase OK: ${blog.length} posts, ${activities.length} actividades.`,
      )
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err)
      console.warn(
        `[sitemap] Supabase no disponible (${message}). Solo rutas estáticas.`,
      )
    }
  }

  const entries = dedupeEntries([
    ...staticEntries(base, today),
    ...dynamic.map((item) => ({
      loc: `${base}${item.path}`,
      lastmod: item.lastmod ?? today,
    })),
  ])

  await writeSitemap(entries)
}

try {
  await main()
} catch (err) {
  console.warn('[sitemap] Error inesperado; se escriben rutas estáticas.', err)
  const env = loadViteEnv()
  const base = normalizeBase(
    env.VITE_PUBLIC_SITE_URL ??
      process.env.VITE_PUBLIC_SITE_URL ??
      env.VITE_SITE_URL ??
      process.env.VITE_SITE_URL,
  )
  const today = new Date().toISOString().slice(0, 10)
  try {
    await writeSitemap(staticEntries(base, today))
  } catch (writeErr) {
    console.warn('[sitemap] No se pudo escribir el fallback:', writeErr)
  }
}
