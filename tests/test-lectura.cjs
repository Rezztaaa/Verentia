const fs=require('node:fs');
const assert=require('node:assert/strict');
const path=require('node:path');
const root=path.resolve(__dirname,'../dist');
const html=fs.readFileSync(path.join(root,'ondas.html'),'utf8');
assert.ok(html.includes('scientific-reading'));
assert.ok(html.includes('lectura-cientifica.css'));
assert.ok(html.includes('reading-index'));
assert.equal((html.match(/\bdata-tex=/g)||[]).length,2);
assert.ok(html.includes('/laboratorio.html#ondas'));
assert.ok(html.includes('openstax.org'));
for(const [,href] of html.matchAll(/href="(#.*?)"/g)){
 const id=decodeURIComponent(href.slice(1));
 assert.ok(html.includes(`id="${id}"`)||html.includes(`id='${id}'`),`Ancla ausente: ${href}`);
}
console.log('Lectura: plantilla, índice, ecuaciones fuente, laboratorio y bibliografía presentes. Renderizado KaTeX pendiente de navegador.');

for (const id of ['eq-onda','eq-fase','ref-1','ref-2','cite-1','cite-2']) {
 assert.equal([...html.matchAll(/\bid=["']([^"']+)["']/g)].filter(m=>m[1]===id).length,1,`ID ausente o duplicado: ${id}`);
 assert.ok(html.includes(`href="#${id}"`),`Referencia ausente: ${id}`);
}
assert.equal((html.match(/\bdata-equation-ref=/g)||[]).length,2);
console.log('Referencias de ecuaciones y citas: anclas presentes. Numeración dinámica pendiente de navegador.');

assert.ok(html.includes('fig-perfil-onda'));
assert.ok(html.includes('href="#fig-perfil-onda"'));
assert.ok(html.includes('Nivel:') && html.includes('introductorio'));
assert.ok(fs.existsSync(path.join(root,'figuras/perfil-onda.svg')));
assert.ok(html.includes('figcaption'));
const library=fs.readFileSync(path.join(root,'articulos.html'),'utf8');
assert.ok(library.includes('introductorio'));
console.log('Figuras y nivel editorial: presentes en la compilación.');
