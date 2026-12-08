# Biblioteca UNPHU

Propuesta A: `landings/biblioteca.html`, con décadas horizontales. Incluye hero, 49 acontecimientos, siete décadas, paginación y detalle completo en un diálogo.

El contenido completo procede de `Cronologia_Biblioteca_Central_UNPHU.docx`. Los títulos breves se redactaron para la presentación; el cuerpo de cada acontecimiento se conserva íntegro. Las imágenes proceden de la carpeta `trab/biblio` y se contrastaron con el índice fotográfico. Los acontecimientos sin fotografía identificada muestran una composición tipográfica con el año, sin atribuirles imágenes de otra fecha. El selector no añade hitos a décadas con poco contenido.

## Fuentes y diferencias

- Referencia del hero y enlaces de recursos: https://unphu.edu.do/biblioteca
- Se priorizó la cronología principal: Servicio de Referencia Virtual en **2020**. El índice de fotos lo ubica en 2019 dentro de la década de 2020.
- Se conserva **1989** para la inauguración del edificio, según ambos documentos entregados; la página web consultada indica 1987.
- La fotografía de construcción lleva 1980 en el nombre, pero se asocia al hito de 1982 siguiendo el índice fotográfico entregado.
- La fotografía de creación de ABUD está guardada en la carpeta 1960; se asocia a 1980 según el texto y el índice.
- No se incluyó como hito la imagen cuyo nombre alude a una presentación en INTEC en 2024 porque no figura un acontecimiento equivalente en la cronología principal.

## Edición

`assets/js/biblioteca-source.json` contiene los textos extraídos del documento y `assets/js/biblioteca-images.json` conserva los nombres originales del archivo fotográfico. `assets/js/biblioteca-build.cjs` asigna títulos e imágenes y genera el HTML de la propuesta A y `assets/js/biblioteca-content.js`. Ejecutar desde la raíz con `node assets/js/biblioteca-build.cjs` tras modificar esas fuentes. Los estilos están en `assets/css/biblioteca.css` y la interacción compartida en `assets/js/landing-biblioteca.js`.

Los botones del hero enlazan al catálogo y a la cronología. El cierre lleva a la página institucional de recursos. No se ha publicado el proyecto.

La versión React/Next.js se entrega en `integrations/biblioteca-next`, únicamente con la propuesta A.
