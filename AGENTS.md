# Instrucciones para agentes — PlantillasUnphuWeb

Alcance: todo el repositorio. Referencia: 2026-12-08.

## Antes de trabajar

- Lee [README.md](README.md), [docs/QUICK_START.md](docs/QUICK_START.md) y la sección pertinente de [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).
- Revisa `git status --short` y conserva cambios ajenos. Limita el trabajo a la petición actual; no rediseñes ni migres páginas adicionales por iniciativa propia.
- Identifica HTML, CSS, contenido, renderizador y dependencias antes de editar. El código vigente es la evidencia del funcionamiento; informa si contradice las guías.
- Para Biblioteca lee [BIBLIOTECA.md](landings/biblioteca/BIBLIOTECA.md); para Movilidad, [PENDIENTES-MOVILIDAD.md](micrositios/internacionalizacion/PENDIENTES-MOVILIDAD.md); para imágenes de Únete, [IMAGENES.md](micrositios/unete-unphu/IMAGENES.md).

## Arquitectura y límites

- Es un sitio estático con scripts clásicos de navegador. No hay `package.json`, gestor de paquetes, build, suite de tests ni backend en la raíz. No inventes comandos `npm run` ni añadas infraestructura sin que la tarea la requiera.
- `integrations/biblioteca-next/` es un componente React/TypeScript con CSS Modules, no una aplicación Next.js ejecutable. Consulta su [README](integrations/biblioteca-next/README.md).
- Mantén rutas relativas y convención `kebab-case` en minúsculas para carpetas y archivos (`micrositios/bienestar-estudiantil/`, `micrositios/unete-unphu/`, `landings/mipymes/`, `landings/talento-unphu/`). La excepción es `404.html`, con rutas desde `/shared/` para URLs inexistentes.
- Conserva `cleanUrls: false` y `trailingSlash: false` en `vercel.json`; cambiarlo requiere resolver y verificar los enlaces afectados. La explicación está en [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).
- No añadas header/footer institucional por defecto. Bienestar y Únete se integran en otro sitio; Internacionalización sí conserva su footer compartido. Respeta cada página.

## Cómo editar

- En páginas con `*-content.js`, modifica allí los datos. Conserva IDs, claves, `data-*`, clases, tipos de bloque y parámetros de URL relacionados.
- Respeta el orden de carga: utilidades antes del consumidor, shell y contenido antes del renderizador. Revisa cuándo se ejecuta `DOMContentLoaded`.
- Usa CSS específico y los prefijos existentes. Cambia recursos globales o shells solo si necesitas un efecto compartido y comprueba sus consumidores.
- `catalogo/index.html` es un catálogo con demos, no una plantilla mínima. Extrae los bloques necesarios y retira su interfaz de documentación y acciones de ejemplo.
- Conserva UTF-8, español y contenido institucional. No inventes personas, cifras, requisitos, destinos, fotos históricas, URLs oficiales ni protocolos; mantén placeholders hasta recibir información.
- No reactives Normativas, Derechos y deberes ni Agrupaciones de Bienestar por iniciativa propia: están comentadas deliberadamente en HTML y en el arranque del renderizador.
- Distingue prototipos de funciones reales: Documentación muestra avisos; Únete simula sin enviar ni guardar; Bienestar no envía y cambiar `ENDPOINT` no implementa la conexión; Bolsa usa datos de ejemplo y enlaces `mailto:`.
- No guardes CV, cédulas ni datos personales o clínicos en almacenamiento del navegador ni los imprimas en logs. No incorpores credenciales al frontend.
- Escapa datos interpolados en HTML y valida destinos de enlaces al conectar fuentes externas. La validación de cliente no sustituye al servidor.
- Biblioteca: edita fuentes y generador antes de regenerar. `node landings/biblioteca/build/biblioteca-build.cjs` sobrescribe `landings/biblioteca/index.html` y `landings/biblioteca/js/biblioteca-content.js`; no actualiza React ni copia imágenes. Ejecútalo solo si corresponde a la tarea.

## Crear una landing o micrositio

- **Ubicación y nombre:** crea toda página nueva en `kebab-case` dentro de `landings/<nombre>/` (landing de 1–2 páginas con `index.html`) o `micrositios/<nombre>/` (micrositio multipágina con shell/flujos propios). Nunca recrees `assets/` en la raíz ni pongas HTML sueltos directamente en `landings/`.
- **Estructura autocontenida:** guarda los recursos propios junto al proyecto (`css/`, `js/`, `images/` y, si aplica, `docs/` o guía local `.md`). Enlaza los recursos transversales desde `../../shared/` en HTML (`../../../shared/` desde `css/*.css`) y resuelve rutas inyectadas por JS respecto al documento HTML.
- **Base desde el catálogo:** revisa primero [catalogo/index.html](catalogo/index.html) (grupos A–J, 86 componentes; Biblioteca excluida) y extrae únicamente los bloques HTML, reglas CSS y handlers JS necesarios con un prefijo BEM propio; retira `.tpl-catalog-header`, `.tpl-index`, `[data-doc]` y código de demostración.
- **Registro e inventario:** registra la nueva entrada en `LANDINGS` dentro de [shared/js/directorio.js](shared/js/directorio.js) (`href` apuntando a `landings/<nombre>/index.html` o `micrositios/<nombre>/index.html`, con fecha `added` en formato `YYYY-MM-DD`) y actualiza el inventario en [README.md](README.md) y [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).
- **Orden y convenciones:** carga Tailwind (si se usa) antes de `../../shared/js/tailwind-config.js`, `../../shared/css/global.css` antes del CSS propio y scripts en orden (`config → utils → animations → forms → common → shell/contenido → renderizador`). Conserva enlaces internos con extensión `.html` (`cleanUrls: false`), no añadas header/footer institucional por defecto y marca datos faltantes con placeholders explícitos.

## Verificación y entrega

- Aplica las comprobaciones proporcionales de [docs/QUICK_START.md](docs/QUICK_START.md). Para documentación, verifica rutas y afirmaciones; no instales un framework de pruebas.
- Para UI, revisa HTTP, móvil/escritorio, teclado, estados vacíos, errores, foco, consola y recursos. Declara lo que no puedas comprobar.
- Si tocas recursos compartidos, incluye consumidores de varias familias. No declares accesibilidad WCAG, build o pruebas de navegador aprobados sin evidencia.
- Revisa el diff y actualiza las guías afectadas; separa comprobaciones actuales de registros históricos en VALIDACION.md.
- Resume en español cambios, validación y pendientes. Una edición local no implica publicar, enviar formularios reales ni modificar un proyecto destino.
