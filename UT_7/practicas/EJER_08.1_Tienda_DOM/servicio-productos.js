import { CATEGORIAS, productos } from './productos.js';

import * as vista from './vista.js';
/*
agregarProducto	      Operador spread (...) para crear un array nuevo.
eliminarProducto	    .filter() para excluir el producto por ID.
cambiarOferta	        .map(), comparación por ID y operador spread para modificar el objeto.
buscarProductos	      .filter(), .includes() y .toLowerCase() para buscar por nombre sin distinguir mayúsculas.
filtrarPorCategoria	  .filter() y comparación de categorías.
ordenarProductos	    .sort() sobre una copia del array ([...productos]).
valorAlmacen	        .reduce() para sumar precio * stock.
validarProducto	      .filter() y .map() para recopilar las reglas incumplidas y devolver sus mensajes.
*/


/*
1. agregarProducto(productos, nuevoProducto)
- Añadir el nuevo producto al final de la lista.
- Devolver un array nuevo sin modificar el original.
- No añadirlo si sus datos no son válidos o su ID ya existe.
*/
export function agregarProducto(productos, nuevoProducto) {
    const errores = validarProducto(productos, nuevoProducto);

    if (errores.length > 0) {
        return [...productos];
    }

    return [...productos, nuevoProducto];
}



/*
2. eliminarProducto(productos, id)
- Eliminar de la lista el producto cuyo ID coincida con el recibido.
- Devolver un array nuevo.
- Si no existe ese ID, devolver una copia de la lista sin cambios.
*/
export function eliminarProducto(productos, id) {
    return productos.filter(producto => producto.id !== id);
}

/*
3. cambiarOferta(productos, id)
- Localizar el producto por su ID.
- Cambiar su estado enOferta al contrario del que tenga (true pasa a false y viceversa).
- Devolver un array nuevo y no modificar los objetos originales.
*/
export function cambiarOferta(productos, id) {
    return productos.map(producto =>
        producto.id === id
            ? { ...producto, enOferta: !producto.enOferta }
            : producto
    );
}



/*
4. buscarProductos(productos, texto)
- Buscar productos cuyo nombre contenga el texto recibido.
- No distinguir entre mayúsculas y minúsculas.
- Devolver un array nuevo con las coincidencias.
- Si el texto está vacío, devolver un array vacío.
*/

export function buscarProductos(productos, texto) {
    const busqueda = texto.trim().toLowerCase();

    if (busqueda === '') {
        return [];
    }

    return productos.filter(producto =>
        producto.nombre.toLowerCase().includes(busqueda)
    );
}

/*
5. filtrarPorCategoria(productos, categoria)
- Devolver únicamente los productos que pertenezcan a la categoría indicada.
- Si se recibe "todas", devolver todos los productos.
- No modificar el array original.
*/
export function filtrarPorCategoria(productos, categoria) {
    if (categoria.toLowerCase() === 'todas') {
        return [...productos];
    }

    return productos.filter(producto =>
        producto.categoria === categoria
    );
}



/*
6. ordenarProductos(productos, campo)
- Ordenar los productos según el campo recibido (nombre, precio o stock).
- Devolver un array nuevo ordenado.
- No modificar el orden del array original.
- Los nombres deben ordenarse alfabéticamente.
*/

export function ordenarProductos(productos, campo) {
    const camposPermitidos = ['nombre', 'precio', 'stock'];

    if (!camposPermitidos.includes(campo)) {
        return [...productos];
    }

    return [...productos].sort((a, b) => {
        if (campo === 'nombre') {
            return a.nombre.localeCompare(b.nombre, 'es');
        }

        return a[campo] - b[campo];
    });
}

/*
7. valorAlmacen(productos)
- Calcular el valor económico total del inventario.
- Multiplicar el precio por el stock de cada producto y sumar los resultados.
- Devolver un número, no modificar los productos.
*/
export function valorAlmacen(productos) {
    return productos.reduce(
        (total, producto) => total + producto.precio * producto.stock,
        0
    );
}

/*
8. validarProducto(productos, producto)
- Comprobar que el producto cumple las reglas necesarias para poder añadirse.
- Comprobar que tiene los campos obligatorios y que sus valores son correctos.
- Comprobar que el ID no está repetido.
- Comprobar que la categoría existe.
- Devolver un array de mensajes de error.
- Si todo es correcto, devolver un array vacío ([]).
Una aclaración importante: agregarProducto y validarProducto deben trabajar conjuntamente. Lo recomendable es validar primero y añadir únicamente si no hay errores.
*/

export function validarProducto(productos, producto) {
    const errores = [];

    if (!producto || typeof producto !== 'object') {
        return ['El producto debe ser un objeto válido.'];
    }

    // Comprobar ID
    if (
        producto.id === undefined ||
        producto.id === null ||
        (typeof producto.id !== 'string' &&
         typeof producto.id !== 'number') ||
        producto.id === ''
    ) {
        errores.push('El ID debe ser un número o texto válido.');
    } else if (productos.some(p => p.id === producto.id)) {
        errores.push('Ya existe un producto con ese ID.');
    }

    // Comprobar nombre
    if (
        typeof producto.nombre !== 'string' ||
        producto.nombre.trim() === ''
    ) {
        errores.push('El nombre no puede estar vacío.');
    }

    // Comprobar categoría
    if (!CATEGORIAS.includes(producto.categoria)) {
        errores.push('La categoría no es válida.');
    }

    // Comprobar precio
    if (
        typeof producto.precio !== 'number' ||
        !Number.isFinite(producto.precio) ||
        producto.precio < 0
    ) {
        errores.push('El precio debe ser un número igual o superior a 0.');
    }

    // Comprobar stock
    if (
        !Number.isInteger(producto.stock) ||
        producto.stock < 0
    ) {
        errores.push('El stock debe ser un número entero igual o superior a 0.');
    }

    // Comprobar oferta
    if (typeof producto.enOferta !== 'boolean') {
        errores.push('El campo enOferta debe ser true o false.');
    }

    return errores;
}