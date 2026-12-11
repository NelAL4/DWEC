import * as servicios from './servicios.js';
import * as vistas from './vistas.js';

const formulario = document.querySelector('#formulario');
const campoNombre = document.querySelector('#nombre');
const campoTelefono = document.querySelector('#telefono');
const campoEmail = document.querySelector('#email');
const campoGrupo = document.querySelector('#grupo');
const campoFavorito = document.querySelector('#favorito');
const restantes = document.querySelector('#restantes');
const errorNombre = document.querySelector('#error-nombre');
const errorTelefono = document.querySelector('#error-telefono');
const errorEmail = document.querySelector('#error-email');
const cuerpoTabla = document.querySelector('#tabla-contactos');
const resumen = document.querySelector('#resumen');
const buscador = document.querySelector('#buscador');
const filtroGrupo = document.querySelector('#filtro-grupo');
const soloFavoritos = document.querySelector('#solo-favoritos');
const orden = document.querySelector('#orden');
const botonLimpiar = document.querySelector('#boton-limpiar');

// Estado de la aplicación: el array vive aquí, no en los servicios
let contactos = servicios.contactosIniciales;

// Busca, filtra, ordena y vuelve a pintar la tabla
function actualizarVista() {
  let lista = servicios.buscarPorNombre(contactos, buscador.value);
  lista = servicios.filtrarPorGrupo(lista, filtroGrupo.value);
  lista = servicios.filtrarFavoritos(lista, soloFavoritos.checked);
  lista = servicios.ordenarPor(lista, orden.value);

  vistas.pintarTabla(lista, cuerpoTabla);
  vistas.pintarResumen(lista.length, contactos.length, resumen);
}

function limpiarErrores() {
  vistas.mostrarError(errorNombre, '');
  vistas.mostrarError(errorTelefono, '');
  vistas.mostrarError(errorEmail, '');
}

// --- Búsqueda y filtros ---
buscador.addEventListener('input', actualizarVista);
filtroGrupo.addEventListener('change', actualizarVista);
soloFavoritos.addEventListener('change', actualizarVista);
orden.addEventListener('change', actualizarVista);

// --- Contador de caracteres ---
campoNombre.addEventListener('input', function () {
  vistas.pintarContador(campoNombre, restantes);
});

// --- Teléfono: solo dígitos ---
campoTelefono.addEventListener('beforeinput', function (evento) {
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
campoTelefono.addEventListener('invalid', function (evento) {
  evento.preventDefault();
  vistas.mostrarError(errorTelefono, 'El teléfono debe tener 9 dígitos.');
});
campoEmail.addEventListener('invalid', function (evento) {
  evento.preventDefault();
  vistas.mostrarError(errorEmail, 'Escribe un correo válido.');
});

// --- Enviar el formulario ---
formulario.addEventListener('submit', function (evento) {
  evento.preventDefault();
  limpiarErrores();

  const id = servicios.calcularSiguienteId(contactos);
  const nuevo = servicios.crearContacto(
    id,
    campoNombre.value,
    campoTelefono.value,
    campoEmail.value,
    campoGrupo.value,
    campoFavorito.checked
  );
  contactos = servicios.agregarContacto(contactos, nuevo);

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
    contactos = servicios.eliminarContacto(contactos, id);
  } else if (accion === 'favorito') {
    contactos = servicios.alternarFavorito(contactos, id);
  }
  actualizarVista();
});

actualizarVista();
