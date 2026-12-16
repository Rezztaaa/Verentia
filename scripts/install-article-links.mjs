import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

export const links = Object.freeze({
  ondas: [['oscilador-armonico', 'La oscilación armónica permite entender el movimiento periódico local en muchas ondas. Consulta [el oscilador armónico](/oscilador-armonico.html).']],
  'oscilador-armonico': [['ondas', 'Las oscilaciones acopladas pueden transmitir perturbaciones. Explora [cómo se propaga una onda](/ondas.html).']],
  'desintegracion-radiactiva': [['bethe-weizsaecker', 'La estabilidad nuclear está relacionada con las diferencias de energía entre estados nucleares. Consulta [la fórmula de Bethe-Weizsäcker](/bethe-weizsaecker.html), que estima energías de enlace y no vidas medias.']],
  'bethe-weizsaecker': [['desintegracion-radiactiva', 'La energía disponible no determina por sí sola la velocidad de una desintegración. Estudia [la ley de desintegración radiactiva](/desintegracion-radiactiva.html) para conocer su evolución temporal.']],
  ferromagnetismo: [['semiconductores', 'La estructura electrónica es relevante tanto para el magnetismo como para el transporte eléctrico, aunque sus mecanismos son distintos. Consulta [cómo funcionan los semiconductores](/semiconductores.html).']],
  semiconductores: [['ferromagnetismo', 'Además del transporte de carga, los electrones intervienen en las propiedades magnéticas de los sólidos. Descubre [el origen del ferromagnetismo](/ferromagnetismo.html).']]
});
const start = '<!-- axiomera:enlaces-cientificos-v1 -->';
const end = '<!-- /axiomera:enlaces-cientificos-v1 -->';
export function plan(root) {
  const originals = new Map();
  for (const slug of Object.keys(links)) {
    const path = resolve(root, 'src/content/articulos', `${slug}.md`);
    const text = readFileSync(path, 'utf8');
    const front = text.match(/^\uFEFF?---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/)?.[1];
    if (!front || !/^draft:[ \t]*false[ \t]*\r?$/m.test(front)) throw new Error(`Artículo no publicado o formato desconocido: ${slug}`);
    originals.set(slug, {path,text});
  }
  const changes = [];
  for (const [slug, entries] of Object.entries(links)) {
    const {path,text} = originals.get(slug);
    for (const [target, paragraph] of entries) {
      if (!originals.has(target) || target === slug || !paragraph.includes(`](/${target}.html)`)) throw new Error(`Enlace inválido: ${slug} -> ${target}`);
    }
    const eol = text.includes('\r\n') ? '\r\n' : '\n';
    const block = [start, '', '## Conexiones con otras áreas de la física', '', ...entries.map(([,p])=>p), '', end].join(eol);
    if (text.includes(start) || text.includes(end)) {
      if (text.split(start).length !== 2 || text.split(end).length !== 2 || !text.includes(block)) throw new Error(`Bloque existente modificado: ${slug}. Revisar manualmente.`);
      continue;
    }
    if (entries.every(([target])=>text.includes(`](/${target}.html)`) || text.includes(`href="/${target}.html"`))) continue;
    changes.push({path, text: text.trimEnd()+eol+eol+block+eol});
  }
  return changes;
}
export function install(root, apply=false) {
  const changes = plan(root);
  for (const change of changes) {
    if (apply) writeFileSync(change.path, change.text, 'utf8');
  }
  return changes;
}
if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  try {
    const args = process.argv.slice(2);
    if (args.some(a=>a!=='--apply')) throw new Error('Único argumento admitido: --apply');
    const apply = args.includes('--apply');
    const changes = install(process.cwd(),apply);
    for (const {path} of changes) console.log(`${apply?'Actualizado':'Previsto'}: ${path}`);
    console.log(`${changes.length} archivos. ${apply?'Instalación finalizada.':'Vista previa: no se ha escrito ningún archivo.'}`);
  } catch (error) { console.error(error.message); process.exitCode=1; }
}
