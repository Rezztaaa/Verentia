const topics={'nuclear physics':'Física nuclear','materials science':'Materiales',magnetism:'Magnetismo',semiconductors:'Semiconductores','quantum physics':'Física cuántica',astrophysics:'Astrofísica'};
export const discipline = x => topics[x] ?? x ?? 'Sin clasificar';
const fold = x => String(x??'').normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
const hosts={Crossref:['doi.org'],arXiv:['arxiv.org','www.arxiv.org'],CERN:['home.cern','www.home.cern'],NASA:['nasa.gov','www.nasa.gov','science.nasa.gov']};
export function validItems(items){return items.filter(i=>{try{const u=new URL(i.url),d=new Date(i.date);return typeof i.title==='string'&&i.title.trim()&&typeof i.date==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(i.date)&&Number.isFinite(+d)&&d.toISOString().slice(0,10)===i.date&&u.protocol==='https:'&&!u.username&&!u.password&&!u.port&&hosts[i.source??'Crossref']?.includes(u.hostname);}catch{return false;}});}
export function filterItems(items,{source='',topic='',days='',query='',sort='newest'}={},now=new Date()){
 const end=now.toISOString().slice(0,10),start=days?new Date(+now-(Number(days)-1)*86400000).toISOString().slice(0,10):'';
 const words=fold(query).trim().split(/\s+/).filter(Boolean);
 return items.filter(i=>(!source||(i.source??'Crossref')===source)&&(!topic||discipline(i.topic)===topic)&&i.date<=end&&(!start||i.date>=start)&&words.every(w=>fold([i.title,i.editorial?.titleEs,i.editorial?.summaryEs,i.doi,i.journal,discipline(i.topic),...(Array.isArray(i.authors)?i.authors:[])].join(' ')).includes(w))).sort((a,b)=>(sort==='oldest'?a.date.localeCompare(b.date):b.date.localeCompare(a.date))||a.title.localeCompare(b.title));
}
