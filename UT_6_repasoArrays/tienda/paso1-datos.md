# Paso 1 · Conocer los datos

## Ficha técnica de un producto

| Campo     | Tipo    | Ejemplo               | Reglas                                                                                   |
| --------- | ------- | --------------------- | ---------------------------------------------------------------------------------------- |
| id        | entero  | 2                     | Mayor que 0. Único (no se repite). Lo asigna la tienda, no el usuario.                   |
| nombre    | string  | Monitor 27"           | Obligatorio. No puede estar vacío ni ser solo espacios.                                  |
| categoria | string  | Audio                 | Obligatorio. Solo uno de los valores fijos de `CATEGORIAS`: Accesorios, Audio, Monitores, Periféricos. |
| precio    | número  | 79.99                 | Mayor que 0. Admite decimales (céntimos). Nunca negativo ni `NaN`.                       |
| stock     | entero  | 7                     | Mayor o igual que 0. Sin decimales (no se venden medias unidades). Nunca negativo.       |
| enOferta  | boolean | true                  | Solo `true` o `false`. No admite texto ni números.                                       |

## Preguntas

### 1. ¿Por qué campos tendría sentido **ordenar** la lista?
Por **nombre** (alfabético, para localizar un producto), por **precio** (del más barato al más caro o al revés) y por **stock** (unidades, para ver qué queda más o menos). También se podría ordenar por `categoria` para agrupar, pero la dueña pide nombre, precio y unidades. El `id` no tiene sentido para el usuario y `enOferta` solo tiene dos valores.

### 2. ¿Por qué campos tendría sentido **filtrar**?
- **categoria**: porque tiene un conjunto pequeño de valores fijos.
- **enOferta**: porque es verdadero/falso.
- **stock**: para ver los agotados (`stock === 0`).
- **nombre**: para buscar por texto.
- **id**: para buscar un producto concreto.
- Con **precio** se podría filtrar por rangos, aunque la dueña no lo ha pedido.

### 3. ¿Con qué campos se pueden hacer **cálculos**?
Con los **numéricos**: **precio** y **stock**.
- Solo con precio: precio medio, producto más caro, descuentos.
- Solo con stock: unidades totales.
- Combinando ambos: valor del almacén (precio × stock).
- Con `categoria` se pueden hacer **recuentos** (cuántos productos hay de cada una).
