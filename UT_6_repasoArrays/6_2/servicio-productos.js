
import { CATEGORIAS, productos } from './productos.js';

// ==========================================
// 1. CAMBIAR PRODUCTOS
// ==========================================

/**
 * Añade un producto si sus datos son válidos.
 */
export function agregarProducto(productos, nuevoProducto) {
    const errores = validarProducto(productos, nuevoProducto);

    if (errores.length > 0) {
        return [...productos];
    }

    return [...productos, nuevoProducto];
}

/**
 * Elimina un producto por su ID.
 */
export function eliminarProducto(productos, id) {
    return productos.filter(producto => producto.id !== id);
}

/**
 * Actualiza los datos de un producto por su ID.
 */
export function actualizarProducto(productos, id, datosActualizados) {
    const productoActual = productos.find(producto => producto.id === id);

    if (!productoActual) {
        return [...productos];
    }

    const productoNuevo = {
        ...productoActual,
        ...datosActualizados
    };

    const otrosProductos = productos.filter(producto => producto.id !== id);

    if (validarProducto(otrosProductos, productoNuevo).length > 0) {
        return [...productos];
    }

    return productos.map(producto =>
        producto.id === id ? productoNuevo : producto
    );
}

/**
 * Aumenta el stock de un producto.
 */
export function reponerStock(productos, id, cantidad) {
    if (!Number.isInteger(cantidad) || cantidad <= 0) {
        return [...productos];
    }

    return productos.map(producto =>
        producto.id === id
            ? { ...producto, stock: producto.stock + cantidad }
            : producto
    );
}

/**
 * Reduce el stock de un producto si hay unidades suficientes.
 */
export function venderProducto(productos, id, cantidad) {
    if (!Number.isInteger(cantidad) || cantidad <= 0) {
        return [...productos];
    }

    const producto = productos.find(producto => producto.id === id);

    if (!producto || producto.stock < cantidad) {
        return [...productos];
    }

    return productos.map(producto =>
        producto.id === id
            ? { ...producto, stock: producto.stock - cantidad }
            : producto
    );
}

/**
 * Invierte el estado de oferta de un producto.
 */
export function cambiarOferta(productos, id) {
    return productos.map(producto =>
        producto.id === id
            ? { ...producto, enOferta: !producto.enOferta }
            : producto
    );
}

/**
 * Aplica un descuento a todos los productos de una categoría.
 */
export function aplicarDescuentoCategoria(productos, categoria, porcentaje) {
    if (porcentaje < 0 || porcentaje > 100) {
        return [...productos];
    }

    return productos.map(producto =>
        producto.categoria === categoria
            ? {
                ...producto,
                precio: Math.round(
                    producto.precio * (1 - porcentaje / 100) * 100
                ) / 100
            }
            : producto
    );
}


// ==========================================
// 2. BUSCAR Y FILTRAR
// ==========================================

/**
 * Busca un producto por su ID.
 * Devuelve el producto o null si no existe.
 */
export function obtenerProductoPorId(productos, id) {
    return productos.find(producto => producto.id === id) ?? null;
}

/**
 * Busca productos cuyo nombre contenga el texto indicado.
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

/**
 * Filtra productos por categoría.
 * Si la categoría es "todas", devuelve todos.
 */
export function filtrarPorCategoria(productos, categoria) {
    if (categoria.toLowerCase() === 'todas') {
        return [...productos];
    }

    return productos.filter(producto =>
        producto.categoria === categoria
    );
}

/**
 * Devuelve los productos que están en oferta.
 */
export function productosEnOferta(productos) {
    return productos.filter(producto => producto.enOferta);
}

/**
 * Devuelve los productos sin existencias.
 */
export function productosAgotados(productos) {
    return productos.filter(producto => producto.stock === 0);
}


// ==========================================
// 3. ORDENAR
// ==========================================

/**
 * Ordena los productos por nombre, precio o stock.
 * Devuelve una copia ordenada.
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


// ==========================================
// 4. RESUMIR
// ==========================================

/**
 * Cuenta cuántos productos hay en cada categoría.
 */
export function contarProductosPorCategoria(productos) {
    const recuentoInicial = Object.fromEntries(
        CATEGORIAS.map(categoria => [categoria, 0])
    );

    return productos.reduce((recuento, producto) => {
        if (recuento[producto.categoria] !== undefined) {
            recuento[producto.categoria]++;
        }

        return recuento;
    }, recuentoInicial);
}

/**
 * Calcula el valor económico total del almacén.
 */
export function valorAlmacen(productos) {
    return productos.reduce(
        (total, producto) => total + producto.precio * producto.stock,
        0
    );
}

/**
 * Calcula el número total de unidades en stock.
 */
export function unidadesTotales(productos) {
    return productos.reduce(
        (total, producto) => total + producto.stock,
        0
    );
}

/**
 * Calcula el precio medio de los productos.
 */
export function precioMedio(productos) {
    if (productos.length === 0) {
        return 0;
    }

    const suma = productos.reduce(
        (total, producto) => total + producto.precio,
        0
    );

    return Math.round((suma / productos.length) * 100) / 100;
}

/**
 * Devuelve el producto más caro o null si no hay productos.
 */
export function productoMasCaro(productos) {
    if (productos.length === 0) {
        return null;
    }

    return productos.reduce((masCaro, producto) =>
        producto.precio > masCaro.precio ? producto : masCaro
    );
}

/**
 * Devuelve un resumen general de la tienda.
 */
export function resumenTienda(productos) {
    return {
        totalProductos: productos.length,
        totalUnidades: unidadesTotales(productos),
        valorAlmacen: valorAlmacen(productos),
        precioMedio: precioMedio(productos),
        productoMasCaro: productoMasCaro(productos),
        productosPorCategoria: contarProductosPorCategoria(productos),
        productosEnOferta: productosEnOferta(productos).length,
        productosAgotados: productosAgotados(productos).length
    };
}


// ==========================================
// 5. VALIDAR
// ==========================================

/**
 * Comprueba que un producto cumple las reglas necesarias.
 * Devuelve un array con los mensajes de error.
 * Si no hay errores, devuelve [].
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
