import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { links, install } from '../scripts/install-article-links.mjs';
const root=mkdtempSync(join(tmpdir(),'axiomera-links-'));
try {
 const dir=join(root,'src/content/articulos'); mkdirSync(dir,{recursive:true});
 const original='---\ntitle: Test\ndraft: false\n---\n\nTexto original.\n';
 for(const slug of Object.keys(links)) writeFileSync(join(dir,slug+'.md'),original);
 assert.equal(install(root).length,6);
 assert.equal(readFileSync(join(dir,'ondas.md'),'utf8'),original);
 assert.equal(install(root,true).length,6);
 for(const [slug,entries] of Object.entries(links)) {
   const text=readFileSync(join(dir,slug+'.md'),'utf8');
   assert.ok(text.startsWith(original));
   for(const [target] of entries) assert.ok(text.includes(`](/${target}.html)`));
 }
 assert.equal(install(root,true).length,0);
 writeFileSync(join(dir,'ondas.md'),original.replace('false','true'));
 assert.throws(()=>install(root,true),/no publicado/);
 writeFileSync(join(dir,'ondas.md'),original+'<!-- axiomera:enlaces-cientificos-v1 -->');
 assert.throws(()=>install(root,true),/Bloque existente modificado/);
 console.log('Pruebas de enlaces científicos superadas (18 aserciones).');
} finally {rmSync(root,{recursive:true,force:true});}
