# v1.7-dev5 — Capa editorial en español
Base: ZIP dev3 + dev4, no copia del repositorio de producción.

## Cambios y motivos
- `public/radar-editorial.mjs`: contexto bibliográfico automático en español, sin inferir resultados; traducción y resumen editorial asociados a URL y título original exactos. La traducción exige indicador explícito de autorización y todos los textos requieren revisión editorial. Estos indicadores son declaraciones del editor, no verificación jurídica automatizada.
- `public/radar-editorial.json`: catálogo inicialmente vacío; no se publican textos ficticios. Si ya existe un catálogo editorial, conservarlo y no sobrescribirlo.
- `public/radar.js`: original siempre visible si hay traducción; resumen y limitaciones separados; fallo del catálogo editorial no impide usar el radar; texto insertado mediante textContent.
- `public/radar-filters.mjs`: búsqueda también en traducción y resumen.
- `src/pages/actualidad.astro`: distinción de contexto automático y resumen revisado.
- `tests/test-radar-editorial.mjs`: 12 aserciones nuevas.

## Cómo añadir una referencia revisada
En radar-editorial.json, introducir un objeto por publicación dentro del array. Copiar exactamente `url` y `title` de /api/radar como `url` y `originalTitle`. Campos: `reviewed` (booleano, tras lectura y revisión), `translationAuthorized` (booleano, tras verificar permisos), `titleEs` (máximo 500 caracteres), `summaryEs` (máximo 1800, redacción propia basada en fuente leída), `limitationsEs` (máximo 1200). No copiar abstracts. No publicar una traducción si no se ha verificado su uso. No introducir datos de ejemplo en producción. Si cambia el título original, la ficha editorial deja de asociarse hasta nueva revisión.

## Pruebas ejecutadas
Node: test-radar-editorial (12 aserciones), test-radar-filters (10), test-radar (simulaciones Crossref y multifuente), comprobación sintáctica de radar.js como ES module: todas con salida correcta. No se ha ejecutado build completo de Astro, navegador ni Wrangler. No se ha modificado el Worker, KV ni cron. No hay traducción automática mediante IA; se eligió una primera capa editorial sin costes externos y sin automatizar afirmaciones científicas. No constituye auditoría jurídica.
