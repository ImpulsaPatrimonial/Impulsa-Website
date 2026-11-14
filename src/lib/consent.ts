import { CONSENT_STORAGE_KEY, CONSENT_VERSION } from '@/content/cookies'

export type ConsentRecord = {
  version: number
  date: string
  analytics: boolean
}

export function readConsent(): ConsentRecord | null {
  try {
    const raw = localStorage.getItem(CONSENT_STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Partial<ConsentRecord>
    if (
      typeof parsed.version !== 'number' ||
      typeof parsed.date !== 'string' ||
      typeof parsed.analytics !== 'boolean'
    ) {
      return null
    }
    return {
      version: parsed.version,
      date: parsed.date,
      analytics: parsed.analytics,
    }
  } catch {
    return null
  }
}

export function writeConsent(analytics: boolean): ConsentRecord {
  const record: ConsentRecord = {
    version: CONSENT_VERSION,
    date: new Date().toISOString(),
    analytics,
  }
  try {
    localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(record))
  } catch {
    // Quota / modo privado: seguimos en memoria.
  }
  return record
}

/** True si falta consentimiento o la versión guardada ya no coincide. */
export function needsConsentBanner(consent: ConsentRecord | null): boolean {
  if (!consent) return true
  return consent.version !== CONSENT_VERSION
}
