export function absoluteUrl(path: string, siteUrl?: string): string {
  const base = (
    siteUrl ??
    import.meta.env.VITE_PUBLIC_SITE_URL ??
    import.meta.env.VITE_SITE_URL ??
    ''
  ).replace(/\/$/, '')
  const normalized = path.startsWith('/') ? path : `/${path}`
  if (!base) return normalized
  return `${base}${normalized}`
}
