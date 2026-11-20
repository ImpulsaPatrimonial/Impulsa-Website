export function absoluteUrl(path: string, siteUrl?: string): string {
  const envBase = (siteUrl ?? import.meta.env.VITE_SITE_URL ?? '').replace(
    /\/$/,
    '',
  )
  const origin =
    typeof window !== 'undefined' ? window.location.origin.replace(/\/$/, '') : ''
  const base = envBase || origin
  const normalized = path.startsWith('/') ? path : `/${path}`
  if (!base) return normalized
  return `${base}${normalized}`
}
