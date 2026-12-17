import type { Lang } from './home';

export type PageKey = 'home' | 'about' | 'portfolio';

/* Ruta de cada página por idioma (relativa a la base del sitio). */
export const routes: Record<PageKey, Record<Lang, string>> = {
  home: { es: 'es/', en: 'en/' },
  about: { es: 'es/sobre-mi/', en: 'en/about/' },
  portfolio: { es: 'es/portafolio/', en: 'en/portfolio/' },
};

export const nav: Record<Lang, { about: string; portfolio: string; menu: string }> = {
  es: { about: 'Sobre mí', portfolio: 'Portafolio', menu: 'Navegación principal' },
  en: { about: 'About me', portfolio: 'Portfolio', menu: 'Main navigation' },
};

export const pageText: Record<Lang, Record<'about' | 'portfolio', { title: string; todo: string }>> = {
  es: {
    about: { title: 'Sobre mí', todo: '[Contenido pendiente: se define con David, sin transcribir el CV]' },
    portfolio: { title: 'Portafolio', todo: '[Pendiente: agrupación de proyectos por producto]' },
  },
  en: {
    about: { title: 'About me', todo: '[Content pending: to be defined with David, without transcribing the CV]' },
    portfolio: { title: 'Portfolio', todo: '[Pending: projects grouped by product]' },
  },
};
