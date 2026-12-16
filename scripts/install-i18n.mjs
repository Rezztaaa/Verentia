import {readFileSync,writeFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import path from 'node:path';
function insert(s,anchor,addition){if(s.includes(addition))return s;if(s.split(anchor).length!==2)throw Error('Ancla no única: '+anchor);return s.replace(anchor,addition+'\n'+anchor);}
export function homepage(s){
 s=insert(s,'</head>',`<link rel="alternate" hreflang="es" href={new URL('/', Astro.site).href} />\n<link rel="alternate" hreflang="en" href={new URL('/en/', Astro.site).href} />\n<link rel="alternate" hreflang="x-default" href={new URL('/', Astro.site).href} />`);
 return insert(s,'</nav>','<a href="/en/" hreflang="en" lang="en">English</a>');
}
export function sitemap(s){if(s.includes("'/en/'"))return s;if(!s.includes("paths=['/',"))throw Error('Ancla sitemap no encontrada');return s.replace("paths=['/',","paths=['/','/en/',");}
export function auditor(s){
 const old="if(!/^es(?:-|$)/i.test(attr(tags(html,'html')[0]??'','lang')??''))";
 const next="if(!(new URL(url).pathname.startsWith('/en/') ? /^en(?:-|$)/i : /^es(?:-|$)/i).test(attr(tags(html,'html')[0]??'','lang')??''))";
 if(!s.includes(next)){if(!s.includes(old))throw Error('Ancla idioma auditor no encontrada');s=s.replace(old,next).replace("'Idioma español no declarado'","'Idioma esperado no declarado'");}
 const oldRoute="/^\\/(?:[a-z0-9-]+\\.html)?$/";const newRoute="/^\\/(?:en\\/|[a-z0-9-]+\\.html)?$/";
 if(!s.includes(newRoute)){if(!s.includes(oldRoute))throw Error('Ancla ruta auditor no encontrada');s=s.replace(oldRoute,newRoute);}
 const oldFile="u.pathname==='/'?'index.html':u.pathname.slice(1)";const newFile="u.pathname.endsWith('/')?u.pathname.slice(1)+'index.html':u.pathname.slice(1)";
 if(!s.includes(newFile)){if(!s.includes(oldFile))throw Error('Ancla archivo auditor no encontrada');s=s.replace(oldFile,newFile);}
 return s;
}
if(process.argv[1]&&import.meta.url===pathToFileURL(path.resolve(process.argv[1])).href){
 const changes=[['src/pages/index.astro',homepage],['src/pages/sitemap.xml.ts',sitemap],['scripts/audit-seo.mjs',auditor]].map(([f,fn])=>{const before=readFileSync(f,'utf8');return [f,before,fn(before)];});
 for(const [f,b,a] of changes)if(a!==b){console.log(process.argv.includes('--apply')?'Actualizado:':'Previsto:',f);if(process.argv.includes('--apply'))writeFileSync(f,a);}
 console.log('Revisión de anclas completa.');
}
