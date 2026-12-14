# Axiomera — protocolo de aceptación v1.0-rc1

No marcar como superada una comprobación sin evidencia. Usar la versión real en GitHub y registrar hash (`git rev-parse HEAD`), navegador, fecha y resultado.

## Pruebas pendientes
- Abrir las seis páginas en escritorio y móvil; comprobar consola (F12), errores de recursos, navegación y desbordamiento horizontal.
- Ondas: reproducción, pausa, reanudación, reinicio, tiempo manual, cambio de A, lambda y f. Verificar continuidad al repetir los 10 s para frecuencias admitidas y preferencia de movimiento reducido. Comprobar que la onda se detiene fuera de pantalla.
- Radiactividad: N0=1000, semivida=20 s, t=20 s: N=500, actividad=17,3287 Bq. Comprobar t=0 y extremos de controles.
- Oscilador: m=1 kg, k=4 N/m, A=0,5 m: omega=2 rad/s, periodo=pi s, energía=0,5 J. Comprobar posición inicial y periodicidad.
- Instagram y TikTok: enlaces oficiales correctos; redes sin configurar no deben tener enlaces ficticios.
- Revisar bibliografía externa, accesibilidad por teclado, contraste, Lighthouse y metadatos. Confirmar HTTPS, despliegue automático y que no se publiquen archivos de desarrollo innecesarios.
- Revisar privacidad: no añadir analítica, cookies ni formularios sin evaluar obligaciones correspondientes; no exponer datos personales ni secretos en el repositorio.

## Criterio de aceptación
Sin fallos críticos o altos abiertos; registrar fallos menores y decisiones. Revisión independiente de Claude sobre código real, reproducibilidad y física. Confirmar despliegue de la revisión aprobada antes de etiquetar v1.0.

## RC4 — comprobación local por el propietario
1. Ejecutar `git status` y `git rev-parse HEAD`; registrar salida.
2. Abrir con Live Server las seis páginas (inicio, artículos, ondas, laboratorio, redes y contacto). En F12 comprobar consola y recursos.
3. Laboratorio: verificar movimiento, pausa, cambio de frecuencia a 0,7 Hz, continuidad al reiniciar a 10 s y movimiento reducido. Comprobar que al editar el tiempo la reproducción se pausa.
4. En móvil (o emulación de 390 px), abrir y cerrar menú, comprobar ausencia de desplazamiento horizontal y controles táctiles.
5. Ejecutar `node test-modelos.cjs` si Node está instalado: deben pasar 13 + 36 comprobaciones. No sustituye a la validación visual.
6. Tras push, verificar URL pública y despliegue. Descargar ZIP completo del repositorio y entregarlo con PROMPT_CLAUDE.md al auditor independiente.
