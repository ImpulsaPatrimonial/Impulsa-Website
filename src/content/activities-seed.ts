// Archivo de siembra del kit (NO es el contenido de UI de src/content/activities.ts).
// Catálogo de actividades vulnerables (art. 17 LFPIORPI) para sembrar vulnerable_activities.
// La lista y las descripciones están PENDIENTES DE VALIDAR con el despacho. 11 actividades aún sin foto (image: null).
export type ActivityCategory = 'bienes' | 'inmuebles' | 'financieras' | 'servicios';

export const activityCategories: { id: ActivityCategory; label: string }[] = [
  { id: 'bienes', label: 'Bienes de alto valor' },
  { id: 'inmuebles', label: 'Inmuebles' },
  { id: 'financieras', label: 'Financieras y de pago' },
  { id: 'servicios', label: 'Servicios y otras' },
];

export const activitySeed: {
  slug: string;
  category: ActivityCategory;
  name: string;
  cardSummary: string;
  image: string | null; // src/assets/images/…
  imagePosition?: string;
  imageAlt?: string;
  icon?: string; // placeholder mientras no haya foto (lucide-react)
}[] = [
  { slug: 'joyeria', category: 'bienes', name: "Joyería y metales preciosos", cardSummary: "Comercialización o intermediación de metales y piedras preciosos, joyas y relojes.", image: 'images/av-joyeria-metales.jpg', imagePosition: '45% center', imageAlt: "Anillos con piedras preciosas en vitrina" },
  { slug: 'obras-de-arte', category: 'bienes', name: "Obras de arte", cardSummary: "Subasta o comercialización habitual de obras de arte.", image: null, icon: 'Image' },
  { slug: 'vehiculos', category: 'bienes', name: "Comercialización de vehículos", cardSummary: "Distribución y venta de vehículos terrestres, aéreos y marítimos, nuevos o usados.", image: 'images/av-comercializacion-vehiculos.jpg', imagePosition: 'center 55%', imageAlt: "Apretón de manos frente a un automóvil en agencia" },
  { slug: 'blindaje', category: 'bienes', name: "Blindaje", cardSummary: "Servicios de blindaje de vehículos terrestres y de inmuebles.", image: null, icon: 'ShieldCheck' },
  { slug: 'inmuebles', category: 'inmuebles', name: "Compraventa de inmuebles", cardSummary: "Construcción, desarrollo o intermediación en la transmisión de la propiedad de inmuebles.", image: 'images/av-compraventa-inmuebles.jpg', imagePosition: 'center', imageAlt: "Asesora inmobiliaria con carpeta, planos y llaves" },
  { slug: 'arrendamiento', category: 'inmuebles', name: "Arrendamiento de inmuebles", cardSummary: "Constitución de derechos de uso o goce sobre inmuebles a cambio de una renta.", image: null, icon: 'KeyRound' },
  { slug: 'tarjetas', category: 'financieras', name: "Tarjetas, vales y monederos", cardSummary: "Emisión o comercialización de tarjetas de servicios, de crédito o prepagadas, vales y cupones.", image: null, icon: 'CreditCard' },
  { slug: 'cheques-de-viajero', category: 'financieras', name: "Cheques de viajero", cardSummary: "Emisión o comercialización habitual de cheques de viajero.", image: null, icon: 'Globe' },
  { slug: 'prestamos', category: 'financieras', name: "Préstamos y créditos", cardSummary: "Otorgamiento habitual de préstamos o créditos, con o sin garantía, fuera del sistema financiero.", image: null, icon: 'Percent' },
  { slug: 'traslado-de-valores', category: 'financieras', name: "Traslado y custodia de valores", cardSummary: "Servicios de traslado o custodia de dinero, documentos o valores.", image: null, icon: 'Truck' },
  { slug: 'activos-virtuales', category: 'financieras', name: "Activos virtuales", cardSummary: "Intercambio, transferencia o custodia de activos virtuales.", image: 'images/av-activos-virtuales.jpg', imagePosition: 'center', imageAlt: "Monedas de criptoactivos frente a una gráfica de operaciones" },
  { slug: 'juegos-con-apuesta', category: 'servicios', name: "Juegos con apuesta y sorteos", cardSummary: "Juegos con apuesta, concursos o sorteos, y la entrega de sus premios.", image: 'images/av-juegos-apuestas.jpg', imagePosition: 'center', imageAlt: "Mesa de ruleta con fichas de apuesta" },
  { slug: 'servicios-profesionales', category: 'servicios', name: "Servicios profesionales", cardSummary: "Profesionistas que, a nombre de un cliente, operan inmuebles, administran recursos o constituyen sociedades.", image: null, icon: 'Briefcase' },
  { slug: 'fe-publica', category: 'servicios', name: "Fe pública", cardSummary: "Notarios y corredores públicos en los actos que señala la ley.", image: null, icon: 'Stamp' },
  { slug: 'donativos', category: 'servicios', name: "Donativos", cardSummary: "Recepción de donativos por asociaciones y sociedades sin fines de lucro.", image: null, icon: 'HeartHandshake' },
  { slug: 'comercio-exterior', category: 'servicios', name: "Comercio exterior", cardSummary: "Agentes y apoderados aduanales en el despacho de ciertas mercancías.", image: null, icon: 'Ship' },
];
