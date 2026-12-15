const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname,'../dist');
const read = name => fs.readFileSync(path.join(root,name),'utf8');
const home = read('index.html');
const lab = read('laboratorio.html');
const library = read('articulos.html');
for (const page of ['enlaces.html','contacto.html','ondas.html','sitemap.xml','biblioteca-editorial.css','site.js','config.js']) read(page);
for (const id of ['ondas','radiactividad','oscilador','estadistica','cadenas','masas','mapa-nuclear','separacion']) {
  assert.ok(new RegExp(`\\bid=["']${id}["']`).test(lab),`Falta experimento ${id}`);
  assert.ok(home.includes(`/laboratorio.html#${id}`),`Falta enlace de portada ${id}`);
}
for (const match of lab.matchAll(/<script\b[^>]*\bsrc=["']([^"']+)["']/g)) {
  const src = match[1];
  if (!/^(?:https?:|\/\/)/.test(src)) read(src.replace(/^\//,''));
}
for(const href of ['/laboratorio.html','/enlaces.html','/ondas.html']) assert.ok(library.includes(href),`Falta enlace ${href} en biblioteca`);
const config = read('config.js');
for(const value of ['https://www.youtube.com/channel/UCFlB254wGYcIIf2rkfzN7Rw','https://www.instagram.com/axiomera__/','axiomera11@gmail.com']) assert.ok(config.includes(value),`Falta configuración ${value}`);
console.log('Publicación: archivos, ocho experimentos, enlaces y configuración social verificados. No sustituye a pruebas de navegador.');
