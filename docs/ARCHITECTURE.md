# Arquitectura y contratos del proyecto

Referencia de código: **2026-12-08**. Las instrucciones de trabajo están en [AGENTS.md](../AGENTS.md); los comandos y la verificación, en [QUICK_START.md](QUICK_START.md). Este documento describe la implementación existente, no un backend o una migración ya realizada.

## 1. Modelo de ejecución

El sitio principal sirve archivos estáticos. Cada HTML declara sus estilos y scripts; no existe router de aplicación, bundler, sistema de imports del navegador ni gestor de componentes compartido. La única excepción de tecnología es la entrega independiente React en `integrations/biblioteca-next/`.

Los módulos específicos suelen ser IIFE con `'use strict'`. Los helpers generales también declaran funciones en el ámbito global y las exponen agrupadas en `window`. Evita colisiones al añadir funciones o cargar varias implementaciones juntas.

Hay tres formas de componer páginas:

1. HTML que contiene su contenido, con JS para carruseles, pestañas o modales.
2. HTML con puntos de montaje `data-*`, un objeto de contenido y un renderizador que crea el DOM.
3. Biblioteca: HTML y datos generados mediante Node, más un explorador de navegador; la entrega React reproduce el explorador con estado y CSS Modules.

No conviertas todas las páginas al mismo modelo como efecto secundario de un cambio local.

## 2. Entradas, rutas y hosting

- `index.html` es el directorio de demostración. `shared/js/directorio.js` mantiene `LANDINGS` con `title`, `tag`, `description`, `href`, `added`, `badge` y `cta`. Filtra título/etiqueta sin distinguir acentos y ordena por fecha o alfabeto.
- `landings/<nombre>/*.html` y `micrositios/<nombre>/*.html` usan `../../shared/` para recursos globales y `css/`, `js/`, `images/` locales para recursos propios. Desde `css/*.css` locales, las imágenes propias se enlazan como `../images/` y las compartidas como `../../../shared/images/`.
- Toda landing o micrositio nuevo se crea en su propia carpeta en `kebab-case` (sin archivos HTML sueltos en `landings/` ni carpeta `assets/` en la raíz) y se registra manualmente en `shared/js/directorio.js`.
- `catalogo/index.html` usa `../shared/` para lo global, `css/` y `js/` propios, y rutas relativas a `../landings/` para los estilos/imágenes de muestra.
- Los enlaces entre páginas de una misma carpeta pueden ser `vacante.html?id=...`, `detalle.html?id=...`, `index.html#...`, etc.
- `404.html` es la página de error de hosting y usa recursos desde `/shared/`, independientemente de la profundidad de la URL fallida.
- `landings/error-404/index.html` es la página de demostración; no sustituye automáticamente la de hosting.

Conserva la convención `kebab-case` en minúsculas para carpetas y archivos: Windows puede tolerar diferencias que un hosting sensible a mayúsculas no tolera.

`vercel.json` tiene `cleanUrls: false` y `trailingSlash: false`, además de la cabecera global `X-Robots-Tag: noindex, nofollow, noarchive` para evitar la indexación en buscadores del despliegue de trabajo en Vercel sin añadir metaetiquetas `noindex` a las páginas integrables. Con URLs limpias, una portada como `/micrositios/bienestar-estudiantil/index.html` puede pasar a una URL sin extensión y sin barra final. El navegador resolvería `apoyo-emocional.html` un nivel por encima. Mantener las URLs `.html` preserva los enlaces relativos existentes. Activar barra final indiscriminadamente también cambia la resolución de páginas internas.

Las rutas insertadas mediante JS se resuelven respecto al documento. `CONFIG.paths` en `shared/js/config.js` usa `../../shared` (profundidad estándar de `landings/<nombre>/` y `micrositios/<nombre>/`); comprueba cada consumidor de `getAssetUrl`.

## 3. Dependencias y arranque

Patrón habitual del `head`: Tailwind CDN, fuentes/iconos, `tailwind-config.js`, CSS global, CSS de shell y CSS específico. No todas las páginas usan todo: Biblioteca no usa Tailwind; el directorio tiene sus propias dependencias.

Los scripts de fin de `body` cargan normalmente:

1. `config.js`, utilidades, animaciones y, si se necesita, `forms.js`.
2. `common.js`.
3. Shell, datos y auxiliares visuales de la familia.
4. Renderizador o controlador de formulario.

El orden exacto del HTML es el contrato. Por ejemplo, Únete carga contenido antes de shell; lo necesario es que ambos existan antes de sus consumidores. Un renderizador puede capturar `window.*` al evaluar el script: cargar su contenido después no se arregla solo esperando al DOM.

La mayoría de los controladores esperan `DOMContentLoaded`, o ejecutan `init` si el documento ya está listo. Los renderizadores pueden necesitar volver a observar nodos recién creados para animarlos.

Precaución comprobada: `common.js` registra `initCommon` para `DOMContentLoaded` y este vuelve a registrar otro listener al mismo evento. No des por garantizado su arranque solo porque el archivo se cargó. Si una tarea afecta scroll/CTA, comprueba el comportamiento real antes de depender de él. Varias funciones `init` no son idempotentes; repetirlas puede duplicar listeners.

## 4. Recursos transversales

### Configuración

`shared/js/config.js` expone `window.CONFIG` y `window.configFunctions`: `getConfig`, `setConfig`, `getAssetUrl`, logging, `getBrandColor` y `validateConfig`.

Contiene colores, rutas, endpoints de referencia, opciones de storage y valores de ejemplo. No implementa fetch ni backend. La lectura de `process.env.API_URL` está protegida, pero los scripts clásicos del navegador no reciben variables de entorno de Node automáticamente.

### Utilidades

`shared/js/utils.js` expone `window.utils`: validación de correo, formato `es-DO`, parámetros de URL, almacenamiento JSON, debounce/throttle, medidas de DOM, portapapeles y otros helpers.

`saveToStorage`, `getFromStorage` y `removeFromStorage` usan literalmente la clave recibida; no aplican el prefijo o TTL definidos en CONFIG. No documentes expiración automática ni guardes datos sensibles.

### Formularios base

`shared/js/forms.js` expone `window.formFunctions`:

- `validateForm(form)` devuelve `{ isValid, errors }`.
- `validateInput`, errores de campo y validación en tiempo real cubren reglas básicas.
- `getFormData` agrupa valores repetidos; `populateForm` y `clearForm` administran valores.
- `handleFormSubmit(form, callback)` valida y llama al callback, con estado de carga. No implementa transporte.
- `disableForm`, `setButtonLoading` y `validateFieldMatch` son helpers disponibles.

El helper base no cubre por completo consentimiento, grupos, archivos o campos condicionales. Los controladores de Bienestar y Únete añaden sus propias reglas. No sustituyas esas reglas por una llamada genérica.

### Animaciones y acciones generales

`shared/js/animations.js` expone `window.animationFunctions`. Usa IntersectionObserver, clases y listeners para:

- `data-animate="fade"`.
- `data-stagger-container` con hijos `data-stagger`.
- `data-parallax`.
- `data-animate-number` y `data-target`.
- `data-timeline-item` y efectos de tarjetas.

La protección de movimiento reducido depende del CSS y del consumidor; no asumas que el módulo general desactiva todos los efectos por sí mismo.

`common.js` expone `window.commonFunctions`: scroll de anclas, CTA y efectos de scroll. `handleCTA` registra la acción en consola y tiene lógica pendiente. Los atributos `data-cta` no garantizan una operación real.

## 5. Estilos y catálogo

`shared/css/global.css` contiene tokens tipográficos `--text-*`, clases `type-*`, efectos y componentes compartidos, como `glass-card` y `requisitos-*`. La familia base es Lato. `shared/js/tailwind-config.js` define la extensión de tema de Tailwind; no se genera desde CONFIG ni desde las variables CSS.

Colores existentes de referencia: primary `#156b1d`, secondary `#3c6185`, tertiary `#056a39`, verde `#439441`, azul `#0A3859` y verde oscuro `#006837`. Conserva tokens y variantes de la página; no introduzcas otra paleta global por una corrección local.

Los prefijos identifican responsabilidad, aunque hay reutilización y excepciones:

- `tpl-*`: catálogo; `doc-*`: Documentación; `job-*`: Bolsa; `acr-*`: Acreditaciones.
- `intl-*`: shell de Internacionalización; `mov-*`: Movilidad.
- `bie-*`: shell de Bienestar; `bst-*`: contenido/visual de Bienestar.
- `une-*`: shell, formularios y páginas de Únete.
- `bib-*`: Biblioteca; `dir-*`: directorio; `inc-*`: Inclusión.
- `mpy-*`: MiPYMES; `tal-*`: Talento; `gol-*`: Gala; `dcu-*`: Docente UNPHU.
- `bnc-*`: Banco Nacional de Cerebros, con estilos embebidos en su HTML (y versiones reutilizables extraídas en `catalogo/css/template.css`).
- `web-*`: bloques extraídos del portal institucional `unphu.edu.do/sobre-unphu` y documentados en `catalogo/css/template.css` (Grupo K del catálogo).

`catalogo/index.html` agrupa 94 bloques reutilizables de los landings, micrositios y del portal institucional `unphu.edu.do` (excepto Biblioteca, que cuenta con su entrega independiente para Next.js): heroes, navegación y shells, contenido, búsqueda/filtros, listados/tarjetas, detalle, formularios institucionales, contacto/CTA, overlays/diálogos/estados pendientes, tokens y portal institucional (grupos A–K). Sus etiquetas y comentarios indican el origen. Carga las hojas CSS reales de cada familia (envueltas en su respectivo `.bie-page`, `.une-page`, `.intl-page`, `.gol-page`, `.tal-page`, `.mpy-page`, `.inc-page`) además de `catalogo/css/template.css`.

`catalogo/js/landing-template.js` implementa demos interactivas de búsqueda, filtros, directorio, mapa/tabla de destinos, navegación móvil, pestañas accesibles por teclado, acordeón FAQ, carruseles (básico, autoplay y scroll-snap), modales con trampa de foco, `<dialog>` nativo, formularios con máscara de cédula/condicionales/PDF/recibo en vivo, toast y acciones. Extrae únicamente lo que necesites; retira `.tpl-catalog-header`, `.tpl-index`, `[data-doc]` y comportamiento de demostración al crear una página. Cambiar un componente real no actualiza automáticamente su copia en el catálogo.

## 6. Internacionalización y Movilidad

Hay dos entradas distintas:

- `landings/internacionalizacion/index.html` con `js/landing-internacionalizacion.js`: landing directa con su modal.
- `micrositios/internacionalizacion/index.html`: portada del micrositio, contenido principalmente en HTML y shell compartido.

El shell es `micrositios/internacionalizacion/js/micrositio-internacionalizacion.js` y `css/micrositio-internacionalizacion.css`. Expone `window.MicrositioInternacionalizacion`, con escape, iconos, movimiento reducido, footer, menú y scroll spy. El footer se monta en `[data-intl-footer]`; `data-assets-base` (`../../shared`) determina la base de sus imágenes. No elimines este footer por aplicar la convención de otro micrositio.

Movilidad usa:

- HTML: `micrositios/internacionalizacion/movilidad.html`.
- Datos: `micrositios/internacionalizacion/js/movilidad-content.js` → `window.MOVILIDAD_CONTENT`.
- Render/interacción: `micrositios/internacionalizacion/js/landing-movilidad.js`.
- CSS específico: `micrositios/internacionalizacion/css/movilidad.css`.

El renderizador llena `[data-render="..."]`, actualiza metadatos y enlaza video, testimonios, modalidades, pestañas de estudiantes, mapa/lista de destinos, filtros, socios, cifras, documentos y contacto.

El objeto incluye `pending`, `meta`, `nav`, `hero`, `whyMobility`, `benefits`, `testimonials`, `about`, `mobility`, `moveni`, `modalities`, `students`, `faculty`, `destinations`, `partnerUniversities`, `kpis`, `apply`, `documents` y `contact`. Revisa el esquema comentado antes de añadir destinos o recursos.

No todos esos datos están completos. Respeta `null`, estados vacíos, `validationRequired` y botón Aplica deshabilitado. Sigue [PENDIENTES-MOVILIDAD.md](../micrositios/internacionalizacion/PENDIENTES-MOVILIDAD.md).

## 7. Bienestar Estudiantil

Carpeta: `micrositios/bienestar-estudiantil/`. No añade header/footer institucional. CSS: `css/micrositio-bienestar-estudiantil.css` y `css/bienestar-estudiantil.css`.

### Shell y capa visual

`js/micrositio-bienestar-estudiantil.js` expone `window.MicrositioBienestarEstudiantil`: escape, placeholders, anclas, FAQ, protocolo `EMERGENCY` y `buildModal`.

`EMERGENCY` alimenta tanto el modal como `emergencia-psicologica.html`, mediante `[data-bie-emergency-panel]`; los disparadores usan `data-bie-emergency-open`. Mantén una sola fuente del protocolo y los datos pendientes explícitos.

`buildModal` recibe título y HTML de cuerpo/footer ya escapado por el llamador. Gestiona apertura, cierre, bloqueo de scroll y trampa de foco (incluye enlaces, botones, `input` visibles, `select`, `textarea` y `[tabindex]` no negativos).

`js/bienestar-estudiantil-visual.js` expone `window.BienestarVisual`: selección de fotos, extractos, figuras y registro/apertura de detalles mediante `data-bst-detail`. Usa la carpeta `micrositios/bienestar-estudiantil/images/`. No confundas resumir visualmente con eliminar el texto completo: los detalles conservan contenido.

### Portada

`bienestar-estudiantil-content.js` → `window.BIENESTAR_CONTENT`; `landing-bienestar-estudiantil.js` rellena los montajes de `index.html`, oculta encabezados opcionales sin texto (`paintOptional` junto con `.bie-eyebrow[hidden]`) y crea el modal del informe.

Normativas, Derechos y deberes y Agrupaciones están comentadas en el HTML; `renderDocuments`, `renderRights` y `renderGroups` también están desactivadas en `init`. Sus datos siguen en el contenido. No reactivarlas por detectar montajes ausentes.

### Siete páginas de unidad/servicio

`bienestar-servicios-content.js` → `window.BIENESTAR_SERVICIOS`. La clave se toma de `body[data-page]`, no se deduce del nombre del archivo:

- `unidad-orientacion-vida-estudiantil.html` → `orientacion`.
- `orientacion-vocacional.html` → `orientacion-vocacional`.
- `cambio-de-carrera.html` → `cambio-de-carrera`.
- `reingreso.html` → `reingreso`.
- `apoyo-emocional.html` → `apoyo-emocional`.
- `vida-integral.html` → `vida-integral`.
- `unidad-progreso-academico.html` → `upa`.

`landing-bienestar-servicios.js` aplica `meta`, `hero` y `sections[].blocks`; monta `page-hero` y `page-sections`. Cada bloque usa `kind` del catálogo cerrado: `prose`, `subtitle`, `list`, `steps`, `cards`, `table`, `note`, `faq`, `contact`, `people`, `downloads`, `actions` o `pending`.

En `unidad-orientacion-vida-estudiantil.html` (`orientacion`), la sección `#infografias` usa el bloque `downloads` para ofrecer las tres infografías PDF locales de `micrositios/bienestar-estudiantil/docs/` (`primeros-auxilios-psicologicos.pdf`, `programa-de-formacion-estudiantil-vida-integral.pdf` y `programa-de-orientacion-vocacional.pdf`) con descarga directa y vista en nueva pestaña.

Para añadir un tipo, hay que definir su esquema y renderizador; una clave desconocida registra error y no se representa. El render separa narrativa extensa y acciones/contactos, usa extractos, imágenes y modales de detalle. No dupliques un renderizador por servicio para cambiar solamente texto.

Ejemplo de bloque de contenido válido, dentro de `sections[].blocks`:

```javascript
{
    kind: 'prose',
    paragraphs: ['Texto institucional proporcionado para este servicio.']
}
```

Para una página de servicio adicional, añade su clave a `BIENESTAR_SERVICIOS`, crea el HTML con `data-page` coincidente y los montajes `page-hero`/`page-sections`, respeta las dependencias de una página hermana y registra los enlaces de navegación pertinentes. Si introduce otra composición, revisa el esquema del renderizador antes de añadir markup paralelo.

### Formularios y acceso

`solicitar-cita.html` y `referir-estudiante.html` conservan campos en HTML y usan `forms.js` más `bienestar-estudiantil-formularios.js`, mediante `data-bie-form`. Añaden validación de consentimiento (con sincronización de `aria-invalid` al marcar casillas) y estado de envío que respeta `prefersReducedMotion()` al desplazar la vista.

`ENDPOINT = null`; `submitRequest` devuelve `false` en ambas ramas. Asignar una URL no conecta el formulario: deben implementarse transporte, validación servidor, errores y respuesta. Mientras tanto conserva el aviso de conexión pendiente y la vía alternativa.

`acceso-personal.html` es una página de destino; no demuestra un sistema de autenticación ni un dashboard implementado.

## 8. Únete a UNPHU

Carpeta: `micrositios/unete-unphu/`: `index.html`, `vacantes.html`, `vacante.html`, `postular.html`, `banco-de-talento.html` y `privacidad.html`. No incorpora header institucional propio.

- `js/unete-unphu-content.js` → `window.UNETE_CONTENT`: marca, textos, áreas, opciones de formularios y vacantes.
- `js/micrositio-unete-unphu.js` → `window.MicrositioUnete`: escape, etiquetas de opciones y menú si hay un montaje compatible.
- `js/landing-unete-unphu.js`: destacados, listado, filtros y ficha. Usa montajes `data-une-*`; ficha y postulación se relacionan con `?id=`.
- `js/unete-unphu-formularios.js`: postulación y Banco de Talento separados mediante `data-une-form`; rellena opciones, condiciones, cédula, consentimiento, CV y asunto.
- `css/micrositio-unete-unphu.css` y `css/unete-unphu.css`: shell/formularios y páginas.

El CV se valida como PDF de hasta 10 MiB (`10 * 1024 * 1024` bytes). La cédula se formatea como `000-0000000-0`; eso no implica verificación oficial de identidad.

El resultado es una simulación visible: no correo, API, subida ni almacenamiento. No mezcles vacantes de Gestión Humana con `MOCK_VACANTES` de Bolsa. Para sustituir fotografías consulta [IMAGENES.md](../micrositios/unete-unphu/IMAGENES.md).

## 9. Otras landings

Cada landing vive autocontenida en `landings/<nombre>/`:

- **Documentación:** `landings/documentacion/` (`index.html`, `css/documentacion.css`, `js/landing-documentacion.js`). `MOCK_DOCUMENTS`, búsqueda, categorías y carga incremental (inicialmente cuatro por categoría). Las acciones muestran toast; no hay descargas reales de esas tarjetas.
- **Bolsa:** `landings/bolsa-de-empleo/` (`index.html` y `detalle.html`) comparten `css/bolsa-de-empleo.css` y `js/landing-bolsa-de-empleo.js`. El script define `VACANCY_FIELDS`, `MOCK_VACANTES`, filtros, tarjetas, paginación y detalle por `?id=`. Sin ID usa un ejemplo; con ID desconocido muestra vacío. Aplicación mediante enlaces `mailto:`.
- **Acreditaciones:** `landings/acreditacion/` (`index.html`, `css/acreditacion.css`, `js/landing-acreditacion.js`, `images/acreditadoras/`). Datos `ACREDITACIONES` en el script, filtros, resumen y modal. Los períodos mostrados no prueban vigencia institucional actual.
- **Doble Titulación:** `landings/doble-titulacion/` (`index.html`, estilos compartidos de `shared/css/global.css`, `js/landing-doble-titulacion.js`, `images/`).
- **Docente UNPHU:** `landings/docente-unphu/` (`index.html`, `css/docente-unphu.css`, `js/landing-docente-unphu.js`). Portal docente con hero sin botones, accesos rápidos, acordeón de Desarrollo Profesoral con botones, documentos y recursos, canales de ayuda, pestañas accesibles de Vida universitaria (`Noticias` y `Actividades`) y contacto/ubicación. Los enlaces institucionales sin URL oficial muestran un aviso no intrusivo.
- **Inclusión:** `landings/inclusion/` (`index.html`, `css/inclusion.css`, `js/landing-inclusion.js`, `images/`).
- **MiPYMES:** `landings/mipymes/` (`index.html`, `css/mipymes.css`, `js/landing-mipymes.js`). Alterna MIPYMES/UNPHU Emprende con `data-service-tab` y `data-service-panel`, también por teclado.
- **Talento:** `landings/talento-unphu/` (`index.html`, `css/talento-unphu.css`, `images/`); contenido en HTML, scripts generales y enlaces de formulario genéricos pendientes de URL final.
- **Gala:** `landings/gala-orgullo-unphu-2026/` (`index.html`, `css/gala-orgullo.css`, `js/gala-orgullo-content.js` → `window.GALA_ORGULLO`, `js/landing-gala-orgullo.js`). Datos de pilares, programa, galería, videos y prensa; discursos también desde fuentes HTML. El arranque comprueba 18 galardonados. Conserva avisos de recursos pendientes.
- **Banco Nacional de Cerebros:** `landings/banco-nacional-de-cerebros/` (`index.html`, `images/`, `docs/`) contiene contenido, estilos y script de carrusel embebidos. No busques un `landing-banco-*.js` inexistente ni reformatees masivamente su HTML por una corrección puntual.
- **Error:** `404.html` y `landings/error-404/index.html`, con `shared/css/404-unphu.css`, para sus contextos distintos.

## 10. Biblioteca y entrega React

Consulta [BIBLIOTECA.md](../landings/biblioteca/BIBLIOTECA.md) antes de editar. Flujo estático dentro de `landings/biblioteca/`:

```text
build/biblioteca-source.json + build/biblioteca-images.json + build/biblioteca-build.cjs
  -> index.html + js/biblioteca-content.js
  -> js/landing-biblioteca.js + css/biblioteca.css + ../../shared/css/global.css
```

El generador usa Node/CommonJS y resuelve rutas respecto a su propia carpeta `build/`. Sobrescribe ambos destinos. Los títulos editoriales y el mapeo de fotos están en el generador; los archivos fotográficos ya existen en `landings/biblioteca/images/`.

La cronología ofrece siete décadas y páginas de tres tarjetas. Cambiar década reinicia la página; permite flechas/Home/End y un diálogo nativo con texto completo y retorno de foco. Los hitos sin fotografía identificada muestran el año.

La entrega `integrations/biblioteca-next/` tiene su propia copia de datos e imágenes. El generador no la sincroniza. `HistoriaBiblioteca.tsx` es un componente cliente con hooks, IDs por instancia y CSS Modules; `types.ts` define su API y `index.ts` la exporta. No requiere scripts, CONFIG, Tailwind ni CSS global del sitio estático.

Sigue el [README de integración](../integrations/biblioteca-next/README.md) y registra comprobaciones en [VALIDACION.md](../integrations/biblioteca-next/VALIDACION.md). No afirmes que existe un build de Next.js local o una integración instalada.

## 11. Contenido, seguridad y verificación

Mantén fuentes y procedencia institucional, placeholders y diferencias históricas documentadas. No infieras vigencia de cifras, acreditaciones o requisitos por su presencia en código.

Al introducir datos externos, escapa textos al generar HTML y valida esquemas de URLs; escapar caracteres no convierte cualquier URL en segura. Los cuerpos HTML aceptados por modales deben proceder de markup controlado.

No persistas solicitudes personales ni datos clínicos en localStorage. Los helpers y formularios son frontend; la seguridad y validación servidor requieren una integración real.

La revisión de referencia comprobó estructura, contratos, recursos locales y equivalencia de datos de Biblioteca. No constituye auditoría WCAG, prueba de interacción en navegador ni build de Next.js. Para cada cambio ejecuta las comprobaciones pertinentes de QUICK_START.md y declara sus límites.
