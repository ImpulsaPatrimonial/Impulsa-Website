import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

import {
  ConsentContext,
  type ConsentContextValue,
} from '@/context/consent-context'
import { applyAnalyticsConsent, initAnalyticsFromConsent } from '@/lib/analytics'
import {
  needsConsentBanner,
  readConsent,
  writeConsent,
  type ConsentRecord,
} from '@/lib/consent'

export function ConsentProvider({ children }: { children: ReactNode }) {
  const [consent, setConsent] = useState<ConsentRecord | null>(null)
  const [hydrated, setHydrated] = useState(false)
  const [preferencesOpen, setPreferencesOpen] = useState(false)

  useEffect(() => {
    const stored = readConsent()
    setConsent(stored)
    setHydrated(true)
    initAnalyticsFromConsent()
  }, [])

  const persist = useCallback((analytics: boolean) => {
    const next = writeConsent(analytics)
    setConsent(next)
    applyAnalyticsConsent(analytics)
    setPreferencesOpen(false)
  }, [])

  const acceptAll = useCallback(() => persist(true), [persist])
  const rejectAll = useCallback(() => persist(false), [persist])
  const savePreferences = useCallback(
    (analytics: boolean) => persist(analytics),
    [persist],
  )

  const value = useMemo<ConsentContextValue>(
    () => ({
      consent,
      bannerVisible: hydrated && needsConsentBanner(consent),
      preferencesOpen,
      openPreferences: () => setPreferencesOpen(true),
      closePreferences: () => setPreferencesOpen(false),
      acceptAll,
      rejectAll,
      savePreferences,
    }),
    [
      consent,
      hydrated,
      preferencesOpen,
      acceptAll,
      rejectAll,
      savePreferences,
    ],
  )

  return (
    <ConsentContext.Provider value={value}>{children}</ConsentContext.Provider>
  )
}
