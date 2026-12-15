export const KEY='radar-v1';
const topics=['nuclear physics','materials science','magnetism','semiconductors','quantum physics','astrophysics'];
const clean=x=>typeof x==='string'?x.replace(/<[^>]*>/g,'').trim().slice(0,500):'';
export function normalize(item,topic){
 const doi=clean(item.DOI).toLowerCase(); const title=clean(item.title?.[0]);
 const p=item.published?.['date-parts']?.[0];
 if(!/^10\.\d{4,9}\/\S+$/.test(doi)||!title||!Array.isArray(p)||p.length!==3||!p.every(Number.isInteger)||p[0]<1900||p[0]>9999) return null;
 const date=`${p[0]}-${String(p[1]).padStart(2,'0')}-${String(p[2]).padStart(2,'0')}`;
 const parsed=new Date(date); if(!Number.isFinite(+parsed)||parsed.toISOString().slice(0,10)!==date)return null;
 return {doi,title,date,topic,journal:clean(item['container-title']?.[0]),authors:(Array.isArray(item.author)?item.author:[]).slice(0,5).map(a=>clean([a.given,a.family].filter(Boolean).join(' ')||a.name)).filter(Boolean),url:'https://doi.org/'+doi.split('/').map(encodeURIComponent).join('/')};
}
export async function collect(fetcher=fetch,now=new Date(),email=''){
 const end=now.toISOString().slice(0,10),start=new Date(+now-30*86400000).toISOString().slice(0,10); const map=new Map();
 for(const topic of topics){
  const u=new URL('https://api.crossref.org/works');
  u.search=new URLSearchParams({query:topic,filter:`type:journal-article,from-pub-date:${start},until-pub-date:${end}`,sort:'published',order:'desc',rows:'15',select:'DOI,title,published,container-title,author'}); if(email)u.searchParams.set('mailto',email);
  const r=await fetcher(u,{signal:AbortSignal.timeout(15000),headers:{Accept:'application/json'}}); if(!r.ok)throw Error(`Crossref HTTP ${r.status}`);
  const data=await r.json(); if(!Array.isArray(data.message?.items))throw Error('Respuesta inválida');
  for(const raw of data.message.items){const x=normalize(raw,topic);if(x&&x.date>=start&&x.date<=end&&!map.has(x.doi))map.set(x.doi,x);}
 }
 return {updatedAt:now.toISOString(),source:'Crossref',items:[...map.values()].sort((a,b)=>b.date.localeCompare(a.date)||a.doi.localeCompare(b.doi)).slice(0,50)};
}
export async function refresh(env,fetcher=fetch,now=new Date()){
 const data=await collect(fetcher,now,env.CROSSREF_MAILTO); if(!data.items.length)throw Error('Catálogo vacío; se conserva anterior'); await env.RADAR_KV.put(KEY,JSON.stringify(data));return data;
}
export default {
 async scheduled(_event,env,ctx){ctx.waitUntil(refresh(env));},
 async fetch(request,env){const u=new URL(request.url); if(u.pathname!=='/api/radar')return env.ASSETS.fetch(request);
 if(request.method!=='GET')return new Response('Method not allowed',{status:405,headers:{Allow:'GET'}});
 const data=await env.RADAR_KV.get(KEY); return new Response(data??JSON.stringify({updatedAt:null,items:[]}),{headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'public, max-age=300','X-Content-Type-Options':'nosniff'}});}
};
