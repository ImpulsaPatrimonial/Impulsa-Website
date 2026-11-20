import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import '@fontsource-variable/source-serif-4'
import '@fontsource-variable/montserrat'
import montserratLatin from '@fontsource-variable/montserrat/files/montserrat-latin-wght-normal.woff2?url'
import sourceSerifLatin from '@fontsource-variable/source-serif-4/files/source-serif-4-latin-wght-normal.woff2?url'

import App from '@/App'
import '@/index.css'

/** Preload de latinos (docs/07): reduce salto al swap. */
function preloadFont(href: string) {
  const link = document.createElement('link')
  link.rel = 'preload'
  link.as = 'font'
  link.type = 'font/woff2'
  link.crossOrigin = 'anonymous'
  link.href = href
  document.head.appendChild(link)
}

preloadFont(sourceSerifLatin)
preloadFont(montserratLatin)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
