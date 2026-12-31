# Reglas de contribución

## Versión
Cada push a `main` y cada PR sube la versión en `version.js` y actualiza la fecha (hora de Colombia).

- `numero` usa MAYOR.MENOR.PARCHE: parche para correcciones, menor para funciones nuevas, mayor para cambios incompatibles.
- `fecha` en formato AAAA-MM-DD.

La app muestra la versión al final de la pantalla Familia.

## Antes de publicar
Antes de cualquier push, confirmar con el dueño del proyecto si hay algo más que quiera incluir.

## Datos guardados
No cambiar la clave de almacenamiento ni reutilizar ids. Si cambia la forma de los datos, subir `VERSION` en `almacen.js` y agregar la migración (es distinta de la versión de la app).

## Estructura
- `datos.js`, `guia.js`, `dibujos.js`: contenido.
- `almacen.js`: lo que se guarda en el navegador.
- `js/nucleo/`: estado, fechas, menú y mercado (sin pantallas).
- `js/componentes/`: piezas reutilizables y ventanas.
- `js/paginas/`: una por pantalla. Cada una agrega su vista a `P` y sus acciones a `A`.
- `js/app.js`: pintar, navegar y arrancar.

Son scripts clásicos, sin compilación, para que `index.html` abra directo. El orden en `index.html` importa.

## Página o ventana
- **Página:** las secciones principales del menú.
- **Ventana (se abre encima):** detalles y ajustes en los que no se debe perder el lugar. Siempre con botón de cerrar, y "atrás" la cierra.
