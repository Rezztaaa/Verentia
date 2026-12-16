# v1.9-dev1 — Internacionalización inicial
Fecha: 2026-12-16. Objetivo: introducir una portada inglesa sin romper URLs españolas.
- Nueva página estática Astro `/en/`, con texto original inglés, canonical propia, metadatos sociales y enlaces a recursos españoles explícitamente identificados.
- Instalador incremental: alternancias es/en/x-default recíprocas, enlace English en navegación de portada, entrada en sitemap, adaptación del auditor SEO a la nueva ruta e idioma. Sin redirecciones automáticas, dependencias, IA ni cambios en CSS, Worker o configuración de Cloudflare.
- Justificación: URL independiente por idioma, anotaciones recíprocas y canonical propia según https://developers.google.com/search/docs/specialty/international/localized-versions y https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls.
- Pruebas ejecutadas: 12 aserciones i18n, instalación y repetición sobre archivos históricos v1.8-dev1 y v1.7-dev1, 6 aserciones SEO anteriores y 2 sobre idioma inglés. No se ejecutó compilación Astro ni despliegue. El instalador comprueba anclas de todos los archivos antes de escribir; no sustituye el layout español.
- Limitaciones: solo portada inglesa, no traducción de artículos ni laboratorio; analítica de la portada nueva aún pendiente (no se copia ningún token), Schema.org de portada inglesa pendiente. No se ha inspeccionado el repositorio local actual. Revisar git diff y compilar antes de publicar. CLS 0,245 pendiente de v2.0, sin cambios aquí.
- Coste adicional previsto: cero, sin nuevos servicios.
