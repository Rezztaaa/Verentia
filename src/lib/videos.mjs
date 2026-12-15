// Catálogo editorial manual. Añadir únicamente vídeos del canal verificados.
export const channel = 'https://www.youtube.com/channel/UCFlB254wGYcIIf2rkfzN7Rw';
export const videos = Object.freeze([]);
export function publishedVideos(entries) {
  const ids = new Set();
  for (const v of entries) {
    if (!v || typeof v.id !== 'string' || !/^[A-Za-z0-9_-]{11}$/.test(v.id) || ids.has(v.id)) throw new Error('ID de YouTube inválido o duplicado');
    ids.add(v.id);
    for (const field of ['title','description','category']) if (typeof v[field] !== 'string' || !v[field].trim()) throw new Error(`Campo de vídeo inválido: ${field}`);
    const slugs = v.articleSlugs ?? [];
    if (!Array.isArray(slugs) || slugs.some(s => typeof s !== 'string' || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s)) || new Set(slugs).size !== slugs.length) throw new Error('Referencias de artículos inválidas o duplicadas');
    if (typeof v.draft !== 'boolean') throw new Error('Definir draft explícitamente');
  }
  return entries.filter(v => !v.draft).map(v => ({...v,url:`https://www.youtube.com/watch?v=${v.id}`}));
}

export function linkedVideos(entries, slug) {
  return publishedVideos(entries).filter(v => (v.articleSlugs ?? []).includes(slug));
}
export function validateArticleLinks(entries, articles) {
  const ids = new Set(articles.map(a => a.id));
  for (const v of publishedVideos(entries)) for (const slug of v.articleSlugs ?? []) {
    if (!ids.has(slug)) throw new Error(`Artículo no publicado: ${slug}`);
  }
}
