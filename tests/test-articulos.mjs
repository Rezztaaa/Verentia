import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {references} from '../src/lib/bibliografia.mjs';
const slugs=['desintegracion-radiactiva','bethe-weizsaecker','ferromagnetismo','semiconductores','oscilador-armonico'];
const read=(path)=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
for(const slug of slugs){
 const md=read(`src/content/articulos/${slug}.md`);
 assert.match(md,/^draft: false$/m);
 const keys=[...md.matchAll(/^  - ([\w-]+)$/gm)].map(m=>m[1]);
 assert.ok(keys.length); references(keys);
 const ids=[...md.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
 assert.equal(new Set(ids).size,ids.length);
 for(let i=1;i<=keys.length;i++) assert.ok(md.includes(`id="cite-${i}"`)&&md.includes(`href="#ref-${i}"`));
 assert.ok(md.includes('data-tex='));
 for(const [,id] of md.matchAll(/href="#(eq-[^"]+)"/g)) assert.ok(ids.includes(id));
 if(process.argv.includes('--dist')){
  const html=read(`dist/${slug}.html`), library=read('dist/articulos.html');
  assert.ok(html.includes('scientific-reading')&&html.includes('bibliografia'));
  assert.ok(library.includes(`/${slug}.html`));
  for(const [,id] of md.matchAll(/\/laboratorio\.html#([\w-]+)/g)) assert.ok(read('dist/laboratorio.html').includes(`id="${id}"`));
  for(let i=1;i<=keys.length;i++) assert.ok(html.includes(`id="ref-${i}"`));
 }
 console.log(`${slug}: correcto`);
}
console.log(process.argv.includes('--dist')?'Validación de fuentes y archivos compilados superada.':'Validación de fuentes superada; compilación pendiente.');
