import assert from 'node:assert/strict';
import {experiments,normalize,matches} from '../public/busqueda.mjs';
import {readFileSync} from 'node:fs';
assert.equal(experiments.length,8);
assert.equal(new Set(experiments.map(e=>e.url)).size,8);
assert.equal(normalize('  Física — NÚCLEAR '),'fisica nuclear');
assert.ok(matches('Energía de enlace','Artículo','ENLACE energia'));
assert.ok(matches('Bethe-Weizsäcker','Experimento','bethe weizsacker'));
assert.ok(!matches('Física nuclear','Experimento','nuclear','Vídeo'));
assert.ok(!matches('Oscilador','Experimento','neutrones'));
assert.ok(matches('Oscilador','Experimento',''));
if(process.argv.includes('--dist')){
 const html=readFileSync('dist/buscar.html','utf8');
 const lab=readFileSync('dist/laboratorio.html','utf8');
 for(const e of experiments){assert.ok(html.includes(e.url),e.url);assert.ok(lab.includes(`id="${e.url.split('#')[1]}"`),e.url);}
 assert.ok(readFileSync('dist/index.html','utf8').includes('/buscar.html'));
 assert.ok(readFileSync('dist/sitemap.xml','utf8').includes('/buscar.html'));
 for(const f of ['busqueda.mjs','busqueda-ui.mjs','busqueda.css'])readFileSync(`dist/${f}`);
}
console.log('Pruebas de búsqueda correctas');
const {relevance}=await import('../public/busqueda.mjs');
const sample={title:'Energía nuclear',category:'Física nuclear',description:'Enlace',body:'La interacción fuerte y la semivida',type:'Artículo',level:'intermedio'};
assert.equal(relevance(sample,'ENERGÍA'),12);
assert.equal(relevance(sample,'semivida'),1);
assert.equal(relevance(sample,'energía semivida'),13);
assert.equal(relevance(sample,'energía inexistente'),-1);
assert.equal(relevance(sample,'energía energía'),12);
assert.equal(relevance(sample,'',{type:'Experimento'}),-1);
assert.equal(relevance(sample,'',{category:'Mecánica'}),-1);
assert.equal(relevance(sample,'',{level:'avanzado'}),-1);
assert.equal(relevance(sample,'',{level:'intermedio'}),0);
assert.equal(relevance(experiments[0],'',{level:'intermedio'}),-1);
assert.ok(relevance(sample,'nuclear')>relevance({body:'nuclear'},'nuclear'));
if(process.argv.includes('--dist')){const html=readFileSync('dist/buscar.html','utf8');for(const id of ['search-category','search-level','search-reset'])assert.ok(html.includes(`id="${id}"`));assert.ok(html.includes('data-body='));}
console.log('11 comprobaciones adicionales de relevancia y filtros superadas');
