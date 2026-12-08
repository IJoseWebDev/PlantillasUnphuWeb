# Historia de la Biblioteca UNPHU para Next.js

Referencia: **2026-12-08**. Las instrucciones del repositorio están en [AGENTS.md](../../AGENTS.md), el contexto técnico en [ARCHITECTURE.md](../../ARCHITECTURE.md) y las fuentes históricas en [BIBLIOTECA.md](../../BIBLIOTECA.md).

Esta carpeta es una entrega de componente, no una aplicación Next.js: no incluye `package.json`, configuración, servidor ni comandos propios de instalación/build. No ejecutes `npm run dev` aquí ni importes dependencias desde otro repositorio para dar por probada la integración. El anfitrión proporciona React, React DOM, TypeScript y soporte de CSS Modules.

Entrega independiente del componente de historia, sin hero ni navegación de demostración. Incluye únicamente la propuesta A: los 49 acontecimientos de 1966–2026, imágenes de archivo, décadas compactas, sombras, flechas verdes interiores, paginación y diálogo con el texto completo.

## Organización y reglas para agentes

- `components/HistoriaBiblioteca/HistoriaBiblioteca.tsx`: componente cliente y comportamiento; estado de década, página y detalle.
- `HistoriaBiblioteca.module.css`, dentro de esa misma carpeta: estilos aislados, con variables locales y estados.
- `data.ts`: exporta `acontecimientos`, la copia de datos de esta entrega.
- `types.ts`: contratos `Acontecimiento` y `HistoriaBibliotecaProps`.
- `index.ts`: exportación pública del componente, datos y tipos.
- `public/biblioteca/`: imágenes que se copian al directorio público del anfitrión.

El generador estático `assets/js/biblioteca-build.cjs` de la raíz **no sincroniza** esta carpeta. Si cambias datos históricos que deben mantenerse en ambas versiones, actualiza explícitamente `data.ts` y las imágenes, y compara ambas entregas. No edites el cuerpo histórico ni reasignes fotografías por deducción.

Conserva CSS Modules, SVG internos, IDs por instancia mediante `useId`, textos renderizados por React y ausencia de dependencias del sitio estático. No sustituyas estos contratos por selectores globales o scripts clásicos. La validación realizada y sus límites están en [VALIDACION.md](VALIDACION.md).

## Integración

1. Copiar la carpeta `components/HistoriaBiblioteca` a `src/components/HistoriaBiblioteca` (o a `components` si el proyecto no usa `src`).
2. Copiar `public/biblioteca` al directorio `public/biblioteca` del proyecto destino.
3. Importar y renderizar el componente debajo del hero:

```tsx
import HistoriaBiblioteca from '@/components/HistoriaBiblioteca';

export default function BibliotecaPage() {
  return (
    <main>
      {/* Hero del sitio destino */}
      <HistoriaBiblioteca />
    </main>
  );
}
```

Si el proyecto no tiene el alias `@/`, usar una ruta relativa. Funciona con App Router y Pages Router. El componente declara `'use client'`; la página que lo importa puede seguir siendo un Server Component. No importar `global.css`, scripts ni Tailwind de las plantillas HTML. No hace falta ejecutar el generador de estas plantillas.

## Tipografía

Incluye todos los estilos de disposición, colores y estados en CSS Modules. La familia original es Lato; el archivo de la fuente no está incluido. Si el sitio ya carga Lato, se utiliza automáticamente. En caso contrario se usa Arial como alternativa. Para reproducir la tipografía con `next/font/google`, cargar Lato en la página o layout del proyecto destino:

```tsx
import { Lato } from 'next/font/google';
import HistoriaBiblioteca from '@/components/HistoriaBiblioteca';

const lato = Lato({
  subsets: ['latin'],
  weight: ['400', '700', '900'],
  variable: '--biblioteca-font',
  display: 'swap',
});

export default function BibliotecaPage() {
  return <div className={lato.variable}><HistoriaBiblioteca /></div>;
}
```

También admite una fuente local definida por el proyecto mediante esa misma variable CSS. La carga de fuentes debe respetar la configuración del proyecto destino.

## Opciones

```tsx
<HistoriaBiblioteca
  initialDecade={1970}
  assetBasePath="/biblioteca"
/>
```

`initialDecade`: década inicial entre 1960 y 2020; un valor desconocido vuelve a 1960. `assetBasePath`: ubicación pública de imágenes. Con un `basePath` de Next.js como `/institucional`, pasar `/institucional/biblioteca`; se usa `<img>` nativo y esta ruta no recibe el prefijo automáticamente. `className`: clase opcional para el contenedor.

Para reemplazar el contenido, pasar `events` con la estructura exportada como `Acontecimiento`:

```tsx
import HistoriaBiblioteca, { type Acontecimiento } from '@/components/HistoriaBiblioteca';

const hitos: Acontecimiento[] = [{
  id: 'fundacion',
  year: 1966,
  title: 'Nace la Biblioteca Central',
  text: 'Texto completo del acontecimiento.',
  image: null,
}];

export default function BibliotecaPage() {
  return <HistoriaBiblioteca events={hitos} />;
}
```

Los datos deben tener identificadores únicos y años entre 1960 y 2029, ordenados cronológicamente. Las décadas sin datos muestran un estado vacío. Para fotografías, `image` contiene `{ image: 'nombre.jpg', source: 'Descripción de la fotografía' }`; el archivo se coloca bajo `assetBasePath`. Los textos se renderizan como texto React, sin HTML inyectado.

`events` acepta un array de solo lectura. Los valores anteriores son un contrato de entrada, no una validación automática: no se ordenan ni se deduplican registros y los años fuera de las siete décadas no aparecen. `initialDecade` inicializa el estado al montar; cambiar después esa prop no cambia por sí solo la década seleccionada. Al cambiar de década se reinicia la página; cuando disminuyen los datos se limita la página visible al rango disponible.

Si pasas props desde un Server Component, utiliza datos serializables. Los objetos `image` deben referirse a archivos conocidos del paquete; la descripción `source` se usa como texto alternativo, no como HTML.

## Dependencias y aislamiento

Necesita React y React DOM del proyecto destino y soporte de CSS Modules/TypeScript de Next.js. No incorpora dependencias adicionales, iconotecas, CDN, acceso a `window`, selectores globales de documento ni cambios al CSS del sitio. Los iconos son SVG incluidos. No cambia la configuración de Next.js. Usa imágenes nativas para evitar imponer configuración de `next/image`; la optimización puede añadirse posteriormente en el proyecto destino.

CSS Modules evita que estos estilos afecten a otros componentes; estilos globales del sitio con `!important` aún podrían afectar al contenido. Si aparecen diferencias, revisar esos estilos en la integración real. No usa Shadow DOM ni iframe.

Navegación de décadas con flechas, Home y End; paginación con botones; diálogo nativo con Escape y devolución de foco; anuncios de página para lectores de pantalla; identificadores propios mediante `useId` para admitir más de una instancia.

## Contenido

Los textos completos se toman de `Cronologia_Biblioteca_Central_UNPHU.docx`. Los títulos breves son editoriales y las fotos proceden del archivo entregado. Se prioriza la cronología principal: Servicio de Referencia Virtual en 2020 e inauguración del edificio en 1989. El índice fotográfico y la web institucional contienen diferencias documentadas en `BIBLIOTECA.md` del repositorio de origen. Los hitos sin fotografía identificada muestran el año.

La presencia de esta carpeta no supone una instalación en el proyecto destino. Esta revisión documental no publica ni modifica un anfitrión. La validación, separada entre antecedentes y comprobaciones actuales, se registra en [VALIDACION.md](VALIDACION.md).

## Verificación tras cambios

Comprueba contenido e imágenes en ambas entregas si la tarea afecta a las dos. Para TSX/CSS, verifica TypeScript y el build con los comandos reales del anfitrión; aquí no existe una suite autónoma que los sustituya. Prueba además teclado, paginación, diálogo, foco, estado vacío, datos personalizados, dos instancias y `assetBasePath` con prefijo. Revisa móvil/escritorio y posibles interferencias de CSS global. No des por validada React porque funcione la versión HTML.
