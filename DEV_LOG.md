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
