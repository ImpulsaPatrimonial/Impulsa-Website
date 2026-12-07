export const cookiesCopy = {
  bannerAria: 'Aviso de cookies',
  textBeforeLink:
    'Usamos cookies propias y de terceros (Google Analytics) para medir el uso del sitio y mejorar su experiencia. Consulte nuestra ',
  policyLinkLabel: 'Política de cookies',
  textAfterLink: '.',
  policyHref: '/politica-de-cookies',
  configure: 'Configurar',
  reject: 'Rechazar',
  accept: 'Aceptar',
  dialogTitle: 'Preferencias de cookies',
  dialogDescription:
    'Elija qué categorías desea permitir. Las cookies necesarias siempre están activas.',
  necessaryLabel: 'Necesarias',
  necessaryHint: 'Imprescindibles para el funcionamiento del sitio. Siempre activas.',
  analyticsLabel: 'Analítica',
  analyticsHint:
    'Nos ayudan a medir el uso del sitio (Google Analytics) para mejorar su experiencia.',
  save: 'Guardar',
  acceptAll: 'Aceptar todas',
  closeDialog: 'Cerrar',
} as const

/** Sube este número cuando cambie la política y deba pedirse de nuevo el consentimiento. */
export const CONSENT_VERSION = 1

export const CONSENT_STORAGE_KEY = 'imppat-consent'
