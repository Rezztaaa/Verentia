import assert from 'node:assert/strict';
import {inspect,expected,pairs} from '../scripts/audit-i18n.mjs';
const base='https://axiomera.onescience76.workers.dev', file=p=>p.endsWith('/')?p.slice(1)+'index.html':p.slice(1);
const fixture=()=>{const m=new Map();m.set('sitemap.xml','<urlset>'+expected.map(p=>`<url><loc>${base+p}</loc></url>`).join('')+'</urlset>');for(const p of expected){const pair=pairs.find(a=>a.includes(p));m.set(file(p),`<html lang="${p.startsWith('/en/')?'en':'es'}"><head><title>Test</title><link rel="canonical" href="${base+p}">${pair?pair.map((v,i)=>`<link rel="alternate" hreflang="${i?'en':'es'}" href="${base+v}">`).join(''):''}</head><body><a href="/en/">Home</a><script src="https://static.cloudflareinsights.com/beacon.min.js"></script></body></html>`)}return m};
const run=m=>inspect(f=>m.get(f)??null,f=>m.has(f));
let m=fixture();assert.equal(run(m).errors.length,0);assert.equal(run(m).warnings.length,0);assert.equal(run(m).checked,22);
for(const [edit,pattern] of [[s=>s.replace('lang="en"','lang="es"'),'incorrect language'],[s=>s.replace('rel="canonical"','rel="other"'),'canonical'],[s=>s.replace('hreflang="es"','hreflang="fr"'),'hreflang'],[s=>s.replace('</head>','<meta name="robots" content="noindex"></head>'),'noindex'],[s=>s.replace('href="/en/"','href="/missing/"'),'broken local link'],[s=>s.replace('<title>Test</title>',''),'missing title']]){m=fixture();m.set('en/index.html',edit(m.get('en/index.html')));assert.ok(run(m).errors.some(x=>x.includes(pattern)),pattern)}
m=fixture();m.delete('en/index.html');assert.ok(run(m).errors.some(x=>x.includes('missing HTML')));m=fixture();m.set('sitemap.xml','');assert.ok(run(m).errors.some(x=>x.includes('missing from sitemap')));m=fixture();m.set('en/index.html',m.get('en/index.html').replace('static.cloudflareinsights.com','example.com'));assert.ok(run(m).warnings.some(x=>x.includes('analytics')));console.log('12 assertions passed');

// Reproduce Astro search-index attributes containing escaped article markup.
m=fixture();m.set('en/index.html',m.get('en/index.html').replace('</body>', '<article data-body="Text <a href=&quot;#eq-masas&quot;>equation</a>"></article><script type="application/json">"<a href=/ghost/>"</script></body>'));assert.equal(run(m).errors.length,0);
m.set('en/index.html',m.get('en/index.html').replace('</body>','<a href="/really-missing/">Broken</a></body>'));assert.ok(run(m).errors.some(x=>x.includes('/really-missing/')));
console.log('2 additional regression assertions passed');
