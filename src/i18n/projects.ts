import type { Lang } from './home';

type L<T> = Record<Lang, T>;

/* Agrupación por producto definida por David (17-dic-2026).
   El slug es el nombre del archivo en content/{es,en}/. */
/* Con slug: ficha propia en content/. Con href: solo enlace externo, sin ficha. */
/* study: además de la ficha, enlace al estudio publicado (aplicación con sus gráficas). */
export interface Project { slug: string; name: L<string>; href?: string; title?: L<string>; study?: string }

/* Etiqueta de las tarjetas de solo enlace (estudios con datos públicos de internet). */
export const studyLabel: L<string> = {
  es: 'Estudio de ejemplo con datos públicos de internet',
  en: 'Example study with public data from the internet',
};

/* Resumen de una línea de cada ficha, redactado con myrisk-storytelling (sin cifras nuevas ni redondeos).
   Clave: "<idioma>/<slug>". */
export const summaries: Record<string, string> = {
  'es/estudio-celulares': 'Informa si un fabricante sin presencia en Colombia debe entrar al mercado de celulares y por dónde.',
  'es/analisis-competitivo-smartphones': 'Informa cómo debería entrar al mercado colombiano de smartphones un fabricante sin canal local.',
  'en/estudio-celulares': 'Informs whether a manufacturer with no presence in Colombia should enter the smartphone market, and where.',
  'en/analisis-competitivo-smartphones': 'Informs how a manufacturer with no local channel should enter the Colombian smartphone market.',
  'es/pet-shops': 'Informa dónde y cómo entrar a la venta minorista de mascotas, o en qué invertir si ya se está dentro.',
  'es/medicamentos': 'Caso ilustrativo. Licitar y aprobar en paralelo sube de 26% a 69% la probabilidad de terminar en 100 días, pero baja de 38% a 5% la de mantenerse en $20.000: hay que decidir qué meta flexibilizar.',
  'es/kmeans-candidatos': 'Los 10.348 candidatos forman 8 segmentos útiles para dirigir vacantes, pero 2.108 (20,4%) no se pueden leer porque dejaron vacía la experiencia: primero corregir el formulario.',
  'es/capstone-falcon9': 'De 90 lanzamientos, 60 aterrizaron con éxito (66,7%; intervalo 95%: 56% a 75%); un modelo que acierta 17 de 18 no basta para decidir con una muestra tan pequeña.',
  'es/support-triage-agent': 'En 24 mensajes inventados, Haiku, Sonnet y Opus acertaron la categoría entre 87,5% y 91,7% de las llamadas (siempre “billing” daría 45,8%) y sus intervalos se traslapan: no hay evidencia de que uno sea mejor.',
  'es/expense-tracker': 'Una app de gastos sin servidor: los datos nunca salen del navegador. La construyó una IA (Claude) bajo mi dirección y revisión; es una demo, no un producto.',

  'en/pet-shops': 'Informs where and how to enter pet retail, or what to invest in if already in it.',
  'en/medicamentos': 'Illustrative case. Running bidding and approval in parallel lifts the chance of finishing within 100 days from 26% to 69%, but cuts the chance of staying within $20,000 from 38% to 5%: the decision is which target to relax.',
  'en/kmeans-candidatos': 'The 10,348 candidates form 8 segments that help target vacancies, but 2,108 (20.4%) cannot be read because experience was left blank: fix the form first.',
  'en/capstone-falcon9': 'Of 90 launches, 60 landed successfully (66.7%; 95% interval: 56% to 75%); a model that gets 17 of 18 right is not enough to decide anything on so small a sample.',
  'en/support-triage-agent': 'On 24 invented messages, Haiku, Sonnet and Opus matched the expected category in 87.5% to 91.7% of calls (always "billing" would get 45.8%) and their intervals overlap: no evidence that one is better.',
  'en/expense-tracker': 'An expense tracker with no server: your data never leaves the browser. An AI (Claude) built it under my direction and review; it is a demo, not a product.',
};
export interface Group { id: string; name: L<string>; projects: Project[] }

export const groups: Group[] = [
  {
    id: 'market-intelligence',
    name: { es: 'Market Intelligence', en: 'Market Intelligence' },
    projects: [
      { slug: 'pet-shops', name: { es: 'Pet shops', en: 'Pet shops' }, study: 'https://myriskexp.github.io/Pet_Shop_market/' },
      { slug: 'estudio-celulares', name: { es: 'Estudio de mercado de celulares', en: 'Mobile phone market study' }, study: 'https://myriskexp.github.io/estudiomercado_TelefonosCelulares/' },
      { slug: 'analisis-competitivo-smartphones', name: { es: 'Análisis competitivo de smartphones', en: 'Smartphone competitive analysis' }, study: 'https://myriskexp.github.io/ZTE_Analisis_Competitivo_Dashboard/' },
    ],
  },
  {
    id: 'risk-quantification',
    name: { es: 'Cuantificación de riesgo', en: 'Risk quantification' },
    projects: [
      { slug: 'medicamentos', name: { es: 'Medicamentos', en: 'Medicines' } },
    ],
  },
  {
    id: 'data-analytics',
    name: { es: 'Analítica de datos', en: 'Data analytics' },
    projects: [
      { slug: 'kmeans-candidatos', name: { es: 'K-means de candidatos', en: 'Candidate K-means' } },
      { slug: 'capstone-falcon9', name: { es: 'Capstone SpaceX Falcon 9', en: 'SpaceX Falcon 9 capstone' } },
    ],
  },
  {
    id: 'applied-ai',
    name: { es: 'IA aplicada', en: 'Applied AI' },
    projects: [
      { slug: 'support-triage-agent', name: { es: 'Support Triage Agent', en: 'Support Triage Agent' } },
      { slug: 'expense-tracker', name: { es: 'Expense Tracker', en: 'Expense Tracker' } },
    ],
  },
];

export const ui: L<{ draft: string; read: string; open: string; back: string; portfolioIntro: string; thesis: string }> = {
  es: {
    draft: 'Agrupación definida por David; los nombres de los proyectos deben coincidir con los del CV y LinkedIn.',
    read: 'Leer la ficha',
    open: 'Abrir el estudio (nueva pestaña)',
    back: '← Volver al portafolio',
    thesis: 'Un riesgo que no se cuantifica es una opinión, y una opinión no se puede planificar ni presupuestar.',
    portfolioIntro: 'Cada proyecto tiene una ficha ejecutiva: la decisión, la evidencia y los límites del análisis. El código y los detalles técnicos están en GitHub.',
  },
  en: {
    draft: 'Grouping defined by David; project names must match the CV and LinkedIn.',
    read: 'Read the brief',
    open: 'Open the study (new tab)',
    back: '← Back to portfolio',
    thesis: "A risk that isn't quantified is an opinion, and an opinion can't be planned or budgeted.",
    portfolioIntro: 'Each project has an executive brief: the decision, the evidence and the limits of the analysis. Code and technical details are on GitHub.',
  },
};
