// Vistas: lo que toca el DOM. No guarda datos.

export function pintarTabla(lista, cuerpoTabla) {
  let filas = '';

  if (lista.length === 0) {
    filas = '<tr><td colspan="6">No hay contactos</td></tr>';
  }

  for (const c of lista) {
    let estrella = '☆';
    if (c.favorito) {
      estrella = '★';
    }
    filas += `<tr>
      <td>${c.nombre}</td>
      <td>${c.telefono}</td>
      <td>${c.email}</td>
      <td>${c.grupo}</td>
      <td>${estrella}</td>
      <td>
        <button data-accion="favorito" data-id="${c.id}">Fav.</button>
        <button data-accion="borrar" data-id="${c.id}">Borrar</button>
      </td>
    </tr>`;
  }

  cuerpoTabla.innerHTML = filas;
}

export function pintarResumen(mostrados, total, elemento) {
  elemento.textContent = 'Mostrando ' + mostrados + ' de ' + total + ' contactos';
}

export function pintarContador(campo, elemento) {
  const quedan = campo.maxLength - campo.value.length;
  elemento.textContent = quedan + ' restantes';
  elemento.classList.toggle('poco', quedan <= 5);
}

export function mostrarError(elemento, mensaje) {
  elemento.textContent = mensaje;
}
