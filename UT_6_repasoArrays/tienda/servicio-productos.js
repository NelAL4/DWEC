import { CATEGORIAS } from './productos.js';

// ───────────────────────── Funciones auxiliares (sin export) ─────────────────────────

/** Compara dos ids aceptando número o texto ('3' == 3). */
const mismoId = (a, b) => Number(a) === Number(b);

/** Redondea a 2 decimales (céntimos). */
const redondear = (n) => Math.round(n * 100) / 100;

/** Una cantidad es válida si es un entero mayor que 0. */
const cantidadValida = (n) => Number.isInteger(n) && n > 0;

/** Quita tildes y pasa a minúsculas para comparar textos. */
const normalizar = (texto) =>
  String(texto).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

// ───────────────────────────────── CAMBIAR ─────────────────────────────────

/**
 * Da de alta un producto nuevo. Le asigna un id (el mayor existente + 1).
 * Si los datos no son válidos (según `validarProducto`) NO lo añade y
 * devuelve una copia de la lista sin cambios.
 * @param {Object[]} productos
 * @param {{nombre:string, categoria:string, precio:number, stock:number, enOferta?:boolean}} datos
 * @returns {Object[]} Array nuevo con el producto añadido (o copia sin cambios si hay errores)
 */
export const agregarProducto = (productos, datos) => {
  const candidato = { enOferta: false, ...datos };
  if (validarProducto(candidato).length > 0) return [...productos];
  const nuevoId = productos.reduce((max, p) => Math.max(max, p.id), 0) + 1;
  return [...productos, { ...candidato, id: nuevoId }];
};

/**
 * Corrige los datos de un producto. El id nunca se modifica.
 * Si el id no existe, devuelve una copia sin cambios.
 * @param {Object[]} productos
 * @param {number|string} id
 * @param {Object} cambios Campos a cambiar, p. ej. { precio: 20 }
 * @returns {Object[]} Array nuevo con el producto modificado
 */
export const modificarProducto = (productos, id, cambios = {}) =>
  productos.map((p) => (mismoId(p.id, id) ? { ...p, ...cambios, id: p.id } : p));

/**
 * Retira un producto de la lista. Si el id no existe, devuelve una copia sin cambios.
 * @param {Object[]} productos
 * @param {number|string} id
 * @returns {Object[]} Array nuevo sin ese producto
 */
export const eliminarProducto = (productos, id) =>
  productos.filter((p) => !mismoId(p.id, id));

/**
 * Suma unidades al stock de un producto (llega mercancía).
 * Si la cantidad no es un entero mayor que 0, o el id no existe,
 * devuelve una copia sin cambios.
 * @param {Object[]} productos
 * @param {number|string} id
 * @param {number} [unidades=1]
 * @returns {Object[]} Array nuevo con el stock actualizado
 */
export const reponerStock = (productos, id, unidades = 1) =>
  productos.map((p) =>
    mismoId(p.id, id) && cantidadValida(unidades)
      ? { ...p, stock: p.stock + unidades }
      : p
  );

/**
 * Resta unidades del stock de un producto (venta).
 * DECISIÓN: si se piden más unidades de las que hay (el stock quedaría negativo),
 * o la cantidad no es válida, o el id no existe, NO se vende nada y se
 * devuelve una copia sin cambios.
 * @param {Object[]} productos
 * @param {number|string} id
 * @param {number} [unidades=1]
 * @returns {Object[]} Array nuevo con el stock actualizado
 */
export const venderStock = (productos, id, unidades = 1) =>
  productos.map((p) =>
    mismoId(p.id, id) && cantidadValida(unidades) && unidades <= p.stock
      ? { ...p, stock: p.stock - unidades }
      : p
  );

/**
 * Pone o quita un producto de las ofertas.
 * @param {Object[]} productos
 * @param {number|string} id
 * @param {boolean} [enOferta=true] true = poner en oferta, false = quitar
 * @returns {Object[]} Array nuevo con el producto actualizado
 */
export const establecerOferta = (productos, id, enOferta = true) =>
  productos.map((p) => (mismoId(p.id, id) ? { ...p, enOferta: Boolean(enOferta) } : p));

/**
 * Aplica un descuento a todos los productos de una categoría.
 * DECISIÓN: los precios resultantes se devuelven con 2 decimales.
 * Si el porcentaje no está entre 0 y 100, devuelve una copia sin cambios.
 * @param {Object[]} productos
 * @param {string} categoria
 * @param {number} porcentaje Entre 0 y 100 (10 = 10 % de descuento)
 * @returns {Object[]} Array nuevo con los precios rebajados
 */
export const aplicarDescuentoCategoria = (productos, categoria, porcentaje) =>
  productos.map((p) =>
    p.categoria === categoria && porcentaje >= 0 && porcentaje <= 100
      ? { ...p, precio: redondear(p.precio * (1 - porcentaje / 100)) }
      : p
  );

// ─────────────────────────── BUSCAR Y FILTRAR ───────────────────────────

/**
 * Obtiene la ficha de un producto concreto.
 * @param {Object[]} productos
 * @param {number|string} id Acepta 3 o '3'
 * @returns {Object|null} El producto, o null si no existe
 */
export const obtenerProductoPorId = (productos, id) =>
  productos.find((p) => mismoId(p.id, id)) ?? null;

/**
 * Busca productos cuyo nombre contenga el texto (sin distinguir
 * mayúsculas ni tildes).
 * DECISIÓN: si el texto está vacío (o solo espacios) devuelve TODOS los productos.
 * @param {Object[]} productos
 * @param {string} [texto='']
 * @returns {Object[]} Array nuevo con las coincidencias ([] si no hay ninguna)
 */
export const buscarPorNombre = (productos, texto = '') => {
  const buscado = normalizar(texto);
  return productos.filter((p) => normalizar(p.nombre).includes(buscado));
};

/**
 * Filtra por categoría.
 * DECISIÓN: el valor 'Todas' (por defecto) significa «todas las categorías»
 * y devuelve una copia de toda la lista.
 * @param {Object[]} productos
 * @param {string} [categoria='Todas']
 * @returns {Object[]} Array nuevo con los productos de esa categoría ([] si no hay)
 */
export const filtrarPorCategoria = (productos, categoria = 'Todas') =>
  categoria === 'Todas' ? [...productos] : productos.filter((p) => p.categoria === categoria);

/**
 * Productos que están en oferta.
 * @param {Object[]} productos
 * @returns {Object[]} Array nuevo ([] si no hay ninguno)
 */
export const productosEnOferta = (productos) => productos.filter((p) => p.enOferta);

/**
 * Productos agotados (stock igual a 0).
 * @param {Object[]} productos
 * @returns {Object[]} Array nuevo ([] si no hay ninguno)
 */
export const productosAgotados = (productos) => productos.filter((p) => p.stock === 0);

// ───────────────────────────────── ORDENAR ─────────────────────────────────

/**
 * Ordena la lista por un campo. No modifica el array original.
 * Los textos se comparan alfabéticamente en español; los números, de menor a mayor.
 * Si el campo no existe en los productos, devuelve una copia en el orden original.
 * @param {Object[]} productos
 * @param {'nombre'|'precio'|'stock'|'categoria'} [campo='nombre']
 * @param {boolean} [descendente=false] true para orden inverso
 * @returns {Object[]} Array nuevo ordenado
 */
export const ordenarProductos = (productos, campo = 'nombre', descendente = false) => {
  const signo = descendente ? -1 : 1;
  return [...productos].sort((a, b) => {
    if (a[campo] === undefined || b[campo] === undefined) return 0;
    const resultado =
      typeof a[campo] === 'string'
        ? a[campo].localeCompare(b[campo], 'es')
        : a[campo] - b[campo];
    return resultado * signo;
  });
};

// ───────────────────────────────── RESUMIR ─────────────────────────────────

/**
 * Cuenta cuántos productos hay de cada categoría.
 * @param {Object[]} productos
 * @returns {Object} Objeto { categoria: cantidad }, p. ej. { Periféricos: 3, ... } ({} si la lista está vacía)
 */
export const contarPorCategoria = (productos) =>
  productos.reduce((cuenta, p) => ({ ...cuenta, [p.categoria]: (cuenta[p.categoria] ?? 0) + 1 }), {});

/**
 * Valor del almacén: suma de precio × stock de cada producto, con 2 decimales.
 * @param {Object[]} productos
 * @returns {number} Euros (0 si la lista está vacía)
 */
export const calcularValorAlmacen = (productos) =>
  redondear(productos.reduce((total, p) => total + p.precio * p.stock, 0));

/**
 * Total de unidades en stock.
 * @param {Object[]} productos
 * @returns {number} Unidades (0 si la lista está vacía)
 */
export const contarUnidadesTotales = (productos) =>
  productos.reduce((total, p) => total + p.stock, 0);

/**
 * Precio medio de los productos, con 2 decimales.
 * @param {Object[]} productos
 * @returns {number} Precio medio (0 si la lista está vacía)
 */
export const calcularPrecioMedio = (productos) =>
  productos.length === 0
    ? 0
    : redondear(productos.reduce((total, p) => total + p.precio, 0) / productos.length);

/**
 * Producto más caro.
 * @param {Object[]} productos
 * @returns {Object|null} El producto más caro, o null si la lista está vacía
 */
export const obtenerProductoMasCaro = (productos) =>
  productos.reduce((caro, p) => (caro === null || p.precio > caro.precio ? p : caro), null);

/**
 * Resumen general de la tienda.
 * @param {Object[]} productos
 * @returns {{totalProductos:number, unidadesTotales:number, valorAlmacen:number,
 *   precioMedio:number, agotados:number, enOferta:number,
 *   productoMasCaro:(string|null), porCategoria:Object}} Objeto resumen
 */
export const resumirTienda = (productos) => ({
  totalProductos: productos.length,
  unidadesTotales: contarUnidadesTotales(productos),
  valorAlmacen: calcularValorAlmacen(productos),
  precioMedio: calcularPrecioMedio(productos),
  agotados: productosAgotados(productos).length,
  enOferta: productosEnOferta(productos).length,
  productoMasCaro: obtenerProductoMasCaro(productos)?.nombre ?? null,
  porCategoria: contarPorCategoria(productos),
});

// ───────────────────────────────── VALIDAR ─────────────────────────────────

/** Reglas de validación: cada una tiene una condición y su mensaje de error. */
const REGLAS = [
  {
    cumple: (p) => typeof p.nombre === 'string' && p.nombre.trim() !== '',
    mensaje: 'El nombre es obligatorio.',
  },
  {
    cumple: (p) => CATEGORIAS.includes(p.categoria),
    mensaje: `La categoría debe ser una de: ${CATEGORIAS.join(', ')}.`,
  },
  {
    cumple: (p) => typeof p.precio === 'number' && Number.isFinite(p.precio) && p.precio > 0,
    mensaje: 'El precio debe ser un número mayor que 0.',
  },
  {
    cumple: (p) => Number.isInteger(p.stock) && p.stock >= 0,
    mensaje: 'El stock debe ser un número entero mayor o igual que 0.',
  },
  {
    cumple: (p) => typeof p.enOferta === 'boolean',
    mensaje: 'enOferta debe ser true o false.',
  },
];

/**
 * Valida los datos de un producto (el id se asigna al dar de alta, no se valida aquí).
 * @param {Object} producto
 * @returns {string[]} Lista de errores ([] si todo es correcto)
 */
export const validarProducto = (producto) =>
  REGLAS.filter((regla) => !regla.cumple(producto ?? {})).map((regla) => regla.mensaje);
