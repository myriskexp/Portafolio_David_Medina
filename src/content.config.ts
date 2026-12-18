import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';

/* Las fichas viven solo en content/{es,en}/*.md; el diseño las lee de ahí. */
const fichas = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './content' }),
});

export const collections = { fichas };
