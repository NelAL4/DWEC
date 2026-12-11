// SERVICIOS: funciones PURAS.
// Reglas: reciben datos y devuelven datos NUEVOS. No modifican sus parámetros
// (nada de push, splice, sort directo...), no guardan estado y no tocan el DOM.

// Datos de partida (ya dados)
export const productosIniciales = [
  { id: 1, nombre: 'Leche entera', precio: 1.20, stock: 40, categoria: 'alimentacion', oferta: true },
  { id: 2, nombre: 'Sartén antiadherente', precio: 18.50, stock: 3, categoria: 'hogar', oferta: false },
  { id: 3, nombre: 'Auriculares Bluetooth', precio: 29.90, stock: 12, categoria: 'tecnologia', oferta: true },
  { id: 4, nombre: 'Pan de molde', precio: 1.50, stock: 0, categoria: 'alimentacion', oferta: false },
  { id: 5, nombre: 'Lámpara de mesa', precio: 15.00, stock: 8, categoria: 'hogar', oferta: false }
];

const DESCUENTO_OFERTA = 0.10;

/*
 * 1. calcularSiguienteId(lista)
 * Devuelve el siguiente id libre: el MAYOR id que haya en la lista más uno.
 * Si la lista está vacía devuelve 1.
 * Pista: recorre con for...of guardando el mayor.
 */
export function calcularSiguienteId(lista) {
  // TODO
}

/*
 * 2. crearProducto(id, nombre, precio, stock, categoria, oferta)
 * Devuelve un objeto NUEVO con esas seis propiedades (mismos nombres).
 */
export function crearProducto(id, nombre, precio, stock, categoria, oferta) {
  // TODO
}

/*
 * 3. agregarProducto(lista, producto)
 * Devuelve un array NUEVO con todos los productos de la lista y el nuevo al final.
 * Pista: concat.
 */
export function agregarProducto(lista, producto) {
  // TODO
}

/*
 * 4. eliminarProducto(lista, id)
 * Devuelve un array NUEVO sin el producto cuyo id coincide.
 * Pista: filter.
 */
export function eliminarProducto(lista, id) {
  // TODO
}

/*
 * 5. alternarOferta(lista, id)
 * Devuelve un array NUEVO donde el producto con ese id tiene la oferta invertida
 * (true -> false, false -> true). Los demás productos no cambian.
 * El producto modificado debe ser un objeto NUEVO (usa crearProducto).
 * Pista: map.
 */
export function alternarOferta(lista, id) {
  // TODO
}

/*
 * 6. reponerStock(lista, id, cantidad)
 * Igual que alternarOferta, pero al producto con ese id se le SUMA `cantidad` al stock.
 * Pista: map + crearProducto.
 */
export function reponerStock(lista, id, cantidad) {
  // TODO
}

/*
 * 7. buscarPorNombre(lista, texto)
 * Devuelve los productos cuyo nombre CONTIENE el texto, sin distinguir
 * mayúsculas/minúsculas. Con texto vacío devuelve todos.
 * Pista: filter + toLowerCase + includes.
 */
export function buscarPorNombre(lista, texto) {
  // TODO
}

/*
 * 8. filtrarPorCategoria(lista, categoria)
 * Devuelve los productos de esa categoría. Si categoria vale 'todas',
 * devuelve la lista sin filtrar.
 */
export function filtrarPorCategoria(lista, categoria) {
  // TODO
}

/*
 * 9. filtrarStockBajo(lista, soloBajo, limite)
 * Si soloBajo es false devuelve la lista tal cual.
 * Si es true, devuelve solo los productos con stock MENOR O IGUAL que `limite`.
 */
export function filtrarStockBajo(lista, soloBajo, limite) {
  // TODO
}

/*
 * 10. filtrarPrecioMaximo(lista, maximo)
 * Si maximo es null devuelve la lista tal cual.
 * Si no, devuelve los productos con precio MENOR O IGUAL que maximo.
 */
export function filtrarPrecioMaximo(lista, maximo) {
  // TODO
}

/*
 * 11. existeNombre(lista, nombre)
 * Devuelve true si ya hay un producto con ese nombre (sin distinguir
 * mayúsculas ni espacios al principio/final), false si no.
 * Pista: some + trim + toLowerCase.
 */
export function existeNombre(lista, nombre) {
  // TODO
}

/*
 * 12. ordenarPor(lista, campo, descendente)
 * Devuelve una COPIA ordenada por la propiedad `campo` ('nombre', 'precio' o 'stock').
 * Si descendente es true, el orden va de mayor a menor.
 * Importante: NO ordenes la lista original. Pista: slice + sort (+ reverse).
 */
export function ordenarPor(lista, campo, descendente) {
  // TODO
}

/*
 * 13. calcularPrecioFinal(producto)
 * Devuelve el precio del producto. Si está en oferta, con el descuento
 * aplicado (usa la constante DESCUENTO_OFERTA).
 */
export function calcularPrecioFinal(producto) {
  // TODO
}

/*
 * 14. calcularTotalInventario(lista)
 * Devuelve la suma de (precio final * stock) de todos los productos.
 * Lista vacía -> 0. Pista: reduce con valor inicial 0 y calcularPrecioFinal.
 */
export function calcularTotalInventario(lista) {
  // TODO
}

/*
 * 15. contarPorCategoria(lista)
 * Devuelve un objeto con cuántos productos hay en cada categoría.
 * Ejemplo con los datos iniciales: { alimentacion: 2, hogar: 2, tecnologia: 1 }
 * Pista: reduce con {} como valor inicial.
 */
export function contarPorCategoria(lista) {
  // TODO
}
