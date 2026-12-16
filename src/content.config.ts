import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
const articulos=defineCollection({loader:glob({pattern:'*.md',base:'./src/content/articulos'}),schema:z.object({title:z.string(),description:z.string(),category:z.string(),published:z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),updated:z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),authors:z.array(z.string().trim().min(1)).optional(),level:z.enum(['introductorio','intermedio','avanzado']).optional(),references:z.array(z.string().min(1)).optional(),draft:z.boolean().default(true)})});
const articulosEn=defineCollection({loader:glob({pattern:'*.md',base:'./src/content/articulos-en'}),schema:z.object({title:z.string(),description:z.string(),category:z.string(),level:z.enum(['introductory','intermediate','advanced']),references:z.array(z.string()),draft:z.boolean().default(true)})});
export const collections={articulos,articulosEn};
