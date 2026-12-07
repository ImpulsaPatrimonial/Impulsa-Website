import { readConsent } from '@/lib/consent'

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

let scriptLoaded = false

function measurementId(): string | undefined {
  const id = import.meta.env.VITE_GA_MEASUREMENT_ID
  return id && id.trim() ? id.trim() : undefined
}

/** Carga GA4 solo si hay ID y aún no está inyectado. */
export function enableAnalytics(): void {
  const id = measurementId()
  if (!id) return

  setGaDisabled(id, false)

  if (window.gtag) {
    window.gtag('consent', 'update', { analytics_storage: 'granted' })
    window.gtag('config', id, { anonymize_ip: true })
    return
  }

  if (scriptLoaded) return
  scriptLoaded = true

  window.dataLayer = window.dataLayer ?? []
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer?.push(args)
  }
  window.gtag('js', new Date())
  window.gtag('consent', 'default', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
  })
  window.gtag('config', id, { anonymize_ip: true })

  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`
  document.head.appendChild(script)
}

/** Deja de enviar eventos sin forzar recarga. */
export function disableAnalytics(): void {
  const id = measurementId()
  if (!id) return

  setGaDisabled(id, true)
  if (window.gtag) {
    window.gtag('consent', 'update', { analytics_storage: 'denied' })
  }
}

function setGaDisabled(id: string, disabled: boolean): void {
  ;(window as unknown as Record<string, boolean>)[`ga-disable-${id}`] =
    disabled
}

export function applyAnalyticsConsent(analytics: boolean): void {
  if (analytics) enableAnalytics()
  else disableAnalytics()
}

/** Aplica el consentimiento ya guardado al montar la app. */
export function initAnalyticsFromConsent(): void {
  const consent = readConsent()
  if (consent?.analytics) enableAnalytics()
  else disableAnalytics()
}

export function trackLead(payload?: {
  service?: string
  urgency?: string
}): void {
  const consent = readConsent()
  if (!consent?.analytics) return
  const id = measurementId()
  if (!id || !window.gtag) return

  window.gtag('event', 'generate_lead', {
    service: payload?.service,
    urgency: payload?.urgency,
  })
}
