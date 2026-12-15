import {rankItems} from './radar-ranking.mjs';
import {discipline,validItems,filterItems} from './radar-filters.mjs';
import {editorialFor,metadataNote} from './radar-editorial.mjs';
(async()=>{
 const $=id=>document.getElementById(id),status=$('radar-status'),list=$('radar-items'),form=$('radar-filters');if(!status||!list||!form)return;
 try{const response=await fetch('/api/radar');if(!response.ok)throw Error('HTTP');const data=await response.json();if(!Array.isArray(data.items))throw Error('Formato');
 if(!data.updatedAt){status.textContent='Pendiente de la primera sincronización automática.';return;}
 const updated=new Date(data.updatedAt);if(!Number.isFinite(+updated))throw Error('Fecha');let editorial=[];
 try { const r=await fetch('/radar-editorial.json');if(r.ok)editorial=await r.json(); } catch { /* Optional editorial layer must not block radar. */ }
 const items=validItems(data.items).map(i=>({...i,editorial:editorialFor(i,editorial)}));
 status.textContent=`Última sincronización: ${updated.toLocaleString('es-ES')}${Date.now()-+updated>12*3600000?' (catálogo desactualizado)':''}. ${items.length} referencias.`;
 if(Array.isArray(data.status)&&data.status.some(x=>!x.ok))status.textContent+=' Algunas consultas no respondieron; pueden conservarse entradas anteriores.';
 for(const [id,values] of [['radar-source',items.map(i=>i.source??'Crossref')],['radar-topic',items.map(i=>discipline(i.topic))]]){for(const value of [...new Set(values)].sort((a,b)=>a.localeCompare(b,'es'))){const o=document.createElement('option');o.value=value;o.textContent=value;$(id).append(o);}}
 function render(){let filtered=filterItems(items,{source:$('radar-source').value,topic:$('radar-topic').value,days:$('radar-days').value,query:$('radar-query').value,sort:$('radar-sort').value});const ranked=$('radar-sort').value==='interest';const scores=new Map();if(ranked){const ranking=rankItems(filtered);filtered=ranking.map(x=>x.item);for(const x of ranking)scores.set(x.item,x.rating.score);}list.replaceChildren();$('radar-count').textContent=`${filtered.length} de ${items.length} referencias.`;if(!filtered.length){const p=document.createElement('p');p.textContent='No hay referencias que coincidan con los filtros.';list.append(p);}
 for(const item of filtered){const card=document.createElement('article');card.className='news-card';if(ranked){const p=document.createElement('p');p.textContent=`Interés temático estimado: ${scores.get(item)}/100`;card.append(p);}
 for(const [tag,value] of [['p',[item.source||'Crossref',item.kind==='preprint'?'Preprint (revisión no confirmada)':item.kind==='institutional'?'Comunicación institucional':'Artículo de revista (revisión no verificada)',discipline(item.topic)].join(' · ')],['h3',item.editorial?.titleEs||item.title],['p',item.editorial?.titleEs?'Título original: '+item.title:''],['p',[item.date,item.journal].filter(Boolean).join(' · ')],['p',Array.isArray(item.authors)?item.authors.join(', '):'']]){if(!value)continue;const e=document.createElement(tag);e.textContent=value;card.append(e);}
 const context=document.createElement('p');context.textContent=metadataNote(item,discipline);card.append(context);
 if(item.editorial?.summaryEs){const h=document.createElement('h4');h.textContent='Resumen propio de Axiomera';const p=document.createElement('p');p.textContent=item.editorial.summaryEs;card.append(h,p);}
 if(item.editorial?.limitationsEs){const h=document.createElement('h4');h.textContent='Limitaciones';const p=document.createElement('p');p.textContent=item.editorial.limitationsEs;card.append(h,p);}
 const a=document.createElement('a');a.href=item.url;a.rel='external noreferrer';a.textContent='Consultar fuente original';card.append(a);list.append(card);}}
 form.hidden=false;form.addEventListener('submit',e=>e.preventDefault());form.addEventListener('input',render);form.addEventListener('change',render);form.addEventListener('reset',()=>queueMicrotask(render));render();
 }catch{status.textContent='Radar no disponible. La selección editorial sigue accesible.';form.hidden=true;list.replaceChildren();}
})();
