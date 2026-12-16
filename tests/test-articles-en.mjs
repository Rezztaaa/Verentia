import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {config,library,spanishArticle,spanishProp,base,sitemap,auditor,home} from '../scripts/install-articles-en.mjs';
const ids=['ondas','bethe-weizsaecker','desintegracion-radiactiva','ferromagnetismo','oscilador-armonico','semiconductores'];
const read=(lang,id)=>readFileSync(`src/content/${lang}/${id}.md`,'utf8');
const math=s=>[...s.matchAll(/data-tex="([^"]+)"/g)].map(m=>m[1].replace(/\\text\{(?:impares|impar)\}/g,'\\text{odd}').replace(/\\text\{pares\}/g,'\\text{even}'));
const refs=s=>s.split('---')[1].match(/^  - .+$/gm);
const anchors=s=>[...s.matchAll(/id="(?:eq-|cite-|fig-)[^"]+"/g)].map(m=>m[0]);
let count=0;function check(a,b){assert.deepEqual(a,b);count++;}
check(readdirSync('src/content/articulos-en').filter(x=>x.endsWith('.md')).sort(),ids.map(x=>x+'.md').sort());
for(const id of ids){const es=read('articulos',id),en=read('articulos-en',id);check(math(en),math(es));check(refs(en),refs(es));check(anchors(en),anchors(es));check(/^draft: false$/m.test(en),true);check([...en.matchAll(/\/en\/articles\/([a-z0-9-]+)\//g)].every(m=>ids.includes(m[1])),true);check(en.includes('## Connections with other areas of physics'),true);}
const fixtures=[[config,'export const collections={articulos};'],[library,`const entries=libraryEntries(await getCollection('articulos'));\nEnglish article descriptions are available below. Full articles are currently in Spanish.\nhreflang="es">Read article (Spanish) ↗`],[spanishArticle,'const {entry}=Astro.props;\n<a class="back" href="/articulos.html">← Biblioteca</a>'],[spanishProp,'path={`/${entry.id}.html`}'],[base,'</head>'],[sitemap,'...entries.map(e=>`/${e.id}.html`)'],[auditor,'/^\\/(?:en\\/(?:library\\/)?|[a-z0-9-]+\\.html)?$/'],[home,'The library now has English article descriptions. Full articles and other resources are currently available in Spanish.']];
for(const [fn,s] of fixtures){const a=fn(s);check(a!==s,true);check(fn(a),a);}
console.log(`English articles: ${count} assertions passed`);
