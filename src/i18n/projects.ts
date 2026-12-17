import type { Lang } from './home';

type L<T> = Record<Lang, T>;

/* Agrupación por producto definida por David (17-dic-2026).
   El slug es el nombre del archivo en content/{es,en}/. */
/* Con slug: ficha propia en content/. Con href: solo enlace externo, sin ficha. */
export interface Project { slug: string; name: L<string>; href?: string }

/* Resumen de una línea de la decisión de cada ficha, redactado con myrisk-storytelling.
   Clave: "<idioma>/<slug>". Pendiente: lo entrega el coordinador; mientras falte, la tarjeta no lo muestra. */
export const summaries: Record<string, string> = {};
export interface Group { id: string; name: L<string>; projects: Project[] }

export const groups: Group[] = [
  {
    id: 'market-intelligence',
    name: { es: 'Market Intelligence', en: 'Market Intelligence' },
    projects: [
      { slug: 'pet-shops', name: { es: 'Pet shops', en: 'Pet shops' } },
      {
        slug: 'estudio-celulares',
        name: { es: 'Estudio de mercado de celulares', en: 'Mobile phone market study' },
        href: 'https://myriskexp.github.io/estudiomercado_TelefonosCelulares/',
      },
      {
        slug: 'analisis-competitivo-smartphones',
        name: { es: 'Análisis competitivo de smartphones', en: 'Smartphone competitive analysis' },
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

export const ui: L<{ draft: string; read: string; open: string; back: string; portfolioIntro: string }> = {
  es: {
    draft: 'Agrupación definida por David; los nombres de los proyectos deben coincidir con los del CV y LinkedIn.',
    read: 'Leer la ficha',
    open: 'Abrir el estudio ↗',
    back: '← Volver al portafolio',
    portfolioIntro: 'Cada proyecto tiene una ficha ejecutiva: la decisión, la evidencia y los límites del análisis. El código y los detalles técnicos están en GitHub.',
  },
  en: {
    draft: 'Grouping defined by David; project names must match the CV and LinkedIn.',
    read: 'Read the brief',
    open: 'Open the study ↗',
    back: '← Back to portfolio',
    portfolioIntro: 'Each project has an executive brief: the decision, the evidence and the limits of the analysis. Code and technical details are on GitHub.',
  },
};
