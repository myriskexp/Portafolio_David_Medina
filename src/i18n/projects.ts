import type { Lang } from './home';

type L<T> = Record<Lang, T>;

/* Agrupación por producto definida por David (17-dic-2026).
   El slug es el nombre del archivo en content/{es,en}/. */
/* Con slug: ficha propia en content/. Con href: solo enlace externo, sin ficha. */
/* study: además de la ficha, enlace al estudio publicado (aplicación con sus gráficas). */
export interface Project { slug: string; name: L<string>; href?: string; title?: L<string>; study?: string }

/* Etiqueta de las tarjetas de solo enlace (estudios con datos públicos de internet). */
export const studyLabel: L<string> = {
  es: 'Market Intelligence · estudio de ejemplo con datos públicos de internet',
  en: 'Market Intelligence · example study with public data from the internet',
};

/* Resumen de una línea de cada ficha, redactado con myrisk-storytelling (sin cifras nuevas ni redondeos).
   Clave: "<idioma>/<slug>". */
export const summaries: Record<string, string> = {
  'es/estudio-celulares': 'Cuota global 2025 y tamaño del mercado en Colombia, con las fuentes declaradas en el estudio.',
  'es/analisis-competitivo-smartphones': 'Panel interactivo que cruza precio, segmento y competidores; fuentes y supuestos se declaran en el sitio.',
  'en/estudio-celulares': '2025 global share and the size of the Colombian market, with the sources stated in the study.',
  'en/analisis-competitivo-smartphones': 'Interactive dashboard crossing price, segment and competitors; sources and assumptions are stated on the site.',
  'es/pet-shops': 'En Colombia las cuatro mayores cadenas suman entre 7% y 9% del gasto en mascotas; la ventaja está en la recompra recurrente, no en el número de tiendas ni en el precio.',
  'es/medicamentos': 'Caso ilustrativo. Licitar y aprobar en paralelo sube de 26% a 69% la probabilidad de terminar en 100 días, pero baja de 38% a 5% la de mantenerse en $20.000: hay que decidir qué meta flexibilizar.',
  'es/kmeans-candidatos': 'Los 10.348 candidatos forman 8 segmentos útiles para dirigir vacantes, pero 2.108 (20,4%) no se pueden leer porque dejaron vacía la experiencia: primero corregir el formulario.',
  'es/capstone-falcon9': 'De 90 lanzamientos, 60 aterrizaron con éxito (66,7%; intervalo 95%: 56% a 75%); un modelo que acierta 17 de 18 no basta para decidir con una muestra tan pequeña.',
  'es/support-triage-agent': 'En 24 mensajes inventados, Haiku, Sonnet y Opus acertaron la categoría entre 87,5% y 91,7% de las llamadas (siempre "billing" daría 45,8%) y sus intervalos se traslapan: no hay evidencia de que uno sea mejor.',
  'es/expense-tracker': 'Una app de gastos sin servidor: los datos nunca salen del navegador. La construyó una IA (Claude) bajo mi dirección y revisión; es una demo, no un producto.',

  'en/pet-shops': 'In Colombia the four largest chains add up to only 7% to 9% of pet spending; the edge is repeat purchases, not store count or price.',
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
      /* Solo enlace, sin ficha. David confirmó (17-dic-2026) que la etiqueta CONFIDENCIAL y el nombre ZTE
         no importan: los estudios se hicieron con datos de internet. */
      {
        slug: 'estudio-celulares',
        name: { es: 'Estudio de mercado de celulares', en: 'Mobile phone market study' },
        title: {
          es: 'Estudio de mercado de celulares: quién domina el mercado global y qué tan grande es el colombiano',
          en: 'Smartphone market study: who leads the global market and how big the Colombian one is',
        },
        href: 'https://myriskexp.github.io/estudiomercado_TelefonosCelulares/',
      },
      {
        slug: 'analisis-competitivo-smartphones',
        name: { es: 'Análisis competitivo de smartphones', en: 'Smartphone competitive analysis' },
        title: {
          es: 'Según el análisis competitivo, el mercado de smartphones tiene tres espacios sin competencia directa',
          en: 'According to the competitive analysis, the smartphone market has three spaces with no direct competition',
        },
        href: 'https://myriskexp.github.io/ZTE_Analisis_Competitivo_Dashboard/',
      },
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
    open: 'Abrir el estudio ↗',
    back: '← Volver al portafolio',
    thesis: 'Un riesgo que no se cuantifica es una opinión, y una opinión no se puede planificar ni presupuestar.',
    portfolioIntro: 'Cada proyecto tiene una ficha ejecutiva: la decisión, la evidencia y los límites del análisis. El código y los detalles técnicos están en GitHub.',
  },
  en: {
    draft: 'Grouping defined by David; project names must match the CV and LinkedIn.',
    read: 'Read the brief',
    open: 'Open the study ↗',
    back: '← Back to portfolio',
    thesis: "A risk that isn't quantified is an opinion, and an opinion can't be planned or budgeted.",
    portfolioIntro: 'Each project has an executive brief: the decision, the evidence and the limits of the analysis. Code and technical details are on GitHub.',
  },
};
