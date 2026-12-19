export type Lang = 'es' | 'en';

export interface PartText { name: string; tag: string; text: string }

export interface HomeText {
  htmlLang: string;
  title: string;
  siteTitle: string;
  hero: string;
  sub: string;       // aprobado por David
  hint: string;
  compassLabel: string;
  after: string;
  afterText: string; // aprobado por David
  otherLang: { code: Lang; label: string };
  parts: PartText[];
}

/* Orden fijo = número de la etiqueta. Las coordenadas viven en Compass.astro. */
export const home: Record<Lang, HomeText> = {
  es: {
    htmlLang: 'es',
    title: 'David Medina · Portafolio',
    siteTitle: 'David Medina',
    hero: 'Riesgos medidos para decidir mejor',
    sub: 'Datos que aclaran, análisis que orienta, criterio para decidir bajo incertidumbre.',
    hint: 'Desplázate para abrir la brújula',
    compassLabel: 'Brújula náutica que se desarma en ocho componentes',
    after: 'Una decisión se gana antes de tomarla: ocho pasos que la preparan',
    afterText: 'Decidir con riesgos analizados y datos claros antes de decidir: una brújula en medio de la incertidumbre.',
    otherLang: { code: 'en', label: 'EN' },
    parts: [
      { name: 'Clasificar', tag: 'Planeación estratégica', text: '¿La decisión es estratégica, de proyecto o de proceso?' },
      { name: 'Recordar', tag: 'Análisis de datos', text: 'Revisa qué estimaste antes y qué pasó en realidad.' },
      { name: 'Definir', tag: 'Identificación de riesgos', text: 'Fija qué decides, para qué, y qué variables y riesgos influyen.' },
      { name: 'Marcar el límite', tag: 'Apetito, tolerancia y capacidad de riesgo', text: 'Define cuánto riesgo puedes asumir, antes de ver resultados.' },
      { name: 'Estimar', tag: 'Análisis cualitativo y cuantitativo', text: 'Escenarios y riesgos como rangos, no un solo número. Señala lo que no sabes.' },
      { name: 'Trazar rutas', tag: 'Tratamiento, control y cumplimiento', text: 'Identifica tus opciones y controles, incluida no hacer nada.' },
      { name: 'Medir lo que vale', tag: 'Valor de la información', text: 'Calcula cuánto vale saber más y mide solo lo que podría cambiar la decisión.' },
      { name: 'Comunicar', tag: 'Reportería, dashboards y automatización', text: 'Dashboards y reportes que se actualizan solos, para que la lectura llegue a quien decide.' },
    ],
  },
  en: {
    htmlLang: 'en',
    title: 'David Medina · Portfolio',
    siteTitle: 'David Medina',
    hero: 'Measured risk for better decisions',
    sub: 'Data that clarifies, analysis that guides, judgement for decisions under uncertainty.', // frase de su LinkedIn, exacta
    hint: 'Scroll to open the compass',
    compassLabel: 'Marine compass that comes apart into eight components',
    after: 'A decision is won before it is made: eight steps that prepare it',
    afterText: 'Decide with analyzed risks and clear data before you decide: a compass in the midst of uncertainty.', // EN aprobado por David (17-dic-2026)
    otherLang: { code: 'es', label: 'ES' },
    parts: [
      { name: 'Classify', tag: 'Strategic planning', text: 'Is the decision strategic, project-level or process-level?' },
      { name: 'Remember', tag: 'Data analysis', text: 'Review what you estimated before and what actually happened.' },
      { name: 'Define', tag: 'Risk identification', text: 'Set what you are deciding, what for, and which variables and risks matter.' },
      { name: 'Set the limit', tag: 'Risk appetite, tolerance and capacity', text: 'Define how much risk you can take on, before seeing results.' },
      { name: 'Estimate', tag: 'Qualitative and quantitative analysis', text: 'Scenarios and risks as ranges, not a single number. Flag what you do not know.' },
      { name: 'Map routes', tag: 'Treatment, control and compliance', text: 'Identify your options and controls, including doing nothing.' },
      { name: 'Measure what matters', tag: 'Value of information', text: 'Calculate what knowing more is worth and measure only what could change the decision.' },
      { name: 'Communicate', tag: 'Reporting, dashboards and automation', text: 'Dashboards and reports that update themselves, so the reading reaches whoever decides.' },
    ],
  },
};
