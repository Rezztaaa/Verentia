export const experiments = [
 ['ondas','Ondas armónicas','Física / Ondas','Amplitud, longitud de onda, frecuencia y propagación.'],
 ['radiactividad','Desintegración radiactiva','Física nuclear','Ley exponencial, actividad y semivida.'],
 ['oscilador','Oscilador masa–muelle','Mecánica','Movimiento armónico, periodo y energía.'],
 ['estadistica','Desintegraciones individuales','Física nuclear','Estadística nuclear y simulación estocástica.'],
 ['cadenas','Cadenas radiactivas','Física nuclear','Ecuaciones de Bateman y equilibrio radiactivo.'],
 ['masas','Bethe-Weizsäcker','Física nuclear','Fórmula semiempírica de masas y energía de enlace.'],
 ['mapa-nuclear','Mapa nuclear','Física nuclear','Núclidos y mínimos de masa isobáricos.'],
 ['separacion','Energías de separación','Física nuclear','Separación de protones y neutrones.']
].map(([id,title,category,description])=>({title,category,description,type:'Experimento',url:`/laboratorio.html#${id}`}));
export const normalize = s => String(s).normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
export function matches(text, type, query, filter='') {
 if(filter && type !== filter) return false;
 const haystack=normalize(text);
 return normalize(query).split(/\s+/).every(word=>haystack.includes(word));
}

// Todas las palabras deben aparecer; título > categoría > descripción > cuerpo.
export function relevance(entry, query, filters={}) {
 for (const key of ['type','category','level']) if(filters[key] && (entry[key] || '') !== filters[key]) return -1;
 const words=[...new Set(normalize(query).split(/\s+/).filter(Boolean))];
 const fields=['title','category','description','body'].map(k=>normalize(entry[k] ?? ''));
 let score=0;
 for(const word of words){
   const weights=[12,6,3,1];
   const best=Math.max(0,...fields.map((f,i)=>f.includes(word)?weights[i]:0));
   if(!best)return -1;
   score+=best;
 }
 return score;
}
