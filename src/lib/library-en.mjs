const metadata = {
 'ondas': ['How do waves propagate?', 'A disturbance can travel through space without each point of the medium traveling with it.', 'Physics / Waves'],
 'bethe-weizsaecker': ['The Bethe–Weizsäcker mass formula', 'Five contributions explain broad trends in nuclear binding energy.', 'Physics / Nuclear'],
 'desintegracion-radiactiva': ['The law of radioactive decay', 'From microscopic randomness to the exponential evolution of a nuclear population.', 'Physics / Nuclear'],
 'ferromagnetismo': ['The origin of ferromagnetism', 'Why some solids exhibit spontaneous magnetic ordering and how domains form.', 'Materials / Magnetism'],
 'oscilador-armonico': ['The harmonic oscillator', 'How a linear restoring force produces periodic motion and energy exchange.', 'Physics / Mechanics'],
 'semiconductores': ['How semiconductors work', 'Energy bands, charge carriers, and the control of conductivity through doping.', 'Materials / Electronics']
};
export function libraryEntries(entries) {
 return entries.filter(e=>!e.data.draft).map(e=>{
  const translated=Object.hasOwn(metadata,e.id)?metadata[e.id]:null;
  if(!/^[a-z0-9-]+$/.test(e.id)) throw new Error('Unsupported article ID: '+e.id);
  return {id:e.id,title:translated?.[0]??e.data.title,description:translated?.[1]??e.data.description,category:translated?.[2]??'Other articles',metadataLanguage:translated?'en':'es',href:`/${e.id}.html`,articleLanguage:'es'};
 }).sort((a,b)=>a.title.localeCompare(b.title,'en'));
}
