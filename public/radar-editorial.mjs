// Editorial entries are opt-in, exact-match and never inferred from metadata.
export function editorialFor(item, entries) {
 if (!Array.isArray(entries)) return null;
 const entry=entries.find(e=>e&&e.url===item.url&&e.originalTitle===item.title&&e.reviewed===true);
 if(!entry) return null;
 const text=(x,max)=>typeof x==='string'&&x.trim()&&x.length<=max?x.trim():'';
 const titleEs=entry.translationAuthorized===true?text(entry.titleEs,500):'';
 const summaryEs=text(entry.summaryEs,1800);
 const limitationsEs=text(entry.limitationsEs,1200);
 return titleEs||summaryEs||limitationsEs?{titleEs,summaryEs,limitationsEs}:null;
}
export function metadataNote(item, discipline) {
 const kind=item.kind==='preprint'?'Preprint; revisión por pares no confirmada.':item.kind==='institutional'?'Comunicación institucional; no equivale a un artículo revisado por pares.':'Referencia de revista; revisión por pares no verificada.';
 return `Área asignada por el radar: ${discipline(item.topic)}. ${kind} Los resultados y métodos deben consultarse en la fuente original.`;
}
