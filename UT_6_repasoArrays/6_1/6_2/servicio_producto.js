import { productos, CATEGORIAS } from "./productos.js";


export const validarProducto = (producto) => {
    if (
        Number.isInteger(producto.id) && producto.id > 0 &&
        typeof producto.nombre === "string" && producto.nombre !== "" &&
        CATEGORIAS.includes(producto.categoria) &&
        typeof producto.precio === "number" && Number.isFinite(producto.precio) && producto.precio > 0 &&
        Number.isInteger(producto.stock) && producto.stock >= 0 &&
        typeof producto.enOferta === "boolean"
    ) {
        return [];
    } else {
        return ["El producto contiene datos incorrectos"];
    }
};

export const anadirProducto = (productos, nuevoProducto) => {
    if (validarProducto(nuevoProducto).length === 0){
        return [...productos, nuevoProducto]
    } 
    return [...productos];
}

export const actualizarProducto = (productos, id, nombreCategoria, valorCategoria) => {
    const producto = productos.find(p => p.id === Number(id));

    if (!producto) return [...productos];

    const nuevoProducto = {...producto, [nombreCategoria]: valorCategoria};

    if (validarProducto(nuevoProducto).length === 0) {
        return productos.map(p => p.id === Number(id) ? nuevoProducto : p);
    }
    return [...productos];
};

export const eliminarProducto = (productos, producto) => {
    if (validarProducto(producto).length === 0) {
        return productos.filter((p) => p.id!==producto.id)
    }else {
        return [...productos]
    }
}

export const reponerStock = (productos, id, valorSuma) => {
    const producto = productos.find(p => p.id === id)
    if(!producto){ return [...productos] }

    const nuevoProducto = {...producto, stock : producto.stock + valorSuma}
    return productos.map(p => p.id === id? nuevoProducto : p)
}

export const venderStock = (productos, id, valorResta) => {
    const producto = productos.find(p => p.id === id);

    if (!producto || !Number.isFinite(valorResta) || valorResta < 0 || producto.stock < valorResta) {
        return [...productos];
    }

    const nuevoProducto = {
        ...producto,
        stock: producto.stock - valorResta
    };

    return productos.map(p => p.id === id ? nuevoProducto : p);
};

export const cambiarOferta = (productos, id, estado) => {
    if (typeof estado !== 'boolean') return [...productos];

    return productos.map(p =>
        p.id === Number(id)
            ? { ...p, enOferta: estado }
            : p
    );
};


export const aplicarDescuentoCategoria = (productos, categoria, porcentaje) => {
    if (!Number.isFinite(porcentaje) || porcentaje < 0 || porcentaje > 100) {
        return [...productos];
    }

    return productos.map(p =>
        p.categoria === categoria
            ? { ...p, precio: Number((p.precio * (1 - porcentaje / 100)).toFixed(2)) }
            : p
    );
};










export const obtenerProductoPorId = (productos, id) => {
    return productos.find(p => p.id === Number(id)) ?? null;
};


export const buscarProductosPorNombre = (productos, texto) => {
    if (typeof texto !== 'string' || texto.trim() === '') return [];//trim quita espacios

    return productos.filter(p =>
        p.nombre.toLowerCase().includes(texto.trim().toLowerCase())
    );
};


export const filtrarPorCategoria = (productos, categoria) => {
    if (categoria === 'Todas') return [...productos];

    return productos.filter(p => p.categoria === categoria);
};


export const productosEnOferta = (productos) => {
    return productos.filter(p => p.enOferta === true);
};


export const productosAgotados = (productos) => {
    return productos.filter(p => p.stock === 0);
};







export const ordenarProductos = (productos, campo, orden = 'asc') => {
    if (!['nombre', 'precio', 'stock'].includes(campo)) return [...productos];//campo no es uno de estos? devuelve [...productos]

    return [...productos].sort((a, b) => {
        let comparacion;

        if (campo === 'nombre') {
            comparacion = a.nombre.localeCompare(b.nombre);
        } else {
            comparacion = a[campo] - b[campo]; //tanto por precio como stock
        }

        return orden === 'desc' ? -comparacion : comparacion; 
        // si a - b da negativo -> a va primero
        // si a - b da positivo -> b va primero
    });
};






/**
 * Cuenta cuántos productos hay de cada categoría.
 * @param {Object[]} productos - Array de productos.
 * @returns {Object} Objeto con las categorías y sus cantidades.
 */
export const contarProductosPorCategoria = (productos) => {
    return productos.reduce((contador, producto) => {
        contador[producto.categoria] = (contador[producto.categoria] || 0) + 1;
      //objeto[categoria] -> accede a su valor o le asigna 0 si es nueva, luego cuenta 1)
        return contador;
    }, {});
    //valor inicial es {} -> cada vez que encuentra nueva categoria, la añade como clave:valor del producto
};


/**
 * Calcula el valor económico total del almacén (precio por stock).
 * @param {Object[]} productos - Array de productos.
 * @returns {number} Valor total del almacén.
 */
export const calcularValorAlmacen = (productos) => {
    return Number(productos.reduce((total, producto) => {
        return total + (producto.precio * producto.stock);
    }, 0).toFixed(2));
};


/**
 * Calcula el número total de unidades disponibles.
 * @param {Object[]} productos - Array de productos.
 * @returns {number} Número total de unidades.
 */
export const calcularUnidadesTotales = (productos) => {
    return productos.reduce((total, producto) => {
        return total + producto.stock;
    }, 0);
};


/**
 * Calcula el precio medio de todos los productos.
 * Si el array está vacío, devuelve 0.
 * @param {Object[]} productos - Array de productos.
 * @returns {number} Precio medio de los productos, redondeado a dos decimales.
 */
export const calcularPrecioMedio = (productos) => {
    if (productos.length === 0) return 0;

    const total = productos.reduce((suma, producto) => {
        return suma + producto.precio;
    }, 0);

    return Number((total / productos.length).toFixed(2));
};


/**
 * Obtiene el producto con el precio más elevado.
 * Si el array está vacío, devuelve null.
 * @param {Object[]} productos - Array de productos.
 * @returns {Object|null} Producto más caro o null si no hay productos.
 */
export const obtenerProductoMasCaro = (productos) => {
    if (productos.length === 0) return null;

    return productos.reduce((masCaro, producto) => {
        return producto.precio > masCaro.precio ? producto : masCaro;
    });
};


/**
 * Obtiene un resumen general de la tienda.
 * @param {Object[]} productos - Array de productos.
 * @returns {Object} Objeto con el número de productos, unidades totales, valor del almacén y precio medio.
 */
export const obtenerResumenTienda = (productos) => {
    return {
        cantidadProductos: productos.length,
        unidadesTotales: calcularUnidadesTotales(productos),
        valorAlmacen: calcularValorAlmacen(productos),
        precioMedio: calcularPrecioMedio(productos),
        productoMasCaro: obtenerProductoMasCaro(productos),
        productosPorCategoria: contarProductosPorCategoria(productos)
    };
};