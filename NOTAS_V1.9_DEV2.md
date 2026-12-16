# v1.9-dev2 — Biblioteca inglesa
Fecha: 16/12/2026. Base: ZIP históricos v1.2, v1.3, v1.4-dev5, v1.8-dev1 y v1.9-dev1; no repositorio local.
## Cambios y motivos
- src/lib/library-en.mjs: traducción manual al inglés americano de títulos/descripciones/categorías de seis artículos históricos. Colección existente como fuente de publicación; excluye borradores; nuevas entradas sin traducción conservan texto español marcado. No traduce el cuerpo.
- src/pages/en/library/index.astro: biblioteca en /en/library/, categorías y enlaces a originales con idioma indicado, estilos existentes, canonical y hreflang.
- scripts/install-library-en.mjs: modifica incrementalmente portada inglesa, biblioteca española, layout, sitemap y auditor. Comprueba anclas antes de escribir; sin --apply solo muestra cambios. Si encuentra un único beacon manual de Cloudflare en layout o portada española lo copia a la nueva página; si hay discrepancia aborta. No incorpora credenciales ni nuevos proveedores. Mantiene URL originales.
- tests/test-library-en.mjs: 26 aserciones; ejecutadas con Node v22.16.0 y superadas. Instalador probado en reconstrucción histórica: simulación, aplicación y segunda aplicación sin cambios. No se ejecutó compilación Astro, pruebas visuales, ni producción. No se comprobó analítica real. No se verificó la configuración local actual.
## Servicios
Astro (https://docs.astro.build/), Google Search Console (https://search.google.com/search-console/), Cloudflare Web Analytics (https://developers.cloudflare.com/web-analytics/). Se reutilizan; sin nuevas dependencias ni costes previstos. No consultas IA.
## Pendientes
Compilar, auditar, verificar alternancia de idioma, enlaces, analítica y despliegue. v1.9-dev3: traducción de cuerpos científicos, ecuaciones y referencias; no crear hreflang de artículos antes de existir equivalentes. CLS 0,245 sigue pendiente para v2.0. Incluir esta nota en segundo PDF cuando se solicite.
