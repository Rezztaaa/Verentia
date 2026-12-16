import {readFileSync,existsSync,statSync} from 'node:fs';
import {resolve,join} from 'node:path';
import {pathToFileURL} from 'node:url';
const origin='https://axiomera.onescience76.workers.dev';
const slugs=['ondas','bethe-weizsaecker','desintegracion-radiactiva','ferromagnetismo','oscilador-armonico','semiconductores'];
export const pairs=[['/','/en/'],['/articulos.html','/en/library/'],['/laboratorio.html','/en/lab/'],...slugs.map(s=>[`/${s}.html`,`/en/articles/${s}/`])];
export const expected=[...pairs.flat(),'/buscar.html','/en/search/','/actualidad.html','/en/radar/'];
const attrs=tag=>Object.fromEntries([...tag.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g)].map(m=>[m[1].toLowerCase(),m[2]??m[3]??m[4]]));
// Consume complete tags including quoted attributes; never search inside data-body.
function markup(html){
 const tokens=/<!--[\s\S]*?-->|<![^>]*>|<\/?([a-z][\w:-]*)\b(?:"[^"]*"|'[^']*'|[^'"<>])*>/gi;
 const result=[];let m;
 while((m=tokens.exec(html))){
  if(!m[1]||m[0].startsWith('</'))continue;
  const name=m[1].toLowerCase();result.push({name,attributes:attrs(m[0])});
  if(['script','style','textarea','title','xmp','iframe','noembed','noframes'].includes(name)){
   const close=new RegExp('</'+name+'\\s*>','gi');close.lastIndex=tokens.lastIndex;const end=close.exec(html);tokens.lastIndex=end?close.lastIndex:html.length;
  }
 }
 return result;
}
const tags=(html,name)=>markup(html).filter(t=>name==='[a-z][\\w-]*'||t.name===name).map(t=>t.attributes);
export function inspect(read,has,base=origin){const errors=[],warnings=[],pages=new Map();const err=(p,m)=>errors.push(`${p}: ${m}`);const warn=(p,m)=>warnings.push(`${p}: ${m}`);const file=p=>p.endsWith('/')?p.slice(1)+'index.html':p.slice(1);const url=(v,p)=>{try{return new URL(v,base+p)}catch{return null}};
 const xml=read('sitemap.xml');if(xml===null)err('sitemap.xml','missing');const locs=new Set([...((xml??'').matchAll(/<loc>\s*([^<]+)\s*<\/loc>/g))].map(m=>m[1].trim()));
 for(const p of expected){const html=read(file(p));if(html===null){err(p,'missing HTML');continue}const lang=tags(html,'html')[0]?.lang??'';if(!new RegExp(p.startsWith('/en/')?'^en(?:-|$)':'^es(?:-|$)','i').test(lang))err(p,'incorrect language');const links=tags(html,'link');const canonical=links.filter(a=>a.rel==='canonical');if(canonical.length!==1||canonical[0].href!==base+p)err(p,'missing or incorrect canonical');if(!locs.has(base+p))err(p,'missing from sitemap');if(tags(html,'meta').some(a=>/^(robots|googlebot)$/i.test(a.name??'')&&/\bnoindex\b/i.test(a.content??'')))err(p,'noindex');if(!/<title\b[^>]*>\s*[^<\s]/i.test(html))err(p,'missing title');const alt=links.filter(a=>a.rel==='alternate'&&a.hreflang);pages.set(p,{alt,html});const ids=new Set(tags(html,'[a-z][\\w-]*').map(a=>a.id).filter(Boolean));for(const a of tags(html,'a')){if(!a.href||/^(mailto:|tel:|javascript:)/i.test(a.href))continue;const u=url(a.href.replaceAll('&amp;','&'),p);if(!u||u.origin!==base)continue;if(!has(file(u.pathname))&&!has(u.pathname.slice(1))&&!has(u.pathname.slice(1)+'/index.html'))err(p,'broken local link '+a.href);if(u.pathname===p&&u.hash){try{if(!ids.has(decodeURIComponent(u.hash.slice(1))))warn(p,'missing same-page fragment '+u.hash)}catch{warn(p,'invalid fragment '+u.hash)}}}const beacon=tags(html,'script').filter(a=>a.src?.includes('static.cloudflareinsights.com/beacon.min.js'));if(beacon.length!==1)warn(p,'analytics beacon count '+beacon.length);}
 for(const [es,en] of pairs)for(const p of [es,en]){const a=pages.get(p)?.alt;if(!a)continue;for(const [lang,target] of [['es',es],['en',en]])if(a.filter(x=>x.hreflang===lang&&x.href===base+target).length!==1)err(p,'missing/duplicate hreflang '+lang+' → '+target);}
 return {errors:[...new Set(errors)],warnings:[...new Set(warnings)],checked:pages.size};}
export function audit(dir='dist'){const root=resolve(dir);const has=f=>{const p=resolve(root,f);return p.startsWith(root+'/')||p.startsWith(root+'\\')?existsSync(p)&&statSync(p).isFile():false};return inspect(f=>has(f)?readFileSync(join(root,f),'utf8'):null,has);}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){const r=audit(process.argv[2]);console.log(`Pages checked: ${r.checked}/${expected.length}`);for(const x of r.errors)console.error('ERROR',x);for(const x of r.warnings)console.warn('WARNING',x);console.log(`${r.errors.length} errors; ${r.warnings.length} warnings`);process.exitCode=r.errors.length?1:0;}
