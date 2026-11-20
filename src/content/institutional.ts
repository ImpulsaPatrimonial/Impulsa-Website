export type InstitutionalColumn = {
  label: string
  text: string
  emphasized?: readonly [string, string]
}

export type InstitutionalContent = {
  eyebrow: string
  title: string
  ctaLabel: string
  ctaHref: string
  imageAlt: string
  leadBeforeBreak: string
  leadAfterBreak: string
  columns: readonly InstitutionalColumn[]
  affiliationsLabel: string
  /** Escritorio y móvil (docs/18 §1). */
  affiliationsText: string
  /** Solo tablet (docs/18 §1). */
  affiliationsTextTablet: string
}

export type InstitutionalCta = {
  label: string
  href: string
}

/** Contenido compartido de Participación institucional (Inicio y Quiénes somos). */
export const institutionalContent = {
  eyebrow: 'Participación institucional',
  title:
    'Presencia en los organismos que definen la Prevención de Lavado de Dinero en México',
  ctaLabel: 'Conozca la firma',
  ctaHref: '/quienes-somos',
  imageAlt:
    'Mtra. Angélica María Ruiz López recibiendo un reconocimiento del IMCP',
  // Corte de renglón tras «Angélica» (card de participación institucional).
  leadBeforeBreak: 'Nuestra socia directora, la Mtra. Angélica',
  leadAfterBreak: 'María Ruiz López, miembro activo en:',
  columns: [
    {
      label: 'IMCP · Desde 2021',
      text: 'Presidencia de la Comisión Nacional de Prevención de Lavado de Dinero y Anticorrupción',
    },
    {
      label: 'COPARMEX',
      text: 'Vicepresidencia de Prevención de Lavado de Dinero de la Comisión Fiscal Nacional',
    },
    {
      label: 'Editorial IMCP',
      text: 'Coautoría de Antilavado de dinero y sus conceptos básicos (2026) y Precios de Transferencia en Iberoamérica (2025)',
      // DECISIÓN: el HTML usa <em> en los títulos de libros; se renderizan con <em>.
      emphasized: [
        'Antilavado de dinero y sus conceptos básicos',
        'Precios de Transferencia en Iberoamérica',
      ],
    },
  ],
  affiliationsLabel: 'Afiliaciones y certificaciones',
  affiliationsText:
    'Formamos parte del IMCP y de COPARMEX, y contamos con certificaciones de la CNBV y de la UIF.',
  affiliationsTextTablet:
    'Miembros del IMCP y COPARMEX · certificaciones de la CNBV y la UIF',
} as const satisfies InstitutionalContent
