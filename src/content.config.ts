import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
const articulos=defineCollection({loader:glob({pattern:'*.md',base:'./src/content/articulos'}),schema:z.object({title:z.string(),description:z.string(),category:z.string(),published:z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),updated:z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),draft:z.boolean().default(true)})});
export const collections={articulos};
