const { createElement } = require("react")

const texto = document.querySelector('#texto-area')
const anadir = document.querySelector('#anadir')
const ulist = document.querySelector('#u-list')
const li = createElement("li")
const boton = createElement('button')


anadir.addEventListener('click', ()=>{
    ulist.appendChild(li)

})

