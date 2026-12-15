// RSS 2.0 subset, no external dependencies; never interpret feed HTML as DOM.
export const feeds=[
 ...[['nucl-ex','Física nuclear'],['hep-ex','Física de partículas'],['cond-mat.mtrl-sci','Materiales'],['quant-ph','Física cuántica'],['astro-ph','Astrofísica']].map(([id,topic])=>({source:'arXiv',topic,url:'https://rss.arxiv.org/rss/'+id})),
 {source:'CERN',topic:'Física de partículas',url:'https://home.cern/feed/'},
 {source:'NASA',topic:'Exploración espacial',url:'https://www.nasa.gov/news-release/feed/'}
];
const decode=s=>s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g,'$1').replace(/<[^>]*>/g,'').replace(/&(?:amp|lt|gt|quot|apos|#\d+|#x[0-9a-f]+);/gi,e=>{const k=e.slice(1,-1); if(k[0]==='#'){const n=k[1].toLowerCase()==='x'?parseInt(k.slice(2),16):Number(k.slice(1));return n>0&&n<=0x10ffff?String.fromCodePoint(n):'';}return ({amp:'&',lt:'<',gt:'>',quot:'"',apos:"'"})[k]??e;}).replace(/\s+/g,' ').trim();
const field=(s,k)=>decode(s.match(new RegExp(`<${k}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${k}>`,'i'))?.[1]??'');
export function allowed(source,url){try{const u=new URL(url);return u.protocol==='https:'&&!u.username&&!u.password&&!u.port&&({arXiv:['arxiv.org','www.arxiv.org'],CERN:['home.cern','www.home.cern'],NASA:['www.nasa.gov','nasa.gov','science.nasa.gov'],Crossref:['doi.org']})[source]?.includes(u.hostname);}catch{return false;}}
export function parseFeed(xml,feed,now){if(!/<rss\b/i.test(xml)||!/<channel\b/i.test(xml))throw Error('RSS inválido');const start=new Date(+now-30*86400000).toISOString().slice(0,10),end=now.toISOString().slice(0,10);const items=[];
 for(const match of xml.matchAll(/<item(?:\s[^>]*)?>([\s\S]*?)<\/item>/gi)){const s=match[1],title=field(s,'title').slice(0,500);let url=field(s,'link').replace(/^http:\/\//,'https://');if(!title||!allowed(feed.source,url))continue;const d=new Date(field(s,'pubDate')||field(s,'dc:date'));if(!Number.isFinite(+d))continue;const date=d.toISOString().slice(0,10);if(date<start||date>end)continue;let id=url; if(feed.source==='arXiv'){const m=new URL(url).pathname.match(/^\/abs\/(.+?)(?:v\d+)?$/);if(!m)continue;id='arxiv:'+m[1];url='https://arxiv.org/abs/'+m[1];}else{const u=new URL(url);u.search='';u.hash='';url=u.href;id=url;}
 items.push({id,title,url,date,source:feed.source,topic:feed.topic,journal:feed.source,authors:[],kind:feed.source==='arXiv'?'preprint':'institutional'});}
 return items;
}
export async function collectFeed(feed,fetcher,now){const r=await fetcher(feed.url,{signal:AbortSignal.timeout(15000),headers:{Accept:'application/rss+xml, application/xml, text/xml'}});if(!r.ok)throw Error('HTTP '+r.status);const xml=await r.text();if(xml.length>3000000)throw Error('RSS demasiado grande');return parseFeed(xml,feed,now);}
