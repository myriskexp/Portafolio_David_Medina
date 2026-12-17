export type Lang = 'es' | 'en';

export interface PartText { name: string; text: string }

export interface HomeText {
  htmlLang: string;
  title: string;
  siteTitle: string;
  hero: string;
  sub: string;       // marcador: pendiente de aprobación
  hint: string;
  compassLabel: string;
  after: string;
  afterText: string; // marcador: pendiente de aprobación
  otherLang: { code: Lang; label: string };
  parts: PartText[];
}

/* Orden fijo = número de la etiqueta. Las coordenadas viven en Compass.astro. */
export const home: Record<Lang, HomeText> = {
  es: {
    htmlLang: 'es',
    title: 'David Medina · Portafolio',
    siteTitle: 'David Medina',
    hero: 'Decisiones de riesgo con evidencia, explicadas para quien decide.',
    sub: 'Un riesgo que no se cuantifica es una opinión, y una opinión no se puede planificar ni presupuestar.',
    hint: 'Desplázate para abrir la brújula',
    compassLabel: 'Brújula náutica que se desarma en siete componentes',
    after: 'Cada pieza es una pregunta que una buena decisión responde.',
    afterText: '[Texto de transición pendiente de aprobación]',
    otherLang: { code: 'en', label: 'EN' },
    parts: [
      { name: 'Cumplimiento', text: 'El 10 % del esfuerzo: un registro mínimo, rápido y limpio.' },
      { name: 'Salida', text: 'Recomendación con su ±: la opción preferida y qué la cambiaría.' },
      { name: 'Umbral', text: 'El apetito de riesgo, traducido a límites medibles.' },
      { name: 'Incertidumbres', text: 'Rangos y calidad de la evidencia, sin precisión falsa.' },
      { name: 'Método', text: 'El método mínimo útil, no el más sofisticado.' },
      { name: 'Opciones', text: 'Al menos dos opciones reales, incluida no hacer nada.' },
      { name: 'Decisión', text: 'Qué se decide, quién, cuándo y bajo qué restricciones.' },
    ],
  },
  en: {
    htmlLang: 'en',
    title: 'David Medina · Portfolio',
    siteTitle: 'David Medina',
    hero: 'Risk decisions backed by evidence, explained for the people who decide.',
    sub: "A risk that isn't quantified is an opinion, and an opinion can't be planned or budgeted.", // traducción propuesta, pendiente de aprobación de David
    hint: 'Scroll to open the compass',
    compassLabel: 'Marine compass that comes apart into seven components',
    after: 'Each part is a question a good decision answers.',
    afterText: '[Transition text pending approval]',
    otherLang: { code: 'es', label: 'ES' },
    parts: [
      { name: 'Compliance', text: '10% of the effort: a minimal, quick, clean record.' },
      { name: 'Output', text: 'Recommendation with its ±: the preferred option and what would change it.' },
      { name: 'Threshold', text: 'Risk appetite, translated into measurable limits.' },
      { name: 'Uncertainties', text: 'Ranges and evidence quality, no false precision.' },
      { name: 'Method', text: 'The minimum useful method, not the fanciest.' },
      { name: 'Options', text: 'At least two real options, including doing nothing.' },
      { name: 'Decision', text: 'What is decided, by whom, when, and under what constraints.' },
    ],
  },
};
