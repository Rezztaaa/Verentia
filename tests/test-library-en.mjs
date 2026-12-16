import assert from 'node:assert/strict';
import {libraryEntries} from '../src/lib/library-en.mjs';
import {englishHome,spanishLibrary,baseLayout,sitemap,auditor,analytics} from '../scripts/install-library-en.mjs';
const ids=['ondas','bethe-weizsaecker','desintegracion-radiactiva','ferromagnetismo','oscilador-armonico','semiconductores'];
const rows=libraryEntries([...ids.map(id=>({id,data:{}})),{id:'draft',data:{draft:true}},{id:'nuevo',data:{title:'Nuevo',description:'Texto'}}]);
assert.equal(rows.length,7);assert.equal(rows.filter(x=>x.metadataLanguage==='en').length,6);assert.equal(rows.find(x=>x.id==='nuevo').title,'Nuevo');assert.equal(rows.find(x=>x.id==='nuevo').metadataLanguage,'es');assert.ok(rows.every(x=>x.articleLanguage==='es'));assert.ok(rows.every(x=>x.href===`/${x.id}.html`));assert.throws(()=>libraryEntries([{id:'../bad',data:{}}]));
const fixtures=[[englishHome,'<a href="/articulos.html">Explore the library (Spanish)</a><a href="/articulos.html">Scientific library</a>'],[spanishLibrary,'<div class="library">'],[baseLayout,'</head>'],[sitemap,"paths=['/','/en/', '/articulos.html']"],[auditor,'/^\\/(?:en\\/|[a-z0-9-]+\\.html)?$/']];
for(const [fn,s] of fixtures){const out=fn(s);assert.notEqual(out,s);assert.equal(fn(out),out);assert.throws(()=>fn('missing'));}
const snippet='<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon=\'{"token":"fake"}\'></script>';const out=analytics('</body>',snippet,snippet);assert.ok(out.includes('is:inline'));assert.equal(analytics(out,snippet,snippet),out);assert.equal(analytics('</body>','',''),'</body>');assert.throws(()=>analytics('</body>',snippet,snippet.replace('fake','other')));console.log('Library EN: 26 assertions passed');
