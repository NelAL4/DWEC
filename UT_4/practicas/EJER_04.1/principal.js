// ==========================================================
// EJER_04.1 · Eventos en JavaScript
// Escribe aquí tus soluciones (módulo ES6).
// - Nombres de variables y funciones en español.
// - Usa addEventListener (no onclick en el HTML).
// ==========================================================

// ---------- Ejercicio 1 · Contador de clics ----------
/*
Los botones + y − suman y restan 1 al valor; Reiniciar lo pone a 0. El valor se pone en rojo si es negativo.
*/
const sumar = document.querySelector("#boton-sumar")
const restar = document.querySelector("#boton-restar")
const reiniciar = document.querySelector('#boton-reiniciar')
const valor = document.querySelector('#valor-contador')

sumar.addEventListener('click', ()=>{
    valor.textContent = Number(valor.textContent)+1; //Numbre() en mayusculas
    if(Number(valor.textContent)>=0){
        valor.style.color = 'black';
    } 
})
restar.addEventListener('click', ()=>{
    valor.textContent = Number(valor.textContent)-1;
    if(Number(valor.textContent)<0){
        valor.style.color = 'tomato';
    } 
})
reiniciar.addEventListener('click', ()=>{
    valor.textContent = 0;
})



// ---------- Ejercicio 2 · Tarjeta sensible al ratón ----------
const tarjeta = document.querySelector('#tarjeta-raton')
const mensaje = document.querySelector('#mensaje-raton')
tarjeta.addEventListener('mouseenter', ()=>{
    tarjeta.classList.add('activa')
    mensaje.textContent='¡Estás dentro!'
})
tarjeta.addEventListener('mouseleave', ()=>{
    tarjeta.classList.remove('activa')
    mensaje.textContent = 'Pasa el raton por la tarjeta'
    tarjeta.textContent = 'Tarjeta'
})

tarjeta.addEventListener('dblclick', ()=>{
    tarjeta.textContent = 'Doble click!'
})

// ---------- Ejercicio 3 · Espejo de texto ----------
const campo = document.querySelector('#campo-texto')
const zonaCopia=document.querySelector('#eco-texto')
const restante = document.querySelector('#caracteres-restantes')

campo.addEventListener('input', ()=>{
    zonaCopia.textContent = campo.value;
    restante.textContent=30 - String(campo.value).length;
    restante.classList.toggle('poco', Number(restante.textContent)<6);  //Equivale a:
/*
    if(Number(restante.textContent)<6){
        restante.classList.add('poco')
    } else if(Number(restante.textContent)==6){
        restante.classList.remove('poco')
    }
*/
})


// ---------- Ejercicio 5 · Paleta de colores ----------

const paleta = document.querySelector('#paleta')
const lienzo= document.querySelector('#lienzo')
const colorElegido = document.querySelector('#nombre-color')

paleta.addEventListener('click', (event)=>{
    lienzo.style.backgroundColor = event.target.getAttribute('data-color') //con data- no hay que poner . ni #, ya que tecnicamente no es ni una clase ni un id
    colorElegido.textContent = event.target.getAttribute('data-nombre')
})


// ---------- Ejercicio 8 · Detener y cancelar ----------

const tarjetaProducto = document.querySelector('#tarjeta-producto');
const botonComprar = document.querySelector('#boton-comprar');
const enlace = document.querySelector('#enlace-info')
const estado = document.querySelector('#mensaje-estado')

tarjetaProducto.addEventListener('click', ()=>{
    estado.textContent =estado.textContent+'Has pulsado la tarjeta.\n'
})

botonComprar.addEventListener('click', (event)=>{
    event.stopPropagation()
    estado.textContent =estado.textContent+'Producto comprado.\n'
    //stopPropagation evita que a la vez que clicas el hijo cliques el padre
})

enlace.addEventListener('click', (event)=>{
    event.preventDefault()
    event.stopPropagation()
    estado.textContent =estado.textContent+'<<Enlace bloqueado>>.\n'
})



