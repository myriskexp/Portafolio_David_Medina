import { defineConfig } from 'astro/config';

// Sitio de proyecto en GitHub Pages:
// https://myriskexp.github.io/Portafolio_David_Medina/
export default defineConfig({
  site: 'https://myriskexp.github.io',
  base: '/Portafolio_David_Medina',
  trailingSlash: 'always',
  output: 'static',
});
