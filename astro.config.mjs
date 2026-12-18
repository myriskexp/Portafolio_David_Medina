import { defineConfig } from 'astro/config';

// Sitio de proyecto en GitHub Pages:
// https://myriskexp.github.io/Portafolio_David_Medina/
export default defineConfig({
  site: 'https://myriskexp.github.io',
  base: '/Portafolio_David_Medina',
  trailingSlash: 'always',
  output: 'static',
  // El CSS va dentro de cada página: GitHub Pages guarda el HTML 10 minutos en caché y los archivos con hash
  // de un despliegue anterior desaparecen; un HTML viejo sin su CSS se vería sin estilos.
  build: { inlineStylesheets: 'always' },
});
