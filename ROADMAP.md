# Hoja de ruta
- v0.3: diseño y navegación; validar en navegador.
- v0.4: estructura de enlaces y contacto implementada; completar URLs oficiales y validar en navegador.
- v0.5: alojamiento y dominio.
- v0.6: artículos y bibliografía.
- v0.7: laboratorio interactivo con unidades y validación física.

- v0.6: biblioteca y artículo de demostración implementados; revisar antes de publicación.

- v0.7: modelos implementados; pendiente validación visual y despliegue.
- v0.8: SEO, accesibilidad y rendimiento.

- v0.8: optimización técnica implementada, pendiente validación real e indexación.
- v0.9: auditoría científica, técnica y de accesibilidad.
- v1.0: lanzamiento.

- v0.9: animación implementada y revisión parcial; pruebas en navegador y auditoría independiente pendientes antes de v1.0.

- v1.0-rc1: corrección de sincronización temporal y protocolo de auditoría. Pendiente revisión independiente, pruebas reales y validación pública antes de etiquetar v1.0 estable.

## Axiomera v1.0-RC2 — 14/12/2026
Cambio de marca desde Verentia por decisión del titular tras detectar una solicitud anterior en clase 41. Se reconstruye la base desde los ZIP v0.4 a RC1, no desde GitHub. Se renombra la interfaz, metadatos y símbolos JS, se sustituyen PNG, WebP, favicon y tarjeta social por un diseño provisional original con A y onda. Se vacía config.js deliberadamente: las cuentas antiguas no deben anunciarse como oficiales de Axiomera. El host antiguo se mantiene únicamente como URL técnica en canonical, Open Graph, robots y sitemap hasta confirmar el nuevo despliegue. No se altera la física ni la configuración de Cloudflare. No se ha comprobado disponibilidad de marca por similitud, dominios, navegador ni despliegue. Conservar .git y archivos locales de despliegue.

## Axiomera v1.0-RC3 — 14/12/2026
- Base: ZIP RC2, no repositorio remoto. Se integra el logotipo elegido (PNG transparente y versión blanca), WebP de 768 px para la web, favicon recortado y tarjeta social de 1200 × 630 px. Se usa la variante clara para asegurar contraste sobre paneles oscuros.
- Se actualizan canonical, Open Graph, robots y sitemap al host axiomera.onescience76.workers.dev, inferido del renombrado confirmado por el usuario; comprobar URL real antes del despliegue.
- No se modifica la física, config.js, Git ni configuración de Cloudflare. Se conservan los documentos históricos. Los SVG provisionales ya no se usan en las páginas.
- Pruebas: 13 aserciones numéricas, sintaxis JS, referencias locales, IDs, canonical y XML. No se ha comprobado navegador, Lighthouse, despliegue ni auditoría independiente. Redes y registro de marca pendientes.

### Puerta de lanzamiento RC4
Pendiente: validación en navegador, despliegue y auditoría independiente sobre el repositorio real. No etiquetar estable hasta cerrar hallazgos críticos/altos.

## Desarrollo experimental v1.1-dev1
- Estadística nuclear implementada; no sustituye la puerta de lanzamiento RC4.
- Próximo: validar en navegador y auditar, después cadenas radiactivas.

### v1.1-dev2
Implementadas cadenas de dos etapas y escenarios de equilibrio. Pendientes: verificación de interfaz y despliegue, auditoría independiente, cadenas generales y fórmula semiempírica de masas.


## v1.1-dev3 — Bethe-Weizsäcker
Nuevo experimento 06: contribuciones con signo, energía total y por nucleón. Modelo separado de la interfaz; coeficientes 15.75, 17.8, 0.711, 23.7, 11.18 con apareamiento A^(-1/2), fuente: https://en.wikipedia.org/wiki/Semi-empirical_mass_formula . No es una tabla experimental ni un criterio de estabilidad. Copiar sobre dev2; conservar config.js y despliegue. Prueba: node test-masas.cjs.

## v1.1-dev4 — Mapa nuclear
Mapa de 21 358 combinaciones teóricas de Z,N y mínimos de masa atómica isobáricos (298 valores de A), reutilizando masas.js. Selección por clic o teclado mediante deslizadores. No representa núclidos observados; sin capas ni criterios de emisión. La escala satura a 9 MeV/nucleón. Pruebas ejecutadas: node test-mapa.cjs (3 comprobaciones globales y 298 mínimos exhaustivos), node test-masas.cjs (26), node --check mapa.js y mapa-ui.js. Pendiente navegador, regresión de versiones anteriores y despliegue. Base: laboratorio.html y documentación de dev3; actualización incremental sobre dev3, sin tocar config.js ni Cloudflare.

## v1.1-dev5 — Energías de separación
Se añade el laboratorio 08: diferencias de energías de enlace del modelo existente, mapa de signos y selección Z/N. Se excluyen masas hijas fuera del dominio. No representa límites experimentales. Pruebas ejecutadas: sintaxis de ambos scripts y 127554 aserciones de finitud, identidades telescópicas y casos límite. Pendiente navegador, fuentes externas y despliegue. No se modifica config.js ni Cloudflare.
