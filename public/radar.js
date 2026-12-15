(async()=>{
 const status=document.getElementById('radar-status'),list=document.getElementById('radar-items'); if(!status||!list)return;
 try{const response=await fetch('/api/radar');if(!response.ok)throw Error('HTTP');const data=await response.json();if(!Array.isArray(data.items))throw Error('Formato');
 if(!data.updatedAt){status.textContent='Pendiente de la primera sincronización automática.';return;}
 const updated=new Date(data.updatedAt);if(!Number.isFinite(+updated))throw Error('Fecha');status.textContent=`Última sincronización: ${updated.toLocaleString('es-ES')}${Date.now()-+updated>12*3600000?' (catálogo desactualizado)':''}. ${data.items.length} publicaciones.`;
 for(const item of data.items){const url=new URL(item.url);if(url.protocol!=='https:'||url.hostname!=='doi.org')continue;const card=document.createElement('article');card.className='news-card';
 for(const [tag,value] of [['p',item.topic],['h3',item.title],['p',[item.date,item.journal].filter(Boolean).join(' · ')],['p',Array.isArray(item.authors)?item.authors.join(', '):'']]){const e=document.createElement(tag);e.textContent=value;card.append(e);}
 const a=document.createElement('a');a.href=url.href;a.rel='external noreferrer';a.textContent='Consultar publicación original (DOI)';card.append(a);list.append(card);}
 }catch{status.textContent='Radar no disponible. La selección editorial sigue accesible.';}
})();
