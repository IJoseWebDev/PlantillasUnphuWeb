# Validación de la entrega

Se comprobó la propuesta A con las dependencias React y TypeScript disponibles localmente, sin modificar ni instalar dependencias en otro proyecto.

- Comprobación estricta de TypeScript: sin errores.
- Análisis sintáctico del CSS con PostCSS: correcto.
- Verificación de los 49 acontecimientos y de los archivos de las 33 imágenes utilizadas: correcta.
- Renderizado de servidor con React para las siete décadas: número de tarjetas correcto, máximo tres por página inicial.
- Renderizado del estado vacío y de una ruta de imágenes con prefijo personalizado: correcto.
- Renderizado de dos instancias simultáneas: identificadores sin duplicados.
- El CSS no contiene selectores de la propuesta B ni dependencias de `global.css` o de Tailwind.

No se ejecutó un build de Next.js ni una prueba de interacción en navegador de esta versión React. La integración y el aspecto final deben verificarse dentro del proyecto destino, especialmente la fuente Lato y posibles reglas globales de su sitio. La propuesta HTML original sí fue revisada previamente en navegador; esa revisión no sustituye la prueba del componente React.
