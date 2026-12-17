# UNPHU Landings — PlantillasUnphuWeb

Repositorio de páginas institucionales de la Universidad Nacional Pedro Henríquez Ureña. Reúne landings, tres micrositios y un catálogo visual de componentes para integrarlos posteriormente en el sitio principal.

Documentación contrastada con los archivos locales el **2026-12-08**. Para trabajar como agente de IA, empieza por [AGENTS.md](AGENTS.md), aplicable a todo el repositorio.

## Tecnología y estado real

La aplicación principal es estática: HTML, CSS y JavaScript clásico, sin compilación. Muchas páginas cargan Tailwind por CDN, Google Fonts y Material Symbols. Biblioteca tiene una implementación sin Tailwind. Los scripts se comunican mediante objetos en `window` y atributos `data-*`.

No hay `package.json`, lockfile, aplicación Next.js, backend ni suite automatizada de pruebas en la raíz. Las menciones a CMS, Firebase, dashboard o componentes React en comentarios describen una futura integración; no acreditan una conexión implementada.

`integrations/biblioteca-next/` contiene un componente React/TypeScript para copiar a un proyecto anfitrión; no se arranca aquí con `npm run dev`.

## Organización

```text
PlantillasUnphuWeb/
├── AGENTS.md                        Instrucciones para agentes
├── README.md                        Entrada principal del repositorio
├── index.html                       Directorio con búsqueda y ordenación
├── 404.html                         Error para hosting; rutas desde /shared/
├── vercel.json                      cleanUrls/trailingSlash desactivados y cabecera noindex global
├── docs/
│   ├── ARCHITECTURE.md              Mapa técnico, módulos y contratos
│   └── QUICK_START.md               Guía de trabajo local y verificación
├── shared/                          Recursos globales y del directorio
│   ├── css/                         global.css, directorio.css, 404-unphu.css
│   ├── js/                          config.js, utils.js, common.js, animations.js, forms.js, tailwind-config.js, directorio.js
│   └── images/                      Favicon, logos e imágenes compartidas
├── catalogo/                        Catálogo visual de componentes
│   ├── index.html                   Catálogo de bloques (antes template.html)
│   ├── css/                         template.css
│   └── js/                          landing-template.js
├── micrositios/                     Micrositios multipágina autocontenidos
│   ├── bienestar-estudiantil/       12 HTML + css/ + js/ + images/ + docs/
│   ├── internacionalizacion/        index.html, movilidad.html + css/ + js/ + images/ + PENDIENTES-MOVILIDAD.md
│   └── unete-unphu/                 6 HTML + css/ + js/ + images/ + IMAGENES.md
├── landings/                        13 landings autocontenidas en kebab-case
│   ├── acreditacion/                index.html + css/ + js/ + images/
│   ├── banco-nacional-de-cerebros/  index.html + images/ + docs/
│   ├── biblioteca/                  index.html + css/ + js/ + images/ + build/ + BIBLIOTECA.md
│   ├── bolsa-de-empleo/             index.html, detalle.html + css/ + js/
│   ├── doble-titulacion/            index.html + js/ + images/
│   ├── docente-unphu/               index.html + css/ + js/ + images/
│   ├── documentacion/               index.html + css/ + js/
│   ├── error-404/                   index.html (demo 404)
│   ├── gala-orgullo-unphu-2026/     index.html + css/ + js/
│   ├── inclusion/                   index.html + css/ + js/ + images/
│   ├── internacionalizacion/        index.html + js/ (landing directa)
│   ├── mipymes/                     index.html + css/ + js/
│   └── talento-unphu/               index.html + css/ + images/
├── integrations/biblioteca-next/
│   ├── components/HistoriaBiblioteca/  TSX, tipos, datos y CSS Modules
│   └── public/biblioteca/           Imágenes del componente exportable
└── .vscode/settings.json            Live Server configurado en el puerto 5501
```

Las cantidades describen esta revisión; actualízalas al cambiar el inventario. Cada micrositio y landing guarda sus propios estilos, scripts e imágenes junto a su HTML para facilitar su traslado al sitio principal; lo compartido vive en `shared/`. Las fuentes se enlazan desde servicios externos.

## Páginas y responsabilidades

- **Directorio:** `index.html`, `shared/css/directorio.css` y `shared/js/directorio.js`. El array `LANDINGS` es manual: crear un HTML no lo registra automáticamente. Permite búsqueda por título/etiqueta y orden por fecha `added` o alfabeto.
- **Internacionalización:** la landing directa `landings/internacionalizacion/index.html` y el micrositio `micrositios/internacionalizacion/` son implementaciones distintas. Movilidad separa contenido y renderizado y comparte helpers/footer con la portada del micrositio.
- **Bienestar:** `micrositios/bienestar-estudiantil/` reúne portada, siete páginas de unidad/servicio (incluidas las infografías descargables de `docs/` en Unidad de Orientación y Vida Estudiantil), dos formularios, protocolo de emergencia y acceso del personal. Los servicios usan `body[data-page]` y un renderizador por bloques. Normativas, Derechos y deberes y Agrupaciones están ocultas deliberadamente.
- **Únete:** `micrositios/unete-unphu/` reúne portada, listado, ficha, postulación, Banco de Talento y privacidad. Usa su propio contenido y no comparte el modelo de Bolsa de Empleo.
- **Biblioteca:** `landings/biblioteca/` contiene la cronología de 49 acontecimientos de 1966–2026, siete décadas, tres tarjetas por página y detalle en diálogo. Tiene fuentes JSON y generador en `landings/biblioteca/build/`, además de versión React independiente.
- **Otras páginas:** Acreditaciones, Documentación, Bolsa de Empleo y detalle, Doble Titulación, Docente UNPHU, Inclusión, MiPYMES, Talento UNPHU, Gala Orgullo UNPHU 2026, Banco Nacional de Cerebros y `landings/error-404/index.html`.

El mapa técnico está en [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Inicio local

Sirve la raíz por HTTP. Si tienes Python operativo:

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

Abre [el directorio local](http://127.0.0.1:8000/) o [Bienestar](http://127.0.0.1:8000/micrositios/bienestar-estudiantil/index.html). También puedes usar Live Server de VS Code, si la extensión está instalada, con el puerto 5501 configurado en el repositorio.

Abrir un HTML con `file://` permite una inspección inicial, pero no verifica el hosting. Python no está incluido; en el entorno de esta revisión sus alias `python` y `py` no pudieron ejecutarse. Node.js sí estuvo disponible para comprobaciones locales.

## Funciones de demostración y pendientes

- **Documentación:** `MOCK_DOCUMENTS` alimenta tarjetas. Ver, Descargar y Contactar muestran avisos; no descargan los documentos de esas tarjetas.
- **Bolsa de Empleo:** `MOCK_VACANTES` es información de ejemplo. Las acciones de aplicación construyen enlaces de correo; no existe envío servidor ni consulta a Firebase.
- **Únete:** los formularios validan, clasifican un asunto y muestran una simulación explícita. No envían correo, no suben el CV ni persisten postulaciones.
- **Bienestar:** los formularios informan que falta conexión. `submitRequest` devuelve `false` incluso si se asignara una URL a `ENDPOINT`; falta implementar transporte y respuesta. Acceso del personal no equivale a autenticación implementada.
- **Movilidad:** datos ausentes como `null`, listas vacías y placeholders; Aplica deshabilitado sin URL oficial.
- **Configuración:** `shared/js/config.js` contiene valores de ejemplo y endpoints de referencia. Definirlos no implementa consumidores ni un backend.
- **Talento:** hay enlaces genéricos a Google Forms; no tratarlos como un formulario final confirmado.

No conviertas esos pendientes en datos inventados ni en éxitos aparentes.

## Flujo de cambio y creación de páginas

1. Identifica si la petición afecta contenido, presentación, interacción o creación de una página nueva.
2. Para crear una **landing** (`landings/<nombre>/`) o **micrositio** (`micrositios/<nombre>/`), usa `kebab-case`, guarda sus `css/`, `js/`, `images/` y `docs/` dentro de su propia carpeta, enlaza lo global desde `../../shared/`, extrae solo los bloques necesarios desde `catalogo/index.html` y registra la entrada en `shared/js/directorio.js`.
3. Para editar una página existente, lee los archivos que realmente carga su HTML y su guía específica; edita la fuente de contenido (`*-content.js` cuando exista) y conserva el contrato entre HTML, datos y JS.
4. Reutiliza componentes y estilos específicos sin extender `shared/css/global.css` innecesariamente.
5. Comprueba páginas afectadas y dependencias compartidas según [docs/QUICK_START.md](docs/QUICK_START.md).
6. Revisa el diff, actualiza el inventario documental si se añadieron páginas y registra las limitaciones reales de la validación.

Conserva rutas relativas y convención `kebab-case`. `vercel.json` mantiene `cleanUrls: false` y `trailingSlash: false` para conservar URLs `.html` y no romper enlaces internos de micrositios. La excepción es `404.html`, cuyos recursos usan rutas desde `/shared/` para funcionar en URLs inexistentes.

## Guías

- [AGENTS.md](AGENTS.md): instrucciones transversales.
- [docs/QUICK_START.md](docs/QUICK_START.md): ejecución, edición y comprobaciones.
- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md): módulos, contratos y estilos.
- [BIBLIOTECA.md](landings/biblioteca/BIBLIOTECA.md): fuentes, generación y sincronización con React.
- [PENDIENTES-MOVILIDAD.md](micrositios/internacionalizacion/PENDIENTES-MOVILIDAD.md): información y recursos ausentes.
- [Imágenes de Únete](micrositios/unete-unphu/IMAGENES.md): inventario y sustitución.
- [Integración React](integrations/biblioteca-next/README.md): API y montaje en Next.js.
- [Validación de Biblioteca](integrations/biblioteca-next/VALIDACION.md): registro histórico, comprobaciones actuales y pendientes.
