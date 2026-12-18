import type { Lang } from './home';

/* Solo agregados por segmento (sin datos a nivel de candidato).
   Fuente: tabla de la ficha kmeans-candidatos, que proviene del notebook publicable.
   n y % sobre 10.348 candidatos; IC 95% por bootstrap (1.000 remuestreos, modelo fijo). */
export type Family = 'core' | 'entry' | 'spec' | 'intense';

export interface Segment {
  n: number; pct: number; lo: number; hi: number;
  family: Family;
  unreadable: boolean;
  name: Record<Lang, string>;
  trait: Record<Lang, string>;
}

export const TOTAL = 10348;

export const segments: Segment[] = [
  { n: 2165, pct: 20.9, lo: 20.1, hi: 21.7, family: 'core', unreadable: false,
    name: { es: 'Con experiencia, estudios finalizados', en: 'With experience, studies completed' },
    trait: { es: 'Experiencia declarada en 100%; edad promedio 24,7', en: 'Experience declared in 100%; average age 24.7' } },
  { n: 1611, pct: 15.6, lo: 14.8, hi: 16.3, family: 'entry', unreadable: false,
    name: { es: 'Estudiantes en curso', en: 'Students in progress' },
    trait: { es: '100% estudiando; 38% dejó la experiencia en blanco', en: '100% studying; 38% left experience blank' } },
  { n: 1288, pct: 12.4, lo: 11.8, hi: 13.1, family: 'core', unreadable: false,
    name: { es: 'Con experiencia, estudios interrumpidos', en: 'With experience, studies interrupted' },
    trait: { es: 'Experiencia en 100%; estudios interrumpidos en 100%', en: 'Experience in 100%; studies interrupted in 100%' } },
  { n: 1212, pct: 11.7, lo: 11.0, hi: 12.3, family: 'entry', unreadable: true,
    name: { es: 'Sin experiencia declarada, estudios interrumpidos', en: 'No declared experience, studies interrupted' },
    trait: { es: '99,8% dejó la experiencia en blanco; estudios interrumpidos en 100%', en: '99.8% left experience blank; studies interrupted in 100%' } },
  { n: 1187, pct: 11.5, lo: 10.9, hi: 12.1, family: 'core', unreadable: false,
    name: { es: 'Maduros con experiencia', en: 'Mature with experience' },
    trait: { es: 'Edad promedio 43,9 frente a 28,0 del total', en: 'Average age 43.9 against 28.0 overall' } },
  { n: 1095, pct: 10.6, lo: 10.0, hi: 11.2, family: 'spec', unreadable: false,
    name: { es: 'Bilingües profesionales', en: 'Bilingual professionals' },
    trait: { es: 'Inglés 2,4 de 4; escolaridad 5,1 de 8 frente a 3,5 del total', en: 'English 2.4 of 4; schooling 5.1 of 8 against 3.5 overall' } },
  { n: 896, pct: 8.7, lo: 8.1, hi: 9.2, family: 'entry', unreadable: true,
    name: { es: 'Sin experiencia declarada, estudios finalizados', en: 'No declared experience, studies completed' },
    trait: { es: '98,8% dejó la experiencia en blanco; estudios finalizados', en: '98.8% left experience blank; studies completed' } },
  { n: 894, pct: 8.6, lo: 8.1, hi: 9.2, family: 'intense', unreadable: false,
    name: { es: 'Alta actividad de búsqueda', en: 'High search activity' },
    trait: { es: '4,7 aplicaciones por candidato frente a 1,2 a 1,4 en el resto', en: '4.7 applications per candidate against 1.2 to 1.4 in the rest' } },
];

export const families: Record<Family, Record<Lang, string>> = {
  core: { es: 'Núcleo con experiencia', en: 'Experienced core' },
  entry: { es: 'Talento de entrada', en: 'Entry talent' },
  spec: { es: 'Perfil especializado', en: 'Specialized' },
  intense: { es: 'Búsqueda intensiva', en: 'Intensive search' },
};

export const chartText: Record<Lang, {
  title: string; sub: string; hatch: string; note: string; ci: string; of: string;
}> = {
  es: {
    title: 'Dos de los ocho segmentos, 2.108 candidatos (20,4%), no se pueden leer',
    sub: 'Tamaño de cada segmento, en porcentaje de los 10.348 candidatos. La barra rayada marca los segmentos donde casi todos dejaron vacía la experiencia.',
    hatch: 'No legible: el campo de experiencia está vacío',
    note: 'Fuente: export de una bolsa de empleo en línea de Colombia, 10.348 candidatos, solo agregados por segmento. Las líneas son intervalos de 95% por bootstrap (1.000 remuestreos) y reflejan solo el ruido de muestreo con el modelo fijo. Los segmentos son una tipología útil, no grupos naturales nítidos (silhouette 0,305).',
    ci: 'IC 95%',
    of: 'de 10.348',
  },
  en: {
    title: 'Two of the eight segments, 2,108 candidates (20.4%), cannot be read',
    sub: 'Size of each segment as a percentage of the 10,348 candidates. Hatched bars mark the segments where almost everyone left experience blank.',
    hatch: 'Not readable: the experience field is blank',
    note: 'Source: export from an online job board in Colombia, 10,348 candidates, segment-level aggregates only. Lines are 95% bootstrap intervals (1,000 resamples) and reflect sampling noise only, with the model held fixed. The segments are a useful typology, not sharply separated natural groups (silhouette 0.305).',
    ci: '95% CI',
    of: 'of 10,348',
  },
};
