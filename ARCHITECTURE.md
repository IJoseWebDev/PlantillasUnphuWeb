# Arquitectura y contratos del proyecto

Referencia de código: **2026-12-08**. Las instrucciones de trabajo están en [AGENTS.md](AGENTS.md); los comandos y la verificación, en [QUICK_START.md](QUICK_START.md). Este documento describe la implementación existente, no un backend o una migración ya realizada.

## 1. Modelo de ejecución

El sitio principal sirve archivos estáticos. Cada HTML declara sus estilos y scripts; no existe router de aplicación, bundler, sistema de imports del navegador ni gestor de componentes compartido. La única excepción de tecnología es la entrega independiente React en `integrations/biblioteca-next/`.

Los módulos específicos suelen ser IIFE con `'use strict'`. Los helpers generales también declaran funciones en el ámbito global y las exponen agrupadas en `window`. Evita colisiones al añadir funciones o cargar varias implementaciones juntas.

Hay tres formas de componer páginas:

1. HTML que contiene su contenido, con JS para carruseles, pestañas o modales.
2. HTML con puntos de montaje `data-*`, un objeto de contenido y un renderizador que crea el DOM.
3. Biblioteca: HTML y datos generados mediante Node, más un explorador de navegador; la entrega React reproduce el explorador con estado y CSS Modules.

No conviertas todas las páginas al mismo modelo como efecto secundario de un cambio local.

## 2. Entradas, rutas y hosting

- `index.html` es el directorio de demostración. `assets/js/directorio.js` mantiene `LANDINGS` con `title`, `tag`, `description`, `href`, `added`, `badge` y `cta`. Filtra título/etiqueta sin distinguir acentos y ordena por fecha o alfabeto.
- `landings/*.html` usa normalmente `../assets/` y `../config.js`.
- `landings/<micrositio>/*.html` usa `../../assets/` y `../../config.js`.
- Los enlaces entre páginas de una misma carpeta pueden ser `vacante.html?id=...`, `index.html#...`, etc.
- `404.html` es la página de error de hosting y usa recursos desde `/assets/` y `/config.js`, independientemente de la profundidad de la URL fallida.
- `landings/404Unphu.html` es otra página de demostración; no sustituye automáticamente la de hosting.

Conserva la capitalización exacta: Windows puede tolerar diferencias que un hosting sensible a mayúsculas no tolera. Ejemplos: `MiPYMES.html`, `talentoUNPHU.html`, `bienestarEstudiantil/` y `uneteUnphu/`.

`vercel.json` tiene `cleanUrls: false` y `trailingSlash: false`. Con URLs limpias, una portada como `/landings/bienestarEstudiantil/index.html` puede pasar a una URL sin extensión y sin barra final. El navegador resolvería `apoyo-emocional.html` un nivel por encima. Mantener las URLs `.html` preserva los enlaces relativos existentes. Activar barra final indiscriminadamente también cambia la resolución de páginas internas.

Las rutas insertadas mediante JS se resuelven respecto al documento. `CONFIG.paths` usa `../assets` y no se adapta automáticamente a los micrositios; comprueba cada consumidor de `getAssetUrl`.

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

`config.js` expone `window.CONFIG` y `window.configFunctions`: `getConfig`, `setConfig`, `getAssetUrl`, logging, `getBrandColor` y `validateConfig`.

Contiene colores, rutas, endpoints de referencia, opciones de storage y valores de ejemplo. No implementa fetch ni backend. La lectura de `process.env.API_URL` está protegida, pero los scripts clásicos del navegador no reciben variables de entorno de Node automáticamente.

### Utilidades

`assets/js/utils.js` expone `window.utils`: validación de correo, formato `es-DO`, parámetros de URL, almacenamiento JSON, debounce/throttle, medidas de DOM, portapapeles y otros helpers.

`saveToStorage`, `getFromStorage` y `removeFromStorage` usan literalmente la clave recibida; no aplican el prefijo o TTL definidos en CONFIG. No documentes expiración automática ni guardes datos sensibles.

### Formularios base

`assets/js/forms.js` expone `window.formFunctions`:

- `validateForm(form)` devuelve `{ isValid, errors }`.
- `validateInput`, errores de campo y validación en tiempo real cubren reglas básicas.
- `getFormData` agrupa valores repetidos; `populateForm` y `clearForm` administran valores.
- `handleFormSubmit(form, callback)` valida y llama al callback, con estado de carga. No implementa transporte.
- `disableForm`, `setButtonLoading` y `validateFieldMatch` son helpers disponibles.

El helper base no cubre por completo consentimiento, grupos, archivos o campos condicionales. Los controladores de Bienestar y Únete añaden sus propias reglas. No sustituyas esas reglas por una llamada genérica.

### Animaciones y acciones generales

`assets/js/animations.js` expone `window.animationFunctions`. Usa IntersectionObserver, clases y listeners para:

- `data-animate="fade"`.
- `data-stagger-container` con hijos `data-stagger`.
- `data-parallax`.
- `data-animate-number` y `data-target`.
- `data-timeline-item` y efectos de tarjetas.

La protección de movimiento reducido depende del CSS y del consumidor; no asumas que el módulo general desactiva todos los efectos por sí mismo.

`common.js` expone `window.commonFunctions`: scroll de anclas, CTA y efectos de scroll. `handleCTA` registra la acción en consola y tiene lógica pendiente. Los atributos `data-cta` no garantizan una operación real.

## 5. Estilos y catálogo

`assets/css/global.css` contiene tokens tipográficos `--text-*`, clases `type-*`, efectos y componentes compartidos, como `glass-card` y `requisitos-*`. La familia base es Lato. `assets/js/tailwind-config.js` define la extensión de tema de Tailwind; no se genera desde CONFIG ni desde las variables CSS.

Colores existentes de referencia: primary `#156b1d`, secondary `#3c6185`, tertiary `#056a39`, verde `#439441`, azul `#0A3859` y verde oscuro `#006837`. Conserva tokens y variantes de la página; no introduzcas otra paleta global por una corrección local.

Los prefijos identifican responsabilidad, aunque hay reutilización y excepciones:

- `tpl-*`: catálogo; `doc-*`: Documentación; `job-*`: Bolsa; `acr-*`: Acreditaciones.
- `intl-*`: shell de Internacionalización; `mov-*`: Movilidad.
- `bie-*`: shell de Bienestar; `bst-*`: contenido/visual de Bienestar.
- `une-*`: shell, formularios y páginas de Únete.
- `bib-*`: Biblioteca; `dir-*`: directorio; `inc-*`: Inclusión.
- `mpy-*`: MiPYMES; `tal-*`: Talento; `gol-*`: Gala.
- `bnc-*`: Banco Nacional de Cerebros, con estilos embebidos en su HTML.

`landings/template.html` agrupa ejemplos de heroes, navegación, contenido, búsqueda/filtros, tarjetas/listados, detalle, contacto/CTA, overlays y tokens (grupos A–I). Sus etiquetas y comentarios indican el origen. Carga CSS de páginas reales además de `template.css`.

`landing-template.js` implementa demos de búsqueda, filtros, paginación, modales, toast, carrusel y acciones. Extrae únicamente lo que necesites; retira `.tpl-catalog-header`, `.tpl-index`, `[data-doc]` y comportamiento de demostración al crear una landing. Cambiar un componente real no actualiza automáticamente su copia en el catálogo.

## 6. Internacionalización y Movilidad

Hay dos entradas distintas:

- `landings/internacionalizacion.html` con `landing-internacionalizacion.js`: landing directa con su modal.
- `landings/internacionalizacion/index.html`: portada del micrositio, contenido principalmente en HTML y shell compartido.

El shell es `micrositio-internacionalizacion.js/.css`. Expone `window.MicrositioInternacionalizacion`, con escape, iconos, movimiento reducido, footer, menú y scroll spy. El footer se monta en `[data-intl-footer]`; `data-assets-base` determina la base de sus imágenes. No elimines este footer por aplicar la convención de otro micrositio.

Movilidad usa:

- HTML: `landings/internacionalizacion/movilidad.html`.
- Datos: `assets/js/movilidad-content.js` → `window.MOVILIDAD_CONTENT`.
- Render/interacción: `assets/js/landing-movilidad.js`.
- CSS específico: `assets/css/movilidad.css`.

El renderizador llena `[data-render="..."]`, actualiza metadatos y enlaza video, testimonios, modalidades, pestañas de estudiantes, mapa/lista de destinos, filtros, socios, cifras, documentos y contacto.

El objeto incluye `pending`, `meta`, `nav`, `hero`, `whyMobility`, `benefits`, `testimonials`, `about`, `mobility`, `moveni`, `modalities`, `students`, `faculty`, `destinations`, `partnerUniversities`, `kpis`, `apply`, `documents` y `contact`. Revisa el esquema comentado antes de añadir destinos o recursos.

No todos esos datos están completos. Respeta `null`, estados vacíos, `validationRequired` y botón Aplica deshabilitado. Sigue [PENDIENTES-MOVILIDAD.md](PENDIENTES-MOVILIDAD.md).

## 7. Bienestar Estudiantil

Carpeta: `landings/bienestarEstudiantil/`. No añade header/footer institucional. CSS: `micrositio-bienestar-estudiantil.css` y `bienestar-estudiantil.css`.

### Shell y capa visual

`micrositio-bienestar-estudiantil.js` expone `window.MicrositioBienestarEstudiantil`: escape, placeholders, anclas, FAQ, protocolo `EMERGENCY` y `buildModal`.

`EMERGENCY` alimenta tanto el modal como `emergencia-psicologica.html`, mediante `[data-bie-emergency-panel]`; los disparadores usan `data-bie-emergency-open`. Mantén una sola fuente del protocolo y los datos pendientes explícitos.

`buildModal` recibe título y HTML de cuerpo/footer ya escapado por el llamador. Gestiona apertura, cierre, bloqueo de scroll y foco. Si añades controles diferentes de enlaces/botones, revisa su lista de elementos enfocables.

`bienestar-estudiantil-visual.js` expone `window.BienestarVisual`: selección de fotos, extractos, figuras y registro/apertura de detalles mediante `data-bst-detail`. Usa la carpeta `assets/images/bienestar-estudiantil-img/`. No confundas resumir visualmente con eliminar el texto completo: los detalles conservan contenido.

### Portada

`bienestar-estudiantil-content.js` → `window.BIENESTAR_CONTENT`; `landing-bienestar-estudiantil.js` rellena los montajes de `index.html` y crea el modal del informe.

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

`landing-bienestar-servicios.js` aplica `meta`, `hero` y `sections[].blocks`; monta `page-hero` y `page-sections`. Cada bloque usa `kind` del catálogo cerrado: `prose`, `subtitle`, `list`, `steps`, `cards`, `table`, `note`, `faq`, `contact`, `people`, `actions` o `pending`.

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

`solicitar-cita.html` y `referir-estudiante.html` conservan campos en HTML y usan `forms.js` más `bienestar-estudiantil-formularios.js`, mediante `data-bie-form`. Añaden validación de consentimiento y estado de envío.

`ENDPOINT = null`; `submitRequest` devuelve `false` en ambas ramas. Asignar una URL no conecta el formulario: deben implementarse transporte, validación servidor, errores y respuesta. Mientras tanto conserva el aviso de conexión pendiente y la vía alternativa.

`acceso-personal.html` es una página de destino; no demuestra un sistema de autenticación ni un dashboard implementado.

## 8. Únete a UNPHU

Carpeta: `landings/uneteUnphu/`: `index.html`, `vacantes.html`, `vacante.html`, `postular.html`, `banco-de-talento.html` y `privacidad.html`. No incorpora header institucional propio.

- `unete-unphu-content.js` → `window.UNETE_CONTENT`: marca, textos, áreas, opciones de formularios y vacantes.
- `micrositio-unete-unphu.js` → `window.MicrositioUnete`: escape, etiquetas de opciones y menú si hay un montaje compatible.
- `landing-unete-unphu.js`: destacados, listado, filtros y ficha. Usa montajes `data-une-*`; ficha y postulación se relacionan con `?id=`.
- `unete-unphu-formularios.js`: postulación y Banco de Talento separados mediante `data-une-form`; rellena opciones, condiciones, cédula, consentimiento, CV y asunto.
- `micrositio-unete-unphu.css` y `unete-unphu.css`: shell/formularios y páginas.

El CV se valida como PDF de hasta 10 MiB (`10 * 1024 * 1024` bytes). La cédula se formatea como `000-0000000-0`; eso no implica verificación oficial de identidad.

El resultado es una simulación visible: no correo, API, subida ni almacenamiento. No mezcles vacantes de Gestión Humana con `MOCK_VACANTES` de Bolsa. Para sustituir fotografías consulta [IMAGENES.md](landings/uneteUnphu/IMAGENES.md).

## 9. Otras landings

- **Documentación:** `documentacion.html`, `documentacion.css`, `landing-documentacion.js`. `MOCK_DOCUMENTS`, búsqueda, categorías y carga incremental (inicialmente cuatro por categoría). Las acciones muestran toast; no hay descargas reales de esas tarjetas.
- **Bolsa:** `bolsa-de-empleo.html` y `bolsa-de-empleo-detalle.html` comparten `bolsa-de-empleo.css` y `landing-bolsa-de-empleo.js`. El script define `VACANCY_FIELDS`, `MOCK_VACANTES`, filtros, tarjetas, paginación y detalle por `?id=`. Sin ID usa un ejemplo; con ID desconocido muestra vacío. Aplicación mediante enlaces `mailto:`.
- **Acreditaciones:** `acreditacion.html`, `acreditacion.css`, `landing-acreditacion.js`. Datos `ACREDITACIONES` en el script, filtros, resumen y modal. Los períodos mostrados no prueban vigencia institucional actual.
- **Doble Titulación:** `dobleTitulacion.html`, estilos compartidos de `global.css`, `landing-doble-titulacion.js` para carrusel de requisitos.
- **Inclusión:** `inclusion.html`, `inclusion.css`, `landing-inclusion.js` para carrusel de aliados.
- **MiPYMES:** `MiPYMES.html`, `mipymes.css`, `landing-mipymes.js`. Alterna MIPYMES/UNPHU Emprende con `data-service-tab` y `data-service-panel`, también por teclado.
- **Talento:** `talentoUNPHU.html` y `talento-unphu.css`; contenido en HTML, scripts generales y enlaces de formulario genéricos pendientes de URL final.
- **Gala:** `gala-orgullo-unphu-2026.html`, `gala-orgullo.css`, `gala-orgullo-content.js` → `window.GALA_ORGULLO`, `landing-gala-orgullo.js`. Datos de pilares, programa, galería, videos y prensa; discursos también desde fuentes HTML. El arranque comprueba 18 galardonados. Conserva avisos de recursos pendientes.
- **Banco Nacional de Cerebros:** `banco-nacional-de-cerebros.html` contiene contenido, estilos y script de carrusel embebidos, además de enlaces a `assets/docs/banco-cerebros/`. No busques un `landing-banco-*.js` inexistente ni reformatees masivamente su HTML por una corrección puntual.
- **Error:** `404.html` y `landings/404Unphu.html`, con `404-unphu.css`, para sus contextos distintos.

## 10. Biblioteca y entrega React

Consulta [BIBLIOTECA.md](BIBLIOTECA.md) antes de editar. Flujo estático:

```text
biblioteca-source.json + biblioteca-images.json + biblioteca-build.cjs
  -> landings/biblioteca.html + assets/js/biblioteca-content.js
  -> landing-biblioteca.js + biblioteca.css + global.css
```

El generador usa Node/CommonJS y rutas relativas a la raíz del repositorio. Sobrescribe ambos destinos. Los títulos editoriales y el mapeo de fotos están en el generador; los archivos fotográficos ya existen por separado.

La cronología ofrece siete décadas y páginas de tres tarjetas. Cambiar década reinicia la página; permite flechas/Home/End y un diálogo nativo con texto completo y retorno de foco. Los hitos sin fotografía identificada muestran el año.

La entrega `integrations/biblioteca-next/` tiene su propia copia de datos e imágenes. El generador no la sincroniza. `HistoriaBiblioteca.tsx` es un componente cliente con hooks, IDs por instancia y CSS Modules; `types.ts` define su API y `index.ts` la exporta. No requiere scripts, CONFIG, Tailwind ni CSS global del sitio estático.

Sigue el [README de integración](integrations/biblioteca-next/README.md) y registra comprobaciones en [VALIDACION.md](integrations/biblioteca-next/VALIDACION.md). No afirmes que existe un build de Next.js local o una integración instalada.

## 11. Contenido, seguridad y verificación

Mantén fuentes y procedencia institucional, placeholders y diferencias históricas documentadas. No infieras vigencia de cifras, acreditaciones o requisitos por su presencia en código.

Al introducir datos externos, escapa textos al generar HTML y valida esquemas de URLs; escapar caracteres no convierte cualquier URL en segura. Los cuerpos HTML aceptados por modales deben proceder de markup controlado.

No persistas solicitudes personales ni datos clínicos en localStorage. Los helpers y formularios son frontend; la seguridad y validación servidor requieren una integración real.

La revisión de referencia comprobó estructura, contratos, recursos locales y equivalencia de datos de Biblioteca. No constituye auditoría WCAG, prueba de interacción en navegador ni build de Next.js. Para cada cambio ejecuta las comprobaciones pertinentes de QUICK_START.md y declara sus límites.
