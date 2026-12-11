// Servicios: funciones puras. Reciben datos y devuelven datos nuevos.
// No modifican sus parámetros, no guardan estado y no tocan el DOM.

export const productosIniciales = [
  { id: 1, nombre: 'Leche entera', precio: 1.20, stock: 40, categoria: 'alimentacion', oferta: true },
  { id: 2, nombre: 'Sartén antiadherente', precio: 18.50, stock: 3, categoria: 'hogar', oferta: false },
  { id: 3, nombre: 'Auriculares Bluetooth', precio: 29.90, stock: 12, categoria: 'tecnologia', oferta: true },
  { id: 4, nombre: 'Pan de molde', precio: 1.50, stock: 0, categoria: 'alimentacion', oferta: false },
  { id: 5, nombre: 'Lámpara de mesa', precio: 15.00, stock: 8, categoria: 'hogar', oferta: false }
];

const DESCUENTO_OFERTA = 0.10;

// Siguiente id: el mayor id existente más uno
export function calcularSiguienteId(lista) {
  let mayor = 0;
  for (const p of lista) {
    if (p.id > mayor) {
      mayor = p.id;
    }
  }
  return mayor + 1;
}

// Crear un producto (objeto nuevo)
export function crearProducto(id, nombre, precio, stock, categoria, oferta) {
  return {
    id: id,
    nombre: nombre,
    precio: precio,
    stock: stock,
    categoria: categoria,
    oferta: oferta
  };
}

// Añadir: concat devuelve un array nuevo con el producto al final
export function agregarProducto(lista, producto) {
  return lista.concat([producto]);
}

// Eliminar: filter devuelve un array nuevo sin ese id
export function eliminarProducto(lista, id) {
  return lista.filter(function (p) {
    return p.id !== id;
  });
}

// Alternar oferta: map devuelve un array nuevo; el producto cambiado es un objeto nuevo
export function alternarOferta(lista, id) {
  return lista.map(function (p) {
    if (p.id === id) {
      return crearProducto(p.id, p.nombre, p.precio, p.stock, p.categoria, !p.oferta);
    }
    return p;
  });
}

// NUEVA - Reponer stock: map, igual que alternarOferta pero cambiando un número
export function reponerStock(lista, id, cantidad) {
  return lista.map(function (p) {
    if (p.id === id) {
      return crearProducto(p.id, p.nombre, p.precio, p.stock + cantidad, p.categoria, p.oferta);
    }
    return p;
  });
}

// Buscar por nombre: filter + includes
export function buscarPorNombre(lista, texto) {
  const buscado = texto.toLowerCase();
  return lista.filter(function (p) {
    return p.nombre.toLowerCase().includes(buscado);
  });
}

// Filtrar por categoría: filter
export function filtrarPorCategoria(lista, categoria) {
  if (categoria === 'todas') {
    return lista;
  }
  return lista.filter(function (p) {
    return p.categoria === categoria;
  });
}

// NUEVA (sustituye a filtrarFavoritos) - Filtrar stock bajo: filter con un límite
export function filtrarStockBajo(lista, soloBajo, limite) {
  if (soloBajo === false) {
    return lista;
  }
  return lista.filter(function (p) {
    return p.stock <= limite;
  });
}

// NUEVA - Filtrar por precio máximo: si maximo es null no se filtra
export function filtrarPrecioMaximo(lista, maximo) {
  if (maximo === null) {
    return lista;
  }
  return lista.filter(function (p) {
    return p.precio <= maximo;
  });
}

// NUEVA - ¿Existe ya un producto con ese nombre? some devuelve true/false
export function existeNombre(lista, nombre) {
  const buscado = nombre.trim().toLowerCase();
  return lista.some(function (p) {
    return p.nombre.toLowerCase() === buscado;
  });
}

// Ordenar: slice() hace una copia para no cambiar el array original
// Ahora admite orden descendente
export function ordenarPor(lista, campo, descendente) {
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
  if (descendente) {
    copia.reverse();
  }
  return copia;
}

// NUEVA - Precio final de UN producto (aplica el descuento si está en oferta)
export function calcularPrecioFinal(producto) {
  if (producto.oferta) {
    return producto.precio * (1 - DESCUENTO_OFERTA);
  }
  return producto.precio;
}

// NUEVA - Valor total del inventario: reduce (suma precio final * stock)
export function calcularTotalInventario(lista) {
  return lista.reduce(function (total, p) {
    return total + calcularPrecioFinal(p) * p.stock;
  }, 0);
}

// NUEVA - Contar productos por categoría: reduce que devuelve un objeto { hogar: 2, ... }
export function contarPorCategoria(lista) {
  return lista.reduce(function (conteo, p) {
    const actual = conteo[p.categoria] || 0;
    conteo[p.categoria] = actual + 1; // el objeto es el acumulador nuevo ({}), no el array original
    return conteo;
  }, {});
}
