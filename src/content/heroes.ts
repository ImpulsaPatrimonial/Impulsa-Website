/** Overlay estándar: A 0 %, B 38 %, C 100 % sobre rgba(12,28,52). */
export function pageHeroOverlay(
  a = 0.72,
  b = 0.3,
  c = 0.9,
): string {
  return `linear-gradient(180deg, rgba(12,28,52,${a}) 0%, rgba(12,28,52,${b}) 38%, rgba(12,28,52,${c}) 100%)`
}

/**
 * Encuadres móviles (docs/11 §4): clases completas; el valor lg coincide
 * con el object-position de escritorio previo.
 */
export const heroes = {
  about: {
    badge: 'Quiénes somos',
    title: 'Especialistas en cumplimiento legal y fiscal desde 2012',
    imageClassName: 'object-[center_55%]',
    overlay: pageHeroOverlay(0.72, 0.3, 0.9),
  },
  services: {
    badge: 'Servicios',
    title: 'Asesoría especializada para cumplir con certeza',
    imageClassName:
      'object-[72%_center] md:object-[60%_center] lg:object-[center_32%]',
    overlay: pageHeroOverlay(0.65, 0.15, 0.85),
  },
  servicePld: {
    badge: 'Práctica principal',
    title: 'Prevención de Lavado de Dinero',
    imageClassName:
      'object-[90%_center] md:object-[70%_center] lg:object-[center_42%]',
    overlay: pageHeroOverlay(),
  },
  servicePt: {
    badge: 'Práctica principal',
    title: 'Precios de Transferencia',
    imageClassName: 'object-[center_65%]',
    overlay: pageHeroOverlay(),
  },
  // DECISIÓN: Legal Corporativo no se etiqueta como práctica principal.
  serviceLegal: {
    badge: 'Práctica',
    title: 'Legal Corporativo',
    imageClassName: 'object-[60%_center]',
    overlay: pageHeroOverlay(),
  },
  activities: {
    badge: 'Actividades vulnerables',
    title: 'Consulte las obligaciones de su actividad',
    imageClassName: 'object-[center_55%]',
    overlay: pageHeroOverlay(),
  },
  activityDetail: {
    badge: 'Actividad vulnerable',
    overlay: pageHeroOverlay(),
    imageClassName: 'object-[center_55%]',
  },
  blog: {
    badge: 'Blog',
    title: 'Análisis y actualizaciones',
    imageClassName: 'object-[10%_center] lg:object-[center_45%]',
    overlay: pageHeroOverlay(),
  },
  blogPost: {
    imageClassName: 'object-[10%_center] lg:object-[center_45%]',
    overlay: pageHeroOverlay(),
  },
  contact: {
    badge: 'Contacto',
    title: 'Cuéntenos sobre su empresa',
    imageClassName: 'object-[center_40%] lg:object-[center_40%]',
    overlay: pageHeroOverlay(0.72, 0.35, 0.9),
  },
  legal: {
    badge: 'Información legal',
    imageClassName: 'object-[center_40%] lg:object-[center_40%]',
    overlay: pageHeroOverlay(0.75, 0.45, 0.9),
  },
  notFound: {
    badge: 'Error 404',
    title: 'No encontramos esta página',
    overlay: pageHeroOverlay(),
  },
} as const

export const legalPageTitles: Record<string, string> = {
  '/aviso-de-privacidad': 'Aviso de privacidad',
  '/terminos-de-uso': 'Términos de uso',
  '/politica-de-cookies': 'Política de cookies',
  '/descargo-de-responsabilidad': 'Descargo de responsabilidad jurídica',
}

/** Datos de ejemplo hasta conectar Supabase (Fases 6–7). */
export const exampleActivity = {
  slug: 'comercializacion-de-vehiculos',
  name: 'Comercialización de vehículos',
} as const

/** Encuadre de hero de actividad: móvil center 55 %; lg conserva escritorio. */
export function activityHeroImageClass(position?: string): string {
  switch (position) {
    case '45% center':
      return 'object-[center_55%] lg:object-[45%_center]'
    case 'center':
      return 'object-[center_55%] lg:object-center'
    case 'center 55%':
    default:
      return 'object-[center_55%]'
  }
}
