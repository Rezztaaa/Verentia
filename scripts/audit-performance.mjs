import {readdirSync,statSync,readFileSync} from 'node:fs';
import {resolve,relative} from 'node:path';
import {gzipSync} from 'node:zlib';
import {pathToFileURL} from 'node:url';
export function audit(root){
 root=resolve(root); const files=[];
 function walk(dir){for(const e of readdirSync(dir,{withFileTypes:true})){const p=resolve(dir,e.name);if(e.isDirectory())walk(p);else if(e.isFile())files.push(p);}}
 walk(root);
 const assets=files.map(p=>({file:relative(root,p).replaceAll('\\','/'),bytes:statSync(p).size,...(/\.(html|css|m?js|svg|json|xml)$/i.test(p)?{gzip:gzipSync(readFileSync(p)).length}:{})})).sort((a,b)=>b.bytes-a.bytes||a.file.localeCompare(b.file));
 const pages=files.filter(p=>p.endsWith('.html')).map(p=>{const html=readFileSync(p,'utf8');const imgs=[...html.matchAll(/<img\b[^>]*>/gi)].map(m=>m[0]);return {file:relative(root,p),images:imgs.length,missingDimensions:imgs.filter(t=>!(/\bwidth\s*=/.test(t)&&/\bheight\s*=/.test(t))).length};});
 return {totalBytes:assets.reduce((s,a)=>s+a.bytes,0),assets,pages};
}
if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url){const r=audit(process.argv[2]||'dist');console.log(`Archivos: ${r.assets.length}; bytes: ${r.totalBytes}; HTML: ${r.pages.length}`);console.table(r.assets.slice(0,15));console.table(r.pages.filter(p=>p.missingDimensions));console.log('Gzip estimado local; no equivale a transferencia real. Dimensiones ausentes: revisar CSS/aspect-ratio antes de modificar.');}
