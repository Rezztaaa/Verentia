# v1.7-dev4 — filtros y transparencia
Fecha: 15/12/2026. Base: ZIP v1.7-dev3 aportado en conversación.
- Filtros combinables por fuente, disciplina, fecha, búsqueda por título/autor/DOI y orden. Se ejecutan en el navegador sin nuevas consultas externas. Normalización de disciplinas Crossref al español y búsqueda insensible a tildes.
- Validación de enlaces y fechas antes de renderizar; uso de textContent. No se modifica Worker, KV, cron ni selección editorial.
- Aviso de procedencia, derechos y revisión científica. No se reproducen abstracts; no constituye auditoría jurídica ni verificación de licencias.
- Decisiones: opciones de fuente/disciplina derivadas del catálogo disponible; ventanas de días naturales UTC inclusivas; orden inicial reciente; búsqueda solo sobre máximo 50 referencias ya recopiladas.
- Pruebas ejecutadas: node tests/test-radar-filters.mjs (10 aserciones), node tests/test-radar.mjs (suite anterior superada), comprobación sintáctica de radar.js como módulo. No se ejecutó build Astro ni prueba DOM/navegador o Wrangler.
- Instalación: copiar los archivos conservando las rutas. Ejecutar ambos tests y npm.cmd run build; validar interfaz local antes de publicar.
- Limitaciones: no se incorpora registro de licencias individuales ni traducción de títulos; los temas son categorías asignadas por el recolector, no clasificación científica revisada. No se modifica el tratamiento de autores de RSS.
