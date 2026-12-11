// Servicios: funciones puras. Reciben datos y devuelven datos nuevos.
// No modifican sus parámetros, no guardan estado y no tocan el DOM.

export const contactosIniciales = [
  { id: 1, nombre: 'Ana López', telefono: '600111222', email: 'ana@correo.es', grupo: 'amigos', favorito: true },
  { id: 2, nombre: 'Luis Pérez', telefono: '600333444', email: 'luis@correo.es', grupo: 'trabajo', favorito: false },
  { id: 3, nombre: 'María Ruiz', telefono: '600555666', email: 'maria@correo.es', grupo: 'familia', favorito: true },
  { id: 4, nombre: 'Carlos Gil', telefono: '600777888', email: 'carlos@correo.es', grupo: 'trabajo', favorito: false }
];

// Siguiente id: el mayor id existente más uno
export function calcularSiguienteId(lista) {
  let mayor = 0;
  for (const c of lista) {
    if (c.id > mayor) {
      mayor = c.id;
    }
  }
  return mayor + 1;
}

// Crear un contacto (objeto nuevo)
export function crearContacto(id, nombre, telefono, email, grupo, favorito) {
  return {
    id: id,
    nombre: nombre,
    telefono: telefono,
    email: email,
    grupo: grupo,
    favorito: favorito
  };
}

// Añadir: concat devuelve un array nuevo con el contacto al final
export function agregarContacto(lista, contacto) {
  return lista.concat([contacto]);
}

// Eliminar: filter devuelve un array nuevo sin ese id
export function eliminarContacto(lista, id) {
  return lista.filter(function (c) {
    return c.id !== id;
  });
}

// Alternar favorito: map devuelve un array nuevo; el contacto cambiado es un objeto nuevo
export function alternarFavorito(lista, id) {
  return lista.map(function (c) {
    if (c.id === id) {
      return crearContacto(c.id, c.nombre, c.telefono, c.email, c.grupo, !c.favorito);
    }
    return c;
  });
}

// Buscar por nombre: filter + includes
export function buscarPorNombre(lista, texto) {
  const buscado = texto.toLowerCase();
  return lista.filter(function (c) {
    return c.nombre.toLowerCase().includes(buscado);
  });
}

// Filtrar por grupo: filter
export function filtrarPorGrupo(lista, grupo) {
  if (grupo === 'todos') {
    return lista;
  }
  return lista.filter(function (c) {
    return c.grupo === grupo;
  });
}

// Filtrar favoritos: filter
export function filtrarFavoritos(lista, soloFavoritos) {
  if (soloFavoritos === false) {
    return lista;
  }
  return lista.filter(function (c) {
    return c.favorito === true;
  });
}

// Ordenar: slice() hace una copia para no cambiar el array original
export function ordenarPor(lista, campo) {
  const copia = lista.slice();
  copia.sort(function (a, b) {
    if (a[campo] < b[campo]) {
      return -1;
    }
    if (a[campo] > b[campo]) {
      return 1;
    }
    return 0;
  });
  return copia;
}
