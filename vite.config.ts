import path from 'node:path'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react-swc'

/**
 * URL absoluta del sitio para %VITE_SITE_URL% en index.html (OG/Twitter).
 * En Vercel Preview, si no hay VITE_SITE_URL, usa https://$VERCEL_URL
 * para que WhatsApp/Facebook lean la imagen del mismo deploy.
 */
function resolveSiteUrl(env: Record<string, string>): string {
  const fromEnv = (env.VITE_SITE_URL || process.env.VITE_SITE_URL || '')
    .trim()
    .replace(/\/$/, '')
  if (fromEnv) return fromEnv

  const vercel =
    process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL || ''
  if (vercel) {
    return `https://${vercel.replace(/^https?:\/\//, '').replace(/\/$/, '')}`
  }

  return 'https://impulsapatrimonial.com'
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const siteUrl = resolveSiteUrl(env)
  // Expone la variable para el reemplazo nativo %VITE_SITE_URL% de Vite.
  process.env.VITE_SITE_URL = siteUrl

  return {
    plugins: [
      react(),
      {
        name: 'html-site-url',
        transformIndexHtml(html) {
          return html.replaceAll('%VITE_SITE_URL%', siteUrl)
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
  }
})
