const parrafo = document.querySelector("[data-precio]");
console.log(parrafo);

console.log(parrafo.dataset.precio); //devuelven el valor del atributo en cuestion que empiece con 'data-' (API especifica) 
console.log(parrafo.getAttribute("data-precio"));//cumple la misma funcion

/*
"p"	                    Elementos <p>
".precio"	            Elementos con clase precio
"#precio"	            Elemento con ID precio
"[data-precio]"	        Elementos que tienen el atributo data-precio
"[data-precio='25']"	Elementos cuyo atributo data-precio vale 25
'input[type="email"]'   Elementos input cuyo atributo type vale email
*/