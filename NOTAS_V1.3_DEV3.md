# v1.3-dev3 — Biblioteca editorial (15/12/2026)
Base: ZIP v1.2 y recuperación v1.3-dev2 inspeccionados; no repositorio remoto ni copia local actual del usuario.
- Se sustituye únicamente la página de biblioteca y se incorpora CSS aislado. Agrupación por categoría, recuento, tarjetas y navegación por anclas, exclusión de borradores. Ilustración propia para ondas; otras publicaciones reciben una cabecera genérica, no una imagen científica inventada.
- Tiempo de lectura aproximado: palabras del Markdown (sin etiquetas HTML) / 200, redondeo superior. Incluye referencias y sintaxis residual; no es una medición.
- Esquema ampliado con fechas opcionales `published` y `updated`, entre comillas, formato YYYY-MM-DD. No se inventan fechas del artículo existente. La expresión regular verifica formato, no calendario.
- Se añade `tests/test-publicacion.cjs` para ejecutar tras build: comprueba archivos publicados, ocho IDs del laboratorio, enlaces desde portada, scripts locales del laboratorio y configuración oficial de redes. No verifica ejecución de JS ni interacción real.
- Se conserva sin modificar portada, laboratorio, redes, dependencias, Cloudflare y artículos existentes.
- Pruebas ejecutadas: sintaxis Node del nuevo test y comprobación de los ocho IDs en HTML recuperado. Compilación y prueba sobre dist real pendientes; no se dispone de node_modules del proyecto ni del repositorio local actual. Validar visualmente móvil y escritorio.
## Instalación
Copiar contenido de este ZIP en raíz del proyecto. `npm.cmd test`, `npm.cmd run build`, `node tests/test-publicacion.cjs`, `npm.cmd run preview`. No publicar si falla alguna comprobación. Incorporar estas notas al registro de desarrollo sin borrar entradas previas.
