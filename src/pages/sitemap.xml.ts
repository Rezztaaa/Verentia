import {getCollection} from 'astro:content';
import type {APIRoute} from 'astro';
export const GET:APIRoute=async ({site})=>{const entries=await getCollection('articulos',({data})=>!data.draft);const paths=['/','/articulos.html','/laboratorio.html','/enlaces.html','/contacto.html',...entries.map(e=>`/${e.id}.html`)];return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+paths.map(path=>`<url><loc>${new URL(path,site).href}</loc></url>`).join('')+'</urlset>',{headers:{'Content-Type':'application/xml'}});};
