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
├── AGENTS.md                    Instrucciones para agentes
├── index.html                   Directorio con búsqueda y ordenación
├── 404.html                     Error para hosting; rutas desde la raíz
├── config.js                    Configuración y helpers de navegador
├── vercel.json                  cleanUrls y trailingSlash desactivados
├── landings/                    34 páginas HTML en esta revisión
│   ├── template.html            Catálogo de componentes
│   ├── internacionalizacion/    Portada + Movilidad (2 páginas)
│   ├── bienestarEstudiantil/    Portada, servicios y formularios (12 páginas)
│   ├── uneteUnphu/              Gestión Humana (6 páginas)
│   └── *.html                   14 páginas directas, incluido el catálogo
├── assets/
│   ├── css/                     Global, shells y estilos de páginas
│   ├── js/                      Helpers, datos, renderizadores y generador
│   ├── images/                  Imágenes compartidas y de cada landing
│   └── docs/banco-cerebros/      Dos PDF enlazados desde esa landing
├── integrations/biblioteca-next/
│   ├── components/HistoriaBiblioteca/  TSX, tipos, datos y CSS Modules
│   └── public/biblioteca/        Imágenes del componente exportable
└── .vscode/settings.json        Live Server configurado en el puerto 5501
```

Las cantidades describen esta revisión; actualízalas al cambiar el inventario. No existe actualmente `assets/fonts/`: las fuentes se enlazan desde servicios externos.

## Páginas y responsabilidades

- **Directorio:** `index.html`, `assets/css/directorio.css` y `assets/js/directorio.js`. El array `LANDINGS` es manual: crear un HTML no lo registra automáticamente. Permite búsqueda por título/etiqueta y orden por fecha `added` o alfabeto.
- **Internacionalización:** la landing directa `landings/internacionalizacion.html` y el micrositio `landings/internacionalizacion/` son implementaciones distintas. Movilidad separa contenido y renderizado y comparte helpers/footer con la portada del micrositio.
- **Bienestar:** portada, siete páginas de unidad/servicio, dos formularios, protocolo de emergencia y acceso del personal. Los servicios usan `body[data-page]` y un renderizador por bloques. Normativas, Derechos y deberes y Agrupaciones están ocultas deliberadamente.
- **Únete:** portada, listado, ficha, postulación, Banco de Talento y privacidad. Usa su propio contenido y no comparte el modelo de Bolsa de Empleo.
- **Biblioteca:** cronología de 49 acontecimientos de 1966–2026, siete décadas, tres tarjetas por página y detalle en diálogo. Tiene fuentes JSON, generador y versión React independiente.
- **Otras páginas:** Acreditaciones, Documentación, Bolsa de Empleo y detalle, Doble Titulación, Inclusión, MiPYMES, Talento UNPHU, Gala Orgullo UNPHU 2026, Banco Nacional de Cerebros y `404Unphu.html`.

El mapa técnico está en [ARCHITECTURE.md](ARCHITECTURE.md).

## Inicio local

Sirve la raíz por HTTP. Si tienes Python operativo:

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

Abre [el directorio local](http://127.0.0.1:8000/) o [Bienestar](http://127.0.0.1:8000/landings/bienestarEstudiantil/index.html). También puedes usar Live Server de VS Code, si la extensión está instalada, con el puerto 5501 configurado en el repositorio.

Abrir un HTML con `file://` permite una inspección inicial, pero no verifica el hosting. Python no está incluido; en el entorno de esta revisión sus alias `python` y `py` no pudieron ejecutarse. Node.js sí estuvo disponible para comprobaciones locales.

## Funciones de demostración y pendientes

- **Documentación:** `MOCK_DOCUMENTS` alimenta tarjetas. Ver, Descargar y Contactar muestran avisos; no descargan los documentos de esas tarjetas.
- **Bolsa de Empleo:** `MOCK_VACANTES` es información de ejemplo. Las acciones de aplicación construyen enlaces de correo; no existe envío servidor ni consulta a Firebase.
- **Únete:** los formularios validan, clasifican un asunto y muestran una simulación explícita. No envían correo, no suben el CV ni persisten postulaciones.
- **Bienestar:** los formularios informan que falta conexión. `submitRequest` devuelve `false` incluso si se asignara una URL a `ENDPOINT`; falta implementar transporte y respuesta. Acceso del personal no equivale a autenticación implementada.
- **Movilidad:** datos ausentes como `null`, listas vacías y placeholders; Aplica deshabilitado sin URL oficial.
- **Configuración:** `config.js` contiene valores de ejemplo y endpoints de referencia. Definirlos no implementa consumidores ni un backend.
- **Talento:** hay enlaces genéricos a Google Forms; no tratarlos como un formulario final confirmado.

No conviertas esos pendientes en datos inventados ni en éxitos aparentes.

## Flujo de cambio

1. Identifica si la petición afecta contenido, presentación, interacción o integración.
2. Lee los archivos que realmente carga el HTML y la guía específica.
3. Edita la fuente del contenido y conserva el contrato entre HTML, datos y JS.
4. Reutiliza componentes y estilos específicos sin extender CSS global innecesariamente.
5. Comprueba páginas afectadas y dependencias compartidas según [QUICK_START.md](QUICK_START.md).
6. Revisa el diff y registra las limitaciones reales de la validación.

Conserva rutas relativas y capitalización. `vercel.json` mantiene `cleanUrls: false` y `trailingSlash: false` para conservar URLs `.html` y no romper enlaces internos de micrositios. La excepción es `404.html`, cuyos recursos usan rutas desde `/` para funcionar en URLs inexistentes.

## Guías

- [AGENTS.md](AGENTS.md): instrucciones transversales.
- [QUICK_START.md](QUICK_START.md): ejecución, edición y comprobaciones.
- [ARCHITECTURE.md](ARCHITECTURE.md): módulos, contratos y estilos.
- [BIBLIOTECA.md](BIBLIOTECA.md): fuentes, generación y sincronización con React.
- [PENDIENTES-MOVILIDAD.md](PENDIENTES-MOVILIDAD.md): información y recursos ausentes.
- [Imágenes de Únete](landings/uneteUnphu/IMAGENES.md): inventario y sustitución.
- [Integración React](integrations/biblioteca-next/README.md): API y montaje en Next.js.
- [Validación de Biblioteca](integrations/biblioteca-next/VALIDACION.md): registro histórico, comprobaciones actuales y pendientes.
