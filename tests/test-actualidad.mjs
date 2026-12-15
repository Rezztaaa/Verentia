import assert from 'node:assert/strict';
import {publishedNews,news} from '../src/lib/actualidad.mjs';
import {readFileSync} from 'node:fs';
const sample={id:'prueba',draft:false,reviewed:true,title:'Prueba',category:'Física',summary:'Resumen',finding:'Resultado',limitations:'Límite',sourceName:'Fuente',sourceUrl:'https://example.org/paper',sourceDate:'2026-01-01',published:'2026-01-02',sourceType:'preprint'};
const run=a=>publishedNews(a,'2026-12-15');
assert.deepEqual(run(news),[]);
assert.equal(run([sample]).length,1);
assert.deepEqual(run([{id:'borrador',draft:true}]),[]);
assert.throws(()=>run([sample,sample]));
assert.throws(()=>run([{...sample,reviewed:false}]));
assert.throws(()=>run([{...sample,sourceUrl:'javascript:alert(1)'}]));
assert.throws(()=>run([{...sample,sourceDate:'2026-02-30'}]));
assert.throws(()=>run([{...sample,published:'2027-01-01'}]));
assert.throws(()=>run([{...sample,sourceDate:'2026-01-03'}]));
assert.throws(()=>run([{...sample,limitations:''}]));
assert.throws(()=>run([{...sample,sourceType:'rumor'}]));
assert.equal(run([sample,{...sample,id:'nueva',published:'2026-02-01'}])[0].id,'nueva');
console.log('12 comprobaciones editoriales de actualidad superadas');
if(process.argv.includes('--dist')){
 for(const path of ['dist/index.html','dist/sitemap.xml']) assert.ok(readFileSync(path,'utf8').includes('/actualidad.html'),path);
 const html=readFileSync('dist/actualidad.html','utf8');assert.ok(html.includes('Actualidad científica'));assert.ok(html.includes('En preparación') || run(news).length>0);
 console.log('4 comprobaciones de publicación superadas');
}
