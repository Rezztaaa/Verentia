# Axiomera v1.9-dev4 — Laboratorio bilingüe

Fecha de registro: 16/12/2026. Entrega incremental, pendiente de validación local y pública.

## Objetivo y decisión técnica
Internacionalizar las ocho simulaciones sin duplicar ni alterar los seis motores físicos. Se conserva `/laboratorio.html`; se añade `/en/lab/` como HTML estático bajo `public/en/lab/index.html`, publicado por Astro junto con sus otros recursos. El inglés es estadounidense. Los identificadores internos permanecen en español para conservar el contrato DOM de los scripts. Las páginas todavía no traducidas se indican como españolas.

## Archivos
- `templates/lab-en.html`: traducción de la interfaz histórica v1.3-dev2, con explicaciones, unidades, controles, leyendas, accesibilidad, limitaciones y referencias originales; canonical y hreflang recíproco.
- `templates/lab-ui.json`: diccionario de textos dinámicos de los seis controladores.
- `scripts/install-lab-en.mjs`: instalación incremental (vista previa por defecto, escritura con --apply). Añade selector en el laboratorio español, página inglesa, localización de los seis controladores según `document.documentElement.lang`, enlaces desde portada y biblioteca inglesas, sitemap y ruta en auditor SEO. Reutiliza el fragmento manual de Cloudflare Web Analytics si detecta uno inequívoco. Se detiene si encuentra determinadas anclas o scripts inesperados. No modifica los seis motores, Worker, KV, CSS ni credenciales.
- `tests/test-lab-en.mjs`: 26 comprobaciones de IDs, scripts compartidos, secciones, sintaxis JS y repetibilidad de funciones de instalación.

## Simulaciones
1. Onda armónica. 2. Desintegración esperada. 3. Oscilador masa–muelle. 4. Desintegraciones individuales. 5. Cadenas de Bateman. 6. Bethe–Weizsäcker. 7. Mapa nuclear. 8. Energías de separación. Se mantiene la distinción entre predicciones de modelo y datos experimentales; no se introducen nuevos resultados físicos.

## Pruebas ejecutadas
Sobre reconstrucción histórica hasta v1.9-dev3: 26 comprobaciones del nuevo test superadas; instalador en modo previo y aplicado: 12 archivos; segunda aplicación: 0 cambios. Auditor `inspect` sobre HTML inglés: cero errores. Comparación de atributos de todos los inputs, selects, options, canvas y SVG (excepto aria-label): iguales. Los seis motores en public son idénticos byte a byte antes/después. Suites históricas: modelos 49, nuclear 12, Bateman 82, masas 26, mapa 301, separación 127554; total 128024 comprobaciones reportadas. Esas suites utilizan las copias de cálculo de tests/; la identidad de public se comprueba por separado. No se ha ejecutado Astro ni un navegador ni desplegado en producción.

## Servicios y coste
Astro, Cloudflare Workers/Assets, GitHub y Search Console existentes. Referencias de estudio preservadas: OpenStax, artículo histórico de Bateman (DOI 10.1017/S0305004100015860), referencia histórica del modelo semiempírico (Wikipedia). No se han revalidado los enlaces ni revisado independientemente los coeficientes. Sin APIs ni dependencias nuevas; coste adicional previsto 0 €.

## Límites / siguientes pasos
El HTML inglés deriva del paquete histórico y no de la copia local actual. Revisar cualquier modificación local posterior de laboratorio.html; el instalador no sincroniza automáticamente textos nuevos. No se garantiza detección de todos los cambios locales; revisar git diff. El test compara IDs y scripts históricos y puede necesitar adaptación si se añaden controles o scripts propios (incluida analítica). No se han comprobado visualmente gráficos, botones, animaciones, mapas, ni analítica en producción. Verificar las ocho simulaciones y repetir auditor SEO después de `npm.cmd run build`. CLS anterior 0,245 sigue pendiente para v2.0. Incorporar este registro al segundo PDF cuando lo solicite el usuario.
