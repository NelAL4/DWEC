// -------------------- Ej 1 -------------------- //


const temperatura = [12, 5, 32, 100, 28, 0, -5];
temperatura.sort((a,b)=> a-b)

console.log(temperatura);


// -------------------- Ej 2 -------------------- //

const jugadores = [
  { nombre: "Erik", puntos: 450 },
  { nombre: "Valeria", puntos: 980 },
  { nombre: "Matias", puntos: 120 },
  { nombre: "Sandra", puntos: 750 }
];

const ranking =[...jugadores].sort((a,b)=> b.puntos - a.puntos );
console.log(jugadores);  console.log(ranking)


// -------------------- Ej 3 -------------------- //

const alumnos = ["Íñigo", "Álvaro", "Berenice", "Ángela", "Niño", "Ñandú"];

const listadoOficial= [...alumnos].sort((a,b)=>a.localeCompare(b, 'es'));

console.log(listadoOficial)