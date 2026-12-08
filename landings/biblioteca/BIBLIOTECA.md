# Biblioteca UNPHU — fuentes, generación e integración

Referencia: **2026-12-08**. Aplica [AGENTS.md](../../AGENTS.md). Consulta también [ARCHITECTURE.md](../../docs/ARCHITECTURE.md) y el [README de la entrega React](../../integrations/biblioteca-next/README.md).

## Alcance

La propuesta A vive en `landings/biblioteca/index.html`: hero, 49 acontecimientos de 1966–2026, siete décadas horizontales, paginación de tres tarjetas y detalle completo en diálogo. La entrega React contiene únicamente la sección de historia, sin hero ni navegación de demostración.

El contenido completo procede, según el registro del proyecto, de `Cronologia_Biblioteca_Central_UNPHU.docx`. Los títulos breves son editoriales y el cuerpo se conserva íntegro. El documento original no está versionado aquí; las fuentes disponibles para trabajar son los JSON y el generador. Las imágenes se registraron como procedentes de `trab/biblio` y contrastadas con el índice fotográfico; esa ruta de origen no es una dependencia de ejecución.

Los acontecimientos sin fotografía identificada muestran una composición con el año. No les asignes una foto de otra fecha para rellenar el espacio, ni añadas hitos a décadas con pocos acontecimientos.

## Archivos y fuente de verdad

- `landings/biblioteca/build/biblioteca-source.json`: textos y años extraídos del documento fuente.
- `landings/biblioteca/build/biblioteca-images.json`: índice de imágenes y nombres de procedencia.
- `landings/biblioteca/build/biblioteca-build.cjs`: títulos breves, mapeo de fotos por posición y plantilla HTML.
- `landings/biblioteca/images/`: imágenes reales del sitio estático.
- `landings/biblioteca/index.html`: **salida generada**.
- `landings/biblioteca/js/biblioteca-content.js`: **salida generada**, expone `window.BIBLIOTECA_EVENTS`.
- `landings/biblioteca/css/biblioteca.css`: presentación específica; el HTML también carga `../../shared/css/global.css` y Lato.
- `landings/biblioteca/js/landing-biblioteca.js`: selector, paginación y diálogo del sitio estático.
- `integrations/biblioteca-next/components/HistoriaBiblioteca/`: implementación React independiente.
- `integrations/biblioteca-next/public/biblioteca/`: copia de imágenes para el anfitrión.

No edites solamente una salida generada: la siguiente ejecución del generador borrará ese cambio. Si ajustas hero, metadatos, enlaces o estructura del HTML generado, modifica también su plantilla en `biblioteca-build.cjs`.

## Regenerar sin perder cambios

1. Revisa el diff existente del HTML y de `biblioteca-content.js` antes de sobrescribirlos.
2. Cambia la fuente correspondiente: textos/años en JSON, títulos/fotos/plantilla en el generador.
3. Si insertas o reordenas acontecimientos, actualiza los arrays posicionales `titles` y `photo`. El generador comprueba longitudes, pero eso no demuestra que cada foto esté asociada al hito correcto.
4. Si incorporas una foto, comprueba el índice y añade el archivo físico a `landings/biblioteca/images/`; el generador no copia imágenes.
5. Ejecuta desde la raíz:

```powershell
node landings/biblioteca/build/biblioteca-build.cjs
```

6. Inspecciona el diff de **ambos** destinos generados, los IDs `hito-*`, años, textos y fotos. Los IDs dependen de la posición; reordenar puede cambiarlos.
7. Si la petición afecta también a React, sincroniza sus datos y recursos explícitamente y revisa esa versión.

El script usa Node/CommonJS y `node:fs`, sin dependencias adicionales. No hace falta regenerar para editar solamente CSS o interacciones. No lo ejecutes como una comprobación de solo lectura.

## Sincronizar la versión React

El generador **no** actualiza `data.ts`, TSX, CSS Modules ni `public/biblioteca/`.

Si se pide conservar ambas entregas equivalentes:

- Lleva los acontecimientos aprobados a `integrations/biblioteca-next/components/HistoriaBiblioteca/data.ts`, conservando su exportación tipada `acontecimientos`.
- Copia las imágenes necesarias a `integrations/biblioteca-next/public/biblioteca/` y verifica sus nombres exactos.
- Reproduce los cambios de interacción/presentación en TSX/CSS Modules cuando correspondan; copiar CSS global no sustituye esa adaptación.
- Compara datos completos de ambas versiones, referencias de fotos y diálogos.

La revisión de referencia encontró los datos equivalentes, con 49 acontecimientos y 33 fotografías distintas utilizadas. No hay sincronización automática.

## Fuentes y diferencias históricas registradas

Estas decisiones proceden de la documentación previa; no son una nueva verificación web de vigencia:

- Referencia del hero y enlaces de recursos: [Biblioteca institucional](https://unphu.edu.do/biblioteca).
- Servicio de Referencia Virtual en **2020**, según la cronología principal; el índice de fotos lo ubica en 2019 dentro de la década de 2020.
- Inauguración del edificio en **1989**, según ambos documentos entregados; la página web consultada en el trabajo original indicaba 1987.
- La fotografía de construcción lleva 1980 en el nombre y se asocia al hito de 1982 siguiendo el índice entregado.
- La fotografía de creación de ABUD estaba en la carpeta 1960 y se asocia a 1980 según texto e índice.
- La imagen de una presentación en INTEC en 2024 no se convirtió en hito porque no figura un acontecimiento equivalente en la cronología principal.

No cambies estas decisiones por deducción. Si llega una fuente institucional nueva, registra qué corrige y actualiza ambas entregas cuando corresponda.

## Comportamiento y verificación

Los botones del hero enlazan al catálogo y a la cronología; el cierre enlaza a recursos institucionales. La cronología permite flechas, Home/End, paginación, apertura de texto completo, Escape y retorno de foco.

Comprueba datos, imágenes, siete décadas, límites de página, teclado y diálogo tras cambios funcionales. La versión estática asume el conjunto actual de datos; la versión React añade estado vacío y opciones de datos/base de imágenes. No supongas que una prueba en una versión cubre a la otra.

Distribución de referencia: 1960: 3; 1970: 5; 1980: 9; 1990: 1; 2000: 4; 2010: 16; 2020: 11. Si se aprueban nuevos datos, actualiza estos recuentos.

Las imágenes PNG de la raíz (`biblioteca-*.png`) son referencias visuales de iteraciones anteriores, no pruebas actuales ni fuentes de contenido. El estado de validación React se registra en [VALIDACION.md](../../integrations/biblioteca-next/VALIDACION.md). Esta tarea documental no publica ni instala la entrega en otro proyecto.
