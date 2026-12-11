import * as servicios from './servicios.js';
import * as vistas from './vistas.js';

const LIMITE_STOCK = 5; // a partir de aquí el stock se considera "bajo"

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

// Estado de la aplicación: el array vive aquí, no en los servicios
let productos = servicios.productosIniciales;

// Busca, filtra, ordena y vuelve a pintar todo
function actualizarVista() {
  let maximo = null;
  if (precioMaximo.value !== '') {
    maximo = Number(precioMaximo.value);
  }

  let lista = servicios.buscarPorNombre(productos, buscador.value);
  lista = servicios.filtrarPorCategoria(lista, filtroCategoria.value);
  lista = servicios.filtrarPrecioMaximo(lista, maximo);
  lista = servicios.filtrarStockBajo(lista, soloStockBajo.checked, LIMITE_STOCK);
  lista = servicios.ordenarPor(lista, orden.value, descendente.checked);

  vistas.pintarTabla(lista, cuerpoTabla, LIMITE_STOCK);
  vistas.pintarResumen(lista.length, productos.length, resumen);
  vistas.pintarTotal(servicios.calcularTotalInventario(lista), total);
  vistas.pintarCategorias(servicios.contarPorCategoria(productos), categorias);
}

function limpiarErrores() {
  vistas.mostrarError(errorNombre, '');
  vistas.mostrarError(errorPrecio, '');
  vistas.mostrarError(errorStock, '');
}

// --- Búsqueda y filtros ---
buscador.addEventListener('input', actualizarVista);
precioMaximo.addEventListener('input', actualizarVista);
filtroCategoria.addEventListener('change', actualizarVista);
soloStockBajo.addEventListener('change', actualizarVista);
orden.addEventListener('change', actualizarVista);
descendente.addEventListener('change', actualizarVista);

// NUEVO: tecla Escape en el buscador lo vacía
buscador.addEventListener('keydown', function (evento) {
  if (evento.key === 'Escape') {
    buscador.value = '';
    actualizarVista();
  }
});

// --- Contador de caracteres ---
campoNombre.addEventListener('input', function () {
  vistas.pintarContador(campoNombre, restantes);
});

// --- Stock: solo dígitos ---
campoStock.addEventListener('beforeinput', function (evento) {
  if (evento.data !== null && !/^[0-9]+$/.test(evento.data)) {
    evento.preventDefault();
  }
});

// --- Resaltar el campo con foco ---
formulario.addEventListener('focusin', function (evento) {
  evento.target.classList.add('activo');
});
formulario.addEventListener('focusout', function (evento) {
  evento.target.classList.remove('activo');
});

// --- Mensajes de error (invalid no burbujea: uno por campo) ---
campoNombre.addEventListener('invalid', function (evento) {
  evento.preventDefault();
  vistas.mostrarError(errorNombre, 'El nombre es obligatorio.');
});
campoPrecio.addEventListener('invalid', function (evento) {
  evento.preventDefault();
  vistas.mostrarError(errorPrecio, 'El precio debe ser mayor que 0.');
});
campoStock.addEventListener('invalid', function (evento) {
  evento.preventDefault();
  vistas.mostrarError(errorStock, 'El stock debe ser un número de 1 a 4 dígitos.');
});

// --- Enviar el formulario ---
formulario.addEventListener('submit', function (evento) {
  evento.preventDefault();
  limpiarErrores();

  // NUEVO: no permitir nombres repetidos
  if (servicios.existeNombre(productos, campoNombre.value)) {
    vistas.mostrarError(errorNombre, 'Ya existe un producto con ese nombre.');
    return;
  }

  const id = servicios.calcularSiguienteId(productos);
  const nuevo = servicios.crearProducto(
    id,
    campoNombre.value.trim(),
    Number(campoPrecio.value),   // los inputs devuelven texto: hay que convertir
    Number(campoStock.value),
    campoCategoria.value,
    campoOferta.checked
  );
  productos = servicios.agregarProducto(productos, nuevo);

  formulario.reset();
  vistas.pintarContador(campoNombre, restantes);
  actualizarVista();
});

botonLimpiar.addEventListener('click', function () {
  formulario.reset();
  limpiarErrores();
  vistas.pintarContador(campoNombre, restantes);
});

// --- Delegación: un solo escuchador para todos los botones de la tabla ---
cuerpoTabla.addEventListener('click', function (evento) {
  const accion = evento.target.getAttribute('data-accion');
  if (accion === null) {
    return;
  }
  const id = Number(evento.target.getAttribute('data-id'));

  if (accion === 'borrar') {
    productos = servicios.eliminarProducto(productos, id);
  } else if (accion === 'oferta') {
    productos = servicios.alternarOferta(productos, id);
  } else if (accion === 'reponer') {
    productos = servicios.reponerStock(productos, id, 10);
  }
  actualizarVista();
});

actualizarVista();
