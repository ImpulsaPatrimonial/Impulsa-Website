import { createClient, type SupabaseClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const publishableKey =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ?? import.meta.env.VITE_SUPABASE_ANON_KEY

let client: SupabaseClient | null = null

if (!url || !publishableKey) {
  console.warn(
    '[imppat] Faltan VITE_SUPABASE_URL o VITE_SUPABASE_PUBLISHABLE_KEY. El cliente de Supabase no está disponible hasta configurarlas en .env.local.',
  )
} else {
  client = createClient(url, publishableKey)
}

export const supabase = client

export function getSupabase(): SupabaseClient {
  if (!client) {
    throw new Error(
      'Supabase no está configurado. Revise VITE_SUPABASE_URL y VITE_SUPABASE_PUBLISHABLE_KEY.',
    )
  }
  return client
}
