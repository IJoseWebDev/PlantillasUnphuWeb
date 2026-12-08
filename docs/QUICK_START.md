# Guía de trabajo local

Referencia: 2026-12-08. Lee [AGENTS.md](../AGENTS.md) y [README.md](../README.md); consulta [ARCHITECTURE.md](ARCHITECTURE.md) para contratos técnicos.

## Preparar la tarea

```powershell
git status --short
rg --files --hidden -g '*.md' -g '!**/.git/**'
rg --files landings micrositios shared catalogo integrations
```

Lee el HTML antes de editar sus dependencias. Cada micrositio (`micrositios/<nombre>/`) y cada landing (`landings/<nombre>/`) guarda sus propios `css/`, `js/` e `images/` al lado de su HTML y referencia lo global en `../../shared/`. El catálogo en `catalogo/index.html` usa `../shared/`. Las rutas insertadas por JS en el DOM se resuelven respecto a la URL del documento, no respecto al archivo JS.

No hay instalación ni build del sitio. No supongas comandos `npm install`, `npm test` o `npm run dev`. No modifiques otro repositorio para validar este sin una necesidad explícita.

## Abrir el sitio

Desde la raíz, si Python está instalado y accesible:

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

Abre [el directorio](http://127.0.0.1:8000/) o [el catálogo](http://127.0.0.1:8000/catalogo/index.html). Detén con Ctrl+C el servidor iniciado exclusivamente para la tarea.

Live Server de VS Code es una alternativa si está instalado; `.vscode/settings.json` configura el puerto 5501. Comprueba qué servidor está activo antes de iniciar otro. En este entorno los alias de Python no fueron ejecutables durante la revisión; eso no demuestra un fallo del proyecto.

Muchas páginas necesitan red para Tailwind, fuentes e iconos. Si faltan estilos o símbolos, revisa Network antes de modificar código. Biblioteca no depende de Tailwind.

## Editar una página

1. Para Movilidad, Bienestar, Únete y Gala, busca primero `*-content.js`. Para Biblioteca, consulta sus fuentes y generador. Bolsa y Documentación conservan datos de ejemplo dentro de sus renderizadores.
2. Conserva IDs, `data-*`, claves, tipos de bloque y parámetros `?id=`.
3. Ajusta el CSS de la página; reserva cambios globales para necesidades compartidas.
4. Si se crean nodos después del arranque, revisa listeners y observadores. No llames indiscriminadamente todas las funciones `init`: varias registran eventos nuevos.
5. Mantén simulaciones, pendientes y secciones ocultas. Usa datos ficticios al probar formularios.

## Crear una landing o micrositio

`catalogo/index.html` es un catálogo interactivo con 86 bloques de referencia (grupos A–J; excluye Biblioteca), no un esqueleto vacío.

1. Define la ubicación en `kebab-case` en minúsculas:
   - Landing simple (1–2 páginas): `landings/<nombre>/index.html`
   - Micrositio multipágina con shell o formularios propios: `micrositios/<nombre>/index.html` + subpáginas `*.html`
2. Crea solo las subcarpetas que necesite dentro de su propia carpeta (`css/`, `js/`, `images/`, `docs/`). No crees una carpeta `assets/` en la raíz ni dejes archivos HTML sueltos en `landings/`.
3. Elige los bloques en `catalogo/index.html` revisando su etiqueta de origen (`[data-doc]`), clases BEM, CSS y handlers JS en `catalogo/js/landing-template.js`.
4. Copia únicamente los bloques HTML, estilos y funciones JS necesarios con un prefijo BEM propio. Retira `.tpl-catalog-header`, `.tpl-index`, `[data-doc]` y cualquier código de demostración ajeno al resultado.
5. Actualiza título, descripción, idioma (`lang="es"`), favicon (`../../shared/images/favicon.svg`), encabezados, textos e imágenes propias. Mantén placeholders explícitos para datos institucionales no suministrados.
6. Respeta el orden de carga:
   - En `<head>`: Tailwind CDN (si se usa) → Google Fonts / Material Symbols → `../../shared/js/tailwind-config.js` → `../../shared/css/global.css` → CSS de shell (si es micrositio) → `css/<nombre>.css`.
   - En `css/<nombre>.css`: referencia imágenes propias con `../images/...` y compartidas con `../../../shared/images/...`.
   - Al final de `<body>`: `../../shared/js/config.js` → `utils.js` → `animations.js` → `forms.js` (si hay formularios) → `common.js` → shell/contenido propio → `js/landing-<nombre>.js`.
7. Conserva enlaces relativos con extensión `.html` (`cleanUrls: false` en `vercel.json`). Para mostrar la página en el directorio raíz, añade una entrada en `LANDINGS` dentro de `shared/js/directorio.js` (`added` controla el orden temporal).
8. Actualiza el inventario en [README.md](../README.md) y [ARCHITECTURE.md](ARCHITECTURE.md), y verifica la página final por HTTP (escritorio y móvil), no solo el catálogo.

No copies todo `catalogo/css/template.css` ni `catalogo/js/landing-template.js` sin depurar sus responsabilidades. No añadas automáticamente header/footer institucional.

## Comprobaciones proporcionales

Para documentación: comprueba enlaces locales, rutas, comandos y afirmaciones contra código. No atribuyas una validación de UI a una revisión textual.

Para JS puedes verificar sintaxis de los archivos cambiados con Node:

```powershell
node --check micrositios/internacionalizacion/js/landing-movilidad.js
node --check landings/biblioteca/build/biblioteca-build.cjs
```

Solo comprueba sintaxis. Ejecutar directamente un script de navegador con Node no prueba su funcionamiento: necesita DOM y dependencias. El generador de Biblioteca tampoco es un chequeo sin efectos: sobrescribe archivos.

Para UI o comportamiento:

- Revisa por HTTP en escritorio y móvil, recursos, consola y desbordamientos.
- Recorre teclado, foco visible, flechas/Home/End donde corresponda, Escape y devolución de foco de los diálogos.
- Comprueba enlaces entre portada e internas, anclas y parámetros de ficha válidos e inválidos.
- Prueba filtros sin coincidencias, paginación y navegación de vuelta.
- Prueba formularios vacíos, valores inválidos, consentimiento, campos condicionales y CV ausente/formato/tamaño; comprueba el aviso de falta de envío.
- Revisa movimiento reducido al cambiar animaciones. La accesibilidad es un requisito a verificar, no una certificación ya obtenida.
- Para recursos globales prueba consumidores de varias familias; para un shell/renderizador, sus variantes afectadas.

## Casos especiales

- **Biblioteca estática:** sigue [BIBLIOTECA.md](../landings/biblioteca/BIBLIOTECA.md). Ejecuta `node landings/biblioteca/build/biblioteca-build.cjs` desde la raíz solo al cambiar sus fuentes o plantilla. Revisa los dos archivos sobrescritos.
- **Biblioteca React:** sigue su [README](../integrations/biblioteca-next/README.md) y [VALIDACION.md](../integrations/biblioteca-next/VALIDACION.md). TypeScript y build se comprueban con configuración y dependencias del anfitrión; esta carpeta no los proporciona.
- **Movilidad:** consulta [los pendientes](../micrositios/internacionalizacion/PENDIENTES-MOVILIDAD.md); no deduzcas datos ausentes.
- **404:** la página raíz usa rutas desde `/shared/`. Un servidor sencillo puede devolver su propia página de error; abrir `/404.html` no verifica el manejo de URLs inexistentes de Vercel.

## Entregar

```powershell
git diff --check
git diff --stat
git status --short
```

Revisa el contenido del diff y los archivos nuevos: los archivos sin seguimiento no aparecen en `git diff`. Actualiza las guías afectadas y explica qué comprobaste de verdad, qué no pudiste probar y qué sigue pendiente. Una edición local no implica publicación ni integración en el sitio destino.
