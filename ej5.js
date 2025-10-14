/*
Crea un documento html que solicite al usuario un número N y escriba en el documento N tablas de multiplicar, de los n primeros números (por ejemplo si introducen el 6, mostraremos las tablas del 1, 2, 3, 4, 5, y 6)
*/

let n = parseInt(prompt("Introduce número de tablas que quieres visualizar."))
let resultado = document.getElementById("resultado");

for(let i = 1; i<=n; i++){
    resultado.innerHTML += `<h3> Tabla del ${i}</h3>`;
    for(let j=1; j<=10; j++){
        resultado.innerHTML += `${j}x${i}=${j*i} <br>`
    }
    resultado.innerHTML += "<br>";
}