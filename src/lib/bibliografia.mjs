export const catalog = Object.freeze({
  'openstax-ondas-matematicas': {authors:'Ling, S. J., Sanny, J., & Moebs, W.', year:2016, title:'University Physics Volume 1', publisher:'OpenStax', section:'§ 16.2 Mathematics of Waves', url:'https://openstax.org/books/university-physics-volume-1/pages/16-2-mathematics-of-waves'},
  'openstax-ondas-viajeras': {authors:'Ling, S. J., Sanny, J., & Moebs, W.', year:2016, title:'University Physics Volume 1', publisher:'OpenStax', section:'§ 16.1 Traveling Waves', url:'https://openstax.org/books/university-physics-volume-1/pages/16-1-traveling-waves'},
  'openstax-decay': {authors:'Ling, S. J., Sanny, J., & Moebs, W.', year:2016, title:'University Physics Volume 3', publisher:'OpenStax', section:'§ 10.3 Radioactive Decay', url:'https://openstax.org/books/university-physics-volume-3/pages/10-3-radioactive-decay'},
  'openstax-binding': {authors:'Ling, S. J., Sanny, J., & Moebs, W.', year:2016, title:'University Physics Volume 3', publisher:'OpenStax', section:'§ 10.2 Nuclear Binding Energy', url:'https://openstax.org/books/university-physics-volume-3/pages/10-2-nuclear-binding-energy'},
  'openstax-magnetism': {authors:'Ling, S. J., Sanny, J., & Moebs, W.', year:2016, title:'University Physics Volume 2', publisher:'OpenStax', section:'§ 12.7 Magnetism in Matter', url:'https://openstax.org/books/university-physics-volume-2/pages/12-7-magnetism-in-matter'},
  'openstax-bands': {authors:'Ling, S. J., Sanny, J., & Moebs, W.', year:2016, title:'University Physics Volume 3', publisher:'OpenStax', section:'§ 9.5 Band Theory of Solids', url:'https://openstax.org/books/university-physics-volume-3/pages/9-5-band-theory-of-solids'},
  'openstax-doping': {authors:'Ling, S. J., Sanny, J., & Moebs, W.', year:2016, title:'University Physics Volume 3', publisher:'OpenStax', section:'§ 9.6 Semiconductors and Doping', url:'https://openstax.org/books/university-physics-volume-3/pages/9-6-semiconductors-and-doping'},
  'openstax-oscillator': {authors:'Ling, S. J., Sanny, J., & Moebs, W.', year:2016, title:'University Physics Volume 1', publisher:'OpenStax', section:'§ 15.1 Simple Harmonic Motion', url:'https://openstax.org/books/university-physics-volume-1/pages/15-1-simple-harmonic-motion'},
  'semf-model': {authors:'Wikipedia contributors', year:2026, title:'Semi-empirical mass formula', publisher:'Wikipedia', section:'Tabla de coeficientes (consulta 15-12-2026)', url:'https://en.wikipedia.org/wiki/Semi-empirical_mass_formula'}
});
export function references(keys=[]){
  if(new Set(keys).size!==keys.length) throw new Error('Referencias duplicadas');
  return keys.map(key=>{if(!Object.hasOwn(catalog,key)) throw new Error(`Referencia desconocida: ${key}`); return catalog[key];});
}
export function related(current, entries, limit=3){
  const norm=s=>s.trim().toLocaleLowerCase('es');
  const category=norm(current.data.category);
  return entries.filter(e=>e.id!==current.id&&!e.data.draft).map(e=>({e,score:norm(e.data.category)===category?2:norm(e.data.category).split('/')[0].trim()===category.split('/')[0].trim()?1:0})).filter(x=>x.score>0).sort((a,b)=>b.score-a.score||a.e.id.localeCompare(b.e.id,'es')).slice(0,limit).map(x=>x.e);
}
