# Agenda de contactos (versión sencilla)

Abrir `index.html` con un servidor (Live Server), porque usa módulos ES6.

- `js/servicios.js`: funciones puras (concat, filter, map, sort). Reciben el array y devuelven uno nuevo; no guardan estado ni tocan el DOM.
- `js/vistas.js`: pintar tabla, resumen, contador y errores. No guarda datos.
- `js/principal.js`: guarda el array (`let contactos`), gestiona los eventos y coordina.

Eventos: input, change, beforeinput, focusin/focusout, invalid, submit y delegación con data-accion.
