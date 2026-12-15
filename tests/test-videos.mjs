import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {channel, videos, publishedVideos} from '../src/lib/videos.mjs';
const sample={id:'abcdefghijk',title:'Prueba',description:'Ejemplo de prueba',category:'Física',draft:false};
assert.deepEqual(publishedVideos([]),[]);
assert.equal(publishedVideos([sample])[0].url,'https://www.youtube.com/watch?v=abcdefghijk');
assert.deepEqual(publishedVideos([{...sample,draft:true}]),[]);
assert.throws(()=>publishedVideos([sample,sample]));
assert.throws(()=>publishedVideos([{...sample,id:'https://example.com'}]));
assert.throws(()=>publishedVideos([{...sample,title:' '} ]));
assert.throws(()=>publishedVideos([{...sample,draft:undefined}]));
assert.ok(readFileSync(new URL('../public/config.js',import.meta.url),'utf8').includes(channel),'Canal distinto de config.js');
publishedVideos(videos);
console.log('Catálogo: validación, borradores, duplicados y canal correctos.');
if(process.argv.includes('--dist')){
 const read=name=>readFileSync(new URL('../dist/'+name,import.meta.url),'utf8');
 const page=read('videos.html');
 assert.ok(page.includes(channel));
 assert.ok(!/<iframe\b/i.test(page));
 for(const name of ['/articulos.html','/laboratorio.html','/enlaces.html']) assert.ok(page.includes(name));
 assert.ok(read('index.html').includes('/videos.html'));
 assert.ok(read('sitemap.xml').includes('/videos.html'));
 read('videos-editorial.css');
 console.log('Publicación audiovisual: rutas y ausencia de iframe verificadas.');
}
