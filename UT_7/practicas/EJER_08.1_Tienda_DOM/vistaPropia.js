//ESTE EJERCICIO ES EXACTAMENTE IGUAL QUE VISTA PERO SIN ACABAR PARA PODER HACERLO YO

/**
 * Rellena un <select> con las categorías disponibles.
 *
 * @param {HTMLSelectElement} select - Elemento select que se va a rellenar.
 * @param {string[]} categorias - Array con los nombres de las categorías.
 */
export function rellenarSelect(select, categorias) {
  for (const categoria of categorias) {
    select.innerHTML += `<option value="${categoria}">${categoria}</option>`;
  }
    // 1. Vacía las opciones actuales del select.
    // 2. Recorre el array categorias.
    // 3. Por cada categoría:
    //    - Crea un elemento <option>.
    //    - Asigna la categoría a option.value.
    //    - Asigna la categoría a option.textContent.
    //    - Añade la opción al select con appendChild().
}


/**
 * Pinta una lista de productos dentro de un <tbody>.
 *
 * @param {Object[]} lista - Array de productos que se deben mostrar.
 * @param {HTMLTableSectionElement} cuerpoTabla - El <tbody> de la tabla.
 */
export function pintarTabla(lista, cuerpoTabla) {
    
  let filas = '';

  if (lista.length === 0) {
    filas = '<tr><td colspan="6">No hay contactos</td></tr>';
  }

    filas += `<tr>
      <td>${c.nombre}</td>
      <td>${c.categoria}</td>
      <td>${c.precio}</td>
      <td>${c.stock}</td>
      <td>${c.enOferta}</td>
      <td>
        <button data-accion="borrar" data-id="${c.id}">Borrar</button>
      </td>
    </tr>`;
  cuerpoTabla.innerHTML = filas;
    // 1. Vacía el contenido anterior del tbody.
    // 2. Recorre el array lista.
    // 3. Por cada producto, crea una fila <tr>.
    // 4. Crea las celdas <td> necesarias para mostrar los datos.
    //    Comprueba en el HTML qué columnas tiene la tabla.
    // 5. Añade cada celda a la fila.
    // 6. Añade cada fila al cuerpoTabla.
    // 7. Si hay botones por producto (eliminar o cambiar oferta),
    //    créalos aquí y añade los atributos data-* que use main.js.
}


/**
 * Actualiza el resumen de productos y del inventario.
 *
 * @param {number} mostrados - Número de productos que se muestran.
 * @param {number} total - Número total de productos de la tienda.
 * @param {number} valor - Valor total del almacén.
 * @param {HTMLElement} elemento - Elemento donde se mostrará el resumen.
 */
export function pintarResumen(mostrados, total, valor, elemento) {
    elemento.textContent = 'Mostrando ' + mostrados + ' de ' + total + ' productos | valor: ' + valor +'€';
    // 1. Construye un texto que indique cuántos productos se muestran
    //    respecto al total.
    // 2. Incluye el valor del almacén.
    // 3. Asigna el texto al elemento usando elemento.textContent.
    // Ejemplo: "Mostrando X de Y productos | Valor: Z €".
}


/**
 * Muestra los errores de validación de un producto.
 *
 * @param {string[]} errores - Array de mensajes devueltos por validarProducto().
 * @param {HTMLElement} lista - Elemento <ul> o <ol> donde se mostrarán.
 */
export function pintarErrores(errores, lista) {
  let elementos = '';
  for (const error of errores) {
    elementos += `<li>${error}</li>`;
  }
  lista.innerHTML = elementos;
    // 1. Vacía los errores anteriores.
    // 2. Recorre el array errores.
    // 3. Por cada mensaje, crea un <li>.
    // 4. Asigna el mensaje a li.textContent.
    // 5. Añade cada <li> a lista.
}


/**
 * Convierte un precio a un texto con dos decimales y el símbolo del euro.
 *
 * @param {number} precio - Precio que se quiere mostrar.
 * @returns {string} Precio formateado.
 */
export function formatearPrecio(precio) {
    return `${Number(precio).toFixed(2)} €`;
}