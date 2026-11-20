import reglas from '@/assets/images/media/yt-reglas-antilavado.jpg'
import reglamento from '@/assets/images/media/yt-reglamento-antilavado.jpg'
import uif from '@/assets/images/media/yt-titular-uif.jpg'

export type MediaVideo = {
  id: string
  title: string
  source: string
  date: string
  isoDate: string
  duration: string
  thumb: string
}

/** Ordenados del más reciente al más antiguo */
export const MEDIA_VIDEOS: MediaVideo[] = [
  {
    id: '_iQCWtHOfUg',
    title:
      'Principales modificaciones a las Reglas de Carácter General de la Ley Antilavado',
    source: 'COPARMEX · Punto Fiscal',
    date: '17 ago 2026',
    isoDate: '2026-08-17',
    duration: '10:08',
    thumb: reglas,
  },
  {
    id: 'Jiz99-xOUIo',
    title: 'Reforma al Reglamento de la Ley Antilavado del 27 de marzo de 2026',
    source: 'COPARMEX · Punto Fiscal',
    date: '13 abr 2026',
    isoDate: '2026-04-13',
    duration: '14:20',
    thumb: reglamento,
  },
  {
    id: 'boTv2VHym5Q',
    title: 'Nuevo titular de la UIF: entrevista en Fórmula Financiera',
    source: 'IMCP · Fórmula Financiera',
    date: '5 ago 2025',
    isoDate: '2025-08-05',
    duration: '9:28',
    thumb: uif,
  },
]

export const HOME_VIDEO_TEXT =
  'Angélica María Ruiz López, socia directora de Impulsa Patrimonial, explica en Punto Fiscal, el podcast de COPARMEX, los principales cambios a las Reglas de Carácter General de la Ley Antilavado.'

export const homeVideoSection = {
  eyebrow: 'Medios',
  ctaLabel: 'Ver más videos',
  ctaHref: '/blog#medios',
} as const

export const blogMediaSection = {
  eyebrow: 'Medios',
  title: 'Videos y entrevistas',
  lead:
    'Análisis sobre prevención de lavado de dinero en podcasts, foros, entrevistas y más.',
} as const

/** "10:08" → "10 min" */
export function formatVideoMinutes(duration: string): string {
  const minutes = Number.parseInt(duration.split(':')[0] ?? '0', 10)
  return `${Number.isFinite(minutes) ? minutes : 0} min`
}
