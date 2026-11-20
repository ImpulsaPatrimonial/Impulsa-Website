import logoCoparmex from '@/assets/logos/logo-coparmex.png'
import logoImcp from '@/assets/logos/logo-imcp-nacional.png'
import logoCnbv from '@/assets/logos/logo-cnbv.png'
import logoUif from '@/assets/logos/logo-uif.png'

/** Logos de la mini cintilla de afiliaciones (docs/17 §2). Altos de escritorio. */
export const affiliationLogos = [
  {
    src: logoCoparmex,
    alt: 'COPARMEX',
    height: 40,
  },
  {
    src: logoImcp,
    alt: 'Instituto Mexicano de Contadores Públicos',
    height: 50,
  },
  {
    src: logoCnbv,
    alt: 'Comisión Nacional Bancaria y de Valores',
    height: 54,
  },
  {
    src: logoUif,
    alt: 'Unidad de Inteligencia Financiera',
    height: 52,
  },
] as const
