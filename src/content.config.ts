import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
const articulos=defineCollection({loader:glob({pattern:'*.md',base:'./src/content/articulos'}),schema:z.object({title:z.string(),description:z.string(),category:z.string(),draft:z.boolean().default(true)})});
export const collections={articulos};
