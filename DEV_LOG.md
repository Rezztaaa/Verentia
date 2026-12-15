# Registro de desarrollo
## v0.3
Se parte del ZIP original v0.1, no de una descarga del repositorio remoto. Se conserva el logo original y se añade una interfaz editorial azul marino/turquesa. HTML, CSS y JS nativos para evitar dependencias y compilación. Se incorpora una onda de demostración y = A sen(kx − ωt), con dos periodos espaciales en la gráfica, fase variable y amplitud ajustable en unidades arbitrarias. No es una simulación calibrada ni representa datos experimentales. El usuario no ha facilitado enlaces oficiales; no se inventan.
Pruebas realizadas: node --check script.js correcto; análisis de IDs únicos, destinos de anclas y existencia de recursos correcto. El intento de captura con Chromium agotó el tiempo disponible; no se confirma apariencia ni interacción real. Pendiente comprobar móvil, controles y navegación en Live Server.

## v0.4
Base: copia local del ZIP v0.3; no se ha consultado GitHub ni modificado el repositorio del usuario. Se separan enlaces y contacto para facilitar una URL de biografía y evitar mezclar contenido editorial con redes. config.js centraliza URLs; site.js valida HTTPS y dominio de plataforma antes de crear enlaces, y usa textContent para texto. No se han inventado cuentas ni correo. Menú móvil con estado aria-expanded, Escape y alternativa visible sin JS. Favicon SVG simplificado inspirado en el logotipo, no reproducción exacta. Metadatos de texto preparados; imagen social y URL canónica pendientes de dominio público. Iconos de redes son pictogramas genéricos, no recursos oficiales.
Pruebas realizadas: node --check de los tres scripts correcto; análisis de IDs únicos, recursos locales y destinos de anclas en las tres páginas correcto. Chromium/Playwright no pudo abrir el archivo local por política del entorno (ERR_BLOCKED_BY_ADMINISTRATOR); no se completaron pruebas visuales ni de interacción. Pendiente comprobar menú, enlaces y onda en Live Server.

## v0.6 — Biblioteca
- Base inspeccionada: copia local v0.4, no repositorio remoto.
- Decisión: páginas HTML estáticas sin dependencias; facilita mantenimiento y despliegue.
- Entrega parcial: no incluye config.js ni configuración Cloudflare para preservar cambios locales.
- Artículo original de demostración sobre ondas; referencias OpenStax §§16.1–16.2 consultadas mediante búsqueda.
- Pruebas: análisis HTML, destinos internos y fragmentos contra base v0.4 y actualización; no prueba de navegador ni despliegue.

## v0.7
Base: archivos locales v0.4 y v0.6, no repositorio remoto. Se mantiene la demo de inicio y se enlaza un laboratorio independiente. Tres modelos analíticos: onda transversal con velocidad de fase implícita, desintegración exponencial esperada sin cadenas, oscilador ideal sin pérdidas. Se usan unidades SI y ejes explícitos; el gráfico es muestreo de soluciones analíticas, no integración numérica. Controles de tiempo manuales por reproducibilidad; sin animación automática. Sin dependencias ni cambios en config.js o despliegue. Referencias de estudio OpenStax incluidas; enlaces de los dos temas nuevos no verificados en esta sesión.
Pruebas ejecutadas: node --check modelos.js y laboratorio.js correctos; 13 aserciones numéricas superadas; 93 referencias locales verificadas y IDs únicos en 6 páginas de la base combinada. No se ha ejecutado prueba visual ni interacción real en navegador ni despliegue.

## v0.8
Base: ZIP acumulados v0.4, v0.6 y v0.7; no repositorio remoto. URL canónica provisional facilitada por el usuario. No se toca config.js ni Cloudflare. SEO técnico no garantiza indexación. Contacto no incluido en sitemap por falta de correo; sigue accesible. Se mantiene logo PNG original y se añade WebP de 768 px. Se suspende animación al salir de vista o pestaña oculta; se respeta movimiento reducido. Se mejora navegación por teclado y tamaños táctiles.

Pruebas ejecutadas: node --check script.js correcto; 13 comprobaciones numéricas de regresión superadas; 93 referencias locales y fragmentos válidos, IDs únicos y una canonical por cada una de las seis páginas; sitemap XML parseable. Logo PNG original 1.599.418 bytes; WebP 28.188 bytes. No se ha medido Lighthouse ni probado navegador real, indexación o despliegue.

## v0.9 — Animación de ondas y revisión parcial (14/12/2026)
- Base inspeccionada: ZIP acumulados v0.4, v0.6, v0.7 y v0.8; no se consultó el repositorio remoto.
- Causa: el laboratorio v0.8 representaba perfiles estáticos con tiempo manual. Se añade reproducción automática de la onda, pausa, reanudación, reinicio y ajuste manual del tiempo que pausa la reproducción. El reloj avanza por requestAnimationFrame y vuelve a cero a los 10 s; puede observarse una discontinuidad al reiniciar si f no completa un número entero de ciclos (los valores discretos actuales de 0,1 Hz sí completan ciclos en 10 s). En caso de frames largos se limita el incremento a 0,1 s; no es un reloj de precisión.
- Se actualiza solamente la curva durante la animación, sin reconstruir ejes ni resultados aria-live; se detiene fuera de pantalla o en pestañas ocultas y se respeta la preferencia de movimiento reducido. La onda de inicio conserva su animación; el artículo enlaza directamente al experimento.
- Física: se mantiene y=A sen(2π(x/λ−ft)); propagación en +x, v=λf. Radiactividad y oscilador conservan sus controles manuales.
- Pruebas ejecutadas: node --check de laboratorio.js y script.js; 13 aserciones físicas existentes superadas; 93 referencias locales y fragmentos válidos y IDs únicos en seis páginas reconstruidas. Playwright/Chromium intentó cargar el laboratorio por HTTP local, pero devolvió ERR_BLOCKED_BY_ADMINISTRATOR antes de probar interacción. No se verificaron accesibilidad completa, seguridad integral, bibliografía externa, rendimiento real ni despliegue. Auditoría independiente con Claude pendiente.
- Entrega parcial: no incluye config.js, .git ni configuración de Cloudflare. No sustituir el repositorio completo.

## v1.0-rc1 — Auditoría previa (14/12/2026)
Base: ZIP acumulados v0.4, v0.6, v0.7, v0.8 y v0.9. No se consultó el repositorio remoto ni se confirmó su equivalencia. La configuración social de la copia reconstruida es la plantilla vacía; no se entrega para conservar la configuración real.
Hallazgo: durante la reproducción de ondas, el reloj continuo se usaba para el perfil mientras el control de tiempo y su salida mostraban el valor cuantizado. Se elimina la sustitución del tiempo leído del control por el reloj continuo en update(); el reloj sigue acumulando tiempo para evitar errores de redondeo acumulativos. El perfil y la lectura comparten ahora la resolución del control (0,01 s).
Pruebas: node --check de todos los JS de la base antes del cambio y de laboratorio.js después; 13 aserciones matemáticas antes y después; comprobación de recursos y fragmentos locales e IDs únicos en seis páginas. Chromium pudo iniciarse pero bloqueó navegación local y navegación simulada por política ERR_BLOCKED_BY_ADMINISTRATOR. No hay prueba real de interacción, Lighthouse, verificación bibliográfica externa, seguridad completa ni auditoría Claude. No se declara versión estable.

## Axiomera v1.0-RC2 — 14/12/2026
Cambio de marca desde Verentia por decisión del titular tras detectar una solicitud anterior en clase 41. Se reconstruye la base desde los ZIP v0.4 a RC1, no desde GitHub. Se renombra la interfaz, metadatos y símbolos JS, se sustituyen PNG, WebP, favicon y tarjeta social por un diseño provisional original con A y onda. Se vacía config.js deliberadamente: las cuentas antiguas no deben anunciarse como oficiales de Axiomera. El host antiguo se mantiene únicamente como URL técnica en canonical, Open Graph, robots y sitemap hasta confirmar el nuevo despliegue. No se altera la física ni la configuración de Cloudflare. No se ha comprobado disponibilidad de marca por similitud, dominios, navegador ni despliegue. Conservar .git y archivos locales de despliegue.
Pruebas RC2 ejecutadas: sintaxis de todos los JS, 13 comprobaciones matemáticas, 93 referencias locales y fragmentos e IDs únicos.

## Axiomera v1.0-RC3 — 14/12/2026
- Base: ZIP RC2, no repositorio remoto. Se integra el logotipo elegido (PNG transparente y versión blanca), WebP de 768 px para la web, favicon recortado y tarjeta social de 1200 × 630 px. Se usa la variante clara para asegurar contraste sobre paneles oscuros.
- Se actualizan canonical, Open Graph, robots y sitemap al host axiomera.onescience76.workers.dev, inferido del renombrado confirmado por el usuario; comprobar URL real antes del despliegue.
- No se modifica la física, config.js, Git ni configuración de Cloudflare. Se conservan los documentos históricos. Los SVG provisionales ya no se usan en las páginas.
- Pruebas: 13 aserciones numéricas, sintaxis JS, referencias locales, IDs, canonical y XML. No se ha comprobado navegador, Lighthouse, despliegue ni auditoría independiente. Redes y registro de marca pendientes.

## v1.0-RC4 — Preparación de aceptación
- Base: ZIP RC2 superpuesto con ZIP RC3; no se inspeccionó el repositorio remoto.
- Reloj de onda: redondeo explícito a centésimas antes de asignar el control temporal, para no depender de cómo el navegador normalice el paso del slider. Se conserva el reloj acumulado y el movimiento automático.
- Se añadieron 36 comprobaciones numéricas: continuidad al reiniciar a 10 s para las 30 frecuencias permitidas, extremos de población y amplitud, y periodicidad en extremos de masa y rigidez. Resultado de `node test-modelos.cjs`: 13 originales + 36 nuevas superadas.
- Inspección estática de 6 HTML: 93 referencias locales sin errores; IDs únicos y etiquetas con destino. Sintaxis JS comprobada.
- Chromium/Playwright: navegación bloqueada por ERR_BLOCKED_BY_ADMINISTRATOR antes de la primera página; ninguna prueba de interfaz se considera aprobada.
- No se cambia config.js, dominio ni configuración de Cloudflare. Auditoría independiente y aceptación en navegador pendientes.

## v1.1-dev1 — Estadística nuclear
Base reconstruida de RC2–RC4; se abre rama de desarrollo funcional sin declarar v1.0 estable. Se añade una realización de vidas independientes exponenciales por transformación inversa de una secuencia pseudoaleatoria reproducible (LCG de 32 bits, no criptográfico), comparación con esperanza y desviación típica binomial, curva escalonada y reproducción voluntaria a escala de cinco semividas en 15 segundos. El reloj se pausa al ocultar la página o salir de vista. El modelo no representa detectores ni cadenas. No se toca configuración social, assets ni despliegue. Pruebas ejecutadas: 49 aserciones anteriores y 12 nuevas (incluye promedio de 200 realizaciones con tolerancia de 2 núcleos, no certificación estadística del generador); sintaxis de ambos JS nuevos correcta. Pendiente navegador, revisión independiente y despliegue. El control de tiempo tiene resolución de 0,01 s; durante reproducción el reloj interno es continuo y el control se redondea visualmente.

## v1.1-dev2 — Cadena padre–hija–estable
Base: ZIP RC2, RC3, RC4 y dev1 superpuestos; no repositorio remoto. Se añade laboratorio 05, con solución analítica de Bateman, actividades, cociente, escenarios y reproducción voluntaria. Hipótesis: población inicial exclusivamente padre, ramificación unitaria, hija radiactiva y nieta estable, sin fuentes externas. Se usa expm1 y el límite de tasas iguales para evitar cancelación numérica; reloj continuo con presentación a centésimas. No se toca config.js, assets ni despliegue. Pruebas ejecutadas: 49 anteriores, 12 estadísticas y 82 nuevas (conservación, positividad, igualdad y proximidad de tasas, equilibrios, derivada y validación de entrada); sintaxis JS nueva y referencias/etiquetas locales del laboratorio e IDs únicos verificadas. No se ha probado interacción en navegador ni despliegue; DOI bibliográfico pendiente de comprobación externa. Auditoría independiente y v1.0 estable pendientes.


## v1.1-dev3 — Bethe-Weizsäcker
Nuevo experimento 06: contribuciones con signo, energía total y por nucleón. Modelo separado de la interfaz; coeficientes 15.75, 17.8, 0.711, 23.7, 11.18 con apareamiento A^(-1/2), fuente: https://en.wikipedia.org/wiki/Semi-empirical_mass_formula . No es una tabla experimental ni un criterio de estabilidad. Copiar sobre dev2; conservar config.js y despliegue. Prueba: node test-masas.cjs.

Validación ejecutada: 26 comprobaciones nuevas; 143 anteriores (13+36+12+82); sintaxis de ambos JS, IDs únicos y rutas locales de laboratorio verificadas. No se ejecutó navegador ni se verificó despliegue. Base reconstruida de RC2 a dev2.

## v1.1-dev4 — Mapa nuclear
Mapa de 21 358 combinaciones teóricas de Z,N y mínimos de masa atómica isobáricos (298 valores de A), reutilizando masas.js. Selección por clic o teclado mediante deslizadores. No representa núclidos observados; sin capas ni criterios de emisión. La escala satura a 9 MeV/nucleón. Pruebas ejecutadas: node test-mapa.cjs (3 comprobaciones globales y 298 mínimos exhaustivos), node test-masas.cjs (26), node --check mapa.js y mapa-ui.js. Pendiente navegador, regresión de versiones anteriores y despliegue. Base: laboratorio.html y documentación de dev3; actualización incremental sobre dev3, sin tocar config.js ni Cloudflare.

## v1.1-dev5 — Energías de separación
Se añade el laboratorio 08: diferencias de energías de enlace del modelo existente, mapa de signos y selección Z/N. Se excluyen masas hijas fuera del dominio. No representa límites experimentales. Pruebas ejecutadas: sintaxis de ambos scripts y 127554 aserciones de finitud, identidades telescópicas y casos límite. Pendiente navegador, fuentes externas y despliegue. No se modifica config.js ni Cloudflare.

## v1.2 piloto Astro
Migración incremental: páginas editoriales desde colección Markdown, layout común, sitemap generado; cuatro páginas estáticas conservadas. Sin cambios en modelos. Base: ZIP RC2 a dev5, no GitHub. npm registry inaccesible por DNS; no se ha compilado Astro ni probado navegador. Se recomienda probar en carpeta independiente.
\nPruebas: npm test ejecutado correctamente (seis scripts); node --check de scripts públicos correcto. No se ha ejecutado Astro.
