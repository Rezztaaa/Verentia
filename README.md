# Axiomera — documentación e historial

## Axiomera v1.0-RC2 — 14/12/2026
Cambio de marca desde Verentia por decisión del titular tras detectar una solicitud anterior en clase 41. Se reconstruye la base desde los ZIP v0.4 a RC1, no desde GitHub. Se renombra la interfaz, metadatos y símbolos JS, se sustituyen PNG, WebP, favicon y tarjeta social por un diseño provisional original con A y onda. Se vacía config.js deliberadamente: las cuentas antiguas no deben anunciarse como oficiales de Axiomera. El host antiguo se mantiene únicamente como URL técnica en canonical, Open Graph, robots y sitemap hasta confirmar el nuevo despliegue. No se altera la física ni la configuración de Cloudflare. No se ha comprobado disponibilidad de marca por similitud, dominios, navegador ni despliegue. Conservar .git y archivos locales de despliegue.

## Historial anterior
# Verentia v0.1 — 14/12/2026
## Ejecutar
Descomprime el ZIP y abre index.html en el navegador. No requiere instalar nada. Para usar un servidor local, desde la carpeta ejecuta `python -m http.server 8000` y abre http://localhost:8000.
## Registro de desarrollo
- HTML semántico y CSS adaptable: permite validar la identidad y navegación sin dependencias ni compilación. Se ha elegido HTML/CSS puro para esta fase en lugar de Astro; se podrá migrar cuando haya artículos.
- Logotipo original elegido por el usuario, con fondo claro para preservar su legibilidad; paleta general azul marino y turquesa.
- Secciones de disciplinas y redes. No se inventan enlaces sociales: están marcados como próximos.
- No hay JavaScript, analítica, formularios, dependencias externas ni base de datos.
## Validación
Comprobación de estructura HTML, referencias locales, destinos de navegación y contenido del ZIP. No se ha realizado una prueba visual en navegador ni despliegue público.
## Próximo paso
Ajustar diseño con feedback, incorporar URLs oficiales, migrar a Astro si se decide añadir contenido editorial y publicar en alojamiento estático.

## Actualización v0.3
Ejecutar index.html con Live Server. No se requieren dependencias. Consultar CHANGELOG.md, DEV_LOG.md y ROADMAP.md. Los enlaces de redes siguen pendientes. Conservar la carpeta .git existente al copiar los archivos.

## Actualización v0.4
Abrir index.html con Live Server. Editar config.js para introducir enlaces HTTPS oficiales y correo; las cadenas vacías muestran Próximamente. No se envían formularios ni se usan servicios externos. La página de enlaces es enlaces.html. Antes de publicar, completar og:url y og:image con URLs absolutas reales del dominio.

## Actualización v0.6
Copiar contenido de la actualización sobre el repositorio existente; conservar config.js, .git y archivos de despliegue. Para añadir artículos, crear una página siguiendo ondas.html y enlazarla desde articulos.html.

## v0.7
Abrir laboratorio.html desde Inicio. Copiar actualización sobre v0.6, sin borrar archivos existentes. Pruebas opcionales: `node test-modelos.cjs`.

## Actualización v0.8
Copiar contenido sobre proyecto existente conservando .git, config.js y configuración de despliegue. Comprobar navegación y simulaciones. Al cambiar dominio actualizar canonical, og:url, og:image, robots.txt y sitemap.xml.

## v0.9
Copiar contenido sobre v0.8 conservando config.js, .git y despliegue. En Laboratorio → Ondas comprobar movimiento, pausa, reanudación y tiempo manual. Ejecutar node test-modelos.cjs.

## v1.0-rc1
Actualización parcial: copiar archivos sobre v0.9, conservar config.js, .git y archivos de despliegue. Consultar AUDITORIA.md y PROMPT_CLAUDE.md. Ejecutar node test-modelos.cjs desde la raíz existente. No es un lanzamiento estable.

## Axiomera v1.0-RC3 — 14/12/2026
- Base: ZIP RC2, no repositorio remoto. Se integra el logotipo elegido (PNG transparente y versión blanca), WebP de 768 px para la web, favicon recortado y tarjeta social de 1200 × 630 px. Se usa la variante clara para asegurar contraste sobre paneles oscuros.
- Se actualizan canonical, Open Graph, robots y sitemap al host axiomera.onescience76.workers.dev, inferido del renombrado confirmado por el usuario; comprobar URL real antes del despliegue.
- No se modifica la física, config.js, Git ni configuración de Cloudflare. Se conservan los documentos históricos. Los SVG provisionales ya no se usan en las páginas.
- Pruebas: 13 aserciones numéricas, sintaxis JS, referencias locales, IDs, canonical y XML. No se ha comprobado navegador, Lighthouse, despliegue ni auditoría independiente. Redes y registro de marca pendientes.

### RC4
Actualización de aceptación: `node test-modelos.cjs` verifica 49 casos. La reproducción automática permanece activa salvo preferencia de movimiento reducido. Consultar AUDITORIA.md para las pruebas pendientes.

### Experimento adicional (v1.1-dev1)
Ejecutar `node test-nuclear.cjs`. Abrir Laboratorio → Estadística nuclear. Reiniciar reproduce la misma semilla; Nueva realización genera otra.

### v1.1-dev2
Laboratorio 05: cadenas padre–hija–estable. Ejecutar `node test-bateman.cjs` junto a `node test-modelos.cjs` y `node test-nuclear.cjs`. Copiar la actualización sobre dev1 conservando config.js y .git.


## v1.1-dev3 — Bethe-Weizsäcker
Nuevo experimento 06: contribuciones con signo, energía total y por nucleón. Modelo separado de la interfaz; coeficientes 15.75, 17.8, 0.711, 23.7, 11.18 con apareamiento A^(-1/2), fuente: https://en.wikipedia.org/wiki/Semi-empirical_mass_formula . No es una tabla experimental ni un criterio de estabilidad. Copiar sobre dev2; conservar config.js y despliegue. Prueba: node test-masas.cjs.

## v1.1-dev4 — Mapa nuclear
Mapa de 21 358 combinaciones teóricas de Z,N y mínimos de masa atómica isobáricos (298 valores de A), reutilizando masas.js. Selección por clic o teclado mediante deslizadores. No representa núclidos observados; sin capas ni criterios de emisión. La escala satura a 9 MeV/nucleón. Pruebas ejecutadas: node test-mapa.cjs (3 comprobaciones globales y 298 mínimos exhaustivos), node test-masas.cjs (26), node --check mapa.js y mapa-ui.js. Pendiente navegador, regresión de versiones anteriores y despliegue. Base: laboratorio.html y documentación de dev3; actualización incremental sobre dev3, sin tocar config.js ni Cloudflare.

## v1.1-dev5 — Energías de separación
Se añade el laboratorio 08: diferencias de energías de enlace del modelo existente, mapa de signos y selección Z/N. Se excluyen masas hijas fuera del dominio. No representa límites experimentales. Pruebas ejecutadas: sintaxis de ambos scripts y 127554 aserciones de finitud, identidades telescópicas y casos límite. Pendiente navegador, fuentes externas y despliegue. No se modifica config.js ni Cloudflare.
