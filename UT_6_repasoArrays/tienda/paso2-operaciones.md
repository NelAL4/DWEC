# Paso 2 · Detectar las operaciones

## 1 y 2. Frases «El usuario quiere…» (verbo en negrita)

1. El usuario quiere **dar de alta** un producto nuevo.
2. El usuario quiere **corregir** los datos de un producto.
3. El usuario quiere **retirar** un producto que ya no vende.
4. El usuario quiere **sumar** unidades al stock de un producto cuando llega mercancía.
5. El usuario quiere **restar** unidades del stock cuando vende (sin que quede negativo).
6. El usuario quiere **poner o quitar** un producto de las ofertas.
7. El usuario quiere **aplicar** un descuento a todos los productos de una categoría.
8. El usuario quiere **ver** la ficha de un producto concreto.
9. El usuario quiere **buscar** productos por su nombre.
10. El usuario quiere **ver** solo los productos de una categoría.
11. El usuario quiere **ver** solo los productos en oferta.
12. El usuario quiere **ver** solo los productos agotados.
13. El usuario quiere **ordenar** la lista por nombre, por precio o por unidades.
14. El usuario quiere **contar** cuántos productos hay de cada categoría.
15. El usuario quiere **calcular** cuánto dinero tiene en el almacén (precio × unidades).
16. El usuario quiere **saber** cuál es el producto más caro.
17. El usuario quiere **obtener** un resumen general de la tienda.
18. El usuario quiere **comprobar** que un producto tiene datos correctos antes de darlo de alta.
19. El usuario quiere **calcular** el total de unidades en stock. *(detectada en el repaso)*
20. El usuario quiere **calcular** el precio medio de los productos. *(detectada en el repaso)*

## 3. Agrupación en las cinco familias

| Familia               | Frases      | Operaciones                                                           |
| --------------------- | ----------- | --------------------------------------------------------------------- |
| **Cambiar**           | 1–7         | alta, corregir, retirar, reponer stock, vender, ofertar, descuento    |
| **Buscar y filtrar**  | 8–12        | ficha por id, buscar por nombre, por categoría, en oferta, agotados   |
| **Ordenar**           | 13          | ordenar por un campo                                                  |
| **Resumir**           | 14–17, 19–20| contar por categoría, valor almacén, más caro, resumen, unidades, media |
| **Validar**           | 18          | validar producto                                                      |

## 4. Repaso: ¿falta algo?

- **Cambiar:** al dar de alta falta decidir quién pone el `id` → lo genera el servicio (máximo + 1). Al vender/reponer hay que controlar cantidades no válidas (0, negativas, decimales).
- **Buscar y filtrar:** hace falta poder indicar «todas las categorías» en el filtro y decidir qué pasa con un texto de búsqueda vacío.
- **Ordenar:** hay que permitir orden ascendente y descendente (opcional, con valor por defecto).
- **Resumir:** para el resumen general y las cuentas faltaban **unidades totales** y **precio medio** (frases 19 y 20). El resumen general reúne todo lo anterior.
- **Validar:** una sola función que devuelva la lista de errores; el alta la usa para no aceptar datos incorrectos.

## Funciones resultantes (20 operaciones → 18 funciones)

| Familia          | Funciones                                                                                                   |
| ---------------- | ----------------------------------------------------------------------------------------------------------- |
| Cambiar          | `agregarProducto`, `modificarProducto`, `eliminarProducto`, `reponerStock`, `venderStock`, `establecerOferta`, `aplicarDescuentoCategoria` |
| Buscar y filtrar | `obtenerProductoPorId`, `buscarPorNombre`, `filtrarPorCategoria`, `productosEnOferta`, `productosAgotados`  |
| Ordenar          | `ordenarProductos`                                                                                          |
| Resumir          | `contarPorCategoria`, `calcularValorAlmacen`, `contarUnidadesTotales`, `calcularPrecioMedio`, `obtenerProductoMasCaro`, `resumirTienda` |
| Validar          | `validarProducto`                                                                                           |
