import {validItems, filterItems} from './radar-filters.mjs';
import {rankItems} from './radar-ranking.mjs';
const labels={'Física nuclear':'Nuclear physics','nuclear physics':'Nuclear physics','Materiales':'Materials science','materials science':'Materials science','Magnetismo':'Magnetism',magnetism:'Magnetism','Semiconductores':'Semiconductors',semiconductors:'Semiconductors','Física cuántica':'Quantum physics','quantum physics':'Quantum physics','Astrofísica':'Astrophysics',astrophysics:'Astrophysics','Física de partículas':'Particle physics','Exploración espacial':'Space exploration'};
export const topicLabel=t=>Object.hasOwn(labels,t)?labels[t]:'Unclassified';
export const kindLabel=k=>k==='preprint'?'Preprint (peer review unconfirmed)':k==='institutional'?'Institutional communication':'Journal article (peer review unverified)';
export function selectItems(raw,options={},now=new Date()){
 const {topic='',query='',sort='newest',source='',days=''}=options;
 const words=String(query).normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().trim().split(/\s+/).filter(Boolean);
 const fold=s=>String(s??'').normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
 const items=validItems(Array.isArray(raw)?raw:[]).filter(i=>(!topic||topicLabel(i.topic)===topic)&&words.every(w=>fold([i.title,i.doi,i.journal,i.topic,topicLabel(i.topic),...(Array.isArray(i.authors)?i.authors:[])].join(' ')).includes(w)));
 const filtered=filterItems(items,{source,days:['7','14','30'].includes(days)?days:'',sort},now);
 return sort==='interest'?rankItems(filtered,now).map(x=>({...x.item,score:x.rating.score})):filtered;
}
