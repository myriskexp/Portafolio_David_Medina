import type { Lang } from './home';

/* Solo agregados de la simulación (6.000 corridas por plan), tomados de la tabla de la ficha medicamentos.
   Caso ilustrativo con supuestos; montos en USD. IC 95% reflejan solo el ruido de la simulación. */
export interface PlanMetric {
  p50: number; p50lo: number; p50hi: number;
  p90: number; p90lo: number; p90hi: number;
  pMeet: number; pMeetPm: number; // probabilidad de cumplir la meta, ± pp
}
export interface Plan { id: 'e1' | 'e2'; name: Record<Lang, string>; days: PlanMetric; cost: PlanMetric }

export const plans: Plan[] = [
  { id: 'e1', name: { es: 'E1 · Secuencial', en: 'E1 · Sequential' },
    days: { p50: 106.0, p50lo: 105.7, p50hi: 106.3, p90: 119.9, p90lo: 119.3, p90hi: 120.3, pMeet: 25.9, pMeetPm: 1.1 },
    cost: { p50: 20591, p50lo: 20519, p50hi: 20648, p90: 23346, p90lo: 23236, p90hi: 23436, pMeet: 37.8, pMeetPm: 1.2 } },
  { id: 'e2', name: { es: 'E2 · Paralelo', en: 'E2 · Parallel' },
    days: { p50: 95.1, p50lo: 94.8, p50hi: 95.4, p90: 108.3, p90lo: 108.0, p90hi: 108.8, pMeet: 68.7, pMeetPm: 1.2 },
    cost: { p50: 23558, p50lo: 23474, p50hi: 23632, p90: 27082, p90lo: 26926, p90hi: 27205, pMeet: 5.0, pMeetPm: 0.6 } },
];

export const RUNS = 6000;
export const TARGET_DAYS = 100;
export const TARGET_COST = 20000;
export const BOTH = { e1: { v: 24.8, pm: 1.1 }, e2: { v: 5.0, pm: 0.6 } };

export const chartText: Record<Lang, {
  title: string; sub: string; days: string; cost: string; target: string; line: string;
  typical: string; prudent: string; meets: string; both: string; note: string; runs: string;
}> = {
  es: {
    title: 'El paralelo cumple el plazo en 69% de las corridas, pero el presupuesto solo en 5%',
    sub: 'Rango de cada plan: el punto lleno es lo típico (P50) y el hueco lo prudente (P90). Caso ilustrativo, 6.000 corridas por plan.',
    days: 'Duración (días)',
    cost: 'Costo total (USD)',
    target: 'Meta',
    line: 'línea punteada',
    typical: 'Típico (P50)',
    prudent: 'Prudente (P90)',
    meets: 'cumple la meta',
    both: 'Ambas metas a la vez',
    runs: 'corridas',
    note: 'Fuente: simulación Monte Carlo con estimaciones supuestas (distribuciones PERT) de un caso ilustrativo; no son datos observados. Los intervalos de 95% reflejan solo el ruido de la simulación (6.000 corridas por plan), no errores en los supuestos. Línea base: metas de 100 días y $20.000 con el plan secuencial como referencia. Valorar un día de retraso es decisión de quien decide: el paralelo cuesta cerca de $280 por día ganado.',
  },
  en: {
    title: 'The parallel plan meets the deadline in 69% of runs, but the budget in only 5%',
    sub: 'Range of each plan: the filled dot is the typical value (P50) and the hollow one the prudent value (P90). Illustrative case, 6,000 runs per plan.',
    days: 'Duration (days)',
    cost: 'Total cost (USD)',
    target: 'Target',
    line: 'dashed line',
    typical: 'Typical (P50)',
    prudent: 'Prudent (P90)',
    meets: 'meets the target',
    both: 'Both targets at once',
    runs: 'runs',
    note: 'Source: Monte Carlo simulation with assumed estimates (PERT distributions) from an illustrative case; these are not observed data. The 95% intervals reflect simulation noise only (6,000 runs per plan), not errors in the assumptions. Baseline: targets of 100 days and $20,000 with the sequential plan as the reference. Valuing a day of delay is up to the decision maker: the parallel plan costs about $280 per day gained.',
  },
};
