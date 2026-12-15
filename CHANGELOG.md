# Historial de versiones
## v0.3 — 2026-12-14
- Diseño editorial, navegación interna, secciones de vídeos, artículos y contacto.
- Demostración de onda armónica con amplitud ajustable y pausa.
- Respeto a la preferencia de movimiento reducido; diseño adaptable.
## v0.2
- Git y GitHub configurados según confirmación del usuario; sincronización no verificada independientemente.
## v0.1
- Primera web estática, ejecución local confirmada por el usuario.

## v0.4 — 2026-12-14
- Página de enlaces y contacto, configuración central, menú móvil, propósito, favicon y metadatos.
- Conserva la demostración de ondas de v0.3.

## v0.5
- Usuario comunica despliegue en Workers; URL facilitada, no verificada en esta entrega.

## v0.6
- Biblioteca, artículo de demostración, bibliografía y estilos aislados.

## v0.7 — Laboratorio
- Página con tres modelos ideales en SI, gráficas SVG, controles, resultados y reinicio.
- Modelos separados de presentación y pruebas numéricas.

## v0.8
- Metadatos canónicos y sociales, sitemap, robots, logo WebP, navegación coherente y animación suspendida fuera de pantalla.

## v0.9
- Reproducción automática de la onda del laboratorio, pausa, reanudación y tiempo manual.
- Revisión parcial de regresión; auditoría completa pendiente.

## v1.0-rc1 — Candidata a lanzamiento
- Sincronización del tiempo mostrado y del perfil de onda: se usa el valor efectivo del control, con resolución de 0,01 s.
- Auditoría previa y protocolo de revisión independiente.

## Axiomera v1.0-RC2 — 14/12/2026
Cambio de marca desde Verentia por decisión del titular tras detectar una solicitud anterior en clase 41. Se reconstruye la base desde los ZIP v0.4 a RC1, no desde GitHub. Se renombra la interfaz, metadatos y símbolos JS, se sustituyen PNG, WebP, favicon y tarjeta social por un diseño provisional original con A y onda. Se vacía config.js deliberadamente: las cuentas antiguas no deben anunciarse como oficiales de Axiomera. El host antiguo se mantiene únicamente como URL técnica en canonical, Open Graph, robots y sitemap hasta confirmar el nuevo despliegue. No se altera la física ni la configuración de Cloudflare. No se ha comprobado disponibilidad de marca por similitud, dominios, navegador ni despliegue. Conservar .git y archivos locales de despliegue.

## Axiomera v1.0-RC3 — 14/12/2026
- Base: ZIP RC2, no repositorio remoto. Se integra el logotipo elegido (PNG transparente y versión blanca), WebP de 768 px para la web, favicon recortado y tarjeta social de 1200 × 630 px. Se usa la variante clara para asegurar contraste sobre paneles oscuros.
- Se actualizan canonical, Open Graph, robots y sitemap al host axiomera.onescience76.workers.dev, inferido del renombrado confirmado por el usuario; comprobar URL real antes del despliegue.
- No se modifica la física, config.js, Git ni configuración de Cloudflare. Se conservan los documentos históricos. Los SVG provisionales ya no se usan en las páginas.
- Pruebas: 13 aserciones numéricas, sintaxis JS, referencias locales, IDs, canonical y XML. No se ha comprobado navegador, Lighthouse, despliegue ni auditoría independiente. Redes y registro de marca pendientes.

## v1.0-RC4
- Redondeo explícito del reloj de ondas; 36 comprobaciones numéricas nuevas.
- Protocolo de aceptación actualizado. No es aún una versión estable.

## v1.1-dev1
- Simulación estocástica de desintegración nuclear con semilla y comparación analítica.

## v1.1-dev2
- Nuevo experimento de cadenas radiactivas con ecuaciones de Bateman y controles temporales.
- 82 comprobaciones numéricas nuevas.


## v1.1-dev3 — Bethe-Weizsäcker
Nuevo experimento 06: contribuciones con signo, energía total y por nucleón. Modelo separado de la interfaz; coeficientes 15.75, 17.8, 0.711, 23.7, 11.18 con apareamiento A^(-1/2), fuente: https://en.wikipedia.org/wiki/Semi-empirical_mass_formula . No es una tabla experimental ni un criterio de estabilidad. Copiar sobre dev2; conservar config.js y despliegue. Prueba: node test-masas.cjs.

## v1.1-dev4 — Mapa nuclear
Mapa de 21 358 combinaciones teóricas de Z,N y mínimos de masa atómica isobáricos (298 valores de A), reutilizando masas.js. Selección por clic o teclado mediante deslizadores. No representa núclidos observados; sin capas ni criterios de emisión. La escala satura a 9 MeV/nucleón. Pruebas ejecutadas: node test-mapa.cjs (3 comprobaciones globales y 298 mínimos exhaustivos), node test-masas.cjs (26), node --check mapa.js y mapa-ui.js. Pendiente navegador, regresión de versiones anteriores y despliegue. Base: laboratorio.html y documentación de dev3; actualización incremental sobre dev3, sin tocar config.js ni Cloudflare.

## v1.1-dev5 — Energías de separación
Se añade el laboratorio 08: diferencias de energías de enlace del modelo existente, mapa de signos y selección Z/N. Se excluyen masas hijas fuera del dominio. No representa límites experimentales. Pruebas ejecutadas: sintaxis de ambos scripts y 127554 aserciones de finitud, identidades telescópicas y casos límite. Pendiente navegador, fuentes externas y despliegue. No se modifica config.js ni Cloudflare.

## v1.2 piloto
- Colección editorial Markdown y rutas generadas.
- Conservación del laboratorio y redes.
- Pendiente validación de build y despliegue.
