# Validación de HistoriaBiblioteca

Aplica [AGENTS.md](../../AGENTS.md). Lee el [README de integración](README.md) y [BIBLIOTECA.md](../../BIBLIOTECA.md) antes de cambiar el componente. Distingue siempre comprobaciones ejecutadas ahora de resultados heredados.

## Registro previo conservado

La documentación anterior registraba comprobaciones con React y TypeScript disponibles localmente, sin instalar ni modificar dependencias de otro proyecto. No indicaba versión de herramientas ni comandos reproducibles; estos resultados se conservan como antecedentes y **no se han vuelto a ejecutar** en la revisión documental del 2026-12-08:

- TypeScript estricto sin errores.
- Análisis sintáctico del CSS con PostCSS correcto.
- 49 acontecimientos y archivos de las 33 imágenes utilizadas correctos.
- Renderizado servidor con React para las siete décadas: máximo tres tarjetas en la página inicial.
- Renderizado de estado vacío y de una ruta de imágenes con prefijo personalizado.
- Dos instancias simultáneas con identificadores sin duplicados.
- CSS sin selectores de propuesta B ni dependencias de `global.css` o Tailwind.

El registro previo también indicaba que no se ejecutó build de Next.js ni interacción en navegador del componente React. La revisión visual previa de la propuesta HTML no sustituye la prueba de React.

## Comprobaciones actuales — 2026-12-08

Realizadas con Node.js **v26.3.0**, mediante lecturas de archivos y evaluación de los datos estáticos; sin ejecutar el generador ni modificar los archivos de implementación:

- `biblioteca-content.js` y el array de `data.ts` contienen los mismos datos completos: **49 acontecimientos**.
- Las **33 fotografías distintas** referenciadas existen en `assets/images/biblioteca/` y en `public/biblioteca/` de esta entrega.
- Distribución por década: 1960: 3; 1970: 5; 1980: 9; 1990: 1; 2000: 4; 2010: 16; 2020: 11.
- El comando reproducible incluido abajo se ejecutó correctamente: IDs únicos, años enteros dentro del rango y orden cronológico no decreciente.
- Revisión de código de props, CSS Modules, hooks, IDs por instancia, diálogo y tratamiento del estado vacío. Esta lectura no demuestra por sí sola interacción correcta.
- La entrega sigue siendo una carpeta de componente y recursos, sin `package.json` ni aplicación Next.js propia.

En esta revisión no se ejecutaron TypeScript, PostCSS, SSR React, build de Next.js ni pruebas de interacción en navegador. La tarea cambió documentación, no la implementación.

## Cómo repetir las comprobaciones de datos

Desde la raíz del repositorio, usa Node para leer `assets/js/biblioteca-content.js` en un contexto aislado de `node:vm` con `window: {}`; lee el array JSON exportado en `data.ts` y compara cada campo. Comprueba IDs únicos, años, orden, recuentos y la existencia de cada imagen en las dos carpetas. No ejecutes el generador para validar datos: sobrescribe archivos.

El formato actual de `data.ts` es una exportación de un array literal compatible con JSON. Si cambia ese formato, adapta la lectura o usa TypeScript; no presentes un fallo de extracción como un fallo del componente.

Comprobación reproducible en PowerShell, desde la raíz:

```powershell
@'
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const context = { window: {} };
vm.runInNewContext(fs.readFileSync('assets/js/biblioteca-content.js', 'utf8'), context);
const events = context.window.BIBLIOTECA_EVENTS;
const ts = fs.readFileSync('integrations/biblioteca-next/components/HistoriaBiblioteca/data.ts', 'utf8');
const reactEvents = JSON.parse(ts.slice(ts.indexOf('=') + 1).trim().replace(/;$/, ''));
assert.equal(JSON.stringify(events), JSON.stringify(reactEvents));
assert.equal(new Set(events.map(event => event.id)).size, events.length);
for (const [index, event] of events.entries()) {
  assert.ok(Number.isInteger(event.year) && event.year >= 1960 && event.year <= 2029);
  if (index) assert.ok(event.year >= events[index - 1].year);
  if (!event.image) continue;
  for (const base of ['assets/images/biblioteca', 'integrations/biblioteca-next/public/biblioteca']) {
    assert.ok(fs.existsSync(path.join(base, event.image.image)), event.image.image);
  }
}
console.log('Datos equivalentes, IDs únicos, años ordenados e imágenes existentes:', events.length);
'@ | node -
```

## Pruebas pendientes en el anfitrión

Cuando se integre o cambie comportamiento, verifica con la configuración y dependencias del proyecto destino:

1. TypeScript y build de Next.js según sus comandos reales.
2. Siete décadas, reinicio de página, flechas, puntos y límites de paginación.
3. Teclado: flechas/Home/End, Tab, apertura/cierre con Escape y devolución de foco.
4. Datos personalizados, estado vacío, década desconocida y reducción del conjunto de datos mientras se muestra una página avanzada.
5. Dos instancias, IDs distintos y ausencia de interferencia.
6. `assetBasePath` con prefijo, imágenes, fuente Lato, responsive, foco visible y estilos globales del anfitrión.

Registra fecha, herramientas, comandos, resultados y limitaciones de cada nueva ejecución. No eleves antecedentes a pruebas actuales ni afirmes una certificación WCAG a partir de estos chequeos.
