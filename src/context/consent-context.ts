import { createContext } from 'react'

import type { ConsentRecord } from '@/lib/consent'

export type ConsentContextValue = {
  consent: ConsentRecord | null
  bannerVisible: boolean
  preferencesOpen: boolean
  openPreferences: () => void
  closePreferences: () => void
  acceptAll: () => void
  rejectAll: () => void
  savePreferences: (analytics: boolean) => void
}

export const ConsentContext = createContext<ConsentContextValue | null>(null)
