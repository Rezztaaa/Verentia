# Axiomera v1.8-dev5 — Diagnóstico de rendimiento
Fecha: 15/12/2026. Continuación de la memoria técnica v1.8-dev3 y de Schema v1.8-dev4.

## Objetivo y decisión
Establecer una línea base reproducible antes de modificar imágenes, caché, scripts o animaciones. No se altera el Worker, Astro, el layout, analítica, contenido ni simulaciones. El auditor funciona sin dependencias externas.

## Archivos
- scripts/audit-performance.mjs: inventario recursivo de bytes de la compilación, tamaño gzip estimado de recursos textuales, 15 archivos mayores y detección orientativa de etiquetas img sin width/height.
- tests/test-performance.mjs: ocho aserciones sobre archivos temporales; sin conexión externa.
- NOTAS_V1.8_DEV5.md: registro de cambios.

## Pruebas ejecutadas
Node.js v22.16.0: 8/8 aserciones superadas. Ejecución del auditor sobre public/ extraído del ZIP histórico v1.2: 31 archivos, 1.674.467 bytes, cuatro HTML. No es el dist de producción actual. Mayores recursos: logo-axiomera-white.png 567.152 B; logo-axiomera.png y logo.png 410.420 B cada uno; social-card.png 158.400 B; logo.webp 33.766 B. El index.astro del paquete v1.8-dev1 ya utiliza logo.webp con dimensiones y fetchpriority=high. El script de onda histórico ya usa IntersectionObserver y visibilitychange. No se recomienda volver a implementar esas mejoras sin revisar versión actual.

## Instalación / medición
Desde raíz: node tests/test-performance.mjs; npm.cmd run build; node scripts/audit-performance.mjs. Opcional: node scripts/audit-performance.mjs dist | Out-File -Encoding utf8 rendimiento-v1.8-dev5.txt. Para línea base externa, analizar https://axiomera.onescience76.workers.dev/ y /laboratorio.html y /actualidad.html en https://pagespeed.web.dev/ (móvil y escritorio). Registrar fecha, URL, dispositivo y tres mediciones comparables; guardar mediana. Medir LCP, CLS y TBT en laboratorio; INP en datos reales si existen.

## Fuentes y motivos
https://web.dev/articles/vitals — definición y objetivos LCP <=2,5 s, INP <=200 ms, CLS <=0,1, percentil 75 de visitas reales.
https://web.dev/articles/vitals-measurement-getting-started — diferencia laboratorio/campo; TBT como proxy de INP en laboratorio.
https://pagespeed.web.dev/ — diagnóstico gratuito de páginas públicas.
https://developers.cloudflare.com/web-analytics/ — seguimiento del rendimiento observado por usuarios cuando haya datos disponibles.

## Limitaciones
No se ha compilado Astro ni ejecutado Lighthouse sobre producción. No hay medición antes/después ni reducción de tiempos demostrada. Tamaños en disco y gzip local no son transferencia real; no todos los archivos se descargan en una visita. Detección HTML heurística, no sustituye un parser ni detecta dimensiones reservadas por CSS. Los recursos grandes pueden ser necesarios para redes sociales; no se eliminan. La optimización específica queda pendiente de resultados del auditor actual y PageSpeed. Coste adicional del paquete: cero; sin API externa ni credenciales.
