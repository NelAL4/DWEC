// PRINCIPAL: guarda el estado (let productos), gestiona los eventos y coordina
// servicios (datos) y vistas (DOM). Aquí no se calcula ni se escribe HTML a mano.

import * as servicios from './servicios.js';
import * as vistas from './vistas.js';

const LIMITE_STOCK = 5; // a partir de aquí el stock se considera "bajo"

// Elementos del DOM (ya dados)
const formulario = document.querySelector('#formulario');
const campoNombre = document.querySelector('#nombre');
const campoPrecio = document.querySelector('#precio');
const campoStock = document.querySelector('#stock');
const campoCategoria = document.querySelector('#categoria');
const campoOferta = document.querySelector('#oferta');
const restantes = document.querySelector('#restantes');
const errorNombre = document.querySelector('#error-nombre');
const errorPrecio = document.querySelector('#error-precio');
const errorStock = document.querySelector('#error-stock');
const cuerpoTabla = document.querySelector('#tabla-productos');
const resumen = document.querySelector('#resumen');
const total = document.querySelector('#total');
const categorias = document.querySelector('#categorias');
const buscador = document.querySelector('#buscador');
const filtroCategoria = document.querySelector('#filtro-categoria');
const precioMaximo = document.querySelector('#precio-maximo');
const soloStockBajo = document.querySelector('#solo-stock-bajo');
const orden = document.querySelector('#orden');
const descendente = document.querySelector('#descendente');
const botonLimpiar = document.querySelector('#boton-limpiar');

/*
 * 1. ESTADO
 * Declara `let productos` con los productos iniciales (servicios.productosIniciales).
 * Debe ser let: cada acción le asignará un array NUEVO.
 */
// TODO

/*
 * 2. actualizarVista()
 * - Si precioMaximo está vacío, el máximo es null; si no, Number(precioMaximo.value).
 * - Aplica en este orden sobre `productos`: buscarPorNombre, filtrarPorCategoria,
 *   filtrarPrecioMaximo, filtrarStockBajo (con LIMITE_STOCK), ordenarPor
 *   (con orden.value y descendente.checked). Cada paso usa el resultado del anterior.
 * - Pinta: la tabla (con LIMITE_STOCK), el resumen (mostrados / total),
 *   el total del inventario MOSTRADO y el recuento por categoría de TODOS los productos.
 */
function actualizarVista() {
  // TODO
}

/*
 * 3. limpiarErrores()
 * Vacía los tres mensajes de error (nombre, precio, stock).
 */
function limpiarErrores() {
  // TODO
}

/*
 * 4. BÚSQUEDA Y FILTROS
 * Llama a actualizarVista cuando:
 *   - se escribe en el buscador y en el precio máximo (evento 'input')
 *   - cambia la categoría, el check de stock bajo, el orden o el check descendente (evento 'change')
 */
// TODO

/*
 * 5. TECLA ESCAPE (evento 'keydown' en el buscador)
 * Si evento.key es 'Escape', vacía el buscador y actualiza la vista.
 */
// TODO

/*
 * 6. CONTADOR DE CARACTERES (evento 'input' en el nombre)
 * Llama a vistas.pintarContador.
 */
// TODO

/*
 * 7. STOCK: SOLO DÍGITOS (evento 'beforeinput' en el campo stock)
 * Si evento.data no es null y no son solo dígitos (/^[0-9]+$/), evento.preventDefault().
 */
// TODO

/*
 * 8. RESALTAR EL CAMPO CON FOCO (en el formulario, aprovechando que burbujean)
 * 'focusin'  -> añade la clase 'activo' a evento.target
 * 'focusout' -> la quita
 */
// TODO

/*
 * 9. MENSAJES DE ERROR (evento 'invalid' en cada campo; no burbujea, uno por campo)
 * En cada uno: evento.preventDefault() y mostrar el mensaje:
 *   nombre -> 'El nombre es obligatorio.'
 *   precio -> 'El precio debe ser mayor que 0.'
 *   stock  -> 'El stock debe ser un número de 1 a 4 dígitos.'
 */
// TODO

/*
 * 10. ENVIAR EL FORMULARIO (evento 'submit')
 * - evento.preventDefault() y limpiarErrores().
 * - Si servicios.existeNombre(...) es true: muestra 'Ya existe un producto con ese nombre.'
 *   en errorNombre y termina (return).
 * - Calcula el id con calcularSiguienteId y crea el producto con crearProducto.
 *   OJO: precio y stock vienen como texto -> Number(...). El nombre va con trim().
 * - Asigna a `productos` el array devuelto por agregarProducto.
 * - formulario.reset(), repinta el contador y actualizarVista().
 */
// TODO

/*
 * 11. BOTÓN LIMPIAR (evento 'click')
 * formulario.reset(), limpiarErrores() y repintar el contador.
 */
// TODO

/*
 * 12. DELEGACIÓN DE EVENTOS (un solo 'click' en cuerpoTabla)
 * - Lee data-accion del elemento pulsado (evento.target.getAttribute). Si es null, return.
 * - Lee data-id y conviértelo a número.
 * - 'borrar'  -> eliminarProducto
 *   'oferta'  -> alternarOferta
 *   'reponer' -> reponerStock sumando 10
 *   Siempre se asigna el array nuevo a `productos`.
 * - Termina con actualizarVista().
 */
// TODO

/*
 * 13. ARRANQUE
 * Llama a actualizarVista() una vez al final para pintar los datos iniciales.
 */
// TODO
