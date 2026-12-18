import type { Lang } from './home';

/* Biografía aprobada por David (17-dic-2026): sin empresas, clientes ni cifras. */
export const bio: Record<Lang, string[]> = {
  es: [
    'David Medina es profesional de riesgos empresariales y cuantitativos, radicado en Bogotá. Ha gestionado riesgo en aviación comercial, servicios de seguridad y organizaciones internacionales, y convierte datos de riesgo en decisiones para juntas directivas. Cuantifica la incertidumbre con simulación Monte Carlo y modelos financieros en Excel y Python, y lidera continuidad del negocio, control interno y transformación digital. Cuenta con las certificaciones PMI-RMP® y ABCP, y el certificado de ciencia de datos de IBM.',
  ],
  en: [
    'David Medina is an enterprise and quantitative risk professional based in Bogotá. He has managed risk in commercial aviation, security services and international organizations, turning risk data into board-level decisions. He quantifies uncertainty with Monte Carlo simulation and financial models in Excel and Python, and leads business continuity, internal control and digital transformation. He holds the PMI-RMP® and ABCP certifications and the IBM Data Science Professional Certificate.',
  ],
};

export const portrait: Record<Lang, string> = {
  es: 'Retrato de David Medina',
  en: 'Portrait of David Medina',
};
