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

## Crear una landing

`catalogo/index.html` es un catálogo con ejemplos de otras páginas, no un esqueleto vacío.

1. Elige los bloques y revisa su etiqueta de origen, clases, CSS y JS.
2. Crea la carpeta `landings/<nombre>/` en `kebab-case` con su `index.html` y, si hace falta, `css/`, `js/` e `images/`.
3. Copia solo bloques y estilos necesarios, con un prefijo propio. Retira cabecera/índice del catálogo, etiquetas `[data-doc]` y demos ajenas al resultado.
4. Actualiza título, descripción, idioma, favicon, encabezados, textos e imágenes.
5. Si usas sus utilidades, carga Tailwind antes de `../../shared/js/tailwind-config.js`. Carga `../../shared/css/global.css` antes del CSS propio y dependencias JS antes de sus consumidores.
6. Conserva enlaces relativos. Para mostrar la landing en el directorio, registra una entrada en `LANDINGS` dentro de `shared/js/directorio.js`; `added` controla el orden temporal.
7. Verifica la página final, no solo el catálogo.

No copies todo `catalogo/css/template.css` y `catalogo/js/landing-template.js` sin revisar sus responsabilidades. No añadas automáticamente header/footer institucional.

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
