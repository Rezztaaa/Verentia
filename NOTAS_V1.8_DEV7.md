# v1.8-dev7 — Integración social (15/12/2026)

Objetivo: separar la identidad científica de la futura identidad personal sin inventar perfiles ni alterar las redes oficiales. Se añade «Detrás de Axiomera» en la página existente de redes. El estado inicial es en preparación; los enlaces personales permanecen vacíos hasta que el propietario decida publicarlos.

## Archivos
- `scripts/install-social.mjs`: instalador incremental, vista previa por defecto, `--apply` para escribir; conserva HTML existente, incluido cualquier beacon de analítica; evita duplicados mediante marcador y rechaza estructuras ambiguas.
- `public/personal-channel.js`: configuración separada de YouTube, Twitch y TikTok, vacía por defecto; genera enlaces solo para HTTPS y dominios permitidos, sin credenciales ni puertos no estándar. No incrusta reproductores, no hace consultas a redes ni carga rastreadores nuevos.
- `tests/test-social.mjs`: 11 aserciones sobre conservación, idempotencia, estructuras inválidas, estado vacío y validación de URL.

## Servicios
YouTube (youtube.com): vídeo y directos; Twitch (twitch.tv): opción para directos; TikTok (tiktok.com): vídeo corto. Son opciones, no cuentas creadas ni servicios contratados. No se usa API externa. Coste adicional del código: cero.

## Evidencias
Node v22.16.0: 11 aserciones superadas. Instalador aplicado dos veces sobre `public/enlaces.html` extraído de v1.3-dev2: primera actualización, segunda sin cambios. Revisados config.js y site.js históricos, sin modificarlos. No se ha compilado Astro, probado en navegador ni accedido al repositorio local o desplegado. No se han comprobado perfiles personales porque aún no existen en la configuración. Validación de dominio no equivale a comprobar propiedad de una cuenta. El problema CLS de v1.8-dev5 permanece pendiente; hotfix no mejoró la medición según usuario. Segundo PDF pendiente hasta petición expresa.

## Uso
Copiar archivos; ejecutar `node tests/test-social.mjs`, `node scripts/install-social.mjs`, `node scripts/install-social.mjs --apply`, `npm.cmd run build`. Revisar `git diff -- public/enlaces.html`. Para activar enlaces en el futuro, editar la lista `channels` del JS con URLs propias verificadas. No se cambia el sitemap porque no se crea una página nueva.
