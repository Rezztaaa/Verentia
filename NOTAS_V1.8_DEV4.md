# Axiomera v1.8-dev4 — 2026-12-15

## Cambios y justificación
- JSON-LD generado durante el build: Organization y WebSite en la portada, Article en cada artículo Markdown publicado. Se reutilizan las URLs canónicas y los metadatos visibles. Las citas proceden de la bibliografía existente.
- Autoría y fechas solo si constan en los metadatos; no se inventan autores, fechas ni imágenes. Los artículos del radar externo no se atribuyen a Axiomera.
- Componente reutilizable y serialización que escapa caracteres HTML para impedir cierre prematuro de script.
- Instalador incremental: no sustituye los layouts completos, preservando cambios locales como el beacon de Web Analytics. Valida todas las anclas antes de escribir; segunda ejecución no duplica el marcado. No modifica Worker, KV, configuración ni dependencias.
- Se aplazan VideoObject (catálogo histórico vacío), BreadcrumbList (requiere navegación equivalente visible) y LearningResource (simulaciones HTML estáticas) para una entrega posterior. No se presupone que todo Schema.org genere resultados enriquecidos.

## Fuentes
- https://developers.google.com/search/docs/appearance/site-names
- https://developers.google.com/search/docs/appearance/structured-data/organization
- https://developers.google.com/search/docs/appearance/structured-data/article
- https://developers.google.com/search/docs/appearance/structured-data/sd-policies
- https://schema.org/Article

## Pruebas realizadas
Node 22.16.0: 13 aserciones de generación, referencias, autoría/fechas ausentes y serialización segura superadas. Instalador probado sobre Base e index de v1.8-dev1 y [slug] de v1.5-dev2; segunda ejecución sin cambios. No se ejecutó build Astro ni validación pública. No se inspeccionó el repositorio local del usuario.

## Instalación
Copiar archivos respetando carpetas. Desde la raíz del proyecto: `node tests/test-schema.mjs`, `node scripts/install-schema.mjs`, `npm.cmd run build`, `node scripts/audit-seo.mjs`. Revisar git diff y probar HTML compilado antes de publicar. Si falla un ancla, no forzar: revisar archivo actual. Validar tras despliegue en https://validator.schema.org/ y https://search.google.com/test/rich-results. Coste adicional previsto: 0. No garantiza indexación ni posicionamiento.
