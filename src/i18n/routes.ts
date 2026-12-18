import type { Lang } from './home';

export type PageKey = 'home' | 'about' | 'portfolio';

/* Ruta de cada página por idioma (relativa a la base del sitio). */
export const routes: Record<PageKey, Record<Lang, string>> = {
  home: { es: 'es/', en: 'en/' },
  about: { es: 'es/sobre-mi/', en: 'en/about/' },
  portfolio: { es: 'es/portafolio/', en: 'en/portfolio/' },
};

export const nav: Record<Lang, { home: string; about: string; portfolio: string; menu: string }> = {
  es: { home: 'Inicio', about: 'Sobre mí', portfolio: 'Portafolio', menu: 'Navegación principal' },
  en: { home: 'Home', about: 'About me', portfolio: 'Portfolio', menu: 'Main navigation' },
};

export const pageText: Record<Lang, Record<'about' | 'portfolio', { title: string; todo: string }>> = {
  es: {
    about: { title: 'Sobre mí', todo: '[Texto provisional: David lo reemplazará con su contenido]' },
    portfolio: { title: 'Portafolio', todo: '[Pendiente: agrupación de proyectos por producto]' },
  },
  en: {
    about: { title: 'About me', todo: '[Provisional text: David will replace it with his own content]' },
    portfolio: { title: 'Portfolio', todo: '[Pending: projects grouped by product]' },
  },
};
