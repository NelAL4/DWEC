// VISTAS: lo único que toca el DOM. No guardan datos ni hacen cálculos de negocio.

/*
 * 1. pintarTabla(lista, cuerpoTabla, limiteStock)
 * Escribe en el <tbody> una fila <tr> por producto, con estas 6 celdas:
 *   nombre | precio con 2 decimales y " €" | stock | categoría | oferta | botones
 * - Si la oferta es true muestra '-10%', si no muestra '—'.
 * - La celda del stock lleva class="poco" cuando stock <= limiteStock.
 * - Los botones llevan data-accion y data-id (el id del producto):
 *     data-accion="oferta"  (texto "Oferta")
 *     data-accion="reponer" (texto "+10")
 *     data-accion="borrar"  (texto "Borrar")
 * - Si la lista está vacía, una sola fila con colspan="6" y el texto "No hay productos".
 * Pista: construye un string con template literals y asígnalo a innerHTML.
 */
export function pintarTabla(lista, cuerpoTabla, limiteStock) {
  // TODO
}

/*
 * 2. pintarResumen(mostrados, total, elemento)
 * Escribe: "Mostrando 3 de 5 productos"
 */
export function pintarResumen(mostrados, total, elemento) {
  // TODO
}

/*
 * 3. pintarTotal(total, elemento)
 * Escribe: "Valor del inventario mostrado: 541.62 €" (2 decimales).
 */
export function pintarTotal(total, elemento) {
  // TODO
}

/*
 * 4. pintarCategorias(conteo, elemento)
 * Recibe un objeto como { alimentacion: 2, hogar: 2 } y escribe:
 * "Por categoría → alimentacion: 2 · hogar: 2"
 * Pista: for...in (o Object.keys) + array de partes + join(' · ').
 */
export function pintarCategorias(conteo, elemento) {
  // TODO
}

/*
 * 5. pintarContador(campo, elemento)
 * Calcula cuántos caracteres quedan (campo.maxLength - campo.value.length)
 * y escribe "N restantes". Añade la clase 'poco' al elemento cuando queden 5 o menos
 * y quítala si quedan más. Pista: classList.toggle(clase, condicion).
 */
export function pintarContador(campo, elemento) {
  // TODO
}

/*
 * 6. mostrarError(elemento, mensaje)
 * Escribe el mensaje en el elemento. Con '' el error desaparece.
 */
export function mostrarError(elemento, mensaje) {
  // TODO
}
