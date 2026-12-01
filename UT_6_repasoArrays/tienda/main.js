import { productos } from './productos.js';
import {
  agregarProducto, modificarProducto, eliminarProducto, reponerStock, venderStock,
  establecerOferta, aplicarDescuentoCategoria, obtenerProductoPorId, buscarPorNombre,
  filtrarPorCategoria, productosEnOferta, productosAgotados, ordenarProductos,
  contarPorCategoria, calcularValorAlmacen, contarUnidadesTotales, calcularPrecioMedio,
  obtenerProductoMasCaro, resumirTienda, validarProducto,
} from './servicio-productos.js';

// Ayudas para leer mejor la salida
const nombres = (lista) => lista.map((p) => p.nombre);
const stockDe = (lista, id) => lista.find((p) => p.id === id).stock;

console.log('--- productosAgotados ---');
// Espero: Ratón inalámbrico y Webcam HD
console.log(nombres(productosAgotados(productos)));
// Caso límite. Espero: []
console.log(productosAgotados([]));

console.log('--- productosEnOferta ---');
// Espero: Ratón inalámbrico, Auriculares Bluetooth y Monitor 24"
console.log(nombres(productosEnOferta(productos)));
// Caso límite. Espero: []
console.log(productosEnOferta([]));

console.log('--- obtenerProductoPorId ---');
// Espero: el Monitor 27" (el id llega como texto)
console.log(obtenerProductoPorId(productos, '3'));
// Caso límite. Espero: null
console.log(obtenerProductoPorId(productos, 99));

console.log('--- buscarPorNombre ---');
// Espero: Monitor 27" y Monitor 24"
console.log(nombres(buscarPorNombre(productos, 'monitor')));
// Espero: Teclado mecánico (sin tildes ni mayúsculas)
console.log(nombres(buscarPorNombre(productos, 'MECANICO')));
// Caso límite: texto vacío. Espero: los 8 productos
console.log(buscarPorNombre(productos, '').length);
// Caso límite: sin coincidencias. Espero: []
console.log(buscarPorNombre(productos, 'impresora'));

console.log('--- filtrarPorCategoria ---');
// Espero: Teclado mecánico, Ratón inalámbrico, Webcam HD
console.log(nombres(filtrarPorCategoria(productos, 'Periféricos')));
// Caso límite: 'Todas'. Espero: 8
console.log(filtrarPorCategoria(productos).length);
// Caso límite: categoría inexistente. Espero: []
console.log(filtrarPorCategoria(productos, 'Cables'));

console.log('--- ordenarProductos ---');
// Espero: Alfombrilla XL, Altavoces 2.1, Auriculares Bluetooth
console.log(nombres(ordenarProductos(productos)).slice(0, 3));
// Espero: Monitor 27", Monitor 24", Auriculares Bluetooth (precio descendente)
console.log(nombres(ordenarProductos(productos, 'precio', true)).slice(0, 3));
// Espero: Ratón inalámbrico y Webcam HD primero (stock 0)
console.table(ordenarProductos(productos, 'stock'));
// Caso límite: lista vacía. Espero: []
console.log(ordenarProductos([], 'precio'));

console.log('--- agregarProducto ---');
// Espero: 9 productos, el nuevo con id 9
const conNuevo = agregarProducto(productos, { nombre: 'Hub USB', categoria: 'Accesorios', precio: 19.9, stock: 10 });
console.log(conNuevo.length, conNuevo[8]);
// Caso límite: datos incorrectos. Espero: 8 productos (no se añade)
console.log(agregarProducto(productos, { nombre: '', categoria: 'Cables', precio: -1, stock: 2.5 }).length);

console.log('--- modificarProducto ---');
// Espero: Webcam HD con precio 34.5 y mismo id 5
console.log(obtenerProductoPorId(modificarProducto(productos, '5', { precio: 34.5, id: 99 }), 5));
// Caso límite: id inexistente. Espero: lista igual (8 productos, mismos datos)
console.log(modificarProducto(productos, 99, { precio: 1 }).length);

console.log('--- eliminarProducto ---');
// Espero: 7 productos y sin Alfombrilla XL
const sinAlfombrilla = eliminarProducto(productos, '8');
console.log(sinAlfombrilla.length, nombres(sinAlfombrilla).includes('Alfombrilla XL'));
// Caso límite: id inexistente. Espero: 8
console.log(eliminarProducto(productos, 99).length);

console.log('--- reponerStock ---');
// Espero: stock del Ratón (id 2) pasa de 0 a 10
console.log(stockDe(reponerStock(productos, 2, 10), 2));
// Caso límite: cantidad negativa. Espero: sigue en 0
console.log(stockDe(reponerStock(productos, 2, -5), 2));

console.log('--- venderStock ---');
// Espero: stock del Monitor 27" (id 3) pasa de 4 a 1
console.log(stockDe(venderStock(productos, '3', 3), 3));
// Caso límite: vender más de lo que hay. Espero: sigue en 4
console.log(stockDe(venderStock(productos, 3, 10), 3));
// Caso límite: vender justo todo. Espero: 0
console.log(stockDe(venderStock(productos, 3, 4), 3));

console.log('--- establecerOferta ---');
// Espero: Teclado (id 1) pasa a true
console.log(obtenerProductoPorId(establecerOferta(productos, 1, true), 1).enOferta);
// Espero: Auriculares (id 4) pasa a false
console.log(obtenerProductoPorId(establecerOferta(productos, 4, false), 4).enOferta);

console.log('--- aplicarDescuentoCategoria ---');
// Espero: Auriculares Bluetooth 71.99 y Altavoces 2.1 58.5; el resto igual
console.table(filtrarPorCategoria(aplicarDescuentoCategoria(productos, 'Audio', 10), 'Audio'));
// Caso límite: porcentaje no válido. Espero: precio del Monitor 27" sigue en 289
console.log(obtenerProductoPorId(aplicarDescuentoCategoria(productos, 'Monitores', 150), 3).precio);

console.log('--- contarPorCategoria ---');
// Espero: { Periféricos: 3, Monitores: 2, Audio: 2, Accesorios: 1 }
console.log(contarPorCategoria(productos));
// Caso límite. Espero: {}
console.log(contarPorCategoria([]));

console.log('--- calcularValorAlmacen ---');
// Espero: 4435.73
console.log(calcularValorAlmacen(productos));
// Caso límite. Espero: 0
console.log(calcularValorAlmacen([]));

console.log('--- contarUnidadesTotales ---');
// Espero: 60
console.log(contarUnidadesTotales(productos));
// Caso límite. Espero: 0
console.log(contarUnidadesTotales([]));

console.log('--- calcularPrecioMedio ---');
// Espero: 91.42
console.log(calcularPrecioMedio(productos));
// Caso límite. Espero: 0
console.log(calcularPrecioMedio([]));

console.log('--- obtenerProductoMasCaro ---');
// Espero: Monitor 27"
console.log(obtenerProductoMasCaro(productos).nombre);
// Caso límite. Espero: null
console.log(obtenerProductoMasCaro([]));

console.log('--- resumirTienda ---');
// Espero: 8 productos, 60 unidades, 4435.73 €, media 91.42, 2 agotados, 3 en oferta, más caro Monitor 27"
console.log(resumirTienda(productos));
// Caso límite. Espero: todo a 0, productoMasCaro null, porCategoria {}
console.log(resumirTienda([]));

console.log('--- validarProducto ---');
// Espero: []
console.log(validarProducto({ nombre: 'Cable HDMI', categoria: 'Accesorios', precio: 9.5, stock: 3, enOferta: false }));
// Caso límite. Espero: 5 errores
console.log(validarProducto({ nombre: '  ', categoria: 'Cables', precio: -2, stock: 1.5, enOferta: 'si' }));
// Caso límite: objeto vacío. Espero: 5 errores
console.log(validarProducto({}));

console.log('--- ¿Datos originales intactos? ---');
console.table(productos); // deben aparecer exactamente igual que en productos.js
