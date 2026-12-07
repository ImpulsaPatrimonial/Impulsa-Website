import type { LucideIcon } from 'lucide-react'
import {
  Briefcase,
  CreditCard,
  Globe,
  HeartHandshake,
  Image,
  KeyRound,
  LayoutGrid,
  Percent,
  ShieldCheck,
  Ship,
  Stamp,
  Truck,
} from 'lucide-react'

/** Mapa cerrado card_icon → lucide-react (docs/18 §3.2). */
export const ACTIVITY_ICON_MAP = {
  Image,
  ShieldCheck,
  KeyRound,
  CreditCard,
  Globe,
  Percent,
  Truck,
  Briefcase,
  Stamp,
  HeartHandshake,
  Ship,
} as const satisfies Record<string, LucideIcon>

export type ActivityIconName = keyof typeof ACTIVITY_ICON_MAP

export function resolveActivityIcon(
  name: string | null | undefined,
): LucideIcon {
  if (name && name in ACTIVITY_ICON_MAP) {
    return ACTIVITY_ICON_MAP[name as ActivityIconName]
  }
  return LayoutGrid
}
