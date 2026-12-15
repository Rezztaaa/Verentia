// Editorial interest heuristic, not a measure of scientific merit.
const fold = s => String(s ?? '').normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
const themes = /\b(nuclear|neutrino[s]?|detector[s]?|magnet\w*|semiconductor[s]?|quantum|cuantic\w*|material(?:es|s)?|astro\w*|particle[s]?|particula[s]?|fusion|fission|superconduct\w*)\b/gu;
const applications = /\b(energy|energia|sensor[s]?|imaging|battery|batteries|bateria[s]?|medical|medic\w*|technology|tecnolog\w*|device[s]?|dispositivo[s]?|radiation|radiacion)\b/gu;
export function scoreItem(item, now=new Date()) {
 const day=Date.parse(now.toISOString().slice(0,10));
 const parsed=new Date(item.date);
 if(typeof item.date!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(item.date)||!Number.isFinite(+parsed)||parsed.toISOString().slice(0,10)!==item.date)return null;
 const age=(day-+parsed)/86400000;
 if(!Number.isFinite(age)||age<0||age>30)return null;
 const title=fold(item.title);
 const topic=fold(item.topic);
 const topical=[...new Set((title+' '+topic).match(themes)??[])];
 const applied=[...new Set(title.match(applications)??[])];
 const relevance=Math.min(40,topical.length*20);
 const recency=Math.round(35*(1-age/30));
 const application=Math.min(25,applied.length*12.5);
 return {score:Math.round(relevance+recency+application),relevance,recency,application};
}
export function rankItems(items,now=new Date()){
 return items.map(item=>({item,rating:scoreItem(item,now)})).filter(x=>x.rating!==null).sort((a,b)=>b.rating.score-a.rating.score||b.item.date.localeCompare(a.item.date)||a.item.title.localeCompare(b.item.title)||a.item.url.localeCompare(b.item.url));
}
