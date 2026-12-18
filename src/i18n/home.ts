export type Lang = 'es' | 'en';

export interface PartText { name: string; text: string }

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
  bridge: string;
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
    compassLabel: 'Brújula náutica que se desarma en siete componentes',
    after: 'Cada pieza es una condición que una buena decisión cumple.',
    afterText: 'Decidir con riesgos analizados y datos claros antes de decidir: una brújula en medio de la incertidumbre.',
    bridge: 'Estas piezas se ven aplicadas en los casos del portafolio: el umbral y las opciones en Medicamentos, la incertidumbre en K-means y SpaceX.',
    otherLang: { code: 'en', label: 'EN' },
    parts: [
      { name: 'Cumplimiento', text: 'Las reservas de contingencia y los controles dejan constancia de que el riesgo se gestionó y se puede auditar.' },
      { name: 'Salida', text: 'La recomendación llega con su intervalo de incertidumbre, no como certeza.' },
      { name: 'Umbral', text: 'El umbral dice cuánto riesgo se tolera; al cruzarlo, cambia la decisión.' },
      { name: 'Incertidumbres', text: 'Lo que no se sabe se expresa como rango y probabilidad, no como un solo número.' },
      { name: 'Método', text: 'Método y supuestos se declaran para que el resultado se pueda reproducir y cuestionar.' },
      { name: 'Opciones', text: 'Cada camino se compara con los otros en costo, plazo y riesgo.' },
      { name: 'Decisión', text: 'Todo riesgo se mide para una decisión concreta; sin decisión, el análisis no tiene destino.' },
    ],
  },
  en: {
    htmlLang: 'en',
    title: 'David Medina · Portfolio',
    siteTitle: 'David Medina',
    hero: 'Measured risk for better decisions',
    sub: 'Data that clarifies, analysis that guides, judgement for decisions under uncertainty.', // frase de su LinkedIn, exacta
    hint: 'Scroll to open the compass',
    compassLabel: 'Marine compass that comes apart into seven components',
    after: 'Each part is a condition a good decision meets.',
    afterText: 'Decide with analyzed risks and clear data before you decide: a compass in the midst of uncertainty.', // EN aprobado por David (17-dic-2026)
    bridge: 'These parts show up in the portfolio cases: threshold and options in Medicines, uncertainty in K-means and SpaceX.',
    otherLang: { code: 'es', label: 'ES' },
    parts: [
      { name: 'Compliance', text: 'Contingency reserves and controls show the risk was managed and can be audited.' },
      { name: 'Output', text: 'The recommendation comes with its uncertainty interval, not as certainty.' },
      { name: 'Threshold', text: 'The threshold says how much risk is tolerated; crossing it changes the decision.' },
      { name: 'Uncertainties', text: 'What is unknown is expressed as a range and a probability, not a single number.' },
      { name: 'Method', text: 'Method and assumptions are stated so the result can be reproduced and challenged.' },
      { name: 'Options', text: 'Each path is compared with the others on cost, time and risk.' },
      { name: 'Decision', text: 'Every risk is measured for a specific decision; without one, the analysis has no destination.' },
    ],
  },
};
