import { format, parseISO } from 'date-fns'
import { es } from 'date-fns/locale'

/** Fecha larga en español de México, p. ej. "12 de noviembre de 2026". */
export function formatLongDate(iso: string): string {
  return format(parseISO(iso), "d 'de' MMMM 'de' yyyy", { locale: es })
}

export function formatPostMeta(
  categoryName: string,
  publishedAt: string,
  readingMinutes: number,
): string {
  const date = `${formatLongDate(publishedAt)} · ${readingMinutes} min de lectura`
  return categoryName ? `${categoryName} · ${date}` : date
}
