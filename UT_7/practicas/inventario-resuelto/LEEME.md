# Inventario de productos (ejercicio RESUELTO - guía)

Abrir `index.html` con un servidor (Live Server), porque usa módulos ES6.

- `js/servicios.js`: funciones puras. Reciben el array y devuelven uno nuevo; no guardan estado ni tocan el DOM.
- `js/vistas.js`: pintar tabla, resumen, total, categorías, contador y errores. No guarda datos.
- `js/principal.js`: guarda el array (`let productos`), gestiona los eventos y coordina.

## Qué cambia respecto a la Agenda de contactos

| Agenda | Inventario | Nota |
|---|---|---|
| contactos / contacto | productos / producto | solo cambia el nombre de los datos |
| teléfono (texto, 9 dígitos) | stock (texto, 1-4 dígitos) + precio (number) | `Number(...)` al crear el objeto |
| grupo | categoria | mismo filtro |
| favorito | oferta | mismo `alternar` con map |
| `filtrarFavoritos` | `filtrarStockBajo(lista, soloBajo, limite)` | mismo patrón, ahora con parámetro extra |
| `ordenarPor(lista, campo)` | `ordenarPor(lista, campo, descendente)` | + `reverse()` |
| — | `reponerStock`, `filtrarPrecioMaximo`, `existeNombre`, `calcularPrecioFinal`, `calcularTotalInventario`, `contarPorCategoria` | nuevas (some, reduce, map) |
| — | evento `keydown` (Escape) | nuevo |

## Chuleta: qué método para qué

| Necesito... | Método | Ejemplo en este proyecto |
|---|---|---|
| Añadir sin modificar | `concat` | `agregarProducto` |
| Quitar | `filter` | `eliminarProducto` |
| Cambiar uno (objeto nuevo) | `map` | `alternarOferta`, `reponerStock` |
| Quedarme con los que cumplen | `filter` | `buscarPorNombre`, `filtrarPorCategoria`... |
| ¿Hay alguno que cumpla? | `some` | `existeNombre` |
| Sumar / contar / acumular | `reduce` | `calcularTotalInventario`, `contarPorCategoria` |
| Ordenar sin tocar el original | `slice` + `sort` | `ordenarPor` |
| Recorrer un objeto | `for...in` | `pintarCategorias` |

## Eventos usados

`input`, `change`, `keydown`, `beforeinput`, `focusin/focusout`, `invalid`, `submit`, `click` (botón limpiar) y delegación con `data-accion`.

## Trucos que se repiten

- Los `input` devuelven **texto**: conviértelo con `Number()` antes de guardarlo.
- `invalid` no burbujea: un escuchador por campo, y `preventDefault()` para quitar el globo del navegador.
- `submit` empieza con `preventDefault()`.
- Cada acción asigna a la variable de estado un array nuevo y llama a `actualizarVista()`.
- `data-id` llega como texto: `Number(...)`.
