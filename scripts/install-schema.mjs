import {readFileSync,writeFileSync} from 'node:fs';
const specs=[
 ['src/pages/index.astro', [
  ["import { getCollection } from 'astro:content';", "import { getCollection } from 'astro:content';\nimport StructuredData from '../components/StructuredData.astro';\nimport { siteSchema } from '../lib/schema.mjs';"],
  ['</head>', '  <StructuredData data={siteSchema(Astro.site)} />\n</head>']]],
 ['src/pages/[slug].astro', [
  ["import Base from '../layouts/Base.astro';", "import Base from '../layouts/Base.astro';\nimport { articleSchema } from '../lib/schema.mjs';"],
  ['type="article">','type="article" schema={articleSchema(Astro.site, `/${entry.id}.html`, entry.data, bibliography)}>']]],
 ['src/layouts/Base.astro', [
  ['---\n','---\nimport StructuredData from "../components/StructuredData.astro";\n'],
  ['</head>','{Astro.props.schema && <StructuredData data={Astro.props.schema} />}</head>']]]
];
const pending=[];
for(const [file, replacements] of specs){
 let src=readFileSync(file,'utf8'); const old=src;
 for(const [a,b] of replacements){
  if(src.includes(b)) continue;
  if(!src.includes(a)) throw new Error(`No se encuentra el ancla en ${file}: ${a}. No se ha modificado ningún archivo.`);
  src=src.replace(a,b);
 }
 if(src!==old) pending.push([file,src]);
}
for(const [file,src] of pending){writeFileSync(file,src);console.log('Actualizado:',file);}
if(!pending.length) console.log('Schema ya instalado.');
