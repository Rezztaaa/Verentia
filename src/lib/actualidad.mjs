// Catálogo editorial manual: nunca publicar entradas sin revisión.
export const news = [];
const text = v => typeof v === 'string' && v.trim().length > 0;
function date(v) {
  return typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) && Number.isFinite(Date.parse(v)) && new Date(v).toISOString().slice(0,10) === v;
}
function https(v) {
  try { const u = new URL(v); return u.protocol === 'https:' && !u.username && !u.password; } catch { return false; }
}
export function publishedNews(entries, today = new Date().toISOString().slice(0,10)) {
  const ids = new Set();
  for (const e of entries) {
    if (!e || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(e.id ?? '') || ids.has(e.id)) throw new Error('ID de noticia inválido o duplicado');
    ids.add(e.id);
    if (typeof e.draft !== 'boolean') throw new Error('Estado de borrador obligatorio');
    if (e.draft) continue;
    if (e.reviewed !== true || !['title','category','summary','finding','limitations','sourceName'].every(k=>text(e[k]))) throw new Error('Noticia incompleta o sin revisión');
    if (!https(e.sourceUrl)) throw new Error('Fuente original HTTPS obligatoria');
    if (![e.sourceDate,e.published].every(date) || e.sourceDate > e.published || e.published > today) throw new Error('Fechas editoriales inválidas');
    if (e.eventDate != null && (!date(e.eventDate) || e.eventDate > e.published)) throw new Error('Fecha del acontecimiento inválida');
    if (!['articulo','preprint','institucional'].includes(e.sourceType)) throw new Error('Tipo de fuente inválido');
  }
  return entries.filter(e=>!e.draft).sort((a,b)=>b.published.localeCompare(a.published)||a.id.localeCompare(b.id));
}
