# v1.9-dev7 — Auditoría de internacionalización
Fecha: 16/12/2026. Entrega incremental, sin cambios en páginas ni Worker.

## Objetivo y decisiones
Auditar los 22 documentos esperados de la fase bilingüe (dos portadas, bibliotecas, laboratorios, buscadores y radares, y doce artículos). Se comprueba el HTML generado en dist, no el código Astro. Se mantienen los motores físicos, las URLs y la API compartida. No se exige hreflang entre radares o buscadores porque todavía no se ha establecido equivalencia editorial completa. Se exige reciprocidad es/en para las nueve parejas equivalentes. Los avisos de analítica no son errores: la detección del script no demuestra que haya telemetría real.

## Archivos
- scripts/audit-i18n.mjs: auditor de solo lectura; código de salida 1 si encuentra errores. Comprueba existencia, idioma, canonical, sitemap, noindex, título, enlaces internos y hreflang; avisa sobre fragmentos de la misma página y número de beacons.
- tests/test-audit-i18n.mjs: 12 aserciones con HTML sintético.
- NOTAS_V1.9_DEV7.md: registro de entrega.

## Pruebas ejecutadas
Node v22.16.0: `node tests/test-audit-i18n.mjs`: 12 aserciones superadas. Se inspeccionaron los ZIP v1.9 para establecer rutas y criterios. No se compiló Astro, ni se ejecutó el auditor sobre el dist real del usuario. No se verificó producción. El usuario confirma que el catálogo del radar no está vacío.

## Validación local
`node tests/test-audit-i18n.mjs`, `npm.cmd run build`, `node scripts/audit-seo.mjs`, `node scripts/audit-i18n.mjs`. Revisar resultados antes de publicar. Mantener el informe para el segundo PDF.

## Limitaciones
Analizador por expresiones regulares para HTML generado conocido, no un parser HTML/XML general. No comprueba enlaces externos, fragmentos entre páginas, traducción semántica, JavaScript en ejecución, indexación ni métricas reales. El listado de seis artículos es explícito y debe actualizarse al incorporar nuevos artículos. No corrige errores automáticamente. El CLS 0,245 queda aplazado por decisión del usuario. Sin nuevos servicios ni dependencias; coste incremental previsto cero.
