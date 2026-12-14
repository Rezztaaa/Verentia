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
