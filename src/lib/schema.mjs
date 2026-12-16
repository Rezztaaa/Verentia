export function siteSchema(site) {
  const url = new URL('/', site).href;
  return {'@context':'https://schema.org','@graph':[
    {'@type':'Organization','@id':url+'#organization',name:'Axiomera',url},
    {'@type':'WebSite','@id':url+'#website',name:'Axiomera',url,inLanguage:'es',publisher:{'@id':url+'#organization'}}
  ]};
}
export function articleSchema(site, path, data, bibliography=[]) {
  const url = new URL(path,site).href;
  const root = new URL('/',site).href;
  const article = {'@context':'https://schema.org','@type':'Article','@id':url+'#article',url,mainEntityOfPage:url,headline:data.title,description:data.description,inLanguage:'es',articleSection:data.category,publisher:{'@id':root+'#organization','@type':'Organization',name:'Axiomera',url:root},isPartOf:{'@id':root+'#website'}};
  if (data.authors?.length) article.author=data.authors.map(name=>({'@type':'Person',name}));
  if (data.published) article.datePublished=data.published;
  if (data.updated) article.dateModified=data.updated;
  const citations=bibliography.filter(r=>r.title && /^https?:\/\//i.test(r.url??'')).map(r=>({'@type':'CreativeWork',name:r.title,url:r.url}));
  if(citations.length) article.citation=citations;
  return article;
}
export function serializeSchema(data) { return JSON.stringify(data).replace(/</g,'\\u003c').replace(/>/g,'\\u003e').replace(/&/g,'\\u0026'); }
