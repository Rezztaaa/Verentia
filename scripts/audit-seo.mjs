import {readFile,readdir} from 'node:fs/promises';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
export const SITE='https://axiomera.onescience76.workers.dev';
const tags=(html,name)=>html.match(new RegExp(`<${name}\\b[^>]*>`, 'gi'))??[];
const attr=(tag,key)=>new RegExp(`(?:^|\\s)${key}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`,'i').exec(tag)?.slice(1).find(x=>x!==undefined);
export function inspect(html,url){
 const errors=[];const meta=tags(html,'meta');const links=tags(html,'link');
 const title=html.match(/<title\b[^>]*>([^<]+)<\/title>/i)?.[1]?.trim();
 const desc=meta.filter(t=>attr(t,'name')?.toLowerCase()==='description');
 const canonical=links.filter(t=>attr(t,'rel')?.toLowerCase()==='canonical');
 if(!title)errors.push('Título ausente');
 if(desc.length!==1||!attr(desc[0]??'','content')?.trim())errors.push('Descripción ausente o duplicada');
 if(canonical.length!==1||attr(canonical[0]??'','href')!==url)errors.push('Canonical incorrecta o duplicada');
 if(meta.some(t=>['robots','googlebot'].includes(attr(t,'name')?.toLowerCase())&&/noindex/i.test(attr(t,'content')??'')))errors.push('noindex en página del sitemap');
 if(!(new URL(url).pathname.startsWith('/en/') ? /^en(?:-|$)/i : /^es(?:-|$)/i).test(attr(tags(html,'html')[0]??'','lang')??''))errors.push('Idioma esperado no declarado');
 return {title,errors};
}
export async function audit(dir='dist'){
 const xml=await readFile(path.join(dir,'sitemap.xml'),'utf8');const robots=await readFile(path.join(dir,'robots.txt'),'utf8');
 const urls=[...xml.matchAll(/<loc>\s*([^<]+)\s*<\/loc>/g)].map(m=>m[1]);const errors=[];const titles=new Map();
 if(!urls.length)errors.push('Sitemap vacío');
 if(!robots.includes(`Sitemap: ${SITE}/sitemap.xml`))errors.push('robots.txt sin sitemap correcto');
 if(new Set(urls).size!==urls.length)errors.push('URLs duplicadas');
 for(const url of urls){try{const u=new URL(url);if(u.origin!==SITE||u.search||u.hash||!/^\/(?:en\/(?:library\/|lab\/|search\/|radar\/|articles\/[a-z0-9-]+\/)?|[a-z0-9-]+\.html)?$/.test(u.pathname))throw Error('URL inesperada');const file=u.pathname.endsWith('/')?u.pathname.slice(1)+'index.html':u.pathname.slice(1);const html=await readFile(path.join(dir,file),'utf8');const result=inspect(html,url);errors.push(...result.errors.map(e=>`${url}: ${e}`));if(result.title){if(titles.has(result.title))errors.push(`Título duplicado: ${url} y ${titles.get(result.title)}`);titles.set(result.title,url);}}catch(e){errors.push(`${url}: ${e.message}`);}}
 return {count:urls.length,errors};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(path.resolve(process.argv[1])).href){const r=await audit(process.argv[2]);console.log(`${r.count} URLs auditadas`);for(const e of r.errors)console.error(e);if(r.errors.length)process.exitCode=1;else console.log('SEO: comprobaciones superadas');}
