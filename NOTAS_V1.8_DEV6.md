# Axiomera v1.8-dev6 — Enlaces científicos y posicionamiento
Fecha: 15/12/2026.

## Decisión y alcance
Se aplaza CLS a v2.0 por petición del usuario. Línea base móvil (Lighthouse 13.8.0, 15/12/2026 23:31 CET): rendimiento 88, accesibilidad 100, buenas prácticas 100, SEO 100, LCP/FCP 0,9 s, TBT 0 ms, Speed Index 1,0 s, CLS 0,245. El hotfix1 (aspect-ratio, object-fit y min-width en el logotipo) no produjo mejora según el usuario. No se verificó un nuevo informe detallado. No se revierte automáticamente.

Se añaden seis conexiones editoriales recíprocas entre los artículos existentes: ondas/oscilador, desintegración/Bethe-Weizsäcker y ferromagnetismo/semiconductores. El objetivo es facilitar la navegación y el descubrimiento de páginas con enlaces descriptivos HTML. No se modifican las URL, el CSS, el layout, el marcado Schema.org, el Worker ni la analítica. No se añaden dependencias ni servicios de pago.

## Archivos
- scripts/install-article-links.mjs: vista previa por defecto; --apply escribe bloques Markdown delimitados. Verifica existencia y estado publicado antes de escribir; segunda ejecución no duplica bloques. Rechaza bloques modificados. No es una transacción de disco; revisar diff y guardar cambios propios antes de ejecutar.
- tests/test-article-links.mjs: 18 aserciones sobre archivos temporales.
- NOTAS_V1.8_DEV6.md: este registro.

## Validación efectivamente ejecutada
Node v22.16.0: test unitario superado. Instalación sobre los seis artículos recuperados de los ZIP v1.2 y v1.4-dev5: seis archivos actualizados; segunda instalación cero cambios. tests/test-articulos.mjs superado (cinco artículos; pruebas de fuentes). No se ha compilado Astro ni se ha probado el repositorio local del usuario, el HTML en producción ni el tráfico de Google. No se estima ganancia de posicionamiento.

## Fuente técnica
Google Search Central, buenas prácticas de enlaces: https://developers.google.com/search/docs/crawling-indexing/links-crawlable

## Instalación
node tests/test-article-links.mjs
node scripts/install-article-links.mjs
node scripts/install-article-links.mjs --apply
node tests/test-articulos.mjs
npm.cmd run build
node tests/test-articulos.mjs --dist
node scripts/audit-seo.mjs
Revisar git diff antes de publicar.
