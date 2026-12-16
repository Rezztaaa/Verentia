import assert from 'node:assert/strict';
import {mkdtempSync,writeFileSync,mkdirSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {audit} from '../scripts/audit-performance.mjs';
const d=mkdtempSync(join(tmpdir(),'ax-perf-'));
try{mkdirSync(join(d,'assets'));const html='<img src="a.png" width="10" height="10"><img src="b.png">';writeFileSync(join(d,'index.html'),html);writeFileSync(join(d,'assets','a.png'),Buffer.alloc(100));const r=audit(d);assert.equal(r.assets.length,2);assert.equal(r.totalBytes,100+Buffer.byteLength(html));assert.equal(r.assets[0].file,'assets/a.png');assert.equal(r.pages.length,1);assert.equal(r.pages[0].images,2);assert.equal(r.pages[0].missingDimensions,1);assert.ok(r.assets.find(a=>a.file==='index.html').gzip>0);assert.equal(r.assets[0].gzip,undefined);console.log('8 aserciones superadas');}finally{rmSync(d,{recursive:true,force:true});}
