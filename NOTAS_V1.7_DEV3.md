# v1.7-dev3 — Radar multifuente (15/12/2026)
Base: ZIP v1.7-dev2 y hotfix1 (KEY interno); no inspección del repositorio local real. Actualización incremental de cinco archivos de código/pruebas y esta nota. No sustituir wrangler.jsonc, bindings, KV, dependencias, laboratorio, redes ni otros contenidos.

## Cambios y justificación
- Crossref: se mantiene el recolector anterior. arXiv: cinco canales RSS temáticos; CERN y NASA: canales RSS candidatos de noticias institucionales. Se distinguen preprints, artículos de revista (sin verificar revisión por pares) y comunicaciones institucionales. La fecha es la publicada/anunciada por la fuente, no necesariamente la del descubrimiento.
- RSS: parser limitado a RSS 2.0 y campos simples, sin dependencias externas; límites de tamaño y timeout, validación de enlaces HTTPS y hosts, salida mediante textContent. No es un parser XML general. No se incluyen resúmenes ni autores de RSS por ahora.
- Conservación del KV `radar-v1`: se combinan entradas nuevas y anteriores de los últimos 30 días; fallos por canal aislados, si no hay entradas nuevas válidas no se escribe. Se guardan estados de consulta y se muestra aviso si falla una fuente. Se reservan hasta diez entradas por proveedor y se completa hasta 50, ordenadas por fecha. Es una selección heurística, no evaluación científica de relevancia.
- Deduplicación exacta por DOI, identificador arXiv sin versión o URL normalizada. No identifica necesariamente un mismo trabajo publicado con DOI y arXiv ID distintos.
- Documentación arXiv: https://github.com/arXiv/arxiv-docs/blob/develop/source/help/rss.md ; NASA: https://www.nasa.gov/rss-feeds/ ; CERN: https://home.cern/news/ . Los endpoints RSS candidatos de CERN y NASA no pudieron verificarse en vivo; si fallan, la actualización de otras fuentes sigue funcionando.

## Pruebas ejecutadas
Node v22.16.0: `node tests/test-radar.mjs` (pruebas originales adaptadas al hotfix y nuevas aserciones RSS, deduplicación, conservación parcial, hosts); exit 0. `node --check public/radar.js` y `node --check workers/radar.mjs`: exit 0. No se ejecutó Wrangler, Astro, consultas de red reales, ni prueba de navegador. No se ha reevaluado npm audit.

## Aceptación local
Ejecutar pruebas, build y Wrangler dev --test-scheduled. Activar /cdn-cgi/local/scheduled y consultar /api/radar. Inspeccionar status por fuente y counts. Comprobar actualidad.html, laboratorio y redes. No publicar si hay regresiones; si falla un feed, registrar el estado y revisar su endpoint. Tras despliegue, confirmar la próxima ejecución Cron y KV de producción; el KV local no es el público.
