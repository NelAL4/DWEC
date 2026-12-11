// Vistas: lo que toca el DOM. No guarda datos.

export function pintarTabla(lista, cuerpoTabla, limiteStock) {
  let filas = '';

  if (lista.length === 0) {
    filas = '<tr><td colspan="6" class="vacio">No hay productos</td></tr>';
  }

  for (const p of lista) {
    let claseStock = '';
    if (p.stock <= limiteStock) {
      claseStock = 'poco';
    }
    let textoOferta = '—';
    if (p.oferta) {
      textoOferta = '-10%';
    }
    filas += `<tr>
      <td>${p.nombre}</td>
      <td>${p.precio.toFixed(2)} €</td>
      <td class="${claseStock}">${p.stock}</td>
      <td>${p.categoria}</td>
      <td>${textoOferta}</td>
      <td>
        <button data-accion="oferta" data-id="${p.id}">Oferta</button>
        <button data-accion="reponer" data-id="${p.id}">+10</button>
        <button data-accion="borrar" data-id="${p.id}">Borrar</button>
      </td>
    </tr>`;
  }

  cuerpoTabla.innerHTML = filas;
}

export function pintarResumen(mostrados, total, elemento) {
  elemento.textContent = 'Mostrando ' + mostrados + ' de ' + total + ' productos';
}

// NUEVA
export function pintarTotal(total, elemento) {
  elemento.textContent = 'Valor del inventario mostrado: ' + total.toFixed(2) + ' €';
}

// NUEVA: recibe el objeto { hogar: 2, tecnologia: 1 } y lo escribe como texto
export function pintarCategorias(conteo, elemento) {
  const partes = [];
  for (const categoria in conteo) {
    partes.push(categoria + ': ' + conteo[categoria]);
  }
  elemento.textContent = 'Por categoría → ' + partes.join(' · ');
}

export function pintarContador(campo, elemento) {
  const quedan = campo.maxLength - campo.value.length;
  elemento.textContent = quedan + ' restantes';
  elemento.classList.toggle('poco', quedan <= 5);
}

export function mostrarError(elemento, mensaje) {
  elemento.textContent = mensaje;
}
