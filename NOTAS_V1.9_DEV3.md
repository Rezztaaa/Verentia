# Axiomera v1.9-dev3 — Artículos bilingües

## Alcance y justificación
Traducción al inglés americano de los seis artículos originales recuperados de los ZIP v1.4-dev4/dev5. Se incorporan también las conexiones conceptuales de v1.8-dev6. Se mantienen los originales españoles y sus URLs; las traducciones usan `/en/articles/<slug>/`. Se conservan las 14 ecuaciones (solo se traducen etiquetas textuales), identificadores de ecuaciones y citas, claves bibliográficas y ejemplos numéricos; la figura de ondas conserva la geometría y traduce sus etiquetas y descripción. No se inventan autorías ni fechas. Las referencias provienen del catálogo existente, no de una nueva auditoría de fuentes.

## Archivos
- `src/content/articulos-en/*.md`: seis traducciones independientes.
- `src/pages/en/articles/[slug].astro`: plantilla, índice, bibliografía, KaTeX, metadatos y JSON-LD Article.
- `public/figuras/perfil-onda-en.svg`: variante inglesa del gráfico original.
- `scripts/install-articles-en.mjs`: instalación incremental de colección, navegación, alternates recíprocos, sitemap, auditor SEO y reutilización del snippet existente de analítica si se detecta de forma inequívoca.
- `tests/test-articles-en.mjs`: comprobaciones de conservación y transformaciones idempotentes.

## Pruebas ejecutadas
Sobre una reconstrucción de paquetes históricos: 53 aserciones nuevas superadas, 6 SEO previas, 26 de biblioteca inglesa y comprobación de fuentes de los cinco artículos de v1.4-dev5. Instalador: siete archivos previstos y modificados en reconstrucción inicial; segunda ejecución sin cambios. No se compiló Astro ni se verificó el HTML final, la representación visual, la analítica real o el despliegue. La prueba de ecuaciones normaliza únicamente los rótulos textuales pares/impares.

## Decisiones y límites
Se emplea una colección separada para que el catálogo español no duplique entradas. Los slugs existentes se conservan para trazabilidad. El laboratorio sigue en español; sus enlaces lo indican. Las traducciones reflejan las versiones históricas, no modificaciones locales posteriores desconocidas. Si falla un ancla o una prueba de equivalencia, revisar antes de publicar. No hay nuevas dependencias, consultas de IA externa ni cambios de Worker; coste adicional previsto 0 €. La deuda de CLS sigue aplazada. Las versiones inglesas deben actualizarse cuando cambien los originales; todavía no hay sincronización automática ni auditoría bibliográfica externa. Registrar este desarrollo y su validación posterior en el segundo PDF cuando se solicite.
