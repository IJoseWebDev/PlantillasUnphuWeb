# Historia de la Biblioteca UNPHU para Next.js

Entrega independiente del componente de historia, sin hero ni navegación de demostración. Incluye únicamente la propuesta A: los 49 acontecimientos de 1966–2026, imágenes de archivo, décadas compactas, sombras, flechas verdes interiores, paginación y diálogo con el texto completo.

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

## Dependencias y aislamiento

Necesita React y React DOM del proyecto destino y soporte de CSS Modules/TypeScript de Next.js. No incorpora dependencias adicionales, iconotecas, CDN, acceso a `window`, selectores globales de documento ni cambios al CSS del sitio. Los iconos son SVG incluidos. No cambia la configuración de Next.js. Usa imágenes nativas para evitar imponer configuración de `next/image`; la optimización puede añadirse posteriormente en el proyecto destino.

CSS Modules evita que estos estilos afecten a otros componentes; estilos globales del sitio con `!important` aún podrían afectar al contenido. Si aparecen diferencias, revisar esos estilos en la integración real. No usa Shadow DOM ni iframe.

Navegación de décadas con flechas, Home y End; paginación con botones; diálogo nativo con Escape y devolución de foco; anuncios de página para lectores de pantalla; identificadores propios mediante `useId` para admitir más de una instancia.

## Contenido

Los textos completos se toman de `Cronologia_Biblioteca_Central_UNPHU.docx`. Los títulos breves son editoriales y las fotos proceden del archivo entregado. Se prioriza la cronología principal: Servicio de Referencia Virtual en 2020 e inauguración del edificio en 1989. El índice fotográfico y la web institucional contienen diferencias documentadas en `BIBLIOTECA.md` del repositorio de origen. Los hitos sin fotografía identificada muestran el año.

El paquete se entrega sin publicar y no supone una instalación en el proyecto destino. La validación realizada se registra en `VALIDACION.md`.
